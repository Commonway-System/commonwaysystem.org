// Finds links in the Road Agency Directory (src/lib/data/agencies/<country>/*.ts)
// that have probably broken. It REPORTS ONLY: it never edits the data or
// swaps a link. Run monthly by .github/workflows/agency-links.yml.
//
//   node scripts/check-agency-links.mjs [options]
//     --region=US-SC   only agencies in that ISO 3166-2 region
//     --shard=i/n      only the i-th of n parts (i from 1). A URL stays in the
//                      same part however many agencies are added.
//     --limit=N        stop after the first N links (for trying it out)
//     --out=file.md    write the Markdown report there (otherwise it is printed)
//     --json=file      also write every result, the working ones included
//
// Manners: one request at a time per host with a pause between, about 20 hosts
// at once, no page bodies downloaded, a generic user agent, and no attempt to
// get around a block. A 401, 403, 429, bot check or hang-up means "couldn't
// tell", not "broken": many government sites refuse scripts.
//
// What it can't see: a page that answers 200 with the wrong content (a "not
// found" page at the same address, or an expired domain that now serves its
// new owner's pages without redirecting).
//
// Exits 0 whenever the run completes, whatever it finds.
import { createHash } from 'node:crypto'
import { readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

const agenciesDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src/lib/data/agencies')

const HOSTS_AT_ONCE = 20
const PAUSE_MS = 1000
const TIMEOUT_MS = 20_000
const RETRY_WAIT_MS = 3000
const MAX_REDIRECTS = 10
const HEADERS = {
  'user-agent': 'Mozilla/5.0 (compatible; LinkCheck/1.0)',
  'accept': 'text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8',
  'accept-language': 'en-US,en;q=0.8',
}

// In report order: the first a result qualifies for is the one it is listed under.
const GROUPS = {
  unrelated: ['Redirects to an unrelated domain', 'Check these first: an expired town domain can be taken over by someone else. Some are only a rename. Open with care.'],
  broken: ['Probably broken', 'Page gone (404, 410) or the domain no longer exists. Open each one in a browser first: some sites (Ohio DOT) answer 404 to scripts only.'],
  certificate: ['Certificate errors', 'The secure connection failed its check. A browser may still open a page whose server only leaves out an intermediate certificate.'],
  movedHost: ['Moved to a different host', 'Same domain, or a move to a .gov or .mil address or a known hosting service.'],
  movedHome: ['Moved to the home page or a "not found" page', 'The page is probably gone.'],
  error: ['Server error or timeout', 'Often temporary. Worth a look if it repeats.'],
  unknown: ['Couldn\'t tell', 'The site refused or challenged the script (401, 403, 429, bot check) or hung up without answering. These are NOT known to be broken.'],
}

const CERT_CODES = /CERT|SELF_SIGNED|UNABLE_TO_(VERIFY|GET_ISSUER)|ERR_TLS/
// Services agencies commonly host official pages on.
const HOSTING = new Set(['arcgis.com', 'civicplus.com', 'civicweb.net', 'civicclerk.com', 'legistar.com', 'granicus.com', 'municode.com', 'seeclickfix.com', 'qscend.com', 'office.com', 'office365.com', 'microsoft.com', 'google.com', 'jotform.com', 'formstack.com', 'revize.com', 'squarespace.com', 'diligent.community', 'diligentoneplatform.com'])

const bare = host => host.toLowerCase().replace(/^www\d?\./, '')

// The part of a host name someone registers. Not the full public suffix list:
// two labels, or more for the old-style town.sc.us names.
function domainOf(host) {
  const labels = bare(host).split('.')
  let keep = 2
  if (labels.at(-1) === 'us' && labels.at(-2)?.length === 2)
    keep = ['ci', 'co', 'town', 'vil', 'twp'].includes(labels.at(-3)) ? 4 : 3
  return labels.slice(-keep).join('.')
}

const isHome = url => /^\/((home|index|default)(\.\w+)?\/?)?$/i.test(url.pathname) && !url.search

// ---------------------------------------------------------------- data

async function loadAgencies() {
  const agencies = []
  for (const dir of readdirSync(agenciesDir, { withFileTypes: true })) {
    if (!dir.isDirectory() || dir.name === 'maps')
      continue
    for (const file of readdirSync(join(agenciesDir, dir.name)).filter(f => f.endsWith('.ts')).sort())
      agencies.push(...(await import(pathToFileURL(join(agenciesDir, dir.name, file)).href)).default)
  }
  return agencies
}

function collectLinks(agencies) {
  const links = new Map()
  for (const a of agencies) {
    for (const c of a.contacts) {
      if (!c.url || !/^https?:/i.test(c.url))
        continue
      if (!links.has(c.url))
        links.set(c.url, [])
      links.get(c.url).push({ id: a.id, type: c.type })
    }
  }
  return links
}

// ---------------------------------------------------------------- requests

// One request at a time per host, with a pause after each, redirects included.
const hostQueues = new Map()
function inTurn(host, task) {
  const previous = hostQueues.get(host) ?? Promise.resolve()
  const run = previous.then(task)
  hostQueues.set(host, run.catch(() => {}).then(() => sleep(PAUSE_MS)))
  return run
}

function errorCode(error) {
  if (error.name === 'TimeoutError')
    return 'TIMEOUT'
  const cause = error.cause ?? error
  return cause.code ?? cause.errors?.[0]?.code ?? cause.message ?? error.name
}

// Headers only: the body is cancelled as soon as they arrive.
async function request(url, method, cookies) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await inTurn(url.host, async () => {
        const jar = cookies.get(url.host)
        const res = await fetch(url, {
          method,
          redirect: 'manual',
          headers: jar ? { ...HEADERS, cookie: [...jar.values()].join('; ') } : HEADERS,
          signal: AbortSignal.timeout(TIMEOUT_MS),
        })
        await res.body?.cancel().catch(() => {})
        return res
      })
    }
    catch (error) {
      if (attempt > 1 || CERT_CODES.test(errorCode(error)))
        throw error
      await sleep(RETRY_WAIT_MS)
    }
  }
}

