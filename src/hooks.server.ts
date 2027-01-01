import type { Handle } from '@sveltejs/kit/hooks'

// SvelteKit asks the browser to fetch every script a page needs as early as
// its text and fonts, about 30 files on a pattern page. Every page is complete
// HTML, so the scripts only add the controls: they still start right away, but
// at low priority, and the page's own content goes first. Runs at build time
// only (every page is prerendered).
export const handle: Handle = ({ event, resolve }) =>
  resolve(event, {
    transformPageChunk: ({ html }) => html.replaceAll(' rel="modulepreload"', ' rel="modulepreload" fetchpriority="low"'),
  })
