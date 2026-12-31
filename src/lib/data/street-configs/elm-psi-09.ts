import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'

// Pedestrian Safety Island / Refuge, ELM-PSI-09. Citation numbers are this
// page's own References.
//
// Sourced or decided:
//   8 ft wide, 10 ft where a main bike route crosses, 6 ft only on an existing
//   street where 8 won't fit (page, docs/decisions.md); 40 ft long, nose past
//   the crosswalk [3]; path cut through at street level [3], at least 5 ft and
//   here as wide as the 10 ft crosswalk [2]; 24 in warning strips with at
//   least 24 in of plain surface between [2]; the extra width comes from car
//   lanes, never the sidewalk or bike lane.
// Raised crosswalk by default (docs/decisions.md, 2026-12-31): the whole walk
//   level with the sidewalk, car ramps 6 ft, 36 in strips at the sidewalk ends
//   (Commonway's suggestion); only at 30 mph or less, two or three lanes, under
//   9,000 vehicles a day. The flat version stays as a choice.
// TYPICAL, not sourced: the 6 in height, the curb to curb widths (30 ft, and 26 ft for the 6 ft
//   island), the lane widths left over, 6 ft sidewalks and planting strips,
//   the ramps, and the typical version with no island.

type Width = 'eight' | 'ten' | 'six'
const SIZES: Record<Width, { island: number, lane: number, total: number }> = {
  eight: { island: 8, lane: 11, total: 30 },
  ten: { island: 10, lane: 10, total: 30 },
  six: { island: 6, lane: 10, total: 26 },
}

const street = (w: Width, island: boolean, raised = false): SiteConfig => {
  const s = SIZES[w]
  const lane = island ? s.lane : s.total / 2
  const top = 31 - s.total / 2
  const bottom = top + s.total
  const mid = top + lane
  return {
    kind: 'site',
    size: [100, 62],
    streets: [{
      id: 'st', along: 'x', at: top - 12, cast: 'none',
      segments: [
        { id: 'sw-l', type: 'sidewalk', width: 6 },
        { id: 'fs-l', type: 'furnishing', width: 6 },
        { id: 'l1', type: 'travel-lane', width: lane, direction: 'inbound' },
        ...(island ? [{ id: 'md', type: 'buffer' as const, width: s.island, surface: 'asphalt' as const, marking: 'none' as const }] : []),
        { id: 'l2', type: 'travel-lane', width: lane, direction: 'outbound' },
        { id: 'fs-r', type: 'furnishing', width: 6 },
        { id: 'sw-r', type: 'sidewalk', width: 6 },
      ],
      features: [raised
        ? { id: 'xw', type: 'raised-crosswalk', at: 50, length: 10, marking: { style: 'bars', bar: 2, clear: true }, warningDepth: 3, label: 'Raised crosswalk' }
        : { id: 'xw', type: 'crosswalk', at: 50, length: 10, marking: { style: 'bars', bar: 2, clear: true } }],
    }],
    areas: island ? [{ id: 'is', type: 'island', box: [30, mid, 40, s.island], cut: [45, 55], label: 'Refuge island', rank: 1 }] : [],
    ramps: raised ? [] : [
      { id: 'a', shape: 'straight', at: [50, top], up: 'up', width: 8, sides: 'curb', landing: 5 },
      { id: 'b', shape: 'straight', at: [50, bottom], up: 'down', width: 8, sides: 'curb', landing: 5 },
    ],
    figures: [{ who: 'wheelchair', at: [50, island ? mid + s.island / 2 : top + s.total / 2] }],
    spans: [
      { id: 'long', from: [island ? 78 : 62, top], to: [island ? 78 : 62, island ? mid : bottom], label: 'Longest stretch', rank: 1 },
      ...(island
        ? [
            { id: 'w', from: [24, mid] as [number, number], to: [24, mid + s.island] as [number, number], label: 'Island width', rank: 1 as const },
            { id: 'strip', from: [65, mid] as [number, number], to: [65, mid + 2] as [number, number], label: 'Warning strip', rank: 1 as const },
            { id: 'plain', from: [41, mid + 2] as [number, number], to: [41, mid + s.island - 2] as [number, number], label: 'Plain gap', rank: 1 as const },
            { id: 'len', from: [30, bottom - 3] as [number, number], to: [70, bottom - 3] as [number, number], label: 'Island length', rank: 2 as const },
          ]
        : []),
    ],
  }
}

