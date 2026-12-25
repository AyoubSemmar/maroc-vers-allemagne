'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { type AppLocale } from '@/i18n/routing'
import { saveAnschreibenDocument } from '@/lib/documents'
import { createClient } from '@/lib/supabase-browser'
import { addUnicodeFont, fileName, isWestern } from '@/components/cv-builder/exportPdf'

type Props = { letter: string }

// Lines that start with >>DATE>> are rendered right-aligned (date line)
const DATE_MARKER = '>>DATE>>'

function parseLine(line: string): { text: string; isDate: boolean } {
  if (line.startsWith(DATE_MARKER)) {
    return { text: line.slice(DATE_MARKER.length).trim(), isDate: true }
  }
  return { text: line, isDate: false }
}

export default function AnschreibenPreview({ letter }: Props) {
  const t = useTranslations('anschreiben.preview')
  const locale = useLocale() as AppLocale
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  // The applicant's name is the line under the closing formula.
  const fullName = letter.split(/Mit freundlichen Gr(?:ü|ue)(?:ß|ss)en,?/i)[1]?.split('\n').map((l) => l.trim()).find(Boolean)?.slice(0, 60) ?? ''

  // Clean letter for clipboard (strip markers)
  const cleanLetter = letter.replace(new RegExp(DATE_MARKER, 'g'), '')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(cleanLetter)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = cleanLetter
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  async function handleSave() {
    if (saving) return
    setSaving(true)
    setSaveMsg('')
    try {
      const supabase = createClient()
      const { data: authData } = await supabase.auth.getUser()
      if (!authData.user) {
        if (confirm(t('loginPrompt'))) {
          window.location.href = `/${locale}/login`
        }
        return
      }
      const title = fullName ? `${fullName} — ${t('defaultName')}` : t('defaultName')
      await saveAnschreibenDocument(title, letter)
      setSaveMsg(t('saveOk'))
      setTimeout(() => setSaveMsg(''), 3000)
    } catch (e: any) {
      setSaveMsg(t('saveErr', { msg: e?.message || t('saveErrDefault') }))
      setTimeout(() => setSaveMsg(''), 4000)
    } finally {
      setSaving(false)
    }
  }

  async function handleDownload() {
    setDownloading(true)
    try {
      const { default: jsPDF } = await import('jspdf')
      const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })

      const margin = 20
      const pageWidth = 210
      const maxWidth = pageWidth - margin * 2
      const lineHeight = 7
      let y = margin

      // Letter body
      pdf.setFontSize(11)
      // Names such as Yıldırım or Łukasz need letters the built-in font lacks.
      if (isWestern(letter)) pdf.setFont('helvetica', 'normal')
      else {
        await addUnicodeFont(pdf)
        pdf.setFont('Geist', 'normal')
      }

      for (const rawLine of letter.split('\n')) {
        const { text, isDate } = parseLine(rawLine)

        if (text.trim() === '') {
          y += lineHeight * 0.6
          continue
        }

        if (isDate) {
          // Right-aligned date
          const dateWidth = pdf.getTextWidth(text)
          if (y > 277) { pdf.addPage(); y = margin }
          pdf.text(text, pageWidth - margin - dateWidth, y)
          y += lineHeight
          continue
        }

        const wrapped = pdf.splitTextToSize(text, maxWidth)
        for (const wl of wrapped) {
          if (y > 277) { pdf.addPage(); y = margin }
          pdf.text(wl, margin, y)
          y += lineHeight
        }
      }

      pdf.setProperties({ title: `Anschreiben ${fullName}`.trim(), author: fullName })
      pdf.save(`Anschreiben${fullName ? `_${fileName(fullName)}` : ''}.pdf`)
    } catch (e) {
      console.error(e)
      alert(t('downloadErr'))
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="ansch-preview-card">
      <div className="ansch-preview-header">
        <div>
          <h2 className="ansch-section-title" style={{ margin: 0 }}>{t('title')}</h2>
          {fullName && <p className="ansch-hint-small" style={{ marginTop: 4 }}>{t('subtitle', { pos: fullName })}</p>}
        </div>
        <div className="ansch-preview-actions">
          <button type="button" className="ansch-btn-ghost" onClick={handleCopy}>
            {copied ? t('copied') : t('copy')}
          </button>
          <button type="button" className="ansch-btn-ghost" onClick={handleSave} disabled={saving}>
            {saving ? t('saveBusy') : saveMsg || t('save')}
          </button>
          <button type="button" className="ansch-btn-brand" onClick={handleDownload} disabled={downloading}>
            {downloading ? t('downloadBusy') : t('download')}
          </button>
        </div>
      </div>

      {/* Letter rendered LTR in German */}
      <div className="ansch-letter-body" dir="ltr" lang="de">
        {letter.split('\n').map((rawLine, i) => {
          const { text, isDate } = parseLine(rawLine)
          if (text.trim() === '') return <div key={i} className="ansch-letter-spacer" />
          if (isDate) return <p key={i} className="ansch-letter-date">{text}</p>
          return <p key={i}>{text}</p>
        })}
      </div>
    </div>
  )
}
