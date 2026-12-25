'use server'

import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { revalidateLocalized, revalidateArticleLists } from '@/lib/revalidateLocalized'
import { createClient } from '@supabase/supabase-js'
import { adminSignedToken, requireAdminOrRedirect } from '@/lib/admin-gate'

// Anon-key client. Used only for Supabase Storage uploads where the
// bucket policy already controls access — reading the resulting public
// URL doesn't need elevated rights.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

// Service-role client. Bypasses RLS, so it can write to articles,
// ausbildung_jobs, universities, listings, etc. — all of which now
// have RLS enabled with read-only public policies (see migration
// 2026-04-28_lock_down_articles_jobs_unis.sql). Every write action in
// this file MUST go through this client and MUST be preceded by a
// requireAdmin() cookie check, since the service-role key bypasses
// every database-level guard.
function adminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } },
  )
}

// Slows down password guessing: 5 wrong tries per IP, then a 15-minute wait.
// Held in memory, so each server instance counts on its own. It is a brake,
// not a replacement for a long password.
const MAX_FAILS = 5
const FAIL_WINDOW_MS = 15 * 60 * 1000
const failedLogins = new Map()

export async function login(formData) {
  const h = await headers()
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const now = Date.now()
  for (const [key, entry] of failedLogins) {
    if (entry.until <= now) failedLogins.delete(key)
  }
  const fails = failedLogins.get(ip)
  if (fails && fails.count >= MAX_FAILS) redirect('/admin-access?login=wait')

  const password = formData.get('password')
  const ok = !!process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD
  if (!ok) {
    failedLogins.set(ip, { count: (fails?.count ?? 0) + 1, until: now + FAIL_WINDOW_MS })
    await new Promise((r) => setTimeout(r, 1000))
    redirect('/admin-access?login=wrong')
  }
  failedLogins.delete(ip)
  const cookieStore = await cookies()
  // The cookie value is now an HMAC-SHA256 token signed with the
  // server-side ADMIN_TOKEN_SECRET (falling back to ADMIN_PASSWORD).
  // The previous value was the literal string 'true', which any
  // attacker could set client-side — anyone who knew the cookie name
  // and the obscure /admin-access URL could walk in. The signed token
  // can't be forged without knowing the server secret.
  //
  // httpOnly: not readable by JS (anti-XSS).
  // secure: only sent over HTTPS.
  // sameSite: 'strict' — admin actions never need to be triggered by
  //           cross-site links.
  // maxAge: 4h.
  const token = adminSignedToken()
  if (token) {
    cookieStore.set('admin_auth', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 4,
    })
  }
  redirect('/admin-access')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('admin_auth')
  redirect('/admin-access')
}

async function uploadImage(imageFile, bucket = 'article-images') {
  if (!imageFile || typeof imageFile === 'string' || imageFile.size === 0) return null
  // Sanitize filename — spaces / non-ascii break Supabase storage keys
  const safeName = imageFile.name
    .normalize('NFKD')
    .replace(/[^\w.\-]+/g, '-')
    .replace(/-+/g, '-')
  const filename = `${Date.now()}-${safeName}`
  const arrayBuffer = await imageFile.arrayBuffer()
  const buffer = new Uint8Array(arrayBuffer)
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filename, buffer, { contentType: imageFile.type })
  if (error) {
    console.error('uploadImage failed:', error)
    return null
  }
  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(data.path)
  return urlData.publicUrl
}

/** Verify the signed admin cookie or redirect to the login page.
 *  Uses the same HMAC validation as every API route via lib/admin-gate. */
async function requireAdmin() {
  await requireAdminOrRedirect('/admin-access')
}

export async function addArticle(formData) {
  await requireAdmin()
  const title = formData.get('title')
  const summary = formData.get('summary')
  const content = formData.get('content')
  const category = formData.get('category')
  const date = formData.get('date')
  const imageFile = formData.get('image')
  const faqsRaw = formData.get('faqs')
  const faqs = faqsRaw ? JSON.parse(faqsRaw) : []
  const featured = formData.get('featured') === 'true'

  const image_url = await uploadImage(imageFile)

  const { error: insertErr } = await adminClient()
    .from('articles')
    .insert([{ title, summary, content, category, date, image_url, faqs, featured }])
  if (insertErr) {
    console.error('createArticle failed:', insertErr)
    throw new Error(`فشل إنشاء المقال: ${insertErr.message}`)
  }
  revalidateArticleLists()
  redirect('/admin-access/articles')
}

