import { toolTexts } from '@/lib/toolTexts'
import ToolTextsClient from './ToolTextsClient'

/** Gives the tool inside it the translations of the reader's language. */
export default function ToolTexts({ locale, tool, children }: { locale: string; tool: string; children: React.ReactNode }) {
  const texts = toolTexts(locale, tool)
  return texts ? <ToolTextsClient locale={locale} texts={texts}>{children}</ToolTextsClient> : children
}
