import { getRetrofitIndex } from '$lib/server/index-cards.js'

// Every card, from the strategy pages' own frontmatter. Built at prerender time.
export function load() {
  return { index: getRetrofitIndex() }
}
