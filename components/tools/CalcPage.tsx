import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import AdSlot from '@/components/ads/AdSlot'
import JsonLd from '@/components/seo/JsonLd'
import RelatedTools, { type ToolKey } from '@/components/seo/RelatedTools'
import ToolByline from '@/components/seo/ToolByline'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import { CALCULATORS, CHECKED } from '@/lib/calc/list'
import { applyLocaleAvailability, articleListFields, loadArticleRows, rehydrateTranslationsList } from '@/lib/article-list-select'
import { localizeRows } from '@/lib/i18n-content'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { supabase } from '@/lib/supabase'
import { addToolTexts, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'

/** Everything around a calculator: texts in the page HTML for readers, Google and AI answers. */
export type CalcContent = {
  slug: string
  tool: ToolKey
  /** Groups the page for search engines. */
  kind: 'BusinessApplication' | 'FinanceApplication' | 'TravelApplication'
  metaTitle: L3
  metaText: L3
  eyebrow: L3
  title: L3
  sub: L3
  /** The answer to the main question in two or three sentences, with the numbers. */
  answer: L3
  sections: { h: L3; p?: L3[]; formula?: L3[]; list?: L3[] }[]
  faq: { q: L3; a: L3 }[]
  sources: [name: string, url: string][]
  /** Article numbers. Only those that exist in the reader's language are shown. */
  guides: number[]
}

const S = {
  short: { en: 'In short' } as L3,
  faq: { en: 'Frequently asked questions' } as L3,
  sources: { en: 'Official sources' } as L3,
  checked: { en: 'Rules and numbers last checked: {date}' } as L3,
  guides: { en: 'Guides on this subject' } as L3,
  more: { en: 'More calculators for work and money' } as L3,
  estimate: { en: 'The results are estimates to help you plan. They are not tax, legal or investment advice.' } as L3,
}

/** Makes the translations of a calculator known to the server. */
export function loadCalcTexts(locale: AppLocale, slug: string) {
  const book = toolTexts(locale, slug)
  if (book) addToolTexts(locale, book)
}
export function calcMetadata(locale: AppLocale, c: CalcContent): Metadata {
  loadCalcTexts(locale, c.slug)
  return buildLocaleMetadata({ locale, path: `/tools/${c.slug}`, title: pick3(locale, c.metaTitle), description: pick3(locale, c.metaText), indexLocales: toolLocales(c.slug), fallback: 'en' })
}

async function guideLinks(locale: AppLocale, ids: number[]): Promise<{ id: number; title: string }[]> {
  if (!ids.length) return []
  const rows = await loadArticleRows(() => applyLocaleAvailability(supabase.from('articles').select(articleListFields(locale)).in('id', ids), locale))
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (localizeRows(rehydrateTranslationsList(rows as any, locale), locale) as any[]).sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
}

const h2 = 'text-xl font-bold text-gray-900 mt-10'
const para = 'mt-3 text-[15px] leading-relaxed text-gray-700'

export default async function CalcPage({ locale, content: c, children, tables }: { locale: AppLocale; content: CalcContent; children: React.ReactNode; tables?: React.ReactNode }) {
  loadCalcTexts(locale, c.slug)
  const t = (v: L3) => pick3(locale, v)
  const [names, guides] = await Promise.all([getTranslations({ locale, namespace: 'landing.tools' }), guideLinks(locale, c.guides)])
  const checked = new Intl.DateTimeFormat(toolIntl(locale), { dateStyle: 'long', timeZone: 'UTC', calendar: 'gregory' }).format(new Date(CHECKED))
  const url = `https://www.gogermany.ma/${locale}/tools/${c.slug}`
  return (
    <>
      <div className="calc-page bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(c.eyebrow)} title={t(c.title)} subtitle={t(c.sub)} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <ToolTexts locale={locale} tool={c.slug}>{children}</ToolTexts>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">{t(S.estimate)}</p>

          <div className="mt-10 rounded-2xl border border-green-200 bg-green-50 p-5">
            <h2 className="font-bold text-gray-900">{t(S.short)}</h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-gray-800">{t(c.answer)}</p>
          </div>

          {c.sections.map((s, i) => (
            <section key={i}>
              <h2 className={h2}>{t(s.h)}</h2>
              {s.p?.map((p, k) => <p key={k} className={para}>{t(p)}</p>)}
              {s.formula && (
                <div className="mt-3 rounded-xl border border-gray-200 bg-white p-4 text-[15px] font-semibold text-gray-900 space-y-1.5">
                  {s.formula.map((f, k) => <p key={k}>{t(f)}</p>)}
                </div>
              )}
              {s.list && <ul className="mt-3 list-disc ps-5 space-y-1.5 text-[15px] leading-relaxed text-gray-700">{s.list.map((l, k) => <li key={k}>{t(l)}</li>)}</ul>}
              {i === 0 && <AdSlot placement="mid" />}
            </section>
          ))}

          {tables}

          <h2 className={h2}>{t(S.faq)}</h2>
          <div className="tool-seo-faq-list mt-4">
            {c.faq.map((f, i) => (
              <details key={i} className="tool-seo-faq-item"><summary>{t(f.q)}</summary><p>{t(f.a)}</p></details>
            ))}
          </div>

          {guides.length > 0 && (
            <>
              <h2 className={h2}>{t(S.guides)}</h2>
              <ul className="mt-3 space-y-2 text-[15px]">
                {guides.map((g) => <li key={g.id}><Link href={`/articles/${g.id}`} className="font-semibold text-green-700 underline">{g.title}</Link></li>)}
              </ul>
            </>
          )}

          <h2 className={h2}>{t(S.more)}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CALCULATORS.filter(([key]) => key !== c.tool).map(([key, href]) => (
              <li key={key}><Link href={href} className="inline-block rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:border-green-500">{names(`${key}.name`)}</Link></li>
            ))}
          </ul>

          <h2 className={h2}>{t(S.sources)}</h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {c.sources.map(([name, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className="text-green-700 underline" lang="de" dir="ltr">{name}</a></li>)}
          </ul>
          <p className="mt-3 text-sm text-gray-600">{t(S.checked).replace('{date}', checked)}</p>
          <ToolByline locale={locale} />
        </div>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebApplication', '@id': `${url}#tool`, name: t(c.title), description: t(c.metaText), url, inLanguage: locale,
              applicationCategory: c.kind, operatingSystem: 'Any', isAccessibleForFree: true, dateModified: CHECKED,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
              publisher: { '@type': 'Organization', name: 'GoGermany', url: 'https://www.gogermany.ma' },
            },
            { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: locale, mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: t(f.q), acceptedAnswer: { '@type': 'Answer', text: t(f.a) } })) },
          ],
        }}
      />
      <RelatedTools locale={locale} current={c.tool} />
    </>
  )
}

/** A table in the style of the calculators. The first cell of a row is its name. */
export function CalcTable({ title, note, head, rows }: { title: string; note?: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <section>
      <h2 className={h2}>{title}</h2>
      {note && <p className={para}>{note}</p>}
      <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
        <table className="w-full text-sm text-gray-800">
          <thead className="bg-gray-50"><tr>{head.map((x, i) => <th key={i} scope="col" className="text-start font-semibold px-4 py-2.5">{x}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-gray-100">{r.map((x, k) => <td key={k} className="px-4 py-2.5">{x}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </section>
  )
}
