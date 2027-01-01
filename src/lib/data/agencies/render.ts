import { externalLinkAttrs } from '$lib/site.js'
import { agencyLdScript } from '$lib/theme/schema/agencies.js'
import { agencyLevels, altNames, contactLabels, countries, getAgencies } from './index.js'
import type { Agency, AgencyContact, AgencyLevel, ContactType } from './index.js'
import { filterableContacts } from './summary.js'
import type { AgencyListData } from './summary.js'

// Writes directory entries as plain HTML, at build time only. The HTML is the
// one copy of a state's agencies: the page's script (RoadAgencyDirectory.svelte)
// filters and sorts the elements themselves, so the data isn't sent a second
// time as JSON or as a compiled component. Keep the markup lean, because it
// repeats for every agency: no class names a descendant selector can replace,
// and one hidden span per link. Styles are in AgencyList.svelte.

const REPO = 'https://github.com/Commonway-System/commonwaysystem.org'
const typeOrder = Object.keys(contactLabels)

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function link(href: string, text: string, hidden: string): string {
  const { target, rel } = externalLinkAttrs(href)
  const attrs = target ? ` target="${target}" rel="${rel}"` : ''
  return `<a href="${esc(href)}"${attrs}>${esc(text)}<span class="cw-sr-only">${esc(hidden)}${target ? ' (opens in new tab)' : ''}</span></a>`
}

function contact(c: AgencyContact, a: Agency): string {
  const plain = c.type === 'phone' ? c.phone : c.type === 'email' ? c.email : undefined
  const text = plain ? (c.label ? `${c.label}: ${plain}` : plain) : c.label ?? contactLabels[c.type]
  const href = c.url ?? (c.phone ? `tel:${c.phone.replace(/[^\d+]/g, '')}` : c.email ? `mailto:${c.email}` : undefined)
  return `<li>${href ? link(href, text, `, ${a.abbr ?? a.name}`) : esc(text)}</li>`
}

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

function entry(a: Agency): string {
  const has = filterableContacts.filter(t => a.contacts.some(c => c.type === t)).join(' ')
  const aka = altNames(a).map(n => `<span${n.lang ? ` lang="${esc(n.lang)}"` : ''}>${esc(n.name)}</span>`).join(', ')
  const contacts = [...a.contacts].sort((x, y) => typeOrder.indexOf(x.type) - typeOrder.indexOf(y.type))
  const fix = `${REPO}/issues/new?${new URLSearchParams({ template: 'road-agency.yml', title: `[Road agency]: ${a.name}`, agency: a.id })}`
  return `<li id="${a.id}"${has ? ` data-has="${has}"` : ''}><div><h3>${esc(a.name)}${a.abbr ? ` <small>${esc(a.abbr)}</small>` : ''}</h3>${
    aka ? `<p>Also: ${aka}</p>` : ''}${
    // The heading above gives the level and the page gives the state; the area is worth a line only when the name doesn't already say it.
    a.area && !a.name.includes(a.area) ? `<p>Serves ${esc(a.area)}</p>` : ''}${
    a.handles ? `<p>${esc(a.handles)}</p>` : ''}</div><ul>${contacts.map(c => contact(c, a)).join('')}</ul><footer>Checked <time datetime="${a.checked}">${formatDate(a.checked)}</time> ${
    link(`#${a.id}`, 'Link to this agency', `: ${a.name}`)} ${link(fix, 'Suggest a correction', ` for ${a.name}`)}</footer></li>`
}

// "Division 2" before "Division 10"; and a state's DOT, which serves the whole
// state and so has no `area`, before its divisions and authorities.
const byName = (x: Agency, y: Agency) =>
  (x.level === 'subnational' && y.level === 'subnational' ? Number(!!x.area) - Number(!!y.area) : 0)
  || x.name.localeCompare(y.name, 'en', { sensitivity: 'base', numeric: true })

function groups(agencies: Agency[]): { level: AgencyLevel, agencies: Agency[] }[] {
  return agencyLevels
    .map(level => ({ level, agencies: agencies.filter(a => a.level === level).sort(byName) }))
    .filter(g => g.agencies.length > 0)
}

/** Every agency based in one state or territory, grouped by level, with its JSON-LD. */
export function renderRegion(region: string, dateModifiedISO: string | null): AgencyListData {
  const country = countries[region.slice(0, 2)]
  const own = getAgencies().filter(a => a.region === region)
  const grouped = groups(own)
  const has: Partial<Record<ContactType, number>> = {}
  for (const t of filterableContacts) {
    const n = own.filter(a => a.contacts.some(c => c.type === t)).length
    if (n > 0)
      has[t] = n
  }
  const html = grouped.map(({ level, agencies }) => {
    const heading = (level === 'subnational' && country.regionHeadings?.[region]) || country.levelHeadings[level] || level
    return `<div data-level="${level}"><h2 id="level-${level}">${esc(heading)} <span>(${agencies.length})</span></h2><ul>${agencies.map(entry).join('')}</ul></div>`
  }).join('')
  return {
    html: agencyLdScript(region, own.sort(byName), dateModifiedISO) + html,
    summary: {
      total: own.length,
      levels: Object.fromEntries(grouped.map(g => [g.level, g.agencies.length])),
      has,
    },
  }
}

/** A country's national agencies, in full, for the directory's front door. The page supplies the heading. */
export function renderNational(country: string): string {
  const national = getAgencies().filter(a => a.country === country && a.level === 'national').sort(byName)
  return `<div data-level="national"><ul>${national.map(entry).join('')}</ul></div>`
}

