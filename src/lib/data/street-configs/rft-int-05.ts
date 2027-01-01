import type { Segment, SegmentItem, StreetConfig, ViewerData } from '$lib/viewer/types'
import { stageFacet } from './_retrofit-40'

// Safer crossing upgrade, RFT-INT-05. Citation numbers are the page's References.
// One street between intersections, the crossing at 120 ft, 70 ft from
// property line to property line in all three states. Modeled on int-mpc-08.ts.
//
// Sourced or decided: 30 ft clear of parking at 26 to 35 mph, yield lines 30 to
// 50 ft back, lights 10 to 15 ft ahead of the crosswalk, and the raised
// crosswalk's limits [1]; an 8 ft island, 7 ft one-way raised bike lanes, 10 ft
// ladder bars, 10 ft lanes, 6 ft sidewalks (docs/decisions.md). The finished
// side is Default Collector's (col-def-01.ts): walk 6, bike 7, strip 4, lane 10.
// The 4 ft drivable edge beside the median keeps 14 ft clear for fire trucks.
// That rule is the Arterial's (docs/decisions.md, 2026-12-30); using it on a
// 30 mph Collector with a median is this page's choice, and the page says so.
// TYPICAL (not sourced): the street before (5 ft walks, 6 ft strips, four 12 ft
// lanes), the first step's 20 ft island, its posts and tapers, sign and tree
// spacing. Sums: 5+6+48+6+5 = 70; 2(6+7+4+10+4)+8 = 70.
//
// The drawing can't show yield lines, so the description says where they go.

const AT = 120
const HALF = 5

// A light 10 ft ahead of the crosswalk on the side drivers come from, and a
// warning sign at it. The right side travels up the drawing (from 0).
const light = (s: 'l' | 'r'): SegmentItem => ({ type: 'street-light', start: s === 'r' ? AT - HALF - 10 : AT + HALF + 10 })
const sign = (s: 'l' | 'r'): SegmentItem => ({ type: 'sign', start: s === 'r' ? AT - HALF - 2 : AT + HALF + 2 })
const trees: SegmentItem = { type: 'tree', spacing: 30 }

const walk = (s: 'l' | 'r', width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })
const strip = (s: 'l' | 'r', width: number, items: SegmentItem[]): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items })
const lane = (id: string, width: number, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'travel-lane', width, direction })
const bike = (s: 'l' | 'r'): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: s === 'l' ? 'inbound' : 'outbound', level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' })
const edge = (s: 'l' | 'r'): Segment => ({ id: `de-${s}`, type: 'buffer', width: 4, level: 'sidewalk', surface: 'pavers', label: 'Drivable edge', shortLabel: 'Edge' })
// Posts along both edges of the temporary island, with the walking path left clear.
const posts: SegmentItem[] = [-10, -7, 7, 10].flatMap(y => [1, 7].map((offset): SegmentItem => ({ type: 'bollard', start: AT + y, offset, label: 'Bendable post' })))
// Zero wide along the street; an override opens it at the crossing.
const temporary: Segment = { id: 'isle', type: 'buffer', width: 0, label: 'Temporary island', shortLabel: 'Island', items: posts }
const refuge: Segment = { id: 'isle', type: 'buffer', width: 0, level: 'sidewalk', surface: 'pavers', label: 'Refuge island', shortLabel: 'Island' }

const street = (rest: Pick<StreetConfig, 'segments' | 'features' | 'overrides'>): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'lawn', right: 'lawn' },
  length: 220,
  sections: [
    { id: 'crossing', label: 'At the crossing', at: AT },
    { id: 'midblock', label: 'Midblock', at: 60 },
  ],
  ...rest,
})

const four = (first: boolean): Segment[] => [
  walk('l', 5),
  strip('l', 6, first ? [trees, light('l'), sign('l')] : [trees]),
  lane('lx-l', 12, 'inbound'),
  lane('ln-l', 12, 'inbound'),
  ...(first ? [temporary] : []),
  lane('ln-r', 12, 'outbound'),
  lane('lx-r', 12, 'outbound'),
  strip('r', 6, first ? [trees, light('r'), sign('r')] : [trees]),
  walk('r', 5),
]

