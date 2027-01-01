// Draws the pictures inside the tabbed Guide diagrams from docs/review/guide-2027/tab-scenes.json.
// node scripts/tab-scenes.mjs [name ...]   (no names: every missing one; delete a picture first to redo it). 6 to 9 cents each.
// Each entry is [prompt, optional name of the picture whose street and viewpoint it keeps].
import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import sharp from 'sharp'
const run = promisify(execFile)
const root = fileURLToPath(new URL('..', import.meta.url))
const tmp = mkdtempSync(join(tmpdir(), 'tab-'))
const scenes = JSON.parse(readFileSync(join(root, 'docs/review/guide-2027/tab-scenes.json'), 'utf8'))
const file = name => join(root, `static/diagrams/tab-${name}.jpg`)
const style = join(root, 'static/diagrams/scene-fac-ldz-16-loading-zone.jpg')
const rules = `Style: flat muted colors with one soft shadow tone, thin dark brown-black ink outlines, calm natural greens, warm brick and cream buildings, light gray sidewalks, medium gray asphalt, pale cream sky (#FBF8EC). A clean illustration in a modern street design guidebook. Wide 16:9 scene that fills the frame, with one clear subject that still reads when the picture is small.
Be physically correct: believable lanes, curbs and vehicle sizes; vehicles face the way they travel on the correct side of the road; people with complete faces and bodies, varied skin tones and ages, plain everyday clothes. In the United States unless the scene says otherwise, with traffic on the right.
No words, letters, numbers, logos, flags, frames or borders anywhere. Signs, screens, shop fronts and license plates are blank.`
async function draw(name) {
  if (existsSync(file(name))) return console.log('exists', name)
  const [scene, from] = scenes[name]
  const prompt = join(tmp, `${name}.txt`)
  const intro = from ? 'The FIRST image is the scene to change. The SECOND image is only a style sample; copy none of its objects.' : 'The image is only a style sample: copy its drawing style and colors, and none of its objects or layout. Draw a new scene.'
  writeFileSync(prompt, `${intro}\n${scene}\n${rules}`)
  const raw = join(tmp, `${name}.png`)
  const args = [join(root, 'scripts/gen-image.mjs'), prompt, raw, ...(from ? [file(from)] : []), style]
  for (let tries = 0; ; tries++) {
    try { await run('node', args); break } catch (e) { if (tries === 2) return console.log('FAILED', name, String(e.stderr).slice(0, 200)) }
  }
  await sharp(raw).resize(1408, 768, { fit: 'cover' }).jpeg({ quality: 86, mozjpeg: true }).toFile(file(name))
  for (const w of [768, 1280]) await sharp(raw).resize(1408, 768, { fit: 'cover' }).resize({ width: w }).webp({ quality: 82 }).toFile(join(root, `static/diagrams/thumbs/tab-${name}-${w}.webp`))
  console.log('saved', name)
}
const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(scenes)
// Originals first, then the ones that build on them; eight at a time.
for (const wave of [names.filter(n => !scenes[n][1]), names.filter(n => scenes[n][1])]) {
  const queue = [...wave]
  await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await draw(queue.shift()) }))
}
