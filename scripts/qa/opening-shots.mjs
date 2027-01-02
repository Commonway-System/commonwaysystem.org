// Photographs a Guide page's opening picture with each choice picked.
// node scripts/qa/opening-shots.mjs <out dir> <slug> [slug ...]    BASE=http://localhost:5175 by default
// Saves <slug>.jpg per page: choice 1 light, 2 dark, 3 light at 1280, then choice 2 at 375. Prints overflow, broken images and where the buttons end.
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import sharp from 'sharp'
const require = createRequire('/Users/kevinyoung/Documents/pro-how-com/scripts/qa/node_modules/')
const puppeteer = require('puppeteer-core')
const [out, ...slugs] = process.argv.slice(2)
const base = process.env.BASE ?? 'http://localhost:5175'
mkdirSync(out, { recursive: true })
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
for (const slug of slugs) {
  const shots = await Promise.all([[1, 1280, 'light'], [2, 1280, 'dark'], [3, 1280, 'light'], [2, 375, 'light']].map(async ([n, width, theme]) => {
    const page = await browser.newPage()
    page.on('pageerror', e => console.log(slug, 'ERROR', e.message))
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }])
    await page.setViewport({ width, height: 900 })
    await page.goto(`${base}/guide/${slug === 'start-here' ? '' : `${slug}/`}`, { waitUntil: 'load', timeout: 45000 })
    await new Promise(r => setTimeout(r, 1500))
    const info = await page.evaluate(async (i) => {
      document.querySelectorAll('.sc__option input')[i - 1].click()
      const img = document.querySelector('.sc__scene img')
      await img.decode().catch(() => {})
      return { over: document.documentElement.scrollWidth - innerWidth, broken: !img.naturalWidth, buttonsEnd: Math.round(document.querySelector('.sc__pick').getBoundingClientRect().bottom) }
    }, n)
    await new Promise(r => setTimeout(r, 300))
    console.log(slug, n, width, JSON.stringify(info))
    const clip = width > 400 ? { x: 275, y: 70, width: 765, height: 830 } : { x: 0, y: 0, width, height: 830 }
    const buf = await page.screenshot({ clip })
    await page.close()
    return { buf, width: clip.width }
  }))
  let left = 0
  const layers = shots.map((s) => { const l = { input: Buffer.from(s.buf), left, top: 0 }; left += s.width + 10; return l })
  await sharp({ create: { width: left, height: 830, channels: 3, background: '#888' } }).composite(layers).jpeg({ quality: 85 }).toFile(`${out}/${slug}.jpg`)
}
await browser.close()
process.exit(0)