const isChallenge = (res, url) =>
  res.headers.get('cf-mitigated') === 'challenge'
  || /(^|\.)perfdrive\.com$/.test(url.hostname)
  || /\/cdn-cgi\/challenge|_Incapsula_|\/\.well-known\/(sg)?captcha/i.test(url.pathname)

// Follows redirects by hand, to see each stop and keep to the per-host pace.
// Cookies last only for this one chain, as some sites loop without them.
async function follow(start, method) {
  const cookies = new Map()
  let url = new URL(start)
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    let res
    try {
      res = await request(url, method, cookies)
    }
    catch (error) {
      return { url, code: errorCode(error) }
    }
    for (const line of res.headers.getSetCookie()) {
      const pair = line.split(';')[0]
      if (!cookies.has(url.host))
        cookies.set(url.host, new Map())
      cookies.get(url.host).set(pair.split('=')[0], pair)
    }
    const location = res.headers.get('location')
    if (res.status >= 300 && res.status < 400 && location) {
      let next
      try {
        next = new URL(location, url)
      }
      catch {
        return { url, code: 'BAD_REDIRECT' }
      }
      if (!/^https?:$/.test(next.protocol))
        return { url, code: 'BAD_REDIRECT' }
      url = next
      continue
    }
    return { url, status: res.status, challenge: isChallenge(res, url) }
  }
  return { url, code: 'TOO_MANY_REDIRECTS' }
}

async function check(link) {
  let end = await follow(link, 'HEAD')
  // Plenty of servers answer HEAD wrongly, so any failure is asked again with
  // GET. A missing domain, a bad certificate or a timeout would only repeat.
  const pointless = end.code === 'ENOTFOUND' || end.code === 'TIMEOUT' || CERT_CODES.test(end.code ?? '')
  if (!pointless && (end.code || end.status >= 400))
    end = await follow(link, 'GET')
  return classify(new URL(link), end)
}

function classify(from, { url, status, code, challenge }) {
  const moved = url.href !== from.href
  const otherHost = bare(url.hostname) !== bare(from.hostname)
  const result = [status ? `HTTP ${status}` : code, challenge ? 'bot check' : '', moved ? `ends at <${url.href}>${otherHost && isHome(url) && !isHome(from) ? ' (a home page)' : ''}` : ''].filter(Boolean).join(', ')
  const as = group => ({ group, result, status: status ?? null, finalUrl: url.href })

  const domain = domainOf(url.hostname)
  if (!challenge && domain !== domainOf(from.hostname) && !/\.(gov|mil)$/.test(domain) && !HOSTING.has(domain))
    return as('unrelated')
  if (challenge || [401, 403, 429].includes(status))
    return as('unknown')
  if (status === 404 || status === 410 || code === 'ENOTFOUND')
    return as('broken')
  if (code && CERT_CODES.test(code))
    return as('certificate')
  if (code === 'TOO_MANY_REDIRECTS' || code === 'BAD_REDIRECT' || code === 'UND_ERR_HEADERS_OVERFLOW' || code === 'UND_ERR_SOCKET' || /^HPE_/.test(code ?? ''))
    return as('unknown')
  if (code || status >= 500)
    return as('error')
  if (status >= 400)
    return as('unknown')
  if (moved && /(^|[/_-])(404|page-?not-?found|not-?found)([/._-]|$)/i.test(url.pathname))
    return as('movedHome')
  if (otherHost)
    return as('movedHost')
  if (moved && isHome(url) && !isHome(from))
    return as('movedHome')
  return as('ok')
}