const side = (w: Width, island: boolean, raised = false): CutawayConfig => {
  const s = SIZES[w]
  const lane = island ? s.lane : s.total / 2
  // Cut along the crosswalk. Flat: curb ramps down through the planting strips.
  // Raised: one level surface from sidewalk to sidewalk.
  const road = raised ? 0.5 : 0
  const far = 6 + lane * 2 + (island ? s.island : 0)
  const edge = (id: string, side: 'left' | 'right') => raised
    ? { id, type: 'walk' as const, width: 6, z: 0.5, warning: side, warningDepth: 3, label: 'Sidewalk', shortLabel: 'Walk' }
    : { id, type: 'walk' as const, width: 6, z: side === 'right' ? 0.5 : 0, zEnd: side === 'right' ? 0 : 0.5, warning: side, label: 'Curb ramp', shortLabel: 'Ramp' }
  return {
    kind: 'cutaway',
    ground: [
      edge('r1', 'right'),
      { id: 'l1', type: 'road', width: lane, z: road, label: 'Travel lane' },
      ...(island ? [{ id: 'is', type: 'walk' as const, width: s.island, z: road, warning: 'both' as const, label: 'Refuge island', shortLabel: 'Island' }] : []),
      { id: 'l2', type: 'road', width: lane, z: road, label: 'Travel lane' },
      edge('r2', 'left'),
    ],
    things: [
      { id: 'car', type: 'car', x: 10.5, on: 'l1' },
      // The island's raised end stands behind a path cut at street level. Beside a raised crosswalk it is flush with the path.
      ...(island && !raised ? [{ id: 'end', type: 'island-end' as const, x: 6 + lane + s.island / 2, on: 'is', length: s.island }] : []),
    ],
    people: [{ who: 'wheelchair', x: island ? 6 + lane + s.island / 2 : 8 + lane, on: island ? 'is' : 'l2', facing: 'right' }],
    heights: raised ? [{ id: 'h', from: 0, to: 0.5, x: far + 3, label: 'Raised', rank: 1 }] : [],
    spans: [
      { id: 'long', from: 6, to: island ? 6 + lane : 6 + s.total, z: 6, label: 'Longest stretch', rank: 1 },
      ...(island
        ? [
            { id: 'w', from: 6 + lane, to: 6 + lane + s.island, z: 7.4, label: 'Island width', rank: 1 as const },
            { id: 'plain', from: 8 + lane, to: 4 + lane + s.island, z: 1.4, label: 'Plain', rank: 2 as const },
          ]
        : []),
    ],
  }
}

const typical = (w: Width, description: string): ConfigEntry => ({
  id: 'baseline', when: { width: w }, label: 'Typical, no island', shortLabel: 'Typical',
  config: street(w, false), cutaway: side(w, false), description, cite: [1],
})
const commonway = (w: Width, level: 'raised' | 'flat', description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { width: w, level }, config: street(w, true, level === 'raised'), cutaway: side(w, true, level === 'raised'), description, cite })

const RAISED = 'The crosswalk is raised, the Commonway System\'s default: level with the sidewalk, so the whole walk is flat, 6 in above the lanes. Cars climb a 6 ft ramp on each side, and 36 in warning strips mark the sidewalk ends. It suits this two-lane street at 30 mph or less with under 9,000 vehicles a day.'

const NO_ISLAND = (total: number) =>
  `A typical crossing with no island, between intersections on a two-way street. A marked crosswalk 10 ft wide runs from curb ramp to curb ramp. A person has to cross ${total} ft in one go, judging traffic from both directions at once, with nowhere to stop. That is hardest for people who move slowly or find it hard to judge gaps in traffic. The side view cuts across the street along the crosswalk, with a person just past the middle.`

