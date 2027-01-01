// Click-through test of the BUILT site's interactive parts (not part of the build):
// the search page and navbar dialog, the Road Agency Directory, the Media Gallery
// filters, the Pattern viewer controls, and page-to-page navigation with Back.
// It prints one PASS/FAIL line per check, counts address changes so an endless
// URL-rewrite loop shows up, and reports console and page errors. svelte-check,
// the build and axe all pass with these broken, so run this after any change to
// URL-synced state, navigation hooks or a SvelteKit upgrade.
//   node scripts/qa/netlify-like.mjs build 5180 &
//   node scripts/qa/clicks.mjs [group]        (QA_BASE overrides http://127.0.0.1:5180)
// Borrows puppeteer-core the same way qa.mjs does (QA_MODULES).
import { createRequire } from 'node:module'
const puppeteer = createRequire(process.env.QA_MODULES ?? '/Users/kevinyoung/Documents/pro-how-com/scripts/qa/package.json')('puppeteer-core')
const BASE = process.env.QA_BASE ?? 'http://127.0.0.1:5180'
const only = process.argv[2] // optional: run one group
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const p = await b.newPage()
const logs = []
p.on('console', m => { if (['warn', 'warning', 'error'].includes(m.type())) logs.push(`[${m.type()}] ${m.text().slice(0, 200)}`) })
p.on('pageerror', e => logs.push(`[pageerror] ${e.message.slice(0, 200)}`))
let navs = 0
p.on('framenavigated', f => { if (f === p.mainFrame()) navs++ })
const sleep = ms => new Promise(r => setTimeout(r, ms))
let fails = 0
function line(name, ok, obs) { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: ${obs}`) }
const url = () => p.evaluate(() => location.pathname + location.search + location.hash)
const histLen = () => p.evaluate(() => history.length)
async function go(path) { await p.goto(BASE + path, { waitUntil: 'networkidle0' }); await sleep(300); navs = 0 }
// wait and make sure the URL settles (no loop)
async function settled() { const n = navs; await sleep(1200); return navs - n }
async function clickInputByLabel(scope, text, type = 'checkbox') {
  const h = await p.evaluateHandle((scope, text, type) => {
    const root = document.querySelector(scope) ?? document
    return [...root.querySelectorAll(`input[type=${type}]`)].find(i => i.offsetParent && (i.labels?.[0]?.textContent ?? '').includes(text)) ?? null
  }, scope, text, type)
  const el = h.asElement(); if (!el) throw new Error(`no ${type} "${text}" in ${scope}`)
  await el.click(); await sleep(400)
}
async function clickButton(text, scope = 'main') {
  const h = await p.evaluateHandle((text, scope) => [...(document.querySelector(scope) ?? document).querySelectorAll('button')].find(x => x.offsetParent && x.textContent.trim().startsWith(text)) ?? null, text, scope)
  const el = h.asElement(); if (!el) throw new Error(`no button "${text}"`)
  await el.click(); await sleep(400)
}
const svgHash = () => p.evaluate(() => { let s = ''; for (const g of document.querySelectorAll('main svg')) if (g.getBoundingClientRect().width > 100) s += g.outerHTML.replace(/\s(id|href|clip-path|mask|fill|filter|aria-labelledby|aria-describedby)="[^"]*(#|svelte|s\d)[^"]*"/g, '').replace(/svelte-[a-z0-9]+/g, '').replace(/\bc\d+-/g, 'cX-'); let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return `${s.length}:${h}` })

async function searchChecks(w) {
  await go('/search/')
  const h0 = await histLen()
  await p.click('.sp__input')
  for (const ch of 'roundabout') await p.type('.sp__input', ch, { delay: 80 })
  await sleep(900)
  const extra = await settled()
  const st = await p.evaluate(() => ({ focus: document.activeElement?.classList.contains('sp__input'), items: document.querySelectorAll('.sp__item').length }))
  const u = await url(); const h1 = await histLen()
  line(`${w} search type`, u.endsWith('?q=roundabout') && st.items > 0 && st.focus && h1 === h0 && navs < 25 && extra === 0, `url=${u} items=${st.items} focus=${st.focus} history ${h0}->${h1} navs=${navs} idleNavs=${extra}`)
  navs = 0
  const before = await p.evaluate(() => [...document.querySelectorAll('.sp__item')].map(e => e.textContent.slice(0, 30)).join('|'))
  await clickInputByLabel('main', 'Patterns')
  await sleep(700)
  const u2 = await url(); const after = await p.evaluate(() => [...document.querySelectorAll('.sp__item')].map(e => e.textContent.slice(0, 30)).join('|'))
  line(`${w} search filter`, /[?&][a-z]+=/.test(u2.replace('?q=roundabout', '')) && after !== before && navs < 5 && await settled() === 0, `url=${u2} resultsChanged=${after !== before} navs=${navs}`)
  navs = 0
  await clickButton('Clear filters')
  await sleep(500)
  const u3 = await url()
  line(`${w} search clear`, u3.endsWith('/search/?q=roundabout') && navs < 5 && await settled() === 0, `url=${u3} navs=${navs}`)
  // leave and come back with Back: is the query restored?
  await p.evaluate(() => { const a = document.createElement('a'); a.href = '/about/'; a.id = 'cwqa-out'; a.textContent = 'x'; document.querySelector('main').append(a) })
  await p.click('#cwqa-out'); await sleep(1200)
  await p.goBack(); await sleep(1500)
  const back = await p.evaluate(() => ({ u: location.pathname + location.search, v: document.querySelector('.sp__input')?.value, items: document.querySelectorAll('.sp__item').length }))
  line(`${w} search back-restore`, back.u === '/search/?q=roundabout' && back.v === 'roundabout' && back.items > 0, `url=${back.u} input="${back.v}" items=${back.items}`)
  await go('/search/?q=stroad'); await sleep(1200)
  const d = await p.evaluate(() => ({ v: document.querySelector('.sp__input').value, items: document.querySelectorAll('.sp__item').length }))
  line(`${w} search direct`, d.v === 'stroad' && d.items > 0 && await settled() === 0 && (await url()) === '/search/?q=stroad', `input=${d.v} items=${d.items} url=${await url()} navs=${navs}`)
}

async function dialogCheck() {
  await go('/guide/')
  const u0 = await url()
  await p.keyboard.down('Control'); await p.keyboard.press('k'); await p.keyboard.up('Control'); await sleep(500)
  const open = await p.evaluate(() => !!document.querySelector('dialog[open]'))
  await p.keyboard.type('bike lane', { delay: 50 }); await sleep(1500)
  const items = await p.evaluate(() => document.querySelectorAll('dialog[open] .sp__item').length)
  const u1 = await url()
  await p.keyboard.press('Escape'); await sleep(400)
  const closed = await p.evaluate(() => !document.querySelector('dialog[open]'))
  line('dialog search', open && items > 0 && u1 === u0 && closed && navs === 0, `open=${open} items=${items} url ${u0} -> ${u1} closedOnEsc=${closed} navs=${navs}`)
}

async function agencyChecks() {
  const R = '/references/road-agencies/', NC = R + 'us/north-carolina/', SC = R + 'us/south-carolina/', OR = R + 'us/oregon/'
  const addLink = (href, id) => p.evaluate((href, id) => { const a = document.createElement('a'); a.href = href; a.id = id; a.textContent = 'x'; document.querySelector('main').append(a) }, href, id)
  // The list's state as the page shows it: entries not hidden, groups not hidden, the count line.
  const list = () => p.evaluate(() => ({ all: document.querySelectorAll('#agency-list li[id]').length, shown: [...document.querySelectorAll('#agency-list li[id]')].filter(l => !l.closest('[hidden]')).length, groups: [...document.querySelectorAll('#agency-list > [data-level]')].filter(g => !g.hidden).map(g => g.dataset.level).join(','), count: document.querySelector('.rad__count')?.textContent, first: [...document.querySelectorAll('#agency-list li[id]')].find(l => !l.closest('[hidden]'))?.id }))

  // --- Front door: search across every state, the map and the list of states
  await go('/references/')
  await addLink(R, 'cwqa-in')
  await p.click('#cwqa-in'); await sleep(1500); navs = 0
  const S = '#ras-input'
  await p.click(S); await p.type(S, 'abbeville', { delay: 80 }); await sleep(1200)
  const hits = () => p.evaluate(() => [...document.querySelectorAll('.ras__hits a')].map(a => a.getAttribute('href')))
  const h = await hits(); const fo = await p.evaluate(() => document.activeElement?.id)
  line('agencies search all', h.some(x => x.startsWith(SC + '#us-sc-abbeville')) && (await url()) === R + '?q=abbeville' && fo === 'ras-input' && navs < 15 && await settled() === 0, `hits=${h.length} first=${h[0]} url=${await url()} focus=${fo} navs=${navs}`)
  await p.click('.ras__hits a[href*="#us-sc-abbeville"]'); await sleep(1800)
  const hit = await p.evaluate(() => ({ active: document.activeElement?.id, top: document.activeElement?.getBoundingClientRect().top }))
  const l0 = await list()
  line('agencies open a hit', (await url()).startsWith(SC + '#us-sc-abbeville') && hit.active?.startsWith('us-sc-abbeville') && hit.top > 0 && hit.top < 400 && l0.all > 300, `url=${await url()} active#${hit.active} top=${Math.round(hit.top)} entries=${l0.all}`)
  await p.goBack(); await sleep(1500)
  const back = await p.evaluate(() => document.querySelector('#ras-input')?.value)
  line('agencies back to search', (await url()) === R + '?q=abbeville' && back === 'abbeville' && (await hits()).length > 0, `url=${await url()} input="${back}"`)
  await p.goBack(); await sleep(1200)
  line('agencies back one step', (await url()) === '/references/', `after Back url=${await url()}`)
  await go(R)
  await p.evaluate(() => document.querySelector('.ram a[aria-label^="Oregon"]').focus()); await p.keyboard.press('Enter'); await sleep(1500)
  const fromMap = await url(); const l1 = await list()
  await go(R)
  await p.click('.ras-places a[href$="/us/oregon/"]'); await sleep(1500)
  line('agencies map and list', fromMap === OR && (await url()) === OR && l1.all > 0 && (await list()).all === l1.all, `map=${fromMap} list=${await url()} entries=${l1.all}`)

  // --- Old addresses, from when every agency was on one page
  for (const [name, from, to] of [
    ['hash', R + '#us-sc-abbeville-county', SC + '#us-sc-abbeville-county'],
    ['region', R + '?region=US-NC&level=county&has=ada&q=wake&sort=checked&view=cards', NC + '?level=county&has=ada&q=wake&sort=checked&view=cards'],
    ['map view', R + '?region=US-OR&view=map', OR],
    ['federal hash', R + '?region=US-OR#us-fhwa', R + '?region=US-OR#us-fhwa'],
    ['unknown region', R + '?region=US-AS', R + '?region=US-AS'],
  ]) {
    await go('/references/')
    await p.goto(BASE + from, { waitUntil: 'networkidle0' }); await sleep(900); navs = 0
    const u = await url(); const idle = await settled()
    const norm = x => { const v = new URL(x, 'http://x'); return v.pathname + [...v.searchParams].sort().join('&') + v.hash }
    await p.goBack(); await sleep(1000)
    line(`agencies old ${name}`, norm(u) === norm(to) && idle === 0 && (await url()) === '/references/', `${from} -> ${u}; Back -> ${await url()}`)
  }
  // The same, followed as a link inside the site
  await go('/references/')
  await addLink(R + '#us-nc-wake-county', 'cwqa-old')
  await p.click('#cwqa-old'); await sleep(2500)
  const inside = await p.evaluate(() => document.activeElement?.id)
  const uIn = await url(); await p.goBack(); await sleep(1200)
  line('agencies old link inside', uIn === NC + '#us-nc-wake-county' && inside === 'us-nc-wake-county' && (await url()) === '/references/', `url=${uIn} active#${inside}; Back -> ${await url()}`)

  // --- A state's page: filters, sort, view
  await addLink(NC, 'cwqa-nc')
  await p.click('#cwqa-nc'); await sleep(2000); navs = 0
  const n0 = await list()
  const Q = '.rad input[type=search]'
  await p.click(Q); await p.type(Q, 'orange', { delay: 80 }); await sleep(400)
  const n1 = await list(); const focus = await p.evaluate(Q => document.activeElement === document.querySelector(Q), Q)
  line('agencies type', (await url()) === NC + '?q=orange' && focus && n1.shown > 0 && n1.shown < 50 && n1.count === `${n1.shown} of ${n0.all} agencies` && navs < 15 && await settled() === 0, `url=${await url()} ${n1.count} focus=${focus} navs=${navs}`)
  await p.click(Q, { clickCount: 3 }); await p.keyboard.press('Backspace'); await sleep(400); navs = 0
  line('agencies untype', (await list()).shown === n0.all && (await url()) === NC, `${(await list()).count} url=${await url()}`)
  await clickInputByLabel('.rad', 'County (')
  const n2 = await list(); const toc = await p.evaluate(() => [...document.querySelectorAll('.toc__link')].map(a => a.textContent).join(' | '))
  line('agencies level', (await url()) === NC + '?level=county' && n2.groups === 'county' && !toc.includes('Cities') && navs < 4 && await settled() === 0, `url=${await url()} groups=${n2.groups} toc="${toc}"`)
  await clickInputByLabel('.rad', 'ADA coordinator'); const n3 = await list()
  line('agencies has', (await url()).includes('has=ada') && n3.shown > 0 && n3.shown < n2.shown, `url=${await url()} ${n3.count}`)
  await p.select('.rad select', 'checked'); await sleep(400)
  line('agencies sort', (await url()).includes('sort=checked') && (await list()).shown === n3.shown && await settled() === 0, `url=${await url()}`)
  await clickButton('Cards'); const uc = await url()
  const cards = await p.evaluate(() => getComputedStyle(document.querySelector('#agency-list li[id]')).display)
  await p.reload({ waitUntil: 'networkidle0' }); await sleep(600)
  const re = await list()
  line('agencies reload', uc.includes('view=cards') && cards === 'flex' && (await url()) === uc && re.shown === n3.shown, `url=${await url()} ${re.count} display=${cards}`)
  await clickButton('Clear filters'); await sleep(300)
  line('agencies clear', !/level=|has=/.test(await url()) && (await list()).shown === n0.all && await settled() === 0, `url=${await url()} ${(await list()).count}`)
  await clickButton('List'); await p.select('.rad select', 'name'); await sleep(300)
  line('agencies sort back', (await list()).first === n0.first && (await url()) === NC, `first=${(await list()).first} was ${n0.first} url=${await url()}`)
  // Leave with a filter on, and come Back: is it restored?
  await p.type(Q, 'durham', { delay: 40 }); await sleep(400); const d0 = await list()
  await p.evaluate(() => scrollTo(0, 0)); await p.click('.rad__back a'); await sleep(1500)
  const away = await url(); await p.goBack(); await sleep(2000)
  const d1 = await list(); const v = await p.evaluate(Q => document.querySelector(Q)?.value, Q)
  line('agencies back-restore', away === R && v === 'durham' && d1.shown === d0.shown && (await url()) === NC + '?q=durham', `away=${away} url=${await url()} input="${v}" ${d1.count}`)

  // --- Entry links
  await go(NC + '?level=county')
  const link = await p.evaluateHandle(() => [...document.querySelectorAll('#agency-list footer a[href^="#"]')].find(a => !a.closest('[hidden]')))
  const href = await link.evaluate(a => a.getAttribute('href'))
  await link.asElement().click(); await sleep(800)
  const u = await url(); const ae = await p.evaluate(() => document.activeElement?.id)
  line('agencies permalink', u === NC + '?level=county' + href && ae === href.slice(1) && await settled() === 0, `href=${href} url=${u} active#${ae}`)
  // A link to an entry the filters hide clears them
  await addLink('#us-nc-ncdot', 'cwqa-dot')
  await p.click('#cwqa-dot'); await sleep(900)
  const dot = await p.evaluate(() => document.activeElement?.id)
  line('agencies hidden target', dot === 'us-nc-ncdot' && (await list()).shown === n0.all && !(await url()).includes('level='), `active#${dot} url=${await url()}`)

  // --- No JavaScript
  await p.setJavaScriptEnabled(false)
  await p.goto(BASE + R, { waitUntil: 'networkidle0' })
  await p.setJavaScriptEnabled(true)
  const nojsHref = await p.$$eval('.ras-places a', as => as.length)
  await p.setJavaScriptEnabled(false)
  await p.goto(BASE + OR, { waitUntil: 'networkidle0' })
  const nojs = await p.$$eval('#agency-list li[id]', ls => ls.length)
  const formShown = await p.$eval('.rad', r => !!r.querySelector('form') && getComputedStyle(r.querySelector('form')).display !== 'none')
  await p.setJavaScriptEnabled(true)
  line('agencies no script', nojsHref > 50 && nojs === l1.all && !formShown, `state links=${nojsHref} Oregon entries=${nojs} controls shown=${formShown}`)
}

