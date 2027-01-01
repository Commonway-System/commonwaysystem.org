// Colors an approved line drawing from static/patterns/ for use in a Guide diagram.
// node scripts/color-scene.mjs <pattern image name without .png> [more names ...]
// Writes static/diagrams/scene-<name>.jpg plus its thumbs. Skips one that exists. 6 to 9 cents each.
import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import sharp from 'sharp'
const run = promisify(execFile)
const root = fileURLToPath(new URL('..', import.meta.url))
const tmp = mkdtempSync(join(tmpdir(), 'scene-'))
const style = join(tmp, 'style.png')
await sharp(join(root, 'static/diagrams/design-speed-diagram.png')).extract({ left: 520, top: 382, width: 720, height: 214 }).png().toFile(style)
const prompt = join(tmp, 'prompt.txt')
writeFileSync(prompt, `The FIRST image is a finished black-and-white line drawing. The SECOND image is only a style sample. Color the first drawing in the style of the second: flat muted colors with one soft shadow tone, thin dark brown-black ink outlines, calm natural greens for trees and grass, warm brick and cream buildings, light gray sidewalks, medium gray asphalt, pale cream sky (#FBF8EC). Like a clean illustration in a modern street design guidebook.
Keep the first drawing exactly: same viewpoint, same layout, same number of lanes, same curbs, same people, vehicles, trees and markings, in the same places, facing the same way. Do not add, remove, move or turn anything. Do not copy any object from the second image. Where the road surface is blank in the first drawing, leave it blank: never add lane lines, center lines, arrows or other road markings.
Lane lines dividing opposite directions are yellow; other lane lines and crosswalk bars are white. Bike lanes stay plain asphalt with a white bike symbol only where one is drawn. People have varied skin tones and plain everyday clothes, with complete faces.
No words, letters, numbers, logos, frames or borders anywhere.`)
await Promise.all(process.argv.slice(2).map(async (name) => {
  const out = join(root, `static/diagrams/scene-${name}.jpg`)
  if (existsSync(out)) return console.log('exists', out)
  const src = join(root, `static/patterns/${name}.png`)
  const raw = join(tmp, `${name}.png`)
  await run('node', [join(root, 'scripts/gen-image.mjs'), prompt, raw, src, style])
  await sharp(raw).resize(1408, 768, { fit: 'cover' }).jpeg({ quality: 88, mozjpeg: true }).toFile(out)
  for (const w of [768, 1280]) await sharp(out).resize({ width: w }).webp({ quality: 85 }).toFile(join(root, `static/diagrams/thumbs/scene-${name}-${w}.webp`))
  console.log('saved', out)
}))
