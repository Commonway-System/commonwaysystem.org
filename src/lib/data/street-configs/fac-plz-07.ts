import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { P, SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'

// Plaza / Parklet, FAC-PLZ-07. Citation numbers are this page's References.
// Sourced or decided, parklet:
//   posted 25 mph or less [4] and measured at 25 or less (Commonway's own);
//   no crossing within 20 ft, the pair of spaces 40 ft, a 3 ft gap at each end,
//   7 ft deck, 1 ft from the travel lane, deck level with the curb, 6 by 6 in
//   drain channel, 3 ft opening for firefighters [8]; heavy planters facing
//   traffic, wheel stops and reflective posts at both ends (docs/decisions.md,
//   [7][8]); railing no higher than 3 ft [6] or 42 in [8]; no parklet where the
//   bike lane runs next to the sidewalk.
// Sourced or decided, plaza:
//   double white line with posts or heavy objects, no parking inside, a paint
//   trial first [1]; sites under 2,000 sq ft discouraged [2]; warning strips at
//   crosswalks [3]; a clear path at least 6 ft wide with an edge people can feel
//   and see (docs/decisions.md, curbless streets).
// NACTO's parklet (4 ft gap, one space from the corner [6]) is not a separate
//   version: it would look the same here.
// TYPICAL, not sourced: the street (12 ft sidewalk, 10 ft lanes, 8 ft parking,
//   8 ft far sidewalk), tables and planters, where the firefighter opening is,
//   the plaza's shape (a wedge in front of a slanted building, about 2,200 sq ft),
//   its furniture, and the 1 ft brick edge.

const SIDEWALK = 12
const street: Segment[] = [
  { id: 'sw-l', type: 'sidewalk', width: 8 },
  { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound', marking: 'none' },
  { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound', marking: 'none', label: 'Travel lane' },
  { id: 'pk', type: 'parking', width: 8, marking: 'none' },
  { id: 'sw-r', type: 'sidewalk', width: SIDEWALK },
]

// ---------------------------------------------------------------------------
// Parklet. Down the drawing: far sidewalk 0 to 8, lanes to 28, parking 28 to 36,
// sidewalk to 48, café to 54. The crosswalk is x 0 to 10, the two spaces 30 to 70.

const base: Pick<SiteConfig, 'kind' | 'size' | 'streets' | 'areas'> = {
  kind: 'site',
  size: [86, 54],
  streets: [{ id: 'st', along: 'x', at: 0, segments: street, cast: 'none', features: [{ id: 'xw', type: 'crosswalk', at: 5, length: 10, label: 'Crosswalk' }] }],
  areas: [{ id: 'shop', type: 'building', box: [0, 48, 86, 6], label: 'Café', rank: 3, doors: [{ at: [56, 48] }] }],
}

const parklet: SiteConfig = {
  ...base,
  areas: [
    ...base.areas!,
    { id: 'deck', type: 'deck', box: [33, 29, 15.5, 7], open: ['down'], label: 'Parklet deck', rank: 1 },
    { id: 'deck2', type: 'deck', box: [51.5, 29, 15.5, 7], open: ['down'] },
    { id: 'gap', type: 'walk', box: [48.5, 29, 3, 7], label: 'Opening for firefighters' },
  ],
  things: [
    { id: 'tables', type: 'table', at: [[41, 32.8], [57, 32.8], [63.2, 32.8]] },
    { id: 'edge', type: 'planter', at: [[46, 30.3], [53.6, 30.3]], size: 1.8 },
    { id: 'planters', type: 'planter', at: [[34.3, 30.3], [34.3, 32.6], [34.3, 34.9]], size: 2.3, label: 'Heavy planters', rank: 1 },
    { id: 'ws', type: 'wheel-stop', at: [[30, 32], [70, 32]], facing: 'right', size: 5, label: 'Wheel stops' },
    { id: 'fp', type: 'flex-post', at: [[30, 28.8], [70, 28.8]], label: 'Reflective posts' },
  ],
  figures: [{ who: 'sedan', at: [74, 23], turn: -90 }, { who: 'walker', at: [24, 41], turn: -90 }, { who: 'walker', at: [72, 45], turn: 90 }],
  spans: [
    { id: 'corner', from: [10, 26], to: [30, 26], label: 'Crosswalk to the space', rank: 1 },
    { id: 'end', from: [30, 38], to: [33, 38], label: 'Gap at each end', rank: 1 },
    { id: 'len', from: [33, 40.5], to: [67, 40.5], label: 'Deck length' },
    { id: 'buffer', from: [60, 28], to: [60, 29], label: 'Buffer' },
  ],
}

const parkletBefore: SiteConfig = {
  ...base,
  figures: [
    { who: 'sedan', at: [20, 23], turn: -90 },
    { who: 'sedan', at: [40, 32], turn: -90 },
    { who: 'sedan', at: [60, 32], turn: -90 },
    { who: 'walker', at: [24, 41], turn: -90 },
    { who: 'walker', at: [72, 45], turn: 90 },
  ],
}

// ---------------------------------------------------------------------------
// Plaza. A building with a slanted face leaves a wedge of roadway. Its face is
// y = 24 - 0.18x; the 6 ft path runs below it, then the 1 ft edge, then the
// plaza down to the double line (48 to 50) beside the travel lane (from 50).

const along = (x0: number, x1: number, from: number, to: number): P[] => [
  [x0, from - 0.18 * x0], [x1, from - 0.18 * x1], [x1, to - 0.18 * x1], [x0, to - 0.18 * x0],
]
const wedge = (x0: number, x1: number, top: number, bottom: number): P[] => [[x0, top - 0.18 * x0], [x1, top - 0.18 * x1], [x1, bottom], [x0, bottom]]

const corner: Pick<SiteConfig, 'kind' | 'size' | 'ground' | 'streets'> = {
  kind: 'site',
  size: [100, 78],
  ground: 'walk',
  streets: [{ id: 'st', along: 'x', at: 50, segments: [street[1], street[2], street[0]], cast: 'none', features: [{ id: 'xw', type: 'crosswalk', at: 78, length: 10, label: 'Crosswalk' }] }],
}
const shops = { id: 'shop', type: 'building' as const, points: [[0, 0], [100, 0], [100, 6], [0, 24]] as P[], label: 'Shops', rank: 3 as const }

const plaza: SiteConfig = {
  ...corner,
  areas: [
    shops,
    { id: 'path', type: 'walk', points: along(0, 100, 24, 30), label: 'Clear walking path', rank: 1 },
    { id: 'edge', type: 'walk', points: along(0, 100, 30, 31), surface: 'brick', label: 'Edge felt by foot or cane' },
    { id: 'plz', type: 'plaza', points: wedge(8, 92, 31, 48), label: 'Plaza', rank: 1 },
    { id: 'line', type: 'marked', box: [8, 48, 65, 2], surface: 'asphalt', label: 'Double white line', rank: 1 },
    { id: 'line2', type: 'marked', box: [83, 48, 9, 2], surface: 'asphalt' },
    { id: 'land', type: 'walk', box: [73, 48, 10, 2], warning: ['down'], label: 'Warning strip' },
  ],
  rows: [{ id: 'racks', type: 'rack', at: [78, 22], count: 3, facing: 'down', pitch: 4, full: 0.67, label: 'Bike racks' }],
  things: [
    { id: 'planters', type: 'planter', at: [[11, 45.6], [20, 45.6], [29, 45.6], [38, 45.6], [47, 45.6], [56, 45.6], [65, 45.6], [88, 45.6]], size: 3, label: 'Heavy planters', rank: 1 },
    { id: 'trees', type: 'tree', at: [[18, 39], [43, 34], [68, 30]], size: 15, label: 'Shade trees' },
    { id: 'tables', type: 'table', at: [[31, 38], [56, 29], [56, 40]] },
    { id: 'bench', type: 'bench', at: [[68, 41], [84, 36]], facing: 'up' },
    { id: 'lights', type: 'street-light', at: [[10, 43], [90, 42]] },
  ],
  figures: [{ who: 'sedan', at: [40, 65], turn: -270 }, { who: 'sedan', at: [30, 55], turn: -90 }, { who: 'walker', at: [30, 21.6], turn: -100 }, { who: 'wheelchair', at: [72, 36], turn: 90 }, { who: 'adult-child', at: [42, 43], turn: -90 }],
  spans: [{ id: 'path-width', from: [90, 7.8], to: [90, 13.8], label: 'Path width', rank: 1 }],
}

const plazaBefore: SiteConfig = {
  ...corner,
  // No curb between the leftover asphalt and the travel lane.
  streets: [{ ...corner.streets![0], curbless: true }],
  areas: [
    shops,
    { id: 'path', type: 'walk', points: along(0, 100, 24, 30), label: 'Sidewalk', rank: 1 },
    { id: 'asphalt', type: 'paving', points: wedge(8, 92, 30, 50), label: 'Open asphalt', rank: 1 },
  ],
  figures: [{ who: 'sedan', at: [30, 43], turn: -90 }, { who: 'suv', at: [60, 29], turn: -100 }, { who: 'sedan', at: [30, 55], turn: -90 }, { who: 'walker', at: [30, 21.6], turn: -100 }],
}

// ---------------------------------------------------------------------------
// Side views: x runs from the building to the middle of the street.

const lane = { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' } as const
const parkletSide: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: SIDEWALK, z: 0.5, label: 'Sidewalk' },
    { id: 'deck', type: 'deck', width: 7, z: 0.5, drain: { side: 'left', size: 0.5 }, label: 'Parklet deck', shortLabel: 'Deck' },
    { id: 'buffer', type: 'parking', width: 1, z: 0, label: 'Buffer', shortLabel: 'Buffer' },
    lane,
  ],
  things: [
    { id: 'table', type: 'table', x: 14.4, on: 'deck' },
    { id: 'planter', type: 'planter', x: 17.8, on: 'deck', size: 1.4, label: 'Planter' },
    { id: 'rail', type: 'railing', x: 18.8, on: 'deck', size: 3, label: 'Railing' },
    { id: 'moving', type: 'car', x: 25, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 5, on: 'sw' }],
  heights: [{ id: 'rail', x: 19.6, from: 0.5, to: 3.5, label: 'Railing height' }],
  detail: {
    x: 12.3, z: 0.25, radius: 1, label: 'Drain channel',
    heights: [{ from: 0, to: 0.5, x: 12.2, label: 'Deep' }],
    spans: [{ from: 12, to: 12.5, z: -0.15, label: 'Wide' }],
  },
}
const parkletSideBefore: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: SIDEWALK, z: 0.5, label: 'Sidewalk' },
    { id: 'deck', type: 'parking', width: 8, z: 0, label: 'Parking' },
    lane,
  ],
  things: [
    { id: 'parked', type: 'car', x: 16, on: 'deck' },
    { id: 'moving', type: 'car', x: 25, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 5, on: 'sw' }],
}
const plazaSide: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'path', type: 'walk', width: 6, z: 0.5, label: 'Clear walking path', shortLabel: 'Path' },
    { id: 'edge', type: 'walk', width: 1, z: 0.5, surface: 'brick', label: 'Edge', shortLabel: 'Edge' },
    { id: 'plz', type: 'walk', width: 26, z: 0.5, surface: 'pavers', label: 'Plaza' },
    { id: 'line', type: 'parking', width: 2, z: 0, label: 'Line', shortLabel: 'Line' },
    lane,
  ],
  things: [
    { id: 'tree', type: 'tree', x: 16, on: 'plz', size: 17, label: 'Shade tree' },
    { id: 'bench', type: 'bench', x: 23, on: 'plz', facing: 'left' },
    { id: 'planter', type: 'planter', x: 30.8, on: 'plz', size: 3, label: 'Heavy planter' },
    { id: 'moving', type: 'car', x: 40, on: 'ln' },
  ],
  people: [{ who: 'cane', x: 3, on: 'path', facing: 'right' }, { who: 'seated', x: 23, on: 'plz', facing: 'left' }],
}
const plazaSideBefore: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'path', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
    { id: 'plz', type: 'road', width: 29, z: 0, label: 'Open asphalt' },
    lane,
  ],
  things: [
    { id: 'parked', type: 'car', x: 18, on: 'plz' },
    { id: 'moving', type: 'car', x: 40, on: 'ln' },
  ],
  people: [{ who: 'walker', x: 3, on: 'path' }],
}

