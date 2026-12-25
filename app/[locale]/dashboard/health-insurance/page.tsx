// Renders the InsuranceChooser tool inside the dashboard shell.
// Re-uses the same client component as /tools/health-insurance-germany.
import type { AppLocale } from "@/i18n/routing"
import Tool3Seo from '@/components/seo/Tool3Seo'
import InsuranceChooser from "../../tools/health-insurance-germany/InsuranceChooser"
import ToolTexts from '@/components/tools/ToolTexts'
import { SEO } from "../../tools/health-insurance-germany/page"

type Props = { params: Promise<{ locale: AppLocale }> }

export default async function DashboardInsuranceChooserPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="health-insurance-germany"><InsuranceChooser locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
    </>
  )
}
