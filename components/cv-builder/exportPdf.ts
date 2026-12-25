// CV export with REAL text: employers' application systems read it, and people
// can select, search and copy it. Colours, lines and the photo come from a
// picture of the page without its words (html2canvas-pro); every line of text
// is then written on top at the place where the browser had put it.
import type jsPDF from 'jspdf'
import type { CVData } from './types'

const WIDTH = 794 // px, the native width of all templates (A4 at 96 dpi)
const A4 = { w: 595.28, h: 841.89 } // pt
const MARGIN = 40 // px, free space at the page breaks of a longer CV

type Line = {
  text: string
  left: number
  top: number
  bottom: number
  width: number
  baseline: number
  size: number
  color: [number, number, number]
  bold: boolean
  italic: boolean
  serif: boolean
}

export async function exportCvToPdf(element: HTMLElement, data: CVData) {
  if (typeof window === 'undefined') return
  const pdf = await buildCvPdf(element)
  const name = [data.personalInfo.firstName, data.personalInfo.lastName].filter(Boolean).join(' ')
  pdf.setProperties({ title: name ? `Lebenslauf ${name}` : 'Lebenslauf', author: name })
  pdf.save(`CV_${fileName(name) || 'Lebenslauf'}.pdf`)
}

export async function buildCvPdf(element: HTMLElement): Promise<jsPDF> {
  const [{ default: JsPDF }, { default: html2canvas }] = await Promise.all([import('jspdf'), import('html2canvas-pro')])

  // The preview may be scaled down on phones, so a copy is laid out off-screen
  // at its native size.
  const clone = element.cloneNode(true) as HTMLElement
  Object.assign(clone.style, { transform: 'none', position: 'static', inset: 'auto', margin: '0', width: `${WIDTH}px` })
  const stage = document.createElement('div')
  Object.assign(stage.style, { position: 'fixed', left: '-10000px', top: '0', width: `${WIDTH}px`, background: '#ffffff', pointerEvents: 'none' })
  stage.appendChild(clone)
  document.body.appendChild(stage)

  let lines: Line[]
  let picture: HTMLCanvasElement
  let blocks: Block[]
  let height: number
  try {
    blocks = readBlocks(clone)
    lines = readLines(clone)
    height = clone.getBoundingClientRect().height
    picture = await html2canvas(clone, { scale: 2.5, useCORS: true, backgroundColor: '#ffffff', logging: false })
  } finally {
    stage.remove()
  }

  const pdf = new JsPDF({ unit: 'pt', format: 'a4', compress: true })
  if (lines.some((l) => !isWestern(l.text))) await addUnicodeFont(pdf)

  // A little too long: scaled to fit on one page. Longer: two or more pages.
  const pageHeight = (WIDTH * A4.h) / A4.w
  const single = height <= pageHeight * 1.2
  const scale = single ? Math.min(A4.w / WIDTH, A4.h / height) : A4.w / WIDTH
  const offset = single ? (A4.w - WIDTH * scale) / 2 : 0
  const cuts = single ? [0, height] : pageCuts(lines, blocks, height, pageHeight)

  for (let p = 0; p < cuts.length - 1; p++) {
    const [from, to] = [cuts[p], cuts[p + 1]]
    if (p) pdf.addPage()
    const space = p ? MARGIN : 0
    drawSlice(pdf, picture, from, to, space, height, scale)
    for (const l of lines) {
      const middle = (l.top + l.bottom) / 2
      if (middle >= from && middle < to) drawLine(pdf, l, from - space, scale, offset)
    }
  }
  return pdf
}

