// The Road Agency Directory's state pages (src/routes/references/road-agencies/us/<state>/+page.md).
//   node scripts/make-agency-pages.mjs           writes a page for every state or
//     territory that has agencies and no page yet. It never changes a page that
//     exists, so a state's own notes (North Carolina's, say) are safe to edit.
//   node scripts/make-agency-pages.mjs --built   after a build: fails if any
//     agency's data got into a script, and warns about a page over 250 KB gzipped.
// The build itself stops when a state has agencies but no page
// (src/routes/references/road-agencies/+page.server.ts).
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = join(root, 'src/lib/data/agencies')
const load = file => import(pathToFileURL(join(dataDir, file)).href)
const { countries, regionInText, regionPath } = await load('countries.ts')

const agencies = []
for (const cc of Object.keys(countries).map(c => c.toLowerCase())) {
  for (const file of readdirSync(join(dataDir, cc)).filter(f => f.endsWith('.ts')))
    agencies.push(...(await load(`${cc}/${file}`)).default)
}
const regions = [...new Set(agencies.map(a => a.region).filter(Boolean))].sort()

if (process.argv.includes('--built')) {
  const problems = []
  // A hostname from each state's entries: none may appear in a script file.
  const hosts = regions.flatMap(r => agencies.filter(a => a.region === r).flatMap(a => a.contacts).map(c => c.url && new URL(c.url).hostname).filter(Boolean).slice(0, 3))
  const walk = dir => readdirSync(dir).flatMap((n) => {
    const f = join(dir, n)
    return statSync(f).isDirectory() ? walk(f) : [f]
  })
  for (const file of walk(join(root, 'build/_app')).filter(f => f.endsWith('.js'))) {
    const code = readFileSync(file, 'utf8')
    const found = [...new Set(hosts)].filter(h => code.includes(h))
    // A page's own source link may share a host with one agency; the data would bring dozens.
    if (found.length > 5)
      problems.push(`${file.slice(root.length + 1)} holds agency data (${found.length} agency hosts)`)
  }
  const sizes = regions.map((r) => {
    const html = readFileSync(join(root, 'build', regionPath(r), 'index.html'))
    return { r, raw: html.length, gz: gzipSync(html).length }
  }).sort((a, b) => b.raw - a.raw)
  for (const s of sizes.slice(0, 3))
    console.log(`Agency pages: ${s.r} is ${(s.raw / 1e6).toFixed(2)} MB of HTML, ${Math.round(s.gz / 1000)} KB gzipped`)
  for (const s of sizes.filter(s => s.gz > 250_000))
    console.warn(`Agency pages: ${s.r}'s page is ${Math.round(s.gz / 1000)} KB gzipped. Consider giving its cities and towns a page of their own.`)
  for (const p of problems)
    console.error(`Agency pages: ${p}`)
  process.exit(problems.length ? 1 : 0)
}

let made = 0
for (const region of regions) {
  const file = join(root, 'src/routes', regionPath(region), '+page.md')
  if (existsSync(file))
    continue
  const name = regionInText(region)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, `---
title: Road Agencies in ${name}
description: Who to contact about a road or street in ${name}. Road agencies with their websites, request forms, phone numbers and the date each was checked.
date: ${new Date().toLocaleDateString('en-CA')}
partOf: /references/road-agencies/
---

<script>
  import RoadAgencyDirectory from '$lib/theme/components/RoadAgencyDirectory.svelte'
</script>

_Who to contact about a road or street in ${name}_

<RoadAgencyDirectory region="${region}" />
`)
  made++
  console.log(`Wrote ${file.slice(root.length + 1)}`)
}
console.log(`Agency pages: ${made} new, ${regions.length} in all`)
