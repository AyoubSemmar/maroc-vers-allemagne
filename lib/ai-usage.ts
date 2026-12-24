/**
 * Every AI call on the site goes through here so the admin panel can show real
 * usage and cost. Only numbers are stored, never prompts or answers.
 * Logging runs after the response and can never break a student's request.
 */
import type Anthropic from '@anthropic-ai/sdk'
import { after } from 'next/server'
import { createClient } from '@supabase/supabase-js'

/** USD per million tokens. Source: platform.claude.com pricing, 2026-12-24.
 *  Add a row when a route switches model; unknown models log a cost of 0. */
const TOKEN_PRICES: Record<string, { in: number; out: number; read: number; write: number }> = {
  'claude-sonnet-5':   { in: 2, out: 10, read: 0.2, write: 2.5 },
  'claude-sonnet-5-6': { in: 2, out: 10, read: 0.1, write: 2.5 },
  'claude-sonnet-4-5': { in: 3, out: 15, read: 0.3, write: 3.75 },
  'claude-haiku-4-5':  { in: 1, out: 5,  read: 0.1, write: 1.25 },
}

/** USD per image. Replicate shows no price on the public model page, so these
 *  come from price comparison sites: treat them as close estimates. */
export const IMAGE_PRICES: Record<string, number> = {
  'google/nano-banana': 0.039,
  'black-forest-labs/flux-schnell': 0.003,
}

export type AiFeature =
  | 'cv' | 'letter' | 'photo' | 'reading' | 'writing' | 'homework'
  | 'admin_article' | 'admin_image' | 'admin_lesson' | 'admin_social' | 'admin_translate' | 'admin_exercise'

type Who = { feature: AiFeature; userId?: string | null }

type Row = {
  user_id: string | null; feature: string; provider: string; model: string
  input_tokens?: number; output_tokens?: number; cache_read_tokens?: number; cache_write_tokens?: number
  images?: number; cost_usd: number; ok: boolean; error?: string | null; duration_ms: number
}

function save(row: Row) {
  const insert = async () => {
    try {
      const sb = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        { auth: { persistSession: false, autoRefreshToken: false } },
      )
      const { error } = await sb.from('ai_usage_log').insert(row)
      if (error) console.error('[ai-usage] not logged:', error.message)
    } catch (e) {
      console.error('[ai-usage] not logged:', e instanceof Error ? e.message : e)
    }
  }
  try { after(insert) } catch { void insert() }
}

const shortError = (e: unknown) => (e instanceof Error ? e.message : String(e)).slice(0, 300)

/** client.messages.create, plus one line in the usage log. */
export async function trackedMessage(
  client: Anthropic,
  params: Anthropic.MessageCreateParamsNonStreaming,
  who: Who,
): Promise<Anthropic.Message> {
  const started = Date.now()
  const base = { user_id: who.userId ?? null, feature: who.feature, provider: 'anthropic', model: String(params.model) }
  try {
    const resp = await client.messages.create(params)
    const u = resp.usage
    const p = TOKEN_PRICES[base.model]
    const read = u.cache_read_input_tokens ?? 0
    const write = u.cache_creation_input_tokens ?? 0
    save({
      ...base,
      input_tokens: u.input_tokens, output_tokens: u.output_tokens,
      cache_read_tokens: read, cache_write_tokens: write,
      cost_usd: p ? (u.input_tokens * p.in + u.output_tokens * p.out + read * p.read + write * p.write) / 1e6 : 0,
      ok: true, duration_ms: Date.now() - started,
    })
    return resp
  } catch (e) {
    save({ ...base, cost_usd: 0, ok: false, error: shortError(e), duration_ms: Date.now() - started })
    throw e
  }
}

/** One line for a finished (or failed) image prediction. Failed ones are free. */
export function logImageCall(who: Who & { model: string; ok: boolean; startedAt: number; error?: unknown }) {
  save({
    user_id: who.userId ?? null, feature: who.feature, provider: 'replicate', model: who.model,
    images: who.ok ? 1 : 0, cost_usd: who.ok ? IMAGE_PRICES[who.model] ?? 0 : 0,
    ok: who.ok, error: who.ok ? null : shortError(who.error ?? 'failed'), duration_ms: Date.now() - who.startedAt,
  })
}
