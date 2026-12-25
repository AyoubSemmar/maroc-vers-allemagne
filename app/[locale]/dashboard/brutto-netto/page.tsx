// Renders the BruttoNetto tool inside the dashboard shell.
// Re-uses the same client component as /tools/brutto-netto-rechner.
import type { AppLocale } from "@/i18n/routing"
import BruttoNetto from "../../tools/brutto-netto-rechner/BruttoNetto"
import ToolTexts from '@/components/tools/ToolTexts'
import Tool3Seo from "@/components/seo/Tool3Seo"
import { SEO } from "../../tools/brutto-netto-rechner/page"

type Props = { params: Promise<{ locale: AppLocale }> }

export default async function DashboardBruttoNettoPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="brutto-netto-rechner"><BruttoNetto locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
    </>
  )
}