export async function updateArticle(formData) {
  await requireAdmin()
  const id = formData.get('id')
  const title = formData.get('title')
  const summary = formData.get('summary')
  const content = formData.get('content')
  const category = formData.get('category')
  const date = formData.get('date')
  const imageFile = formData.get('image')
  const faqsRaw = formData.get('faqs')
  const faqs = faqsRaw ? JSON.parse(faqsRaw) : []
  const featured = formData.get('featured') === 'true'

  const updates = { title, summary, content, category, date, faqs, featured }

  const newImageUrl = await uploadImage(imageFile)
  if (newImageUrl) updates.image_url = newImageUrl

  const { error } = await adminClient().from('articles').update(updates).eq('id', id)
  if (error) {
    console.error('updateArticle failed:', error)
    throw new Error(`فشل تحديث المقال: ${error.message}`)
  }
  revalidateLocalized(`/articles/${id}`)
  revalidateArticleLists()
  revalidatePath('/admin-access')
  redirect('/admin-access/articles')
}

export async function deleteArticle(formData) {
  await requireAdmin()
  const id = formData.get('id')
  const { error } = await adminClient().from('articles').delete().eq('id', id)
  if (error) {
    console.error('deleteArticle failed:', error)
    throw new Error(`فشل حذف المقال: ${error.message}`)
  }
  revalidateLocalized(`/articles/${id}`)
  revalidateArticleLists()
  redirect('/admin-access/articles')
}

export async function deleteListing(formData) {
  await requireAdmin()

  const id = formData.get('id')
  // service_role bypasses RLS so we can delete any user's listing.
  const { error } = await adminClient().from('listings').delete().eq('id', id)
  if (error) {
    console.error('deleteListing failed:', error)
    throw new Error(`فشل حذف الإعلان: ${error.message}`)
  }
  revalidatePath('/admin-access')
  revalidatePath('/admin-access/listings')
  redirect('/admin-access/listings')
}

/**
 * Add an apartment listing from the admin panel. Unlike the public
 * /listings/new flow (which uses the user's profile.whatsapp), the
 * admin form lets you type any WhatsApp number — useful when posting
 * on behalf of a third party.
 *
 * Service role bypasses RLS; user_id is set to ADMIN_LISTING_USER_ID
 * env var or null. Images are uploaded to the article-images bucket.
 */
export async function addListing(formData) {
  await requireAdmin()

  // Outer try/catch surfaces ANY pre-insert error (uploadImage throw,
  // adminClient init failure, formData parsing, env var missing, etc.)
  // to the page banner instead of letting it hit the generic Next.js
  // error boundary ("Something went wrong"), which hides the cause.
  // We re-throw NEXT_REDIRECT digests so legitimate redirect() calls
  // (success path, validation failures) keep working.
  try {
    const db = adminClient()

    const title       = (formData.get('title')       || '').toString().trim()
    const description = (formData.get('description') || '').toString().trim()
    const city        = (formData.get('city')        || '').toString().trim()
    const type        = (formData.get('type')        || 'شقة').toString().trim()
    const priceRaw    = (formData.get('price')       || '').toString().trim()
    const whatsappRaw = (formData.get('whatsapp')    || '').toString().trim()
    // Anmeldung is a tri-state in storage (true / false / null = unknown)
    // but the form is a tri-state radio with explicit yes/no/skip options
    // so admin / power users can leave it blank if they don't know.
    const anmeldungRaw = (formData.get('with_anmeldung') || '').toString().trim()
    const with_anmeldung =
      anmeldungRaw === 'true'  ? true  :
      anmeldungRaw === 'false' ? false :
                                 null
    // Gender preference — male/female/any (null = unspecified). Validated
    // here AND at the DB layer (check constraint in the migration).
    const genderRaw = (formData.get('gender_target') || '').toString().trim()
    const gender_target =
      genderRaw === 'male' || genderRaw === 'female' || genderRaw === 'any'
        ? genderRaw
        : null

    if (!title || !description || !city || !whatsappRaw) {
      redirect('/admin-access/listings?err=missing')
    }

    // Normalise WhatsApp: strip everything except digits + leading +.
    const whatsapp = whatsappRaw.replace(/[^\d+]/g, '')

    // Upload images (multiple supported).
    const imageUrls = []
    const files = formData.getAll('images').filter((f) => f && typeof f !== 'string' && f.size > 0)
    for (const file of files) {
      const url = await uploadImage(file)
      if (url) imageUrls.push(url)
    }

    const adminUserId = process.env.ADMIN_LISTING_USER_ID || null

    // Build the row and only include the new columns if they have a value.
    // Defensive: if the SQL migration for with_anmeldung or gender_target
    // hasn't been run yet in this Supabase project, sending those keys
    // makes Postgres reject the whole INSERT with "column does not exist".
    // Skipping null values lets the action keep working on a DB that's
    // a migration behind, while still saving the value when set.
    const row = {
      user_id: adminUserId,
      title,
      description,
      city,
      type,
      price: priceRaw ? Number(priceRaw) : null,
      whatsapp,
      image_url: imageUrls[0] || '',
      images: imageUrls,
      available: true,
      expires_at: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(), // 60 days
    }
    if (with_anmeldung !== null) row.with_anmeldung = with_anmeldung
    if (gender_target  !== null) row.gender_target  = gender_target

    const { error } = await db.from('listings').insert([row])
    if (error) {
      console.error('[admin/addListing] insert failed:', error)
      // Throwing hits the error boundary (generic "Something went wrong"
      // page) and hides the actual reason. Redirect with the message
      // in a query param so the form page can render it as a banner.
      const msg = `${error.message}${error.details ? ' — ' + error.details : ''}${error.hint ? ' (hint: ' + error.hint + ')' : ''}`
      redirect('/admin-access/listings?err=' + encodeURIComponent(msg))
    }

    revalidatePath('/admin-access/listings')
    revalidatePath('/listings')
    redirect('/admin-access/listings?ok=listing')
  } catch (e) {
    // Next.js redirect() throws a special error with digest starting
    // with NEXT_REDIRECT — those are control flow, not failures, so we
    // re-throw to let the framework handle them.
    if (e?.digest?.startsWith?.('NEXT_REDIRECT')) throw e
    console.error('[admin/addListing] uncaught:', e)
    const msg = e?.message || (typeof e === 'string' ? e : JSON.stringify(e))
    redirect('/admin-access/listings?err=' + encodeURIComponent(msg))
  }
}

