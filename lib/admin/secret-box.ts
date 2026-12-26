import crypto from 'crypto'

/** The key never sits in the database, so a copy of the database alone does
 *  not reveal the passwords. If the environment key ever changes, saved
 *  passwords can no longer be read and must be typed in again. */
function key(): Buffer {
  const base = process.env.AFFILIATE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!base) throw new Error('No encryption key configured')
  return Buffer.from(crypto.hkdfSync('sha256', base, 'gogermany', 'affiliate-passwords-v1', 32))
}

/** AES-256-GCM, tied to the row it was saved in. */
export function seal(text: string, rowId: string): string {
  const iv = crypto.randomBytes(12)
  const c = crypto.createCipheriv('aes-256-gcm', key(), iv)
  c.setAAD(Buffer.from(rowId))
  const body = Buffer.concat([c.update(text, 'utf8'), c.final()])
  return ['v1', iv, c.getAuthTag(), body].map((p) => (typeof p === 'string' ? p : p.toString('base64'))).join(':')
}

/** The password, or null when it cannot be read (changed key or damaged text). */
export function open(sealed: string, rowId: string): string | null {
  try {
    const [version, iv, tag, body] = sealed.split(':')
    if (version !== 'v1') return null
    const d = crypto.createDecipheriv('aes-256-gcm', key(), Buffer.from(iv, 'base64'), { authTagLength: 16 })
    d.setAAD(Buffer.from(rowId))
    d.setAuthTag(Buffer.from(tag, 'base64'))
    return Buffer.concat([d.update(Buffer.from(body, 'base64')), d.final()]).toString('utf8')
  } catch {
    return null
  }
}