/** Collects every visible line of text and hides it, so the picture has none. */
function readLines(root: HTMLElement): Line[] {
  const origin = root.getBoundingClientRect()
  const ctx = document.createElement('canvas').getContext('2d')!
  const nodes: Text[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) if (walker.currentNode.nodeValue?.trim()) nodes.push(walker.currentNode as Text)

  const lines: Line[] = []
  const hide: Text[] = []
  for (const node of nodes) {
    const style = getComputedStyle(node.parentElement!)
    const text = node.nodeValue!
    if (!canWrite(text)) continue // for example Arabic: stays in the picture
    const size = parseFloat(style.fontSize)
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    const m = ctx.measureText('x')
    const ascentShare = m.fontBoundingBoxAscent / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)
    const look = {
      size,
      color: rgb(ctx, style.color),
      bold: parseInt(style.fontWeight, 10) >= 600,
      italic: style.fontStyle === 'italic',
      serif: /times|georgia|(^|[^-])serif/i.test(style.fontFamily.replace(/sans-serif/gi, '')),
    }
    let current: { text: string; left: number; right: number; top: number; bottom: number } | null = null
    const close = () => {
      if (current?.text.trim()) {
        const written = transform(current.text.replace(/\s+/g, ' ').trimEnd(), style.textTransform)
        lines.push({
          ...look,
          text: written,
          left: current.left - origin.left,
          width: current.right - current.left,
          top: current.top - origin.top,
          bottom: current.bottom - origin.top,
          baseline: current.top - origin.top + (current.bottom - current.top) * ascentShare,
        })
      }
      current = null
    }
    const range = document.createRange()
    let i = 0
    for (const char of text) {
      range.setStart(node, i)
      range.setEnd(node, i + char.length)
      i += char.length
      const r = [...range.getClientRects()].find((x) => x.width > 0)
      if (!r) continue // white space that takes no room
      if (current && Math.abs(r.top - current.top) > size / 2) close()
      if (!current) {
        if (!char.trim()) continue
        current = { text: '', left: r.left, right: r.right, top: r.top, bottom: r.bottom }
      }
      current.text += char
      if (char.trim()) current.right = Math.max(current.right, r.right)
    }
    close()
    hide.push(node)
  }
  for (const node of hide) {
    const box = document.createElement('span')
    box.style.visibility = 'hidden'
    node.replaceWith(box)
    box.appendChild(node)
  }
  return lines
}

type Block = { top: number; bottom: number; heading: boolean }

/** Entries and short sections, which should not be split between two pages. */
function readBlocks(root: HTMLElement): Block[] {
  const origin = root.getBoundingClientRect().top
  return [...root.querySelectorAll('*')]
    .map((el) => {
      const r = el.getBoundingClientRect()
      return { top: r.top - origin, bottom: r.bottom - origin, heading: /^H[1-4]$/.test(el.tagName) }
    })
    .filter((b) => b.bottom > b.top && b.bottom - b.top <= 230)
}

/** Page ends that split neither a line nor an entry, nor leave a heading alone. */
function pageCuts(lines: Line[], blocks: Block[], height: number, page: number): number[] {
  const cuts = [0]
  for (;;) {
    const start = cuts[cuts.length - 1]
    const room = page - (start ? 2 : 1) * MARGIN
    if (height - start <= room + MARGIN) break
    const end = start + room
    let cut = end
    for (let moved = true; moved; ) {
      moved = false
      for (const b of blocks) {
        const splits = b.top < cut && b.bottom > cut
        const alone = b.heading && b.bottom <= cut && b.bottom > cut - 30
        if (splits || alone) { cut = b.top - 2; moved = true }
      }
    }
    if (cut < start + room / 2) {
      cut = end
      for (const l of lines) if (l.top < cut && l.bottom > cut) cut = l.top - 2
    }
    cuts.push(cut)
  }
  cuts.push(height)
  return cuts
}

/** One page of the picture. Free space around it repeats its edge, so a
 *  coloured column or a dark page always reaches the border of the paper. */
