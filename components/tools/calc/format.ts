import { toolIntl } from '@/lib/toolStrings'

/** Euro amounts, numbers and dates in the reader's language. */
export function formats(locale: string) {
  const l = toolIntl(locale)
  const eur = new Intl.NumberFormat(l, { style: 'currency', currency: 'EUR' })
  const eur0 = new Intl.NumberFormat(l, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
  const date = new Intl.DateTimeFormat(l, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC', calendar: 'gregory' })
  return {
    eur: (n: number) => eur.format(n),
    eur0: (n: number) => eur0.format(n),
    n: (n: number, digits = 2) => new Intl.NumberFormat(l, { maximumFractionDigits: digits }).format(n),
    date: (d: Date) => date.format(d),
  }
}
