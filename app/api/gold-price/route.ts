import { NextResponse } from 'next/server'
import { metalPrices } from '@/lib/goldPrice'

export async function GET() {
  const prices = await metalPrices()
  if (!prices) return NextResponse.json({ error: 'unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  return NextResponse.json(prices, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=600' } })
}