function drawSlice(pdf: jsPDF, picture: HTMLCanvasElement, from: number, to: number, space: number, height: number, scale: number) {
  const ratio = picture.height / height
  const px = ratio / scale // picture pixels per pt
  const page = document.createElement('canvas')
  page.width = Math.round(A4.w * px)
  page.height = Math.round(A4.h * px)
  const ctx = page.getContext('2d')!
  ctx.imageSmoothingEnabled = false
  const top = Math.round(from * ratio)
  const y = Math.round(space * ratio)
  const h = Math.min(Math.round((to - from) * ratio), picture.height - top, page.height - y)
  const w = picture.width
  const x = Math.max(0, Math.round((page.width - w) / 2))
  const rest = page.height - y - h
  if (y) ctx.drawImage(picture, 0, top, w, 1, x, 0, w, y)
  if (rest > 0) ctx.drawImage(picture, 0, top + h - 4, w, 1, x, y + h - 4, w, rest + 4)
  ctx.drawImage(picture, 0, top, w, h - 4, x, y, w, h - 4)
  if (x) {
    ctx.drawImage(page, x + 3, 0, 1, page.height, 0, 0, x + 3, page.height)
    ctx.drawImage(page, x + w - 4, 0, 1, page.height, x + w - 4, 0, page.width - x - w + 4, page.height)
  }
  pdf.addImage(page.toDataURL('image/png'), 'PNG', 0, 0, A4.w, A4.h, undefined, 'FAST')
}

function drawLine(pdf: jsPDF, l: Line, from: number, scale: number, offset: number) {
  const western = isWestern(l.text)
  const style = `${l.bold ? 'bold' : ''}${l.italic ? 'italic' : ''}` || 'normal'
  if (western) pdf.setFont(l.serif ? 'times' : 'helvetica', style)
  else pdf.setFont('Geist', 'normal')
  let size = l.size * scale
  const target = l.width * scale
  pdf.setFontSize(size)
  let natural = pdf.getTextWidth(l.text)
  // A wider replacement font is made smaller instead of squeezing the letters.
  if (natural > target * 1.04) {
    size *= (target * 1.04) / natural
    pdf.setFontSize(size)
    natural = pdf.getTextWidth(l.text)
  }
  const letters = [...l.text].length
  pdf.setTextColor(...l.color)
  pdf.setDrawColor(...l.color)
  pdf.setLineWidth(size * 0.035)
  pdf.text(l.text, offset + l.left * scale, (l.baseline - from) * scale, {
    charSpace: letters > 1 ? (target - natural) / (letters - 1) : 0,
    // The extra font has no bold cut: a thin outline does the job.
    renderingMode: !western && l.bold ? 'fillThenStroke' : 'fill',
  })
}

// Letters of the fonts every PDF reader has built in (Windows-1252).
export const isWestern = (s: string) => /^[\x20-\x7E\u00A0-\u00FF\u0152\u0153\u0160\u0161\u0178\u017D\u017E\u2013\u2014\u2018-\u201A\u201C-\u201E\u2022\u2026\u20AC\s]*$/.test(s)
// Everything the extra font covers as well: Latin (Turkish, Polish, Albanian …) and Cyrillic.
const canWrite = (s: string) => isWestern(s) || /^[\x20-\x7E\u00A0-\u017F\u0218-\u021B\u0400-\u045F\u0490\u0491\u2010-\u2026\u20AC\s]*$/.test(s)

export async function addUnicodeFont(pdf: jsPDF) {
  const bytes = new Uint8Array(await (await fetch('/fonts/Geist-Regular.ttf')).arrayBuffer())
  let binary = ''
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
  pdf.addFileToVFS('Geist-Regular.ttf', btoa(binary))
  pdf.addFont('Geist-Regular.ttf', 'Geist', 'normal')
}

/** Any CSS colour, also oklch, as red, green and blue on white. */
function rgb(ctx: CanvasRenderingContext2D, color: string): [number, number, number] {
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, 1, 1)
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r, g, b]
}

function transform(s: string, how: string) {
  return how === 'uppercase' ? s.toUpperCase() : how === 'lowercase' ? s.toLowerCase() : s
}

export function fileName(name: string) {
  return name
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/ı/g, 'i')
    .normalize('NFD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_')
}