// ---------------------------------------------------------------- report

function report(results, { region, shard, limit, seconds, agencyCount }) {
  const by = group => results.filter(r => r.group === group)
  const scope = [region ?? 'all regions', shard && `part ${shard}`, limit && `first ${limit} links only`].filter(Boolean).join(', ')
  const lines = [
    '# Road Agency Directory link check',
    '',
    `${new Date().toISOString().slice(0, 10)} · ${scope} · ${results.length} links from ${agencyCount} agencies · ${Math.round(seconds)} s`,
    '',
    'Nothing was changed. Open a link yourself before editing its entry.',
    '',
    '| Result | Links |',
    '|---|---:|',
    ...Object.entries(GROUPS).map(([group, [title]]) => `| ${title} | ${by(group).length} |`),
    `| Working | ${by('ok').length} |`,
  ]
  for (const [group, [title, note]] of Object.entries(GROUPS)) {
    const rows = by(group).sort((a, b) => a.uses[0].id.localeCompare(b.uses[0].id))
    if (!rows.length)
      continue
    lines.push('', `## ${title} (${rows.length})`, '', note, '')
    for (const r of rows) {
      const uses = r.uses.slice(0, 5).map(u => `${u.id} (${u.type})`).join(', ')
      const more = r.uses.length > 5 ? ` and ${r.uses.length - 5} more` : ''
      lines.push(`- ${uses}${more}: <${r.url}> → ${r.result}`)
    }
  }
  return `${lines.join('\n')}\n`
}

// ---------------------------------------------------------------- run

const { values: args } = parseArgs({
  options: Object.fromEntries(['region', 'shard', 'limit', 'out', 'json'].map(name => [name, { type: 'string' }])),
})

function fail(message) {
  console.error(message)
  process.exit(1)
}

let agencies = await loadAgencies()
const region = args.region?.toUpperCase()
if (region) {
  agencies = agencies.filter(a => a.region === region)
  if (!agencies.length)
    fail(`No agencies in region ${region}.`)
}

let links = [...collectLinks(agencies)]
if (args.shard) {
  const [i, n] = args.shard.split('/').map(Number)
  if (!Number.isInteger(i) || !Number.isInteger(n) || i < 1 || i > n)
    fail('--shard takes i/n with i from 1 to n, e.g. --shard=3/12')
  links = links.filter(([url]) => createHash('sha1').update(url).digest().readUInt32BE(0) % n === i - 1)
}
if (args.limit !== undefined) {
  const limit = Number(args.limit)
  if (!Number.isInteger(limit) || limit < 1)
    fail('--limit takes a whole number above 0')
  links = links.slice(0, limit)
}

// Each worker takes one host at a time and goes through its links in order.
const byHost = new Map()
for (const [url, uses] of links) {
  const host = URL.canParse(url) ? new URL(url).host : ''
  if (!byHost.has(host))
    byHost.set(host, [])
  byHost.get(host).push({ url, uses })
}
// Busiest hosts first, so none is left to run on alone at the end.
const waiting = [...byHost.values()].sort((a, b) => b.length - a.length)

const started = Date.now()
const results = []
console.error(`Checking ${links.length} links on ${byHost.size} hosts...`)
await Promise.all(Array.from({ length: HOSTS_AT_ONCE }, async () => {
  for (let group = waiting.shift(); group; group = waiting.shift()) {
    for (const link of group) {
      const outcome = await check(link.url).catch(error => ({ group: 'error', result: errorCode(error) }))
      results.push({ ...link, ...outcome })
      if (results.length % 100 === 0)
        console.error(`  ${results.length} of ${links.length}`)
    }
  }
}))

const seconds = (Date.now() - started) / 1000
const markdown = report(results, {
  region,
  shard: args.shard,
  limit: args.limit,
  seconds,
  agencyCount: new Set(results.flatMap(r => r.uses.map(u => u.id))).size,
})
if (args.out)
  writeFileSync(args.out, markdown)
else
  process.stdout.write(markdown)
if (args.json)
  writeFileSync(args.json, `${JSON.stringify(results, null, 1)}\n`)
console.error(`Done in ${Math.round(seconds)} s: ${Object.keys({ ...GROUPS, ok: 0 }).map(g => `${g} ${results.filter(r => r.group === g).length}`).join(', ')}`)
// A stray open socket must not hold the run open.
process.stdout.write('', () => process.exit(0))
