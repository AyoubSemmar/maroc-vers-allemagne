/**
 * Phone-size article photos.
 *
 * The originals in the `article-images` bucket are about 200 KB each. For every
 * file called pexels-<id>-<rand>.jpg there are three small WebP copies in the
 * folder w/ (made by scripts/article-photo-sizes.mjs, and by
 * scripts/pexels-image.mjs for new articles). Photos on images.pexels.com are
 * resized by Pexels through the address. Anything else, such as an admin
 * upload, has no copies and keeps its original.
 */
export const PHOTO_WIDTHS = [480, 800, 1200] as const

/** `sizes` values: how wide the photo is shown, so the browser picks a file. */
export const PHOTO_SIZES = {
  // Hero is a 288px high crop. 266px on phones makes a 3x screen take 800.
  hero: '(max-width: 640px) 266px, 800px',
  card: '(max-width: 560px) 266px, (max-width: 900px) 45vw, 400px',
  thumb: '144px',
} as const

const BUCKET_PHOTO = /^(https:\/\/[^/]+\/storage\/v1\/object\/public\/article-images\/)(pexels-\d+-[a-z0-9]+)\.jpg$/
const PEXELS_PHOTO = /^https:\/\/images\.pexels\.com\/photos\/[^?]+/

export function articlePhoto(url: string, kind: keyof typeof PHOTO_SIZES) {
  let at: ((w: number) => string) | null = null
  const own = url.match(BUCKET_PHOTO)
  const pexels = url.match(PEXELS_PHOTO)
  if (own) at = (w) => `${own[1]}w/${own[2]}-${w}.webp`
  else if (pexels) at = (w) => `${pexels[0]}?auto=compress&cs=tinysrgb&w=${w}`
  if (!at) return { src: url }
  const make = at
  return {
    src: make(800),
    srcSet: PHOTO_WIDTHS.map((w) => `${make(w)} ${w}w`).join(', '),
    sizes: PHOTO_SIZES[kind],
  }
}
