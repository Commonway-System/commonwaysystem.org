import type { ConfigEntry, Facet, FrontageType, Segment, StreetConfig, ViewSpec } from '$lib/viewer/types'

// The 40 ft street shared by the road diet (RFT-CDR-01), the three protected
// bike lane retrofits (07, 08, 09) and the bike lane choice on parking-lane
// reallocation (05), settled 2026-12-30. No curbs move.
//
// Decided (docs/decisions.md): 7 ft one-way protected bike lanes; a
// continuous concrete curb is real protection; bendable posts only mark the
// edge and are a temporary step, up to 25 mph and 3,000 vehicles a day; no
// center turn lane on a finished Arterial. FHWA's Road Diet guide gives 40 ft
// as the width of the first known road diet, and 10 ft lanes.
// Only typical: the 3 ft width of the curb (7 + 3 + 10 + 10 + 3 + 7 = 40),
// the post spacing, the 5 ft sidewalks, and lawns or buildings beside them.

export const views: ViewSpec[] = [
  { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  { id: 'plan', label: 'Top down', kind: 'plan' },
]

export const sidewalk = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 5 })
/** A general lane; `ln-l` and `ln-r` are the two that stay. */
export const lane = (id: string, width: number, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'travel-lane', width, direction })

/** A street between two 5 ft sidewalks. */
export const street = (frontage: FrontageType, between: Segment[]): StreetConfig => ({
  kind: 'street',
  frontage: { left: frontage, right: frontage },
  segments: [sidewalk('l'), ...between, sidewalk('r')],
})

/** The finished street, or its first step in paint and posts. */
export function sharedStreet(frontage: FrontageType, stage: 'first' | 'finished'): StreetConfig {
  const first = stage === 'first'
  const bike = (s: 'l' | 'r'): Segment => ({
    id: `bk-${s}`,
    type: first ? 'bike-lane' : 'protected-bike-lane',
    width: 7,
    direction: s === 'l' ? 'inbound' : 'outbound',
    ...(first ? {} : { elementId: 'ELM-PBL-37' }),
  })
  const buffer = (s: 'l' | 'r'): Segment => first
    ? { id: `bf-${s}`, type: 'buffer', width: 3, label: 'Painted buffer', shortLabel: 'Buffer', items: [{ type: 'bollard', spacing: 10, label: 'Bendable post' }] }
    : { id: `bf-${s}`, type: 'buffer', width: 3, level: 'sidewalk', surface: 'concrete', label: 'Concrete curb', shortLabel: 'Curb' }
  return street(frontage, [bike('l'), buffer('l'), lane('ln-l', 10, 'inbound'), lane('ln-r', 10, 'outbound'), buffer('r'), bike('r')])
}

export const stageFacet: Facet = {
  id: 'stage',
  label: 'After',
  default: 'finished',
  options: [
    { id: 'first', label: 'First step' },
    { id: 'finished', label: 'Finished street' },
  ],
}

export const TEMPORARY = 'This is a temporary step. Posts only mark the edge and don\'t stop a car. The Commonway System accepts them only up to 25 mph and 3,000 vehicles a day; above that, go straight to the curb.'
export const FINISHED = 'The finished street is a 30 mph Collector. An Arterial needs a raised median, which doesn\'t fit here.'

/** The two "after" entries of the three protected bike lane pages. */
export function afterEntries(frontage: FrontageType, lead: { first: string, finished: string }): ConfigEntry[] {
  return [
    { id: 'after', when: { stage: 'first' }, description: `${lead.first} ${TEMPORARY} All 40 ft between the sidewalks is reused; no curbs move.`, config: sharedStreet(frontage, 'first') },
    { id: 'after', when: { stage: 'finished' }, description: `${lead.finished} ${FINISHED} It is still 40 ft between the sidewalks; no curbs move.`, config: sharedStreet(frontage, 'finished') },
  ]
}
