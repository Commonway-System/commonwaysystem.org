import { regionOfPath } from './countries.js'
import { LIST_ID } from './summary.js'
import type { AgencyListData, AgencySummary } from './summary.js'

// How a state page gets its entries without shipping them twice.
//
// At build time render.ts writes them into the page as HTML. In the browser:
//   - A page opened from its address already holds them, so this returns only
//     the counts (read from the page) and the component leaves the list alone.
//   - A page reached by a link inside the site has nothing yet, so this
//     fetches that page's own HTML file and takes the list out of it. The
//     browser caches that file like any page, and preloads it on hover.
// Either way the agency data is never in a script. The branch on
// import.meta.env.SSR is removed from the browser build, render.ts and all;
// scripts/make-agency-pages.mjs --built checks that after each build.

const summaryOf = (list: Element): AgencySummary => JSON.parse(list.getAttribute('data-summary') ?? '{}')

export async function loadAgencyList(
  url: URL,
  fetcher: typeof fetch,
  modified: () => Promise<string | null>,
): Promise<{ agencies: AgencyListData } | undefined> {
  const pathname = url.pathname
  if (import.meta.env.SSR) {
    const region = regionOfPath(pathname)
    if (!region)
      return undefined
    const { renderRegion } = await import('./render.js')
    return { agencies: renderRegion(region, await modified()) }
  }
  const present = document.getElementById(LIST_ID)
  // A non-empty placeholder: Svelte keeps the server's HTML only for a value that isn't ''.
  if (present?.dataset.path === pathname)
    return { agencies: { html: ' ', summary: summaryOf(present) } }
  return { agencies: await fetchAgencyList(pathname, fetcher) }
}

export async function fetchAgencyList(pathname: string, fetcher: typeof fetch = fetch): Promise<AgencyListData> {
  const response = await fetcher(pathname)
  if (!response.ok)
    throw new Error(`Could not load ${pathname}: ${response.status}`)
  const doc = new DOMParser().parseFromString(await response.text(), 'text/html')
  const list = doc.getElementById(LIST_ID)
  if (!list)
    throw new Error(`No agency list in ${pathname}`)
  list.querySelector('script')?.remove()
  return { html: list.innerHTML, summary: summaryOf(list) }
}
