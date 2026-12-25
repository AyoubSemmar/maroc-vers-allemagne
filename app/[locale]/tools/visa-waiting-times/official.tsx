import type { AppLocale } from '@/i18n/routing'
import { dirFor } from '@/i18n/routing'
import { pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { OFFICIAL, OFFICIAL_SOURCES, type Official } from '@/lib/visaWaits'

const S = {
  title: { en: 'Official waiting times for a family visa' } as L3,
  intro: { en: 'The German government publishes how long people wait for the appointment for a family visa at embassies with a waiting list. This is the latest number for each embassy.' } as L3,
  mission: { en: 'Embassy or consulate' } as L3,
  wait: { en: 'Waiting time' } as L3,
  asOf: { en: 'As of' } as L3,
  more: { en: 'more than 52 weeks' } as L3,
  spouse: { en: 'marriage, husbands and wives' } as L3,
  child: { en: 'children and parents' } as L3,
  refugee: { en: 'families of recognised refugees' } as L3,
  note: { en: 'An embassy that is not in the table may still have a waiting list. The government says that about 80 percent of all visa sections offer appointments within a few days to a few weeks.' } as L3,
  other: { en: 'For work, study, Ausbildung and the Chancenkarte there are no recent official numbers for each embassy. That is why the reports of applicants matter. One exception: Afghans who apply in Islamabad wait more than 18 months for every type of visa (June 2026).' } as L3,
  source: { en: 'Source: answers of the German government to parliament' } as L3,
}

export const regionNames = (locale: AppLocale) => {
  const names = new Intl.DisplayNames([toolIntl(locale)], { type: 'region' })
  return (code: string) => names.of(code) ?? code
}

/** "40 weeks" with the right plural, or "more than 52 weeks": the government gives no higher number. */
export const officialWait = (locale: AppLocale, r: Official) =>
  r.weeks > 52 ? pick3(locale, S.more) : new Intl.NumberFormat(toolIntl(locale), { style: 'unit', unit: 'week', unitDisplay: 'long' }).format(r.weeks)
export const officialKind = (locale: AppLocale, r: Official) => (r.kind ? pick3(locale, S[r.kind]) : '')
export const officialDate = (locale: AppLocale, r: Official) =>
  new Intl.DateTimeFormat(toolIntl(locale), { month: 'long', year: 'numeric', timeZone: 'UTC', calendar: 'gregory' }).format(new Date(`${r.asOf}-15T00:00:00Z`))

/** Table with the numbers the government gave to parliament. */
export default function OfficialWaits({ locale }: { locale: AppLocale }) {
  const nameOf = regionNames(locale)
  const rows = OFFICIAL.map((r) => ({ ...r, name: nameOf(r.country) })).sort((a, b) => a.name.localeCompare(b.name, locale) || a.mission.localeCompare(b.mission))
  return (
    <section className="border-t" style={{ borderColor: 'var(--line)' }} dir={dirFor(locale)}>
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h2 className="text-xl font-bold text-gray-900">{pick3(locale, S.title)}</h2>
        <p className="text-sm text-gray-700 leading-relaxed mt-3">{pick3(locale, S.intro)}</p>
        <table className="w-full text-sm mt-4 border-collapse">
          <thead>
            <tr className="text-start text-gray-600">
              {[S.mission, S.wait, S.asOf].map((h) => <th key={h.en} scope="col" className="text-start font-bold py-2 pe-3">{pick3(locale, h)}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.mission + (r.kind ?? '')} className="border-t border-gray-200 align-top">
                <td className="py-2 pe-3 text-gray-900">{r.name}: <bdi>{r.mission}</bdi>{r.kind && <span className="block text-xs text-gray-500">{officialKind(locale, r)}</span>}</td>
                <td className="py-2 pe-3 font-bold text-gray-900">{officialWait(locale, r)}</td>
                <td className="py-2 text-gray-600">{officialDate(locale, r)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-gray-700 leading-relaxed mt-4">{pick3(locale, S.note)}</p>
        <p className="text-sm text-gray-700 leading-relaxed mt-3">{pick3(locale, S.other)}</p>
        <p className="text-xs text-gray-500 mt-3">
          {pick3(locale, S.source)}: {OFFICIAL_SOURCES.map(([nr, url], i) => <span key={nr}>{i > 0 && ', '}<a href={url} target="_blank" rel="noopener noreferrer" className="underline"><bdi>Drucksache {nr}</bdi></a></span>)}
        </p>
      </div>
    </section>
  )
}
