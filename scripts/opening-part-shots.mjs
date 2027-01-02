// The opening pictures of the three Guide pages about the guidebook's own page parts: real screenshots, not drawn scenes.
// node scripts/opening-part-shots.mjs [base url]   (dev server by default). Rerun when those parts change their look,
// then `pnpm run thumbs`, and check the marks in the three data files: they are placed in these pictures' pixels.
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import sharp from 'sharp'
const puppeteer = createRequire('/Users/kevinyoung/Documents/pro-how-com/scripts/qa/node_modules/x.js')('puppeteer-core')
const base = process.argv[2] ?? 'http://localhost:5173'
const root = fileURLToPath(new URL('..', import.meta.url))
const W = 1408, H = 710
const out = name => join(root, `static/diagrams/opening-${name}.jpg`)
// Each screenshot sits in a drawn browser window on a dark backdrop, so nobody mistakes it for the page around it.
// The finished position of anything printed below is: x * 0.84 + 112, y * 0.84 + 79.
const F = 0.84, FX = 112, FY = 79, BAR = 44
async function save(img, name, address) {
  const w = Math.round(W * F), h = Math.round(H * F), full = h + BAR
  const shot = await sharp(await img.png().toBuffer()).resize(w, h).png().toBuffer()
  const top = FY - BAR
  const back = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#1f4e4a"/><rect x="${FX + 6}" y="${top + 8}" width="${w}" height="${full}" rx="14" fill="#0e2b28"/><rect x="${FX}" y="${top}" width="${w}" height="${full}" rx="14" fill="#ddd6c6"/>${[0, 1, 2].map(i => `<circle cx="${FX + 28 + i * 26}" cy="${top + BAR / 2}" r="7" fill="#a49b87"/>`).join('')}<rect x="${FX + 110}" y="${top + 8}" width="${w - 140}" height="${BAR - 16}" rx="14" fill="#fdfaf3"/><text x="${FX + 130}" y="${top + 29}" font-family="Helvetica, Arial, sans-serif" font-size="19" fill="#4a463d">commonwaysystem.org${address}</text></svg>`
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="M0 0H${w}V${h - 14}a14 14 0 0 1 -14 14H14a14 14 0 0 1 -14 -14Z" fill="#fff"/></svg>`
  const rounded = await sharp(shot).ensureAlpha().composite([{ input: Buffer.from(mask), blend: 'dest-in' }]).png().toBuffer()
  await sharp(Buffer.from(back)).composite([{ input: rounded, left: FX, top: FY }]).jpeg({ quality: 90, mozjpeg: true }).toFile(out(name))
}
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
const p = await b.newPage()
await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }])

async function open(url, width, dpr = 2) {
  await p.setViewport({ width, height: 1600, deviceScaleFactor: dpr })
  await p.goto(base + url, { waitUntil: 'networkidle2' })
  await p.addStyleTag({ content: '.navbar, .toc-mobile, nav[aria-label*="contents" i], .sidebar, .toc { visibility: hidden !important }' })
  await new Promise(r => setTimeout(r, 1500))
}
const box = expr => p.evaluate(`(() => { const r = (${expr}).getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height } })()`)
const grab = (clip, scale) => p.screenshot({ clip, captureBeyondViewport: true }).then(png => sharp(png).resize(Math.round(clip.width * scale), Math.round(clip.height * scale)).png().toBuffer())
// Prints where a part landed in the finished picture, for placing its mark.
const at = (name, r, clip, scale, dx = 0, dy = 0) => console.log('  ', name, [(r.x - clip.x) * scale + dx, (r.y - clip.y) * scale + dy, (r.x + r.width - clip.x) * scale + dx, (r.y + r.height - clip.y) * scale + dy].map(Math.round).join(' '))
const HEADER = "document.querySelector('main header.page-head')"
// The deepest element on screen with exactly these words.
const byText = (sel, text) => `[...document.querySelectorAll('main ${sel}')].filter(e => e.textContent.trim() === '${text}' && e.getBoundingClientRect().width > 1).pop()`
// The first button under the drawing with exactly these words.
const button = text => `[...document.querySelectorAll('main button, main label')].find(e => e.textContent.trim() === '${text}' && e.getBoundingClientRect().width > 1)`

// 1. The top of a pattern page: one crop of the header card.
{
  await open('/patterns/collectors/default/', 704)
  const card = await box(HEADER)
  const clip = { x: card.x - 16, y: card.y - 30, width: card.width + 32 }
  clip.height = clip.width * H / W
  const scale = W / clip.width
  console.log('how-to-read-a-pattern')
  at('card', card, clip, scale)
  at('id', await box(byText('*', 'COL-DEF-01')), clip, scale)
  at('badge', await box(byText('*', 'Recommended')), clip, scale)
  at('title', await box(`${HEADER}.querySelector('h1')`), clip, scale)
  at('summary', await box(`${HEADER}.nextElementSibling`), clip, scale)
  await save(sharp(await grab(clip, scale)).resize(W, H), 'how-to-read-a-pattern', '/patterns/collectors/default/')
}

// 2. A Retrofit page on a phone: the ID card and the Before and after viewer, side by side.
// Dimensions and the top-down slice are switched off, as a reader can, so the drawing and its buttons fit.
{
  await open('/retrofits/corridor/four-to-three-lane-road-diet/', 420)
  await p.evaluate(() => { for (const l of document.querySelectorAll('label')) if (/Dimensions|Top-down slice/.test(l.textContent)) l.querySelector('input').click() })
  await new Promise(r => setTimeout(r, 800))
  // The card is the header and the summary paragraph under it.
  const head = await box(HEADER), sum = await box(`${HEADER}.nextElementSibling`)
  const card = { ...head, height: sum.y + sum.height - head.y }
  const show = await box(button('Before'))
  // The drawing is the largest picture in the viewer.
  const drawing = await box(`[...document.querySelectorAll('main svg')].sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height)[0]`)
  const right = { x: drawing.x - 7, y: drawing.y - 2, width: drawing.width + 14 }
  right.height = show.y + show.height + 6 - right.y
  const rs = H / right.height, rw = Math.round(right.width * rs)
  const left = { x: card.x - 6, y: card.y - 6, width: card.width + 12, height: card.height + 12 }
  const lw = W - rw - 16, ls = Math.min(lw / left.width, H / left.height)
  const top = Math.round((H - left.height * ls) / 2)
  console.log('how-to-read-a-retrofit-strategy')
  at('id', await box(byText('*', 'RFT-CDR-01')), left, ls, 0, top)
  at('card', card, left, ls, 0, top)
  at('drawing', drawing, right, rs, W - rw)
  at('before', show, right, rs, W - rw)
  at('after', await box(button('After')), right, rs, W - rw)
  const l = await grab(left, ls), r = await grab(right, rs)
  await save(sharp({ create: { width: W, height: H, channels: 3, background: '#fdfaf3' } }).composite([{ input: l, left: 0, top }, { input: r, left: W - rw, top: 0 }]), 'how-to-read-a-retrofit-strategy', '/retrofits/corridor/four-to-three-lane-road-diet/')
}

// 3. One ID card, cropped tight so the ID's three parts can be marked.
{
  await open('/patterns/local-streets/bicycle-boulevard/', 360, 6)
  const id = byText('*', 'LOC-BBG-12')
  const chip = await box(id)
  const clip = { x: chip.x - 17, y: chip.y - 49, width: 255 }
  clip.height = clip.width * H / W
  const scale = W / clip.width
  console.log('pattern-ids')
  at('chip', chip, clip, scale)
  for (const [name, from, to] of [['LOC', 0, 3], ['BBG', 4, 7], ['12', 8, 10]]) {
    const r = await p.evaluate(`(() => { const t = document.createTreeWalker(${id}, NodeFilter.SHOW_TEXT); let n; while ((n = t.nextNode()) && !n.textContent.includes('LOC')); const s = n.textContent.indexOf('LOC'), g = document.createRange(); g.setStart(n, s + ${from}); g.setEnd(n, s + ${to}); const r = g.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height } })()`)
    at(name, r, clip, scale)
  }
  await save(sharp(await grab(clip, scale)).resize(W, H), 'pattern-ids', '/patterns/local-streets/bicycle-boulevard/')
}
await b.close()
