import { getPatternIndex } from '$lib/server/index-cards.js'

// Every card, from the pattern pages' own frontmatter. Built at prerender time.
export function load() {
  return { index: getPatternIndex() }
}
