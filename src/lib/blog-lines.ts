// The Blog's topics, drawn as transit lines (src/routes/blog/). Small and
// client-safe: no post data here. Posts name their lines in frontmatter
// (`lines: [safer, action]`); colors are the --cw-line-* tokens, and every
// line also has a letter, so color is never the only sign.

export type BlogLineKey = 'safer' | 'traffic' | 'action' | 'behind'

export interface BlogLine {
  key: BlogLineKey
  name: string
  letter: string
  blurb: string
}

/** Top to bottom on the map. */
export const blogLines: readonly BlogLine[] = [
  { key: 'safer', name: 'Safer streets', letter: 'S', blurb: 'Speed, crossings and why people get hurt' },
  { key: 'traffic', name: 'Traffic and space', letter: 'T', blurb: 'Lanes, congestion and who the road is for' },
  { key: 'action', name: 'Take action', letter: 'A', blurb: 'What to say, who to ask and what to send' },
  { key: 'behind', name: 'Behind the system', letter: 'B', blurb: 'How this guidebook is made and checked' },
]

export const blogLine = (key: string) => blogLines.find(l => l.key === key)

/** "Plan a trip" on the Blog index: a question a reader arrives with, and the stops that answer it, in order. */
export interface BlogTrip {
  from: string
  stops: string[]
}

export const blogTrips: readonly BlogTrip[] = [
  { from: 'My street feels dangerous', stops: ['/blog/why-drivers-speed/', '/blog/ask-for-a-safer-crosswalk/'] },
  { from: 'They want to widen our road', stops: ['/blog/one-more-lane/', '/blog/is-your-road-a-stroad/'] },
  { from: 'Can I trust this publication?', stops: ['/blog/checking-every-source/', '/blog/welcome/'] },
]

/** What the index and every post know about every post (src/routes/blog/+layout.server.ts). */
export interface BlogPostMeta {
  /** Always trailing-slashed, e.g. "/blog/welcome/". */
  routePath: string
  title: string
  description: string
  /** ISO date (YYYY-MM-DD). */
  date: string
  /** Permanent station number: the order the posts went up. Never reused. */
  stop: number
  lines: BlogLineKey[]
  minutes: number
  image?: string
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export function blogDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}
