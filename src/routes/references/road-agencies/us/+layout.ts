import { loadAgencyList } from '$lib/data/agencies/load.js'
import type { LayoutLoad } from './$types'

// Every state and territory page's entries. See load.ts for why this is a
// universal load and what it does in the browser. A second country needs its
// own folder with the same file.
export const load: LayoutLoad = ({ url, fetch, parent }) =>
  loadAgencyList(url, fetch, async () => (await parent()).lastModifiedISO)