async function mediaChecks(w) {
  const mobile = w === '375'
  await go('/media/')
  const scope = mobile ? 'details.mf--mobile' : 'aside.mf--desktop'
  if (mobile) { await p.click('details.mf--mobile summary'); await sleep(300) }
  const count = () => p.evaluate(() => ({ text: document.querySelector('.mg__count').textContent, cards: [...document.querySelectorAll('.mg .pattern-index-grid > *')].filter(e => e.offsetParent).length }))
  const c0 = await count()
  await clickInputByLabel(scope, 'Video'); await clickInputByLabel(scope, 'Podcast')
  const c1 = await count()
  line(`${w} media filters`, c1.cards < c0.cards && c1.text !== c0.text && navs === 0, `${c0.text}/${c0.cards} cards -> ${c1.text}/${c1.cards} url=${await url()} navs=${navs}`)
  await clickInputByLabel(scope, 'Video'); await clickInputByLabel(scope, 'Podcast')
  const c2 = await count()
  line(`${w} media unfilter`, c2.text === c0.text, `${c2.text}`)
  const sq = `${scope} input[type=search]`
  await p.click(sq); await p.type(sq, 'roundabout', { delay: 40 }); await sleep(500)
  const c3 = await count(); const fo = await p.evaluate(sq => document.activeElement === document.querySelector(sq), sq)
  line(`${w} media search`, c3.cards < c0.cards && fo && navs === 0, `${c3.text} focus=${fo} url=${await url()}`)
  await go('/media/?q=roundabout'); await sleep(400)
  const c4 = await count(); const qv = await p.evaluate(sq => document.querySelector(sq).value, sq)
  line(`${w} media direct q`, qv === 'roundabout' && c4.cards < c0.cards && await settled() === 0, `input=${qv} ${c4.text}`)
  await go('/media/?for=INT-RAB-01'); await sleep(400)
  const c5 = await count()
  await clickButton('Show all media'); await sleep(500)
  const c6 = await count(); const u6 = await url(); const fc = await p.evaluate(() => document.activeElement?.className)
  line(`${w} media for/show all`, c5.cards < c0.cards && u6 === '/media/' && c6.text === c0.text && navs < 3 && await settled() === 0, `for: ${c5.text} -> showAll: ${c6.text} url=${u6} focus=${fc} navs=${navs}`)
}

