import type { Metadata } from 'next'
import TopicHub, { topicMetadata } from '@/components/topics/TopicHub'
import type { AppLocale } from '@/i18n/routing'

type Props = { params: Promise<{ locale: AppLocale }> }

export const revalidate = 86400

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return topicMetadata((await params).locale, 'banking')
}

export default async function BankingPage({ params }: Props) {
  return <TopicHub locale={(await params).locale} topic="banking" />
}
