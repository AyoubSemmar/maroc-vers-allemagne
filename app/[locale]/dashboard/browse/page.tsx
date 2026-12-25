// The Ausbildung offer finder inside the dashboard shell, without the
// marketing header of /ausbildung-jobs.
import { getTranslations } from 'next-intl/server'
import OfferFinder from '../../ausbildung-jobs/OfferFinder'
import type { AppLocale } from '@/i18n/routing'
import { dirFor } from '@/i18n/routing'

export default async function DashboardBrowsePage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'ausbJobs.board' })

  return (
    <div className="max-w-3xl mx-auto px-4 py-8" dir={dirFor(locale)}>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">{t('title')}</h1>
      <p className="text-sm text-gray-500 mb-6">{t('badgeOfficial')}</p>
      <OfferFinder locale={locale} />
    </div>
  )
}
