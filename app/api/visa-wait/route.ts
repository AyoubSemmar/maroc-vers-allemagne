import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { toReport } from '@/lib/visaWaits'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Takes one waiting-time report. Stores weeks and list values only; the IP
// address stays in memory for a day to stop one person from sending many.
const sbAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false, autoRefreshToken: false } },
)
const PER_IP = 3, PER_DAY = 300, DAY = 86_400_000
const seen = new Map<string, { n: number; until: number }>()

export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => null)
  if (!b || typeof b !== 'object') return NextResponse.json({ error: 'invalid' }, { status: 400 })
  // Hidden field that only robots fill in: say thank you and store nothing.
  if (b.website) return NextResponse.json({ ok: true })
  const report = toReport(b as Record<string, unknown>)
  if (!report) return NextResponse.json({ error: 'invalid' }, { status: 400 })

  const now = Date.now(), ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  for (const [k, v] of seen) if (v.until < now) seen.delete(k)
  const mine = seen.get(ip) ?? { n: 0, until: now + DAY }
  if (mine.n >= PER_IP) return NextResponse.json({ error: 'limit' }, { status: 429 })

  const { count } = await sbAdmin.from('visa_wait_reports').select('id', { count: 'exact', head: true }).gte('created_at', new Date(now - DAY).toISOString())
  if ((count ?? 0) >= PER_DAY) return NextResponse.json({ error: 'limit' }, { status: 429 })
  const { error } = await sbAdmin.from('visa_wait_reports').insert(report)
  if (error) {
    console.error('[visa-wait]', error.message)
    return NextResponse.json({ error: 'failed' }, { status: 503 })
  }
  seen.set(ip, { ...mine, n: mine.n + 1 })
  return NextResponse.json({ ok: true })
}
