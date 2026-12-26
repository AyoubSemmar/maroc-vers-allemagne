/** Arabic, Persian and Urdu pages: phone numbers ("030 60 28 00 28") and German
 *  addresses ("12345 Musterstadt") are shown in reverse order inside
 *  right-to-left text. An invisible left-to-right mark in front keeps them as
 *  written. Code blocks and link addresses stay untouched. */
const LRM = '\u200E'
const RUN = /(?<![\p{L}\d€$₹/=:._-])(?=\+\d{2}[\d /()-]+\d|0\d{2,4}[ /-]\d[\d /-]+|\d{5} \p{Lu}\p{Script=Latin})/gu

export function ltrRuns(text: string, locale: string): string {
  if (!text || !['ar', 'fa', 'ur'].includes(locale)) return text
  return text.split(/(```[\s\S]*?```|\]\([^)]*\))/).map((part, i) => (i % 2 ? part : part.replace(RUN, LRM))).join('')
}
