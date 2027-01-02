// Turns a 16:9 draft from gen-image.mjs into a Guide page's opening picture.
// node scripts/opening-image.mjs <draft.png> <page-slug> [top crop, 0 to 82, default 82]
// Writes static/diagrams/opening-<slug>.jpg (1408 x 710). Then run `pnpm run thumbs`.
import sharp from 'sharp'
const [src, slug, top = '82'] = process.argv.slice(2)
const resized = await sharp(src).resize(1408, 792, { fit: 'fill' }).toBuffer()
await sharp(resized).extract({ left: 0, top: Number(top), width: 1408, height: 710 }).jpeg({ quality: 86, progressive: true }).toFile(`static/diagrams/opening-${slug}.jpg`)
console.log(`static/diagrams/opening-${slug}.jpg`)
