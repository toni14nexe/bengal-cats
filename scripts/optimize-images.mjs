/**
 * Builds every web image from the untouched originals in _izvorne-slike/:
 *   public/images/<name>.webp      – large (max 1600 px wide)
 *   public/images/<name>-800.webp  – small, for phones / thumbnails (srcset)
 *   favicons (from public/favicon.svg), apple/android icons, og image (public/meta.jpg)
 *
 *   npm run images
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const src = new URL('../_izvorne-slike/', import.meta.url)
const pub = new URL('../public/', import.meta.url)
const out = new URL('images/', pub)
await mkdir(out, { recursive: true })

const path = (url, file) => fileURLToPath(new URL(file, url))

const files = (await readdir(src)).filter(f => /\.(png|jpe?g)$/i.test(f))
for (const file of files) {
  const name = file.replace(/\.(png|jpe?g)$/i, '')
  const input = sharp(path(src, file)).rotate()
  await input.clone().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path(out, `${name}.webp`))
  await input.clone().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path(out, `${name}-800.webp`))
  console.log('✓', name)
}

// --- favicons from the round logo on its dark square ----------------------------
const favicon = path(pub, 'favicon.svg')
const square = size => sharp(favicon, { density: 300 }).resize(size, size).png().toBuffer()
for (const [file, size] of Object.entries({
  'favicon-32x32.png': 32,
  'apple-touch-icon.png': 180,
  'android-chrome-192x192.png': 192,
  'android-chrome-512x512.png': 512
})) {
  await writeFile(path(pub, file), await square(size))
}
const icoSizes = [16, 32, 48]
const icoImages = await Promise.all(icoSizes.map(square))
const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(icoSizes.length, 4)
let offset = 6 + 16 * icoSizes.length
const entries = icoImages.map((img, i) => {
  const e = Buffer.alloc(16)
  e.writeUInt8(icoSizes[i], 0)
  e.writeUInt8(icoSizes[i], 1)
  e.writeUInt16LE(1, 4)
  e.writeUInt16LE(32, 6)
  e.writeUInt32LE(img.length, 8)
  e.writeUInt32LE(offset, 12)
  offset += img.length
  return e
})
await writeFile(path(pub, 'favicon.ico'), Buffer.concat([header, ...entries, ...icoImages]))

// --- og image 1200x630: hero photo with the logo on the dark right side ---------
const photo = await sharp(path(src, 'hero-bengal.jpeg')).resize({ height: 630 }).toBuffer()
const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0.45" stop-color="#0e0d0c" stop-opacity="0"/><stop offset="0.72" stop-color="#0e0d0c" stop-opacity="0.92"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/></svg>`)
const logo = await sharp(path(pub, 'logo.svg'), { density: 300 }).resize(400).png().toBuffer()
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#1a191b' } })
  .composite([
    { input: photo, left: -60, top: 0 },
    { input: shade, left: 0, top: 0 },
    { input: logo, left: 770, top: 115 }
  ])
  .jpeg({ quality: 84 })
  .toFile(path(pub, 'meta.jpg'))

console.log('✓ favicons, meta.jpg')