const before = street({
  segments: four(false),
  features: [{ id: 'xw', type: 'crosswalk', at: AT, length: 6, marking: 'lines' }],
})

const first = street({
  segments: four(true),
  features: [{ id: 'xw', type: 'crosswalk', at: AT, length: 10, detectableWarnings: true }],
  overrides: [{ id: 'ti', type: 'median-start', from: AT - 10, to: AT + 10, taper: 15, widths: { 'isle': 8, 'lx-l': 10, 'ln-l': 10, 'ln-r': 10, 'lx-r': 10 }, label: 'Temporary island' }],
})

const finished = street({
  segments: [
    walk('l', 6), bike('l'), strip('l', 4, [trees, light('l'), sign('l')]),
    lane('ln-l', 10, 'inbound'), edge('l'),
    refuge,
    { id: 'md', type: 'median', width: 8, label: 'Raised median', shortLabel: 'Median' },
    edge('r'), lane('ln-r', 10, 'outbound'),
    strip('r', 4, [trees, light('r'), sign('r')]), bike('r'), walk('r', 6),
  ],
  features: [{ id: 'xw', type: 'raised-crosswalk', at: AT, length: 10, across: ['bk-l', 'ln-l', 'de-l', 'de-r', 'ln-r', 'bk-r'], detectableWarnings: true, label: 'Raised crosswalk' }],
  // Named in `across` so nobody is drawn waiting on a drivable edge.
  // The planted median is paved where people cross and wait.
  overrides: [{ id: 'ri', type: 'wide-bay', from: AT - HALF, to: AT + HALF, taper: 0.5, widths: { isle: 8, md: 0 }, label: 'Refuge island, 8 ft' }],
})

const data: ViewerData = {
  id: 'RFT-INT-05',
  views: [
    { id: 'plan', label: 'Top down', kind: 'plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [stageFacet],
  configs: [
    {
      id: 'before',
      description: 'A typical four-lane street, not a real one, posted at 35 mph with about 8,000 vehicles a day. The crosswalk is two painted lines between intersections, with no light, sign or island. A person crosses four 12 ft lanes, 48 ft, in one go. A driver in the near lane may stop while a driver in the next lane doesn\'t see why. Each side has a 6 ft planting strip and a 5 ft sidewalk. Right of way: 70 ft.',
      config: before,
    },
    {
      id: 'after',
      when: { stage: 'first' },
      description: 'The same street after work that moves no curbs. The crosswalk has wide bars, 10 ft across, with warning strips at both curbs. At the crossing the four lanes narrow to 10 ft, which frees 8 ft in the middle for a temporary island of paint and bendable posts. People cross two lanes, 20 ft, then wait and cross two more. Each approach gets a warning sign and a light 10 ft ahead of the crosswalk. Not drawn: yield lines and signs 30 to 50 ft back, and no parking within 30 ft. The posts only mark the island and don\'t stop a car, and people still cross two lanes going the same way, so this is a temporary step. Right of way: 70 ft.',
      cite: [1],
      config: first,
    },
    {
      id: 'after',
      when: { stage: 'finished' },
      description: 'The finished street, now a 30 mph Collector with one 10 ft lane each way. People walk straight across at sidewalk height, and cars go up and over. They cross one lane, can wait on an 8 ft island in the raised median, then cross the other. Beside the median on each side is a 4 ft paved edge with a low, sloped curb, so a fire truck has 14 ft clear. Curbs move: each side now has a 4 ft planting strip, a 7 ft raised bike lane and a 6 ft sidewalk. The raised crosswalk fits here because the street is 30 mph, has two lanes and carries under 9,000 vehicles a day. Right of way: 70 ft.',
      cite: [1],
      config: finished,
    },
  ],
}

export default data
