// A German business letter (DIN 5008 positions) with real text.
import { addUnicodeFont, isWestern } from '@/components/cv-builder/exportPdf'

export type LetterText = { sender: string[]; recipient: string[]; date: string; subject: string; paragraphs: string[]; signature: string; form?: boolean }

export async function letterPdf(l: LetterText) {
  const { default: JsPDF } = await import('jspdf')
  const pdf = new JsPDF({ unit: 'mm', format: 'a4' })
  const everything = [...l.sender, ...l.recipient, l.subject, ...l.paragraphs, l.signature].join(' ')
  const western = isWestern(everything)
  if (!western) await addUnicodeFont(pdf)
  const font = (bold = false) => (western ? pdf.setFont('helvetica', bold ? 'bold' : 'normal') : pdf.setFont('Geist', 'normal'))
  const left = 25
  const width = 160
  let y = 27
  const write = (text: string, gap = 0, bold = false) => {
    font(bold)
    for (const line of pdf.splitTextToSize(text, width) as string[]) {
      if (y > 275) { pdf.addPage(); y = 25 }
      // The extra font has no bold cut: a thin outline does the job.
      pdf.text(line, left, y, { renderingMode: bold && !western ? 'fillThenStroke' : 'fill' })
      y += 5.6
    }
    y += gap
  }
  pdf.setFontSize(11)
  pdf.setLineWidth(0.06)
  pdf.setProperties({ title: l.subject, author: l.signature })
  l.sender.forEach((s) => write(s))
  if (l.recipient.length) { y = Math.max(y + 6, 55); l.recipient.forEach((s) => write(s)) }
  if (!l.form) { y = Math.max(y + 8, 90); font(); pdf.text(l.date, left + width, y, { align: 'right' }); y += 12 }
  write(l.subject, 5, true)
  if (!l.form) write('Sehr geehrte Damen und Herren,', 3)
  l.paragraphs.forEach((p) => write(p, l.form ? 5 : 3))
  if (l.form) { y += 14; write('____________________________________________'); write('Ort, Datum, Unterschrift des Wohnungsgebers') }
  else { y += 3; write('Mit freundlichen Grüßen', 16); write(l.signature) }
  return pdf
}
