import type { PatternScale, ScaleGroup } from './scales.js'

type Status = 'recommended' | 'situational' | 'avoid' | 'descriptive'

/** One pattern or Retrofit Strategy on its index page, built from the page's own frontmatter (src/lib/server/index-cards.ts). */
export interface IndexEntry {
  href: string
  id: string
  title: string
  description: string
  classification: PatternScale
  /** The sections it's listed in, its own first. Listed twice, it still counts once. */
  groups: string[]
  image?: string
  status?: Status
  ratings?: { status: Status, where: string }[]
  /** Filter values by facet key, e.g. { rating: ['recommended'], at: ['Urban'] }. */
  facets: Record<string, string[]>
}

/** A set of filter buttons. Choosing several shows entries that match any of them. */
export interface IndexFacet {
  /** Also the name in the address, e.g. ?rating=avoid. */
  key: string
  legend: string
  note?: string
  options: { value: string, label: string }[]
  /** Folded behind a "More filters" button. */
  fold?: boolean
}

export interface IndexData {
  /** What the entries are called in the count, e.g. "patterns". */
  noun: string
  nameHint: string
  groups: ScaleGroup[]
  facets: IndexFacet[]
  entries: IndexEntry[]
}
