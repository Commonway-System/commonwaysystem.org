import type { ConfigEntry, CurbBay, Segment, ShapeOverride, StreetConfig, ViewerData } from '$lib/viewer/types'

// Main Street, LOC-MST-05.
// Citation numbers are this page's own References (CITE below). Widths by rung.
//   baseline: New Jersey and Pennsylvania's guidebook, one side of a main street
//     [3, printed p. 40]: 2 ft from buildings, 6 ft sidewalk, 4 ft buffer, 8 ft
//     parking, 11 ft lane, mirrored. Sourced. The 4 ft buffer is drawn planted.
//   nacto: the baseline, with 10 ft lanes [8] and an 8 ft sidewalk, the narrow
//     end of 8 to 12 [11]. The 8 ft parking is already inside NACTO's 7 to 9 [8].
//     The 2 and 4 ft strips are the baseline's (NACTO gives no width). The strip
//     widths in its Neighborhood Main Street drawing [15] could not be read.
//   complete-streets: Minneapolis city guide, Figure 2.7.1 [4], all sourced:
//     11 (2 ft of it frontage) / 5 bike / 5 boulevard / 8 parking / 11 / 11,
//     mirrored, 80 ft. Its bus stop section is not drawn.
//   commonway (docs/decisions.md): 20 ft curb to curb, 8 ft bays outside it,
//     10 ft clear sidewalk, 7 ft raised bike lanes above 2,000 vehicles a day.
//     Accessible space 13 by 24 ft [10]. Loading bay 40 ft long (Denver city
//     guide [24]). Typical: 6 ft planted strips, 2 ft frontage zone (6 with
//     dining), 1 ft detectable edge, stall lengths, where bays and the crosswalk
//     sit, tree and light spacing.
//   dutch: Dorpsstraat, Oud Gastel, profile G [23]: 1.58 m sidewalk, 5.00 m brick
//     roadway, 3.04 m sidewalk, 10.03 m in all. The 0.41 m between the parts and
//     the total is drawn as two curbstones (worked out). Typical: trees, and
//     where the raised crossing sits.
//
// Traffic and parking are one choice, not two, because the parking rule depends
// on the traffic: two separate choices would offer streets the page rules out.

const CITE = { njpa: 3, minneapolis: 4, laneWidth: 8, shared: 9, prowag: 10, walkZones: 11, mainStreet: 15, oudGastel: 23, denver: 24 } as const

type Side = 'l' | 'r'
type Street = 'quiet-both' | 'quiet-one' | 'busy-none' | 'busy-one'
type Dining = 'off' | 'on'

const planting = (s: Side, width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30 }, { type: 'street-light', spacing: 60, start: 15 }] })
const lanes = (width: number): Segment[] => [
  { id: 'ln-l', type: 'travel-lane', width, direction: 'inbound', marking: 'none' },
  { id: 'ln-r', type: 'travel-lane', width, direction: 'outbound', marking: 'none' },
]

const ACCESSIBLE: CurbBay = { use: 'accessible', at: 153, length: 24 }
const LOADING: CurbBay = { use: 'loading', at: 32, length: 40 }
/** Bays by side. Loading and the accessible space always come first, on the right. */
const BAYS: Record<Street, { l?: CurbBay[], r: CurbBay[] }> = {
  'quiet-both': { l: [{ use: 'parking', at: 80, length: 66 }, { use: 'parking', at: 148, length: 44 }], r: [LOADING, { use: 'parking', at: 90, length: 44 }, ACCESSIBLE] },
  'quiet-one': { r: [LOADING, { use: 'parking', at: 90, length: 44 }, ACCESSIBLE] },
  'busy-none': { r: [{ ...LOADING, at: 80 }, ACCESSIBLE] },
  'busy-one': { r: [LOADING, { use: 'parking', at: 90, length: 44 }, ACCESSIBLE] },
}

