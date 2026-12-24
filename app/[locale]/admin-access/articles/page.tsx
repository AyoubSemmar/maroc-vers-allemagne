// Admin: article management — AI generator (title-driven, dedup-checked) +
// manual add form + article list. Listings live on their own page now.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { getTranslations } from 'next-intl/server'
import { createClient } from '@supabase/supabase-js'
import { Link } from '@/i18n/navigation'
import type { AppLocale } from '@/i18n/routing'
import { addArticle, deleteArticle } from '../actions.js'
import ImageUploader from '@/components/ImageUploader'
import FAQEditor from '@/components/FAQEditor'
import AdminAiArticleGenerator from '@/components/AdminAiArticleGenerator'
import ConfirmButton from '@/components/admin/ConfirmButton'
import { ARTICLE_CATEGORIES, categoryName } from '@/lib/admin/article-categories'

const PER_PAGE = 50

export const dynamic = 'force-dynamic'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
)


export default async function AdminArticlesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: AppLocale }>
  searchParams: Promise<{ err?: string; ok?: string; q?: string; category?: string; page?: string }>
}) {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const { locale } = await params
  const { err, ok, q = '', category = '', page: rawPage } = await searchParams
  const page = Math.max(1, Math.floor(Number(rawPage)) || 1)
  const search = q.trim().slice(0, 100)
  const t = await getTranslations({ locale, namespace: 'admin' })

  // Light columns and one page at a time. Loading every article with its
  // translations took the database down on 2026-12-22.
  let query = supabase.from('articles').select('id,title,category,date,image_url', { count: 'exact' })
  if (/^\d+$/.test(search)) query = query.eq('id', Number(search))
  else if (search) query = query.ilike('title', `%${search.replace(/[%_\\]/g, '\\$&')}%`)
  if (category) query = query.eq('category', category)
  const { data: articles, count, error } = await query
    .order('date', { ascending: false }).order('id', { ascending: false })
    .range((page - 1) * PER_PAGE, page * PER_PAGE - 1)
  const total = count ?? 0
  const pageHref = (p: number) => ({ pathname: '/admin-access/articles', query: { ...(search && { q: search }), ...(category && { category }), page: String(p) } })

  return (
    <>
      <header className="adm-page-head">
        <div>
          <h1 className="adm-page-title">Articles</h1>
          <p className="adm-page-sub">Find, edit and delete articles. To write a new one, use the generator (paid AI) or the form below the list.</p>
        </div>
      </header>

      {err && (
        <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#7f1d1d', borderRadius: 12, padding: '12px 16px', marginTop: 16, fontSize: 14, fontFamily: 'monospace' }}>
          <strong>⚠ Publish failed</strong>
          <div style={{ marginTop: 6 }}>{err}</div>
        </div>
      )}
      {ok && (
        <div style={{ background: '#dcfce7', border: '1px solid #86efac', color: '#14532d', borderRadius: 12, padding: '12px 16px', marginTop: 16, fontSize: 14 }}>
          <strong>✓ Saved</strong>
          <div style={{ marginTop: 6 }}>Scroll down to see it in the list.</div>
        </div>
      )}

      <section className="adm-card adm-card--flush" style={{ marginBottom: 16 }}>
        <form className="adm-filters">
          <input type="search" name="q" className="adm-input" defaultValue={search} placeholder="Search by number or Arabic title" aria-label="Search articles" dir="auto" />
          <select name="category" className="adm-select" defaultValue={category} aria-label="Category">
            <option value="">All categories</option>
            {ARTICLE_CATEGORIES.map(c => <option key={c} value={c}>{categoryName(c)}</option>)}
          </select>
          <button type="submit" className="adm-btn adm-btn--small">Search</button>
        </form>
        {error && <p className="adm-empty" style={{ padding: 20 }}>Articles could not be loaded: {error.message}</p>}
        {!error && articles?.length === 0 && <p className="adm-empty" style={{ padding: 20 }}>No article matches.</p>}
        <div className="adm-scroll">
          <table className="adm-table">
            <thead><tr><th>No.</th><th>Title</th><th>Category</th><th>Date</th><th /></tr></thead>
            <tbody>
              {articles?.map((a) => (
                <tr key={a.id}>
                  <td className="num">{a.id}</td>
                  <td dir="auto">{a.title}</td>
                  <td>{categoryName(a.category || '–')}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{a.date}</td>
                  <td className="num">
                    <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                      <a href={`/en/articles/${a.id}`} target="_blank" rel="noreferrer" className="adm-link">View</a>
                      <Link href={`/admin-access/edit/${a.id}`} prefetch={false} className="adm-link">Edit</Link>
                      <form action={deleteArticle}>
                        <input type="hidden" name="id" value={a.id} />
                        <ConfirmButton message={`Delete article ${a.id} in all languages? This cannot be undone.`}>Delete</ConfirmButton>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="adm-pager">
          <span>{total} {total === 1 ? 'article' : 'articles'}{total > PER_PAGE && `, page ${page} of ${Math.ceil(total / PER_PAGE)}`}</span>
          <div>
            {page > 1 && <Link href={pageHref(page - 1)} className="adm-btn adm-btn--ghost adm-btn--small">Previous</Link>}
            {page * PER_PAGE < total && <Link href={pageHref(page + 1)} className="adm-btn adm-btn--ghost adm-btn--small">Next</Link>}
          </div>
        </div>
      </section>

      <AdminAiArticleGenerator />

      <div className="adm-grid-2">
        {/* Add article form */}
        <section className="adm-card">
          <div className="adm-card-head">
            <h3 className="adm-card-title">{t('addArticleHeading') ?? 'New article'}</h3>
          </div>
          <form action={addArticle} encType="multipart/form-data" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input name="title"   className="adm-input"    placeholder={t('titlePh')   ?? 'Title'}    required />
            <input name="summary" className="adm-input"    placeholder={t('summaryPh') ?? 'Summary'}  required />
            <textarea name="content" className="adm-textarea" placeholder={t('contentPh') ?? 'Content'} rows={6} required />
            <div className="adm-row">
              <select name="category" className="adm-select" required>
                <option value="">{t('selectCategory') ?? 'Category…'}</option>
                {ARTICLE_CATEGORIES.map(c => <option key={c} value={c}>{categoryName(c)}</option>)}
              </select>
              <input name="date" type="date" className="adm-input" required />
            </div>
            <div>
              <label className="adm-label">{t('imageLabel') ?? 'Cover image'}</label>
              <input name="image" type="file" accept="image/*" className="adm-input" />
            </div>
            <FAQEditor />
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--adm-ink-soft)' }}>
              <input type="checkbox" name="featured" value="true" />
              <span>{t('featured') ?? 'Featured'}</span>
            </label>
            <button type="submit" className="adm-btn">{t('publishArticle') ?? 'Publish'}</button>
          </form>
          <div style={{ marginTop: 16 }}>
            <ImageUploader />
          </div>
        </section>

      </div>
    </>
  )
}