// ─────────────────────────────────────────────────────────────────
// Universities CRUD (admin panel)
//
// `id` on the universities table is a slug (text PK). For manual entries
// we derive the slug from name_de — same shape used by the import script.
// Logos go to the `university-logos` storage bucket; if the bucket is
// missing we fall back to article-images so the upload always succeeds.
// ─────────────────────────────────────────────────────────────────

function slugify(s) {
  return (s || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

async function uploadLogo(file) {
  // Try the dedicated bucket first — fall back to article-images so admins
  // never get a silent failure if the bucket hasn't been created yet.
  const url = await uploadImage(file, 'university-logos')
  if (url) return url
  return uploadImage(file, 'article-images')
}

function uniFromForm(formData) {
  const get = (k) => (formData.get(k) || '').toString().trim()
  const num = (k) => {
    const v = get(k)
    return v ? Number(v) : null
  }
  return {
    name_de: get('name_de'),
    name_en: get('name_en') || null,
    name_ar: get('name_ar') || null,
    name_fr: get('name_fr') || null,
    city: get('city') || null,
    state: get('state') || null,
    type: get('type') || null,
    is_public: formData.get('is_public') === 'true',
    founded: num('founded'),
    student_count: num('student_count'),
    website: get('website') || null,
    lat: num('lat'),
    lng: num('lng'),
    description_de: get('description_de') || null,
    description_en: get('description_en') || null,
    description_ar: get('description_ar') || null,
    description_fr: get('description_fr') || null,
  }
}

export async function addUniversity(formData) {
  await requireAdmin()
  const row = uniFromForm(formData)
  if (!row.name_de) redirect('/admin-access/unis?err=missing_name')

  // Stable slug; if a collision exists, suffix with a short timestamp.
  let id = slugify(row.name_de)
  if (!id) id = `uni-${Date.now()}`
  const db = adminClient()
  const { data: existing } = await db
    .from('universities').select('id').eq('id', id).maybeSingle()
  if (existing) id = `${id}-${Date.now().toString(36).slice(-4)}`

  const logoFile = formData.get('logo')
  const logo_url = await uploadLogo(logoFile)

  const { error } = await db.from('universities').insert([{ id, ...row, logo_url }])
  if (error) {
    console.error('addUniversity failed:', error)
    throw new Error(`فشل إضافة الجامعة: ${error.message}`)
  }
  revalidatePath('/admin-access/unis')
  revalidateLocalized('/universities', '/dashboard/universities')
  redirect('/admin-access/unis')
}

export async function updateUniversity(formData) {
  await requireAdmin()
  const id = (formData.get('id') || '').toString()
  if (!id) redirect('/admin-access/unis')
  const updates = uniFromForm(formData)

  const logoFile = formData.get('logo')
  const newLogo = await uploadLogo(logoFile)
  if (newLogo) updates.logo_url = newLogo

  const { error } = await adminClient().from('universities').update(updates).eq('id', id)
  if (error) {
    console.error('updateUniversity failed:', error)
    throw new Error(`فشل تحديث الجامعة: ${error.message}`)
  }
  revalidatePath('/admin-access/unis')
  revalidateLocalized(`/universities/${id}`)
  revalidateLocalized('/universities', '/dashboard/universities')
  redirect('/admin-access/unis')
}

export async function deleteUniversity(formData) {
  await requireAdmin()
  const id = (formData.get('id') || '').toString()
  if (!id) redirect('/admin-access/unis')
  const { error } = await adminClient().from('universities').delete().eq('id', id)
  if (error) {
    console.error('deleteUniversity failed:', error)
    throw new Error(`فشل حذف الجامعة: ${error.message}`)
  }
  revalidatePath('/admin-access/unis')
  revalidateLocalized(`/universities/${id}`, '/universities', '/dashboard/universities')
  redirect('/admin-access/unis')
}

// ─────────────────────────────────────────────────────────────────
// Ausbildung jobs CRUD (admin panel)
//
// Manual entries get an external_id of the form `manual-<ts>-<rand>`
// so the unique-constraint scraper deduper never collides with them.
// `enrichment_json` is left null — the listing renders fine without it.
// ─────────────────────────────────────────────────────────────────

function jobFromForm(formData) {
  const get = (k) => {
    const v = formData.get(k)
    return v ? v.toString().trim() : ''
  }
  const requireOne = ['apply_url', 'contact_email', 'phone']
  const apply_url     = get('apply_url')     || null
  const contact_email = get('contact_email') || null
  const phone         = get('phone')         || null
  if (!apply_url && !contact_email && !phone) {
    throw new Error(`At least one of ${requireOne.join(' / ')} is required`)
  }
  const publishedRaw = get('published_at')
  return {
    title:          get('title'),
    company:        get('company'),
    location:       get('location') || null,
    description:    get('description') || null,
    category:       get('category'),
    anstellungsart: get('anstellungsart') || null,
    external_url:   get('external_url') || null,
    apply_url,
    contact_email,
    phone,
    published_at:   publishedRaw ? new Date(publishedRaw).toISOString() : null,
  }
}

export async function addJob(formData) {
  await requireAdmin()
  const row = jobFromForm(formData)
  if (!row.title || !row.company || !row.category) {
    redirect('/admin-access/jobs?err=missing')
  }
  const external_id = `manual-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const { error } = await adminClient()
    .from('ausbildung_jobs')
    .insert([{ ...row, external_id }])
  if (error) {
    console.error('addJob failed:', error)
    throw new Error(`فشل إضافة العرض: ${error.message}`)
  }
  revalidatePath('/admin-access/jobs')
  revalidatePath('/ausbildung-jobs')
  revalidatePath('/dashboard/browse')
  redirect('/admin-access/jobs')
}

export async function updateJob(formData) {
  await requireAdmin()
  const id = (formData.get('id') || '').toString()
  if (!id) redirect('/admin-access/jobs')
  const updates = jobFromForm(formData)
  const { error } = await adminClient()
    .from('ausbildung_jobs')
    .update(updates)
    .eq('id', id)
  if (error) {
    console.error('updateJob failed:', error)
    throw new Error(`فشل تحديث العرض: ${error.message}`)
  }
  revalidatePath('/admin-access/jobs')
  revalidatePath('/ausbildung-jobs')
  revalidatePath('/dashboard/browse')
  redirect('/admin-access/jobs')
}

export async function deleteJob(formData) {
  await requireAdmin()
  const id = (formData.get('id') || '').toString()
  if (!id) redirect('/admin-access/jobs')
  const { error } = await adminClient().from('ausbildung_jobs').delete().eq('id', id)
  if (error) {
    console.error('deleteJob failed:', error)
    throw new Error(`فشل حذف العرض: ${error.message}`)
  }
  revalidatePath('/admin-access/jobs')
  revalidatePath('/ausbildung-jobs')
  revalidatePath('/dashboard/browse')
  redirect('/admin-access/jobs')
}

// Takes a reported waiting time out of /tools/visa-waiting-times, or puts it back.
export async function setVisaWaitHidden(formData) {
  await requireAdmin()
  const id = Number(formData.get('id'))
  if (!Number.isInteger(id)) return
  const { error } = await adminClient().from('visa_wait_reports').update({ hidden: formData.get('hidden') === '1' }).eq('id', id)
  if (error) throw new Error(`Could not change the report: ${error.message}`)
  revalidatePath('/admin-access/visa-waits')
  revalidateLocalized('/tools/visa-waiting-times')
}