function side(s: Side, street: Street, dining: Dining): Segment[] {
  const busy = street.startsWith('busy')
  const bays = BAYS[street][s]
  return [
    { id: `fz-${s}`, type: 'frontage-zone', width: dining === 'on' ? 6 : 2, ...(dining === 'on' ? { variant: 'dining' } : {}) },
    { id: `sw-${s}`, type: 'sidewalk', width: 10 },
    ...(busy
      ? [
          { id: `de-${s}`, type: 'curb' as const, width: 1, variant: 'detectable-edge', label: 'Detectable edge', shortLabel: 'Edge' },
          { id: `bk-${s}`, type: 'protected-bike-lane' as const, width: 7, direction: s === 'l' ? 'inbound' as const : 'outbound' as const, level: 'intermediate' as const, label: 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' },
        ]
      : []),
    planting(s, 6),
    ...(bays ? [{ id: `pk-${s}`, type: 'parking' as const, width: 8, marking: 'stalls' as const, bays }] : []),
  ]
}

const sections = [
  { id: 'midblock', label: 'Midblock', at: 80 },
  { id: 'crossing', label: 'At the crosswalk', at: 200 },
]
const totalWidth = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10
const rightOfWay = (c: StreetConfig) => `Right of way: ${totalWidth(c)} ft.`

const CURB_TEXT: Record<Street, string> = {
  'quiet-both': 'Short-stay parking has bays on both sides.',
  'quiet-one': 'Short-stay parking has one bay, on the right.',
  'busy-none': 'There is no general parking, the normal choice here.',
  'busy-one': 'One parking bay on the right, allowed only where it fits after bikes and walking.',
}

function commonway(street: Street, dining: Dining): ConfigEntry {
  const busy = street.startsWith('busy')
  const widen: ShapeOverride = { id: 'ax', type: 'wide-bay', from: 141, to: 165, taper: 4, widths: { 'pk-r': 13, 'fs-r': 1 }, label: 'Accessible space, widened toward the sidewalk' }
  const config: StreetConfig = {
    kind: 'street',
    frontage: { left: 'buildings', right: 'buildings' },
    segments: [...side('l', street, dining), ...lanes(10), ...side('r', street, dining).reverse()],
    features: [{ id: 'xw', type: 'raised-crosswalk', at: 200, length: 10, detectableWarnings: true }],
    overrides: [widen],
    sections: [sections[0], { id: 'accessible', label: 'At the accessible space', at: ACCESSIBLE.at }, sections[1]],
  }
  return {
    id: 'commonway',
    description: [
      `A main street at 20 mph carrying ${busy ? '2,000 to 6,000' : 'up to 2,000'} vehicles a day.`,
      `From one side to the other: a ${dining === 'on' ? '6 ft outdoor dining zone' : '2 ft zone'} by the buildings, a 10 ft sidewalk kept clear,`,
      busy ? 'a 1 ft edge felt by foot or cane, a 7 ft raised one-way bike lane,' : '',
      'a 6 ft planted strip, 20 ft of roadway with one lane each way and no center line, then the same in reverse.',
      busy ? '' : 'Bikes share the lanes.',
      CURB_TEXT[street],
      'On the right, a 40 ft loading bay and a 13 ft wide accessible space come first. Bays sit outside the 20 ft. The loading bay is 8 ft deep, so unloading may spill into the lane.',
      'The crosswalk is raised. Bus routes use 22 ft; stops are not drawn.',
      rightOfWay(config),
    ].filter(Boolean).join(' '),
    cite: [CITE.prowag, CITE.denver],
    config,
    when: { street, dining },
  }
}

const plain = (o: { walk: number, lane: number }): StreetConfig => {
  const half = (s: Side): Segment[] => [
    { id: `fz-${s}`, type: 'frontage-zone', width: 2 },
    { id: `sw-${s}`, type: 'sidewalk', width: o.walk },
    planting(s, 4),
    { id: `pk-${s}`, type: 'parking', width: 8, marking: 'stalls' },
  ]
  return {
    kind: 'street',
    frontage: { left: 'buildings', right: 'buildings' },
    segments: [
      ...half('l'),
      { id: 'ln-l', type: 'travel-lane', width: o.lane, direction: 'inbound' },
      { id: 'ln-r', type: 'travel-lane', width: o.lane, direction: 'outbound' },
      ...half('r').reverse(),
    ],
    features: [{ id: 'xw', type: 'crosswalk', at: 200, length: 10, detectableWarnings: true }],
    sections,
  }
}
const baseline = plain({ walk: 6, lane: 11 })
const nacto = plain({ walk: 8, lane: 10 })

// Minneapolis Mixed Use Commercial Connector. The sidewalk's 11 ft includes the frontage zone.
const cityHalf = (s: Side): Segment[] => [
  { id: `fz-${s}`, type: 'frontage-zone', width: 2 },
  { id: `sw-${s}`, type: 'sidewalk', width: 9 },
  { id: `bk-${s}`, type: 'protected-bike-lane', width: 5, direction: s === 'l' ? 'inbound' : 'outbound', level: 'sidewalk', label: 'Bike lane', elementId: 'ELM-PBL-37' },
  planting(s, 5),
  { id: `pk-${s}`, type: 'parking', width: 8, marking: 'stalls' },
]
const city: StreetConfig = {
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments: [
    ...cityHalf('l'),
    { id: 'ln-l', type: 'travel-lane', width: 11, direction: 'inbound' },
    { id: 'ln-r', type: 'travel-lane', width: 11, direction: 'outbound' },
    ...cityHalf('r').reverse(),
  ],
  features: [{ id: 'xw', type: 'crosswalk', at: 200, length: 10, detectableWarnings: true }],
  overrides: [{ id: 'cx', type: 'curb-extension', from: 193, to: 207, taper: 6, widths: { 'pk-l': 0, 'fs-l': 13, 'pk-r': 0, 'fs-r': 13 }, label: 'Curb extension', elementId: 'ELM-CBE-02' }],
  sections,
}

// Dorpsstraat, Oud Gastel, profile G. Metric: 1.58 | 5.00 | 3.04, 10.03 in all.
const dutch: StreetConfig = {
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments: [
    { id: 'sw-l', type: 'sidewalk', width: 5.2 },
    { id: 'cu-l', type: 'curb', width: 0.7 },
    ...lanes(8.2).map(l => ({ ...l, surface: 'brick' as const, label: 'Shared brick roadway', shortLabel: 'Shared' })),
    { id: 'cu-r', type: 'curb', width: 0.6 },
    { id: 'sw-r', type: 'sidewalk', width: 10, items: [{ type: 'tree', spacing: 60, start: 45 }] },
  ],
  features: [{ id: 'xw', type: 'raised-crosswalk', at: 200, length: 10 }],
  sections,
}

const STREETS: Street[] = ['quiet-both', 'quiet-one', 'busy-none', 'busy-one']

const data: ViewerData = {
  id: 'LOC-MST-05',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'street',
      label: 'Vehicles a day and parking',
      default: 'quiet-both',
      options: [
        { id: 'quiet-both', label: 'Up to 2,000, parking both sides' },
        { id: 'quiet-one', label: 'Up to 2,000, parking one side' },
        { id: 'busy-none', label: '2,000 to 6,000, no parking', advice: 'preferred' },
        { id: 'busy-one', label: '2,000 to 6,000, parking one side', advice: 'discouraged', note: 'Above 2,000 vehicles a day, bike lanes and sidewalks get the space first. Parking on one side is only for a street where it still fits.' },
      ],
      why: { href: '#curb-space', label: 'More on curb space' },
    },
    {
      id: 'dining',
      label: 'Outdoor dining',
      default: 'off',
      options: [
        { id: 'off', label: 'Off' },
        { id: 'on', label: 'On' },
      ],
      why: { href: '#sidewalk', label: 'More on the sidewalk' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A main street from one state source, New Jersey and Pennsylvania's Smart Transportation Guidebook. From one side to the other: 2 ft beside the buildings, a 6 ft sidewalk, a 4 ft strip for trees and lights (drawn planted), an 8 ft parking lane, two 11 ft lanes, then the same in reverse. The guidebook calls 25 mph best on a main street and 30 mph acceptable. No bike lane is drawn. The crosswalk is painted, at street level. There are no slowing features. ${rightOfWay(baseline)}`,
      cite: [CITE.njpa],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `The baseline street at 20 mph, changed only where NACTO's guides say so. From one side to the other: 2 ft beside the buildings, an 8 ft sidewalk, a 4 ft strip, an 8 ft parking lane, two 10 ft lanes, then the same in reverse. Bikes share the lanes. NACTO's Neighborhood Main Street drawing is wider, 64 ft of roadway in a 94 ft right of way, but its strip widths could not be read, so these come from its Lane Width and Sidewalk Zones pages. The crosswalk is painted. ${rightOfWay(nacto)}`,
      cite: [CITE.laneWidth, CITE.walkZones, CITE.mainStreet, CITE.shared],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Minneapolis's Mixed Use Commercial Connector, designed for 25 mph. It is the city's shopping street type, typically carrying 5,000 to 20,000 vehicles a day, more than this pattern allows. From one side to the other: an 11 ft sidewalk (2 ft of it along the buildings), a 5 ft one-way bike lane at sidewalk level, a 5 ft planted strip, 8 ft of parking, two lanes, then the same in reverse. The lanes are drawn 11 ft, as in the city's figure, though its text prefers 10 ft. Curb extensions narrow the crosswalk. ${rightOfWay(city)}`,
      cite: [CITE.minneapolis],
      config: city,
    },
    ...STREETS.flatMap(s => (['off', 'on'] as Dining[]).map(d => commonway(s, d))),
    {
      id: 'dutch',
      description: `Dorpsstraat, a village street with shops in Oud Gastel, the Netherlands, from the municipality's final design drawing of 2021. From one side to the other: a 5.2 ft (1.58 m) sidewalk, a curbstone, a 16.4 ft (5.00 m) brick roadway shared by everyone with no center line, a curbstone, and a 10.0 ft (3.04 m) sidewalk. A raised crossing is drawn. The same sheet shows raised junction tables, marked crossings and parking bays 18 ft (5.50 m) long elsewhere on the street, not drawn here. No speed is printed on it. ${rightOfWay(dutch)}`,
      cite: [CITE.oudGastel],
      config: dutch,
    },
  ],
}

export default data