async function viewerChecks() {
  const P = '/patterns/collectors/default/'
  await go(P)
  const h0 = await histLen()
  let s = await svgHash()
  async function step(name, fn, expectUrl) {
    navs = 0; await fn(); await sleep(500)
    const s2 = await svgHash(); const u = await url(); const idle = await settled()
    line(`viewer ${name}`, s2 !== s && (expectUrl ? expectUrl.test(u) : true) && navs < 4 && idle === 0, `url=${u} svgChanged=${s2 !== s} navs=${navs}`)
    s = s2
  }
  await step('tab Top down', () => clickButton('Top down'), /view=/)
  await step('tab Cross-section', () => clickButton('Cross-section'), /^[^?]*(\?(?!.*view=).*)?$/)
  await step('config NACTO', () => p.click('input[value=nacto]'), /config=nacto/)
  await step('parking left', () => p.click('input[value=left]'), /parking=left/)
  await step('bikeway two-way-left', () => p.click('input[value=two-way-left]'), /bikeway=two-way-left/)
  await step('compare', () => clickInputByLabel('main', 'Compare side by side'), /compare=/)
  await step('units m', () => p.click('input[value=m][type=radio]'), null)
  const final = await url()
  const state = () => p.evaluate(() => [...document.querySelectorAll('main input:checked')].filter(i => i.closest('.pv, [class*=pv]')).map(i => i.value + (i.name ? '' : ':' + i.labels?.[0]?.textContent.trim().slice(0, 12))).join(','))
  const st1 = await state(); const hs = await svgHash()
  line('viewer history', (await histLen()) === h0, `history ${h0} -> ${await histLen()}`)
  await p.reload({ waitUntil: 'networkidle0' }); await sleep(600); navs = 0
  const st2 = await state(); const hs2 = await svgHash()
  line('viewer reload restore', (await url()) === final && st1 === st2 && hs === hs2 && await settled() === 0, `url=${await url()} sameControls=${st1 === st2} sameSvg=${hs === hs2}${st1 === st2 ? '' : ` [${st1}] vs [${st2}]`}`)

  await go('/guide/how-to-read-a-pattern/')
  const g0 = await svgHash(); const u0 = await url()
  const radio = await p.evaluateHandle(() => [...document.querySelectorAll('main input[type=radio]')].find(i => i.offsetParent && !i.checked && /config/.test(i.name)))
  if (radio.asElement()) await radio.asElement().click(); await sleep(500)
  const g1 = await svgHash()
  line('demo viewer', g1 !== g0 && (await url()) === u0 && navs === 0, `svgChanged=${g1 !== g0} url ${u0} -> ${await url()} navs=${navs}`)
}

