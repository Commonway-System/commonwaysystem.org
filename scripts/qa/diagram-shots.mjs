// Pictures of every Guide diagram on a page: node scripts/qa/diagram-shots.mjs <out dir> /guide/link-and-place/ [more pages]
// Saves <page>-<n>-<width>.png at 1280 (light) and 375 (dark), and reports sideways overflow and broken images.
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire('/Users/kevinyoung/Documents/pro-how-com/scripts/qa/node_modules/')
const puppeteer = require('puppeteer-core')
const [out, ...pages] = process.argv.slice(2)
const base = process.env.BASE ?? 'http://localhost:5173'
mkdirSync(out, { recursive: true })
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
for (const [path, width, theme] of pages.flatMap(p => [[p, 1280, 'light'], [p, 375, 'dark']])) {
  const page = await browser.newPage()
  page.on('pageerror', e => console.log(path, 'ERROR', e.message))
  await page.setViewport({ width, height: 1400 })
  await page.goto(base + path, { waitUntil: 'load', timeout: 45000 })
  await page.evaluate((t) => {
    document.documentElement.dataset.theme = t
    document.querySelectorAll('figure img').forEach((i) => { i.loading = 'eager' })
  }, theme)
  await new Promise(r => setTimeout(r, 1200))
  const info = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src) }))
  await page.evaluate(() => Promise.all([...document.querySelectorAll('figure img')].filter(i => i.offsetParent).map(i => i.decode().catch(() => {}))))
  const figs = await page.$$('figure.dg, figure.std')
  await page.bringToFront()
  for (const [n, f] of figs.entries()) await f.screenshot({ path: `${out}/${path.replaceAll('/', '_').slice(1, -1) || 'home'}-${n + 1}-${width}.png` })
  console.log(path, width, `${figs.length} diagrams, overflow ${info.over}px, broken images ${info.broken.length}`, info.broken.join(' '))
  await page.close()
}
await browser.close()
process.exit(0)
