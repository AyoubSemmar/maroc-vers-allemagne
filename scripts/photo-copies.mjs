// Makes and uploads the small WebP copies of one article photo.
import sharp from 'sharp'

export async function photoCopies(bucket, name, buf) {
  const out = []
  for (const w of [480, 800, 1200]) {
    const webp = await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: 70 }).toBuffer()
    const { error } = await bucket.upload(`w/${name}-${w}.webp`, webp, { contentType: 'image/webp', cacheControl: '31536000', upsert: true })
    if (error) throw new Error(`upload ${w}: ${error.message}`)
    out.push([w, webp.length])
  }
  return out
}
