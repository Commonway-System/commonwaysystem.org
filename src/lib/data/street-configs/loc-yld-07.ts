import type { CurbBay, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Yield Street, LOC-YLD-07.
// Citation numbers are this page's own References. Roadway widths, curb to curb:
//   Baseline: Oregon, 28 ft with parking on both sides and a 12 to 14 ft clear
//     lane [2], so 7 + 14 + 7.
//   NACTO: 24 to 28 ft [1]; drawn at 26, the middle.
//   Complete Streets: a CITY GUIDE, Seattle: 25 ft, two 7 ft parking lanes and an
//     11 ft lane [4].
//   Commonway System: 26 ft, 7 + 12 + 7; gaps with 20 ft clear at least every
//     300 ft; no more than 60% full (docs/decisions.md, 2026-12-29).
// The 6 ft sidewalk and planted strip are Default Local's, on every rung, so only
// the roadway changes. Not sourced, drawn as typical: where cars park, the length
// of the gap (28 ft), and tree spacing.
//
// The bays only place the parked cars. The street has no lane or stall markings,
// so the parking lanes are marking 'none', which leaves out every painted line.
// 20 ft clear needs both curbs open at once: 12 + 7 is only 19 ft.

type Side = 'l' | 'r'
const cars = (...spans: [number, number][]): CurbBay[] => spans.map(([a, b]) => ({ use: 'parking', at: (a + b) / 2, length: b - a }))

/** Staggered, with both curbs open from 100 to 128 ft. */
const STAGGERED = { l: cars([14, 80], [128, 194]), r: cars([34, 100], [172, 238]) }
/** Mostly full, as on a street where nothing keeps gaps open. */
const FULL = { l: cars([4, 114], [130, 240]), r: cars([4, 92], [108, 240]) }

const verge = (s: Side): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 6 },
  { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30, start: s === 'l' ? 0 : 15 }] },
]

function street(lane: number, bays: Record<Side, CurbBay[]>, gap: boolean): StreetConfig {
  const pk = (s: Side): Segment => ({ id: `pk-${s}`, type: 'parking', width: 7, marking: 'none', betweenBays: 'street', bays: bays[s], label: 'Parking' })
  return {
    kind: 'street',
    frontage: { left: 'lawn', right: 'lawn' },
    segments: [...verge('l'), pk('l'), { id: 'ln', type: 'travel-lane', width: lane, direction: 'both', marking: 'none', label: 'One shared lane', shortLabel: 'Shared' }, pk('r'), ...verge('r').reverse()],
    length: 244,
    sections: [
      { id: 'parked', label: 'Beside parked cars', at: 60 },
      ...(gap ? [{ id: 'gap', label: 'At a passing gap', at: 114 }] : []),
    ],
  }
}

const SIDES = 'On each side are a 6 ft planted strip with trees and a 6 ft sidewalk, the Default Local widths.'

const data: ViewerData = {
  id: 'LOC-YLD-07',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `Oregon's guide for a street with parking on both sides: 28 ft curb to curb, with two 7 ft parking lanes and one shared 14 ft lane. The curbs are drawn mostly full, to show what happens where nothing keeps gaps open. Oregon itself says a lane this wide works only with frequent places to pull over. ${SIDES} Right of way: 52 ft.`,
      cite: [2],
      config: street(14, FULL, false),
    },
    {
      id: 'nacto',
      description: `NACTO's yield street, drawn 26 ft curb to curb, the middle of its 24 to 28 ft. Two 7 ft parking lanes leave one shared 12 ft lane. Parking is staggered and about half full, as NACTO recommends. NACTO gives no spacing for the gaps. ${SIDES} Right of way: 50 ft.`,
      cite: [1],
      config: street(12, STAGGERED, true),
    },
    {
      id: 'complete-streets',
      label: 'Complete Streets (city guide: Seattle)',
      shortLabel: 'Complete Streets',
      description: `A city guide, not the Complete Streets coalition's. Seattle's street of this kind is 25 ft curb to curb: two 7 ft parking lanes and one shared 11 ft lane. Its page gives no spacing for gaps; the parked cars are drawn staggered. ${SIDES} Right of way: 49 ft.`,
      cite: [4],
      config: street(11, STAGGERED, true),
    },
    {
      id: 'commonway',
      description: `A quiet street for up to 1,000 vehicles a day, 26 ft curb to curb. Two 7 ft parking lanes leave one shared 12 ft lane for both directions, so a driver pulls into a gap to let an oncoming car pass. Parking is staggered and about half full, under the 60% limit. In one place both curbs are open together, which makes a planned passing gap with at least 20 ft clear, also needed by fire trucks. There is a gap like this at least every 300 ft. There is no center line and there are no painted lines. ${SIDES} Right of way: 50 ft.`,
      cite: [1, 2],
      config: street(12, STAGGERED, true),
    },
  ],
}

export default data
