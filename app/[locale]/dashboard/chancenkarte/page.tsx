// Renders the ChancenkarteCalculator tool inside the dashboard shell.
// Re-uses the same client component as /tools/chancenkarte-calculator.
import type { AppLocale } from "@/i18n/routing"
import ChancenkarteCalculator from "../../tools/chancenkarte-calculator/ChancenkarteCalculator"
import ToolTexts from '@/components/tools/ToolTexts'
import Tool3Seo from "@/components/seo/Tool3Seo"
import { SEO } from "../../tools/chancenkarte-calculator/page"

type Props = { params: Promise<{ locale: AppLocale }> }

export default async function DashboardChancenkarteCalculatorPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="chancenkarte-calculator"><ChancenkarteCalculator locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
    </>
  )
}
