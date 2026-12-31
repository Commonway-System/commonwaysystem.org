// Screenshots of the Pattern viewer's stage, per page, drawing style, theme and width (not part of the build).
// Borrows puppeteer-core the way qa.mjs does and drives the installed Google Chrome.
//   node scripts/qa/viewer-shots.mjs --out=<dir> --pages=col,park,cross,colplan --styles=muted,ink,print --themes=light,dark --widths=1280,375
//   --base=http://localhost:5180 (default: the dev server on :5173)   --dpr=1   --simple=1 (Simplified view) or --simple=hc (high contrast)
//   --path=/some-page/ shoots every viewer on a page that has no key (a temporary test page)
//   --weight=1 prints the first drawing's raw and gzip size   --noshot=1 skips the images
// Page keys are in PAGES below. Read the images (or tile them into a contact sheet with PIL) to review.
import { createRequire } from 'node:module'
import fs from 'node:fs'
import zlib from 'node:zlib'
const req = createRequire('/Users/kevinyoung/Documents/pro-how-com/scripts/qa/package.json')
const puppeteer = req('puppeteer-core')
const opt = Object.fromEntries(process.argv.slice(2).map(a => a.replace(/^--/, '').split(/=(.*)/s)))
const B = opt.base || 'http://localhost:5173'
const PAGES = {
  rab: '/patterns/intersections/roundabout/',
  trb: '/patterns/intersections/turbo-roundabout/',
  col: '/patterns/collectors/default/',
  colplan: '/patterns/collectors/default/?view=plan',
  dutch: '/patterns/collectors/default/?config=dutch',
  park: '/patterns/collectors/default/?parking=both',
  cross: '/patterns/collectors/default/?cut=crossing',
  ind: '/patterns/collectors/industrial-collector/',
  inddw: '/patterns/collectors/industrial-collector/?cut=driveway&parking=both',
  indplan: '/patterns/collectors/industrial-collector/?view=plan',
  dth: '/patterns/collectors/downtown-thoroughfare/',
  dthplan: '/patterns/collectors/downtown-thoroughfare/?view=plan',
  dthcsplan: '/patterns/collectors/downtown-thoroughfare/?view=plan&config=complete-streets',
  blv: '/patterns/arterials/boulevard/',
  blvplan: '/patterns/arterials/boulevard/?view=plan',
  std: '/patterns/arterials/stroad/?config=baseline',
  stdplan: '/patterns/arterials/stroad/?view=plan&config=baseline',
  loc: '/patterns/local-streets/default/',
  locplan: '/patterns/local-streets/default/?view=plan',
  art: '/patterns/arterials/default/',
  artplan: '/patterns/arterials/default/?view=plan',
  ows: '/patterns/arterials/one-way-street/',
  owsplan: '/patterns/arterials/one-way-street/?view=plan',
  fsr: '/patterns/local-streets/frontage-service-road/',
  fsrplan: '/patterns/local-streets/frontage-service-road/?view=plan',
  mst: '/patterns/local-streets/main-street/',
  mstplan: '/patterns/local-streets/main-street/?view=plan',
  yld: '/patterns/local-streets/yield-street/',
  yldplan: '/patterns/local-streets/yield-street/?view=plan',
  bbg: '/patterns/local-streets/bicycle-boulevard/',
  bbgplan: '/patterns/local-streets/bicycle-boulevard/?view=plan',
  ltr: '/patterns/local-streets/local-transit/',
  ltrplan: '/patterns/local-streets/local-transit/?view=plan',
  yldgap: '/patterns/local-streets/yield-street/?cut=gap',
  mstbusy: '/patterns/local-streets/main-street/?street=busy-none&dining=on',
  mstbusyplan: '/patterns/local-streets/main-street/?view=plan&street=busy-one',
  artsub: '/patterns/arterials/default/?place=suburban&lanes=two',
  artsubplan: '/patterns/arterials/default/?view=plan&place=suburban&lanes=two',
  rft: '/retrofits/corridor/four-to-three-lane-road-diet/',
  rftplan: '/retrofits/corridor/four-to-three-lane-road-diet/?view=plan',
  atr: '/patterns/arterials/arterial-transit/',
  atrplan: '/patterns/arterials/arterial-transit/?view=plan',
  ctr: '/patterns/collectors/collector-transit/',
  ctrplan: '/patterns/collectors/collector-transit/?view=plan',
  lsw: '/patterns/local-streets/living-street-woonerf/',
  lswplan: '/patterns/local-streets/living-street-woonerf/?view=plan',
  aly: '/patterns/local-streets/alley/',
  alyplan: '/patterns/local-streets/alley/?view=plan',
  fes: '/patterns/local-streets/festival-street/',
  fesplan: '/patterns/local-streets/festival-street/?view=plan',
  ped: '/patterns/local-streets/pedestrian-plaza/',
  pedplan: '/patterns/local-streets/pedestrian-plaza/?view=plan',
  sch: '/patterns/local-streets/school-street/',
  schplan: '/patterns/local-streets/school-street/?view=plan',
  cds: '/patterns/local-streets/cul-de-sac/',
  cdsplan: '/patterns/local-streets/cul-de-sac/?view=plan',
  sup: '/patterns/local-streets/shared-use-path/',
  supplan: '/patterns/local-streets/shared-use-path/?view=plan',
  bhg: '/patterns/collectors/bike-highway/',
  bhgplan: '/patterns/collectors/bike-highway/?view=plan',
  mut: '/patterns/collectors/multi-use-trail-greenway/',
  mutplan: '/patterns/collectors/multi-use-trail-greenway/?view=plan',
  rur: '/patterns/collectors/rural-collector/',
  rurplan: '/patterns/collectors/rural-collector/?view=plan',
  scb: '/patterns/arterials/scenic-highway-byway/',
  scbplan: '/patterns/arterials/scenic-highway-byway/?view=plan',
  pky: '/patterns/arterials/parkway/',
  pkyplan: '/patterns/arterials/parkway/?view=plan',
  fre: '/patterns/freeways/default/',
  freplan: '/patterns/freeways/default/?view=plan',
  exp: '/patterns/freeways/expressway/',
  expplan: '/patterns/freeways/expressway/?view=plan',
  blt: '/patterns/freeways/beltway-ring-road/',
  bltplan: '/patterns/freeways/beltway-ring-road/?view=plan',
  ftr: '/patterns/freeways/freeway-transit/',
  ftrplan: '/patterns/freeways/freeway-transit/?view=plan',
  mutu: '/patterns/intersections/median-u-turn/',
  rcu: '/patterns/intersections/restricted-crossing-u-turn/',
  mpc: '/patterns/intersections/midblock-crossing/',
  sig: '/patterns/intersections/signal/',
  sigsec: '/patterns/intersections/signal/?view=section',
  pri: '/patterns/intersections/protected-intersection/',
  prisec: '/patterns/intersections/protected-intersection/?view=section',
  mpcsec: '/patterns/intersections/midblock-crossing/?view=section',
  dcc: '/patterns/intersections/driveway-curb-cut/',
  dccsec: '/patterns/intersections/driveway-curb-cut/?view=section',
  gsw: '/patterns/intersections/grade-separated-walk-bike-crossing/',
  gswplan: '/patterns/intersections/grade-separated-walk-bike-crossing/?view=plan',
  ovp: '/patterns/intersections/walk-bike-overpass/',
  ovpplan: '/patterns/intersections/walk-bike-overpass/?view=plan',
  rgc: '/patterns/intersections/railroad-grade-crossing/',
  rgcsec: '/patterns/intersections/railroad-grade-crossing/?view=section',
  gsi: '/patterns/intersections/grade-separated-interchange/',
  gsisec: '/patterns/intersections/grade-separated-interchange/?view=section',
  dlt: '/patterns/intersections/displaced-left-turn/',
  dltsec: '/patterns/intersections/displaced-left-turn/?view=section',
  unc: '/patterns/intersections/uncontrolled/',
  uncsec: '/patterns/intersections/uncontrolled/?view=section',
  syd: '/patterns/intersections/stop-yield/',
  sydsec: '/patterns/intersections/stop-yield/?view=section',
  aws: '/patterns/intersections/all-way-stop/',
  awssec: '/patterns/intersections/all-way-stop/?view=section',
  csj: '/patterns/intersections/continuous-sidewalk/',
  csjsec: '/patterns/intersections/continuous-sidewalk/?view=section',
  grd: '/patterns/network/grid/',
  rftsb: '/retrofits/network/superblock-retrofit/',
  rftltn: '/retrofits/network/modal-filtering-low-traffic-neighborhood-retrofit/',
  den: '/patterns/network/dendritic-hierarchical/',
  rad: '/patterns/network/radial/',
  org: '/patterns/network/organic-irregular/',
  barrier: '/retrofits/network/barrier-crossing-network-reconnection-retrofit/',
  rag: '/patterns/corridors/road-adjacent-greenway/',
  ragplan: '/patterns/corridors/road-adjacent-greenway/?view=plan',
  rwt: '/patterns/corridors/rail-with-trail-corridor/',
  rwtplan: '/patterns/corridors/rail-with-trail-corridor/?view=plan',
  tac: '/patterns/corridors/transit-alignment-corridor/',
  rtg: '/patterns/corridors/rural-to-town-gateway/',
  dsd: '/patterns/corridors/density-step-down-step-up/',
  ctr3: '/patterns/corridors/character-transect/',
  bpc: '/patterns/facilities/bike-parking-corral/',
  bpcside: '/patterns/facilities/bike-parking-corral/?view=side',
  bss: '/patterns/facilities/bike-share-station/',
  bssside: '/patterns/facilities/bike-share-station/?view=side',
  plz: '/patterns/facilities/plaza-parklet/',
  plzside: '/patterns/facilities/plaza-parklet/?view=side',
  tpl: '/patterns/facilities/transit-platform/',
  tplplan: '/patterns/facilities/transit-platform/?view=plan',
  tsh: '/patterns/facilities/transit-shelter/',
  tshplan: '/patterns/facilities/transit-shelter/?view=plan',
  sbp: '/patterns/facilities/secure-bike-parking-bike-station/',
  sbpside: '/patterns/facilities/secure-bike-parking-bike-station/?view=side',
  spl: '/patterns/facilities/surface-parking-lot/',
  pnr: '/patterns/facilities/park-and-ride/',
  pgs: '/patterns/facilities/parking-garage-structure/',
  pgsplan: '/patterns/facilities/parking-garage-structure/?view=plan',
  ths: '/patterns/facilities/transit-hub-station/',
  home: '/',
}
// A key may carry extra settings: --pages='art:config=dutch,artplan:config=nacto&lanes=two'
const pathOf = key => { if (opt.path) return opt.path; const [k, q] = key.split(/:(.*)/s); const u = PAGES[k]; return q ? u + (u.includes('?') ? '&' : '?') + q : u }
const pages = opt.path ? ['page'] : (opt.pages || 'col').split(',')
const styles = (opt.styles || 'muted,ink,print').split(',')
const themes = (opt.themes || 'light,dark').split(',')
const widths = (opt.widths || '1280,375').split(',').map(Number)
if (!opt.out) { console.error('Pass --out=<dir> (use a scratch folder, not the repo)'); process.exit(1) }
const out = opt.out
fs.mkdirSync(out, { recursive: true })
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })
const logs = new Set()
for (const key of pages) for (const w of widths) {
  const p = await b.newPage()
  await p.setViewport({ width: w, height: 1000, deviceScaleFactor: opt.dpr ? +opt.dpr : 2 })
  p.on('console', m => { if (['warn', 'warning', 'error'].includes(m.type())) logs.add(`${key}@${w} ${m.type()}: ${m.text().slice(0, 200)}`) })
  p.on('pageerror', e => logs.add(`${key}@${w} pageerror: ${e.message.slice(0, 200)}`))
  await p.evaluateOnNewDocument((simple) => {
    if (simple) localStorage.setItem('commonway-display-settings', JSON.stringify(simple === 'hc' ? { contrast: 'high' } : { simplifiedView: true }))
  }, opt.simple || '')
  await p.goto(B + pathOf(key), { waitUntil: 'networkidle0', timeout: 90000 })
  await new Promise(r => setTimeout(r, 1200))
  const sel = key === 'home' ? (opt.homesel || '.pvx') : '.pv__stage'
  for (const style of styles) for (const theme of themes) {
    await p.evaluate((s, t) => {
      const d = document.documentElement
      if (s === 'muted') delete d.dataset.art; else d.dataset.art = s
      d.dataset.theme = t
    }, style, theme)
    await new Promise(r => setTimeout(r, 250))
    if (opt.weight && style === styles[0] && theme === themes[0]) {
      for (const html of (await p.evaluate(() => [...document.querySelectorAll('.pvx')].map(e => e.outerHTML))).slice(0, opt.path ? undefined : 1)) console.log(`weight ${key}@${w}: raw ${(html.length / 1024).toFixed(1)} KB, gzip ${(zlib.gzipSync(html).length / 1024).toFixed(1)} KB`)
    }
    if (opt.noshot) continue
    const els = (await p.$$(sel)).slice(0, opt.path ? undefined : 1)
    if (!els.length) { console.log('no element', key); continue }
    for (const [i, el] of els.entries()) {
      await el.scrollIntoView()
      const f = `${out}/${key.replace(/[^\w-]+/g, '_')}${opt.path ? i + 1 : ''}-${w}-${style}-${theme}${opt.simple ? '-simple' : ''}.png`
      await el.screenshot({ path: f })
    }
  }
  await p.close()
}
await b.close()
for (const l of logs) console.log(l)
console.log('done')