async function clientNav() {
  await go('/')
  const h1 = () => p.evaluate(() => document.querySelector('h1')?.textContent.trim().slice(0, 50))
  const H = [await h1()]
  const clickFirst = async (pre) => { const a = await p.evaluateHandle(pre => [...document.querySelectorAll('main a'), ...document.querySelectorAll('a')].find(a => a.offsetParent && a.getAttribute('href')?.startsWith(pre) && a.getAttribute('href') !== location.pathname), pre); const href = await a.evaluate(a => a.getAttribute('href')); await a.asElement().click(); await sleep(1500); return href }
  const g = await clickFirst('/guide/'); H.push(await h1())
  const pt = await clickFirst('/patterns/'); H.push(await h1())
  await p.goBack(); await sleep(1200); const b1 = await h1()
  await p.goBack(); await sleep(1200); const b2 = await h1()
  line('client nav', b1 === H[1] && b2 === H[0] && H[1] !== H[0] && H[2] !== H[1], `/ "${H[0]}" -> ${g} "${H[1]}" -> ${pt} "${H[2]}"; back "${b1}", back "${b2}"`)
  await p.evaluate(() => { const a = document.createElement('a'); a.href = location.pathname; a.id = 'cwqa-self'; a.textContent = 'x'; document.querySelector('main').append(a) })
  const hl = await histLen(); navs = 0
  await p.click('#cwqa-self'); await sleep(1000)
  line('self link', (await h1()) === b2 && navs < 3, `h1="${await h1()}" url=${await url()} navs=${navs} history ${hl}->${await histLen()}`)
}

const groups = { search: null, dialog: dialogCheck, agencies: agencyChecks, media: null, viewer: viewerChecks, nav: clientNav }
await p.setViewport({ width: 1280, height: 900 })
for (const [k, fn] of Object.entries(groups)) {
  if (only && only !== k) continue
  const n = logs.length
  try {
    if (k === 'search') await searchChecks('1280')
    else if (k === 'media') await mediaChecks('1280')
    else await fn()
  } catch (e) { line(k, false, 'threw ' + e.message) }
  if (logs.length > n) console.log('  console: ' + logs.slice(n).join('\n  console: '))
}
await p.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: false })
for (const [k, fn] of [['search', searchChecks], ['media', mediaChecks]]) {
  if (only && only !== k) continue
  const n = logs.length
  try { await fn('375') } catch (e) { line('375 ' + k, false, 'threw ' + e.message) }
  if (logs.length > n) console.log('  console: ' + logs.slice(n).join('\n  console: '))
}
console.log(`${fails} failing; ${logs.length} console warnings/errors`)
await b.close()
