// Renders the GradeCalculator tool inside the dashboard shell.
// Re-uses the same client component as /tools/german-grade-calculator.
import type { AppLocale } from "@/i18n/routing"
import GradeCalculator from "../../tools/german-grade-calculator/GradeCalculator"
import ToolTexts from '@/components/tools/ToolTexts'
import Tool3Seo from "@/components/seo/Tool3Seo"
import { SEO } from "../../tools/german-grade-calculator/page"

type Props = { params: Promise<{ locale: AppLocale }> }

export default async function DashboardGradeCalculatorPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="german-grade-calculator"><GradeCalculator locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
    </>
  )
}
