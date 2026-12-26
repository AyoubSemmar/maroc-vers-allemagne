'use client'
import { pick3, type L3 } from '@/lib/toolStrings'
import type { YearRow } from '@/lib/calc/money'
import { formats } from './format'

// These texts belong to every tool that shows the table.
const S = {
  show: { en: 'Show the table year by year' } as L3,
  year: { en: 'Year' } as L3,
  paid: { en: 'Paid in so far' } as L3,
  end: { en: 'Balance' } as L3,
}
export default function YearTable({ locale, rows, growth }: { locale: string; rows: YearRow[]; growth: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  return (
    <details className="mt-4 rounded-2xl border border-gray-200 bg-white">
      <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-green-700">{t(S.show)}</summary>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-800">
          <thead className="bg-gray-50"><tr>{[t(S.year), t(S.paid), growth, t(S.end)].map((h) => <th key={h} scope="col" className="text-start font-semibold px-4 py-2">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.year} className="border-t border-gray-100"><td className="px-4 py-2">{r.year}</td>{[r.paid, r.interest, r.end].map((n, i) => <td key={i} className="px-4 py-2 whitespace-nowrap"><span dir="ltr">{f.eur0(n)}</span></td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>
  )
}
