import type { CollectionPage, GovernmentOrganization, WithContext } from 'schema-dts'
import { altNames, countries, getAgencies } from '$lib/data/agencies/index.js'
import type { Agency } from '$lib/data/agencies/index.js'
import { DIRECTORY, regionPath } from '$lib/data/agencies/countries.js'
import { SITE_URL } from '$lib/site.js'

// The Road Agency Directory's JSON-LD, built at build time only: each state
// page carries its own agencies (render.ts writes the script tag beside the
// list), and the front door lists the state pages and the federal agencies
// (its +page.server.ts). Never import this from schema/page.ts or a component:
// it pulls in every agency in the country.

/**
 * One entry as a GovernmentOrganization: its anchor as @id, its names, and its
 * own site. Kept this short because a big state repeats it over a thousand
 * times; the phone numbers, area and what to contact it about are in the
 * visible entry right beside it. In North Carolina those extra fields cost
 * about 10 KB compressed.
 */
function buildAgency(a: Agency): GovernmentOrganization {
  const website = a.contacts.find(c => c.type === 'website')?.url
  const alternateName = [a.abbr, ...altNames(a).map(n => n.name)].filter((n): n is string => !!n)
  return {
    '@type': 'GovernmentOrganization',
    '@id': `${SITE_URL}${a.region ? regionPath(a.region) : DIRECTORY}#${a.id}`,
    'name': a.name,
    ...(alternateName.length ? { alternateName } : {}),
    ...(website ? { url: website } : {}),
  }
}

/** A state page's CollectionPage, every agency on it in its ItemList, as a script tag. */
export function agencyLdScript(region: string, agencies: Agency[], dateModifiedISO: string | null): string {
  const schema: WithContext<CollectionPage> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': `Road Agencies in ${countries[region.slice(0, 2)].regions[region]}`,
    'url': `${SITE_URL}${regionPath(region)}`,
    'about': { '@type': 'AdministrativeArea', 'name': countries[region.slice(0, 2)].regions[region], 'containedInPlace': { '@type': 'Country', 'name': countries[region.slice(0, 2)].name } },
    'isPartOf': { '@type': 'CollectionPage', 'name': 'Road Agency Directory', 'url': `${SITE_URL}${DIRECTORY}` },
    ...(dateModifiedISO ? { dateModified: dateModifiedISO } : {}),
    'mainEntity': { '@type': 'ItemList', 'numberOfItems': agencies.length, 'itemListElement': agencies.map(buildAgency) },
  }
  return `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
}

/** The front door's CollectionPage: a link to each state's page, and the national agencies, which it lists in full. */
export function buildDirectorySchema(fm: { title?: string, description?: string }, regions: string[], dateModifiedISO: string | null): WithContext<CollectionPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': fm.title,
    ...(fm.description ? { description: fm.description } : {}),
    ...(dateModifiedISO ? { dateModified: dateModifiedISO } : {}),
    'hasPart': regions.map(code => ({
      '@type': 'CollectionPage',
      'name': `Road Agencies in ${countries[code.slice(0, 2)].regions[code]}`,
      'url': `${SITE_URL}${regionPath(code)}`,
    })),
    'mainEntity': {
      '@type': 'ItemList',
      'name': 'Federal agencies',
      'itemListElement': getAgencies().filter(a => a.level === 'national').map(buildAgency),
    },
  }
}
