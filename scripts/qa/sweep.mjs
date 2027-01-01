// Opens pages of the BUILT site (:5180) and flags what axe and the build miss: sideways scroll, broken images,
// and code or "undefined" showing as text. Runs at 320 (largest text, OpenDyslexic), 375 light and dark, and 1280.
//   node scripts/qa/sweep.mjs /patterns/transit/ferry-route/ /guide/ [--shots=<dir>]
// Exits by itself. Borrows puppeteer-core the way qa.mjs does.
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
const pp = createRequire('/Users/kevinyoung/Documents/pro-how-com/scripts/qa/node_modules/x.js')('puppeteer-core')
const args = process.argv.slice(2)
const shots = args.find((a) => a.startsWith('--shots='))?.slice(8)
const pages = args.filter((a) => a.startsWith('/'))
if (shots) mkdirSync(shots, { recursive: true })
const b = await pp.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' })
let bad = 0
await Promise.all([[320, 'largest'], [375, 'light'], [375, 'dark'], [1280, 'light']].map(async ([width, mode]) => {
  const p = await (await b.createBrowserContext()).newPage()
  await p.setViewport({ width, height: 900 })
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: mode === 'dark' ? 'dark' : 'light' }])
  if (mode === 'largest') await p.evaluateOnNewDocument(() => localStorage.setItem('commonway-display-settings', '{"textSize":"largest","readingFont":"opendyslexic"}'))
  for (const path of pages) {
    const res = await p.goto('http://localhost:5180' + path, { waitUntil: 'networkidle2' })
    const o = await p.evaluate(() => ({
      over: document.documentElement.scrollWidth - innerWidth,
      img: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.loading !== 'lazy').length,
      code: /undefined|NaN|\[object|<[A-Z][a-zA-Z]+ /.test(document.querySelector('main')?.innerText ?? 'undefined'),
    }))
    if (!res.ok() || o.over > 0 || o.img || o.code) { bad++; console.log(width, mode, path, res.status(), JSON.stringify(o)) }
    if (shots) await p.screenshot({ path: `${shots}/${width}-${mode}${path.replaceAll('/', '_')}.png` })
  }
}))
console.log(`sweep done: ${pages.length} pages, ${bad} problems`)
await b.close()
process.exit(0)
