// Real screenshots of a pattern page's and a Retrofit page's parts, for the two "How to read" Guide pages.
// node scripts/part-shots.mjs [base url]   (dev server by default). Rerun when those parts change their look.
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
const puppeteer = createRequire('/Users/kevinyoung/Documents/pro-how-com/scripts/qa/node_modules/x.js')('puppeteer-core')
const base = process.argv[2] ?? 'http://localhost:5173'
const root = fileURLToPath(new URL('..', import.meta.url))
const P = '/patterns/collectors/default/'
const R = '/retrofits/corridor/four-to-three-lane-road-diet/'
// name, page, a function that finds the element to put at the top of the picture
const shots = [
  ['pattern-id', P, () => document.querySelector('main .page-header, main header')],
  ['pattern-viewer', P, () => document.querySelector('main [class*="viewer"], main .pv')],
  ['pattern-density', '/guide/how-to-read-a-pattern/', () => [...document.querySelectorAll('main h2, main h3')].find(h => /density/i.test(h.textContent))],
  ['pattern-speed', P, () => [...document.querySelectorAll('main h2, main h3, main [class*="speed"]')].find(h => /speed/i.test(h.textContent))],
  ['pattern-callouts', '/guide/how-to-read-a-pattern/', () => [...document.querySelectorAll('main h2, main h3')].find(h => /admonition|callout/i.test(h.textContent))],
  ['pattern-citations', P, () => document.querySelector('#references')],
  ['retrofit-id', R, () => document.querySelector('main .page-header, main header')],
  ['retrofit-viewer', R, () => document.querySelector('main [class*="viewer"], main .pv')],
  ['retrofit-leads', R, () => [...document.querySelectorAll('main h2')].find(h => /where this leads/i.test(h.textContent))],
]
// Page width and picture width, in CSS pixels. The viewer needs room for its whole drawing.
const size = name => /viewer/.test(name) ? [1280, 1000] : [700, 692]
const PAD = 16
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
const p = await b.newPage()
await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }])
for (const [name, url, find] of shots) {
  const [page, W] = size(name), H = Math.round(W * 768 / 1408)
  await p.setViewport({ width: page, height: 900, deviceScaleFactor: 3 })
  await p.goto(base + url, { waitUntil: 'networkidle2' })
  await p.addStyleTag({ content: '.navbar, nav[aria-label*="contents" i], .toc-mobile { visibility: hidden !important } .sidebar, .toc { visibility: hidden !important }' })
  const box = await p.evaluate(`(() => { const e = (${find})(); if (!e) return null; e.scrollIntoView(); const r = e.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, w: r.width, h: r.height, cls: e.className } })()`)
  if (!box) { console.log('NOT FOUND', name); continue }
  await new Promise(r => setTimeout(r, 1200))
  const png = await p.screenshot({ clip: { x: Math.max(0, box.x + box.w / 2 - W / 2), y: Math.max(0, box.y - PAD + (/viewer/.test(name) ? 62 : 0)), width: W, height: H }, captureBeyondViewport: true })
  const out = sharp(png).resize(1408, 768, { fit: 'cover', position: 'top' })
  await out.clone().jpeg({ quality: 90, mozjpeg: true }).toFile(join(root, `static/diagrams/part-${name}.jpg`))
  for (const w of [768, 1280]) await sharp(await out.clone().png().toBuffer()).resize({ width: w }).webp({ quality: 88 }).toFile(join(root, `static/diagrams/thumbs/part-${name}-${w}.webp`))
  console.log(name, JSON.stringify(box))
}
await b.close()