const entry = (id: 'baseline' | 'commonway', kind: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id, when: { kind }, ...(id === 'baseline' ? { label: 'Before' } : {}), config, cutaway, description, cite })

const data: ViewerData = {
  id: 'FAC-PLZ-07',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'kind',
    label: 'Parklet or plaza',
    default: 'parklet',
    options: [
      { id: 'parklet', label: 'Parklet', advice: 'discouraged', note: 'Parklets are rated Situational. They go only on streets posted at 25 mph or less, where 85 of 100 drivers are measured at or under 25 mph.' },
      { id: 'plaza', label: 'Plaza' },
    ],
    why: { href: '#where-a-parklet-fits', label: 'More on where a parklet fits' },
  }],
  configs: [
    entry('baseline', 'parklet', parkletBefore, parkletSideBefore, 'Before the parklet, two parked cars fill two spaces along the curb, in front of a café. Seating would have to fit on the 12 ft sidewalk, where people also walk. The nearest space starts 20 ft past a crosswalk, which keeps the corner clear. The street has no bike lane next to the sidewalk, and it is posted at 25 mph or less. The street drawn here, with its 12 ft sidewalk and 10 ft lanes, is a typical example, not a rule.', [4]),
    entry('commonway', 'parklet', parklet, parkletSide, 'A parklet takes the two spaces in front of a café, 40 ft in all. A deck 7 ft deep and 34 ft long sits level with the curb, with a 3 ft gap at each end and 1 ft to the travel lane. A drain channel at least 6 by 6 in stays open at the curb. Heavy planters face oncoming traffic, and wheel stops and reflective posts mark both ends. A 3 ft opening lets firefighters through. A railing runs along the street side, up to 3 ft high in NACTO guidance or 42 in in San Francisco. No crosswalk is within 20 ft, and there is no bike lane to cross. At least 5% of tables, and never fewer than one, are accessible.', [3, 6, 7, 8]),
    entry('baseline', 'plaza', plazaBefore, plazaSideBefore, 'Before the plaza, a building with a slanted face leaves a wedge of leftover roadway between its narrow sidewalk and the travel lane. It is open asphalt that no one needs for driving. Cars stop or cut across it, and people have nowhere to stay. A crosswalk reaches the far side of the street. The shape of the corner is a typical example. Sites like this, with pavement to spare, are one place where a plaza can fit. A quiet block where many people walk is another.', [1, 2]),
    entry('commonway', 'plaza', plaza, plazaSide, 'A plaza on the same leftover roadway, about 2,200 sq ft. A clear walking path 6 ft wide runs along the shops, with an edge people can feel by foot or cane. In the plaza are shade trees, seats, benches, lights and bike racks, and no parking. A double white line with heavy planters behind it separates it from the travel lane. A warning strip marks where it meets the crosswalk. NACTO suggests trying paint and movable planters first, and New York discourages sites under 2,000 sq ft. The corner\'s shape and the furniture are typical. This plaza is drawn level with the sidewalk.', [1, 2, 3]),
  ],
}

export default data
