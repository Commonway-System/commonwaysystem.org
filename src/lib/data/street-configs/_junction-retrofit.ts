import type { Move, Point } from '$lib/viewer/junction/types'
import type { ConfigEntry, Facet, Segment, StreetConfig, ViewerData, ViewSpec } from '$lib/viewer/types'

// Shared by the three intersection retrofits that are exceptions to the
// roundabout default: Median U-Turn (rft-int-02.ts), Restricted Crossing
// U-Turn (03) and Displaced Left-Turn (04).

export const VIEWS: ViewSpec[] = [
  { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
  { id: 'section', label: 'Cross-section', kind: 'cross-section' },
]

/** After: the page's own design, or the roundabout that comes first (settled with Kevin, 2026-12-31). */
export const fixFacet = (design: string): Facet => ({
  id: 'fix',
  label: 'After',
  default: 'design',
  options: [
    { id: 'design', label: design, advice: 'discouraged', note: 'An exception, not a first choice: only with written reasons why a roundabout won\'t work here.' },
    { id: 'roundabout', label: 'Roundabout instead', advice: 'preferred' },
  ],
  why: { href: '#applicability-and-thresholds', label: 'When this applies' },
})

/** The target pattern's own Commonway System version, for one choice on that page. */
export const target = (data: ViewerData, when: Record<string, string> = {}): ConfigEntry =>
  data.configs.find(e => e.id === 'commonway' && Object.entries(when).every(([k, v]) => e.when?.[k] === v))!

export const feet = (list: Segment[]) => Math.round(list.reduce((t, s) => t + s.width, 0) * 10) / 10
export const widthOf = (list: Segment[], id: string) => list.find(s => s.id === id)!.width

/** Points as they'd be seen after half a turn: the same trip from the opposite side. */
export const turned = (points: Move['points']): Move['points'] => points.map(p => Array.isArray(p) ? (p.length === 3 ? [-p[0], -p[1], p[2]] : [-p[0], -p[1]]) : p)
/** Points along a circle round the middle, by compass bearing, every 15 degrees; drivers and riders go from a higher bearing to a lower one. */
export const round = (r: number, from: number, to: number): Point[] => {
  const n = Math.ceil(Math.abs(from - to) / 15)
  return Array.from({ length: n + 1 }, (_, i): Point => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180
    return [r * Math.sin(a), -r * Math.cos(a)]
  })
}

/** The slice at a one-lane roundabout's crosswalk. `half` is one side, from the outside in. */
export function roundaboutSlice(half: Segment[], lane: number, splitter: number, width: number, frontage: 'lawn' | 'field', extra: Partial<StreetConfig> = {}): StreetConfig {
  const right = [...half].reverse().map((s): Segment => ({ ...s, id: s.id.replace(/-l$/, '-r'), ...(s.direction ? { direction: 'outbound' as const } : {}) }))
  return {
    kind: 'street',
    frontage: { left: frontage, right: frontage },
    length: 120,
    segments: [
      ...half,
      { id: 'ln-l', type: 'travel-lane', width: lane, direction: 'inbound' },
      { id: 'md', type: 'buffer', width: splitter, level: 'sidewalk', surface: 'pavers', label: 'Refuge island', shortLabel: 'Island' },
      { id: 'ln-r', type: 'travel-lane', width: lane, direction: 'outbound' },
      ...right,
    ],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
    features: [{ id: 'xw', type: 'raised-crosswalk', at: 60, length: width, marking: 'bars', detectableWarnings: true, label: 'Raised crossing' }],
    ...extra,
  }
}
