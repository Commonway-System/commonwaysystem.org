import { getAgencies } from '$lib/data/agencies/index.js'
import { regionOfPath } from '$lib/data/agencies/countries.js'
import { lastCommitDate, pageSourcePath } from './git-dates.js'

/**
 * When a page's content last changed, as YYYY-MM-DD, or null. For almost every
 * page that is its +page.md's last commit. A Road Agency Directory state page
 * is a few lines of markdown over a data file, so it takes the latest of its
 * own commit, its state's files and its entries' newest `checked` date (which
 * also covers a state DOT, kept in the shared us/states.ts).
 */
export function pageLastModified(route: string): string | null {
  const own = lastCommitDate(pageSourcePath(route))?.slice(0, 10) ?? null
  const region = regionOfPath(`${route.replace(/\/+$/, '')}/`)
  if (!region || !own)
    return own
  const [country, code] = region.toLowerCase().split('-')
  const dir = `src/lib/data/agencies/${country}`
  const dates = [own]
  for (const a of getAgencies()) {
    if (a.region === region)
      dates.push(a.checked)
  }
  for (const file of [`${dir}/${code}.ts`, `${dir}/${code}-tribal.ts`]) {
    const date = lastCommitDate(file)?.slice(0, 10)
    if (date)
      dates.push(date)
  }
  return dates.sort().at(-1) ?? own
}
