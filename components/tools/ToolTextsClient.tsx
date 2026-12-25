'use client'

import { addToolTexts } from '@/lib/toolStrings'

// Runs before the children render, on the server and in the browser, so their
// first pick3 call already finds the translation.
export default function ToolTextsClient({ locale, texts, children }: { locale: string; texts: Record<string, string>; children: React.ReactNode }) {
  addToolTexts(locale, texts)
  return children
}
