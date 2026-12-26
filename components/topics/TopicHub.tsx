import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { supabase } from '@/lib/supabase'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { localizeRows } from '@/lib/i18n-content'
import { articlePhoto } from '@/lib/articleImage'
import { articleListFields, applyLocaleAvailability, loadArticleRows, rehydrateTranslationsList } from '@/lib/article-list-select'
import { catLabelFrom } from '@/lib/article-cat'
import { byReads } from '@/lib/popularArticles'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import SearchButton from '@/components/search/SearchButton'
import AdSlot from '@/components/ads/AdSlot'
import '@/components/landing/home.css'

// What belongs to a topic page. Tools: landing.tools.<key>. Categories: articles.category.
const TOPICS = {
  jobs: {
    tools: [['bruttoNetto', '/tools/brutto-netto-rechner'], ['blueCard', '/tools/blue-card-salary-check'], ['anerkennung', '/tools/anerkennung-wizard'], ['cv', '/cv-builder'], ['hourlyWage', '/tools/stundenlohnrechner'], ['workingHours', '/tools/arbeitszeitrechner'], ['vacationDays', '/tools/urlaubsanspruch-rechner'], ['sickPay', '/tools/krankengeld-rechner'], ['noticePeriod', '/tools/kuendigungsfrist-rechner'], ['severance', '/tools/abfindungsrechner']],
    categories: ['jobs', 'work', 'career-growth'],
  },
  visa: {
    tools: [['chancenkarte', '/tools/chancenkarte-calculator'], ['documentChecklist', '/tools/document-checklist'], ['sperrkonto', '/tools/sperrkonto-calculator'], ['visaInterview', '/tools/visa-interview-practice']],
    categories: ['visa', 'bureaucracy', 'family'],
  },
  banking: {
    tools: [['bruttoNetto', '/tools/brutto-netto-rechner'], ['taxRefund', '/tools/tax-refund-calculator'], ['healthInsurance', '/tools/health-insurance-germany'], ['sperrkonto', '/tools/sperrkonto-calculator'], ['vat', '/tools/mwst-rechner'], ['compoundInterest', '/tools/zinseszinsrechner'], ['etfPlan', '/tools/etf-sparplan-rechner'], ['fuelCost', '/tools/spritrechner']],
    categories: ['banking', 'money', 'taxes'],
  },
  simcards: { tools: [], categories: ['simcards'] },
  housing: { tools: [], categories: ['housing'] },
} as const satisfies Record<string, { tools: readonly (readonly [string, string])[]; categories: readonly string[] }>
type Topic = keyof typeof TOPICS

export async function topicMetadata(locale: AppLocale, topic: Exclude<Topic, 'housing'>): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `static.${topic}` })
  return buildLocaleMetadata({ locale, path: `/${topic}`, title: t('metaTitle'), description: t('subtitle') })
}

/** All guides of a topic: the six most read with a photo, the others as links. */
export async function TopicGuides({ locale, topic }: { locale: AppLocale; topic: Topic }) {
  const categories = TOPICS[topic].categories as readonly string[]
  const [t, tArt] = await Promise.all([
    getTranslations({ locale, namespace: 'landing.home' }),
    getTranslations({ locale, namespace: 'articles' }),
  ])
  const rows = await loadArticleRows(() => applyLocaleAvailability(
    supabase.from('articles').select(articleListFields(locale)).in('category', categories),
    locale,
  ))
  const all = (localizeRows(rehydrateTranslationsList(rows as any, locale), locale) as any[]).sort(byReads)
  const top = all.slice(0, 6)
  const rest = all.slice(6)
  if (!all.length) return null
  return (
    <div className="home topic-guides">
      <h2>{t('guidesTitle')}</h2>
      <ul className="home-cards">
        {top.map((a) => (
          <li key={a.id}>
            <Link href={`/articles/${a.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {a.image_url && <img {...articlePhoto(a.image_url, 'card')} alt="" loading="lazy" decoding="async" />}
              <span><strong>{a.title}</strong></span>
            </Link>
          </li>
        ))}
      </ul>
      <AdSlot placement="mid" />
      {categories.map((c) => {
        const list = rest.filter((a) => a.category === c)
        if (!list.length) return null
        return (
          <section key={c} className="topic-list">
            <h2>{catLabelFrom(tArt as any, c)}</h2>
            <ul>{list.map((a) => <li key={a.id}><Link href={`/articles/${a.id}`}>{a.title}</Link></li>)}</ul>
          </section>
        )
      })}
    </div>
  )
}

export default async function TopicHub({ locale, topic }: { locale: AppLocale; topic: Exclude<Topic, 'housing'> }) {
  const [t, tTools, tHome] = await Promise.all([
    getTranslations({ locale, namespace: `static.${topic}` }),
    getTranslations({ locale, namespace: 'landing.tools' }),
    getTranslations({ locale, namespace: 'landing.home' }),
  ])
  const tools = TOPICS[topic].tools as readonly (readonly [string, string])[]
  return (
    <div className="rihla home topic" dir={dirFor(locale)}>
      <div className="wrap">
        <Breadcrumbs visible items={[{ name: 'GoGermany', path: `/${locale}` }, { name: t('title'), path: `/${locale}/${topic}` }]} />
        <h1>{t('title')}</h1>
        <p className="home-sub">{t('subtitle')}</p>
        <SearchButton />
        {tools.length > 0 && (
          <div className="home-tools">
            <h2>{tHome('toolsTitle')}</h2>
            <ul>
              {tools.map(([key, href]) => (
                <li key={key}>
                  <Link href={href}>
                    <strong>{tTools(`${key}.name` as any)}</strong>
                    <small>{tTools(`${key}.desc` as any)}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <TopicGuides locale={locale} topic={topic} />
      </div>
    </div>
  )
}