const data: ViewerData = {
  id: 'ELM-PSI-09',
  views: [
    { id: 'street', label: 'On the street', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'width',
    label: 'Island width',
    default: 'eight',
    options: [
      { id: 'eight', label: '8 ft' },
      { id: 'ten', label: '10 ft, bike route', note: 'Use 10 ft where a main bike route crosses. This number is the Commonway System\'s own.' },
      { id: 'six', label: '6 ft, existing street', note: 'Use 6 ft only on an existing street where 8 ft won\'t fit. A 6 ft island beats none.' },
    ],
  }, {
    id: 'level',
    label: 'Crosswalk',
    default: 'raised',
    options: [
      { id: 'raised', label: 'Raised', advice: 'preferred', note: 'Raised fits streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day. Elsewhere, build a flat crosswalk with the treatment that street needs.' },
      { id: 'flat', label: 'At street level' },
    ],
  }],
  configs: [
    typical('eight', NO_ISLAND(30)),
    typical('ten', NO_ISLAND(30)),
    typical('six', NO_ISLAND(26)),
    commonway('eight', 'raised', `A refuge island 8 ft wide and 40 ft long sits mid-street, between intersections. People cross one 11 ft lane, stop, then cross the other. A path 10 ft wide runs through the island, with a 24 in warning strip at each edge and 4 ft of plain surface between. ${RAISED} The space comes from the car lanes.`, [2, 3, 4]),
    commonway('ten', 'raised', `Where a main bike route crosses, the refuge island is 10 ft wide and 40 ft long. People cross one 10 ft lane, stop, then cross the other. A path 10 ft wide runs through the island, with a 24 in warning strip at each edge and 6 ft of plain surface between. ${RAISED} The extra width comes from the car lanes.`, [2, 3, 6]),
    commonway('six', 'raised', `On an existing street 26 ft wide, where 8 ft won't fit, a 6 ft island still helps. It is 40 ft long, and people cross one 10 ft lane at a time. A path 10 ft wide runs through it, with a 24 in warning strip at each edge and just 2 ft of plain surface between, the least allowed. ${RAISED}`, [2, 3, 5]),
    commonway('eight', 'flat', 'A raised island 8 ft wide and 40 ft long sits in the middle of a two-way street, between intersections. People cross one 11 ft lane, stop, then cross the other, so the longest stretch is 11 ft. A level path 10 ft wide is cut through at street level, as wide as the crosswalk. A 24 in warning strip marks each edge, with 4 ft of plain surface between. The island\'s ends reach past the crosswalk. The space comes from the car lanes, not the sidewalks. The crosswalk here is flat, with curb ramps, for streets where a raised one does not fit.', [2, 3, 4]),
    commonway('ten', 'flat', 'Where a main bike route crosses, the island is 10 ft wide and 40 ft long, in the middle of a two-way street between intersections. People cross one 10 ft lane, stop, then cross the other. A level path 10 ft wide is cut through at street level, with a 24 in warning strip at each edge and 6 ft of plain surface between. The island\'s ends reach past the crosswalk. The extra width comes from the car lanes, never from the sidewalks or bike lanes. The crosswalk here is flat, with curb ramps, for streets where a raised one does not fit.', [2, 3, 6]),
    commonway('six', 'flat', 'On an existing street only 26 ft wide, where an 8 ft island won\'t fit, a 6 ft island still helps. It is 40 ft long, and people cross one 10 ft lane at a time. A level path 10 ft wide is cut through at street level. A 24 in warning strip marks each edge, leaving just 2 ft of plain surface between, which is the least allowed. The island\'s ends reach past the crosswalk. On new and rebuilt streets the island is at least 8 ft. The crosswalk here is flat, with curb ramps, for streets where a raised one does not fit.', [2, 3, 5]),
  ],
}

export default data
