/**
 * Daily limits per student for the AI features of the German course.
 * Counts today's (UTC) successful calls in ai_usage_log, which every AI call
 * already writes to (lib/ai-usage.ts), so there is no second counter to keep.
 *
 * The exercise pages stop at 2 a day per level in the browser. These limits
 * hold on the server, where clearing the browser does not reset them.
 */
import { createClient } from '@supabase/supabase-js'

const DAILY_LIMITS = { reading: 10, writing: 10, homework: 15 } as const

export async function aiLimitReached(userId: string, feature: keyof typeof DAILY_LIMITS): Promise<boolean> {
  const sb = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  )
  const today = new Date().toISOString().slice(0, 10)
  const { count, error } = await sb
    .from('ai_usage_log')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('feature', feature)
    .eq('ok', true)
    .gte('created_at', `${today}T00:00:00Z`)
  if (error) {
    // A counting problem must not lock learners out of their exercise.
    console.error('[ai-limits]', error.message)
    return false
  }
  return (count ?? 0) >= DAILY_LIMITS[feature]
}

/** The pages translate `code`; `error` is only the fallback. */
export const LIMIT_BODY = { error: 'Daily limit reached. Please come back tomorrow.', code: 'daily_limit' } as const
