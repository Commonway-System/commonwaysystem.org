import type { ConfigEntry, CurbBay, Segment, ShapeOverride, StreetConfig, ViewerData } from '$lib/viewer/types'

// Main Street, LOC-MST-05.
// Citation numbers are this page's own References (CITE below). Widths:
//   Baseline: 11 ft lanes and a 6 ft sidewalk, FHWA's small-town guide [2]; 8 ft
//     parking bays on both sides, New Jersey and Pennsylvania [3].
//   NACTO: 10 ft lanes and 7 ft parking lanes [8]; 10 ft sidewalk, inside its
//     8 to 12 ft for commercial areas [11].
//   Commonway System (docs/decisions.md, 2026-12-29): 20 ft curb to curb, parking
//     in 8 ft bays outside it, 10 ft clear sidewalk (8 at least), and above 2,000
//     vehicles a day a 7 ft raised bike lane on each side.
//   Dutch: 5.80 m roadway [5], 2.0 m sidewalk, Maastricht's citywide standard [14].
// The accessible space is 13 by 24 ft [10]. Parking stops 20 ft before the
// crosswalk (the clear corners rule).
// Not sourced, drawn as typical: the 4 and 6 ft planted strips, 2 ft frontage zone
// (6 ft with dining), 1 ft detectable edge, the 40 ft loading bay, stall lengths,
// where the bays and the crosswalk sit, and tree and light spacing.
// No Complete Streets rung: its cells mix three cities' guides, which together
// describe no single street.
//
// Traffic and parking are one choice, not two, because the parking rule depends
// on the traffic: two separate choices would offer streets the page rules out.

const CITE = { fhwa: 2, njpa: 3, gow30: 5, laneWidth: 8, prowag: 10, walkZones: 11, maastricht: 14 } as const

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
  'quiet-both': 'Short-stay parking sits in bays on both sides.',
  'quiet-one': 'Short-stay parking sits in one bay on the right side only.',
  'busy-none': 'There is no general parking, the normal choice at this traffic.',
  'busy-one': 'Short-stay parking sits in one bay on the right side only, which is allowed at this traffic only where it fits after the bike lanes and sidewalks.',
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
      `A main street at 20 mph carrying ${busy ? '2,000 to 6,000' : 'up to 2,000'} vehicles a day. One 10 ft lane each way, 20 ft curb to curb, with no center line.`,
      busy
        ? 'On each side a one-way bike lane 7 ft wide, raised partway to sidewalk height, runs next to the sidewalk. A 1 ft strip that a foot or a cane can feel separates walking from riding. Bike lanes are required at this traffic.'
        : 'Bikes share the lanes.',
      dining === 'on'
        ? 'Each side has a 10 ft sidewalk kept clear for walking, a 6 ft zone along the buildings with outdoor dining tables, and a 6 ft planted strip with trees.'
        : 'Each side has a 10 ft sidewalk kept clear for walking, a 2 ft zone along the buildings and a 6 ft planted strip with trees.',
      CURB_TEXT[street],
      'On the right, a loading bay and an accessible space 13 ft wide come first. All bays are 8 ft deep, sit outside the 20 ft, and have planting between them. They stop at least 20 ft before the crosswalk.',
      'The crosswalk is raised to sidewalk height.',
      'On a bus route the roadway is 22 ft; bus stops are not drawn.',
      rightOfWay(config),
    ].join(' '),
    cite: [CITE.prowag],
    config,
    when: { street, dining },
  }
}

const plain = (o: { walk: number, lane: number, park: number, strip: number }): StreetConfig => {
  const half = (s: Side): Segment[] => [
    { id: `sw-${s}`, type: 'sidewalk', width: o.walk },
    planting(s, o.strip),
    ...(o.park ? [{ id: `pk-${s}`, type: 'parking' as const, width: o.park, marking: 'stalls' as const }] : []),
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
const baseline = plain({ walk: 6, lane: 11, park: 8, strip: 4 })
const nacto = plain({ walk: 10, lane: 10, park: 7, strip: 4 })

const dutchHalf = (s: Side): Segment[] => [{ id: `sw-${s}`, type: 'sidewalk', width: 6.6 }, planting(s, 6)]
const dutch: StreetConfig = {
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments: [...dutchHalf('l'), ...lanes(9.5), ...dutchHalf('r').reverse()],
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
      description: `A main street built from federal and state guides. One 11 ft lane each way, inside the 10 to 11 ft of FHWA's small-town guide, and the 6 ft sidewalk that guide gives as the least for a main street. An 8 ft parking lane runs on each side, the top of New Jersey and Pennsylvania's 7 to 8 ft. The 4 ft planted strip is a typical width. No bike lane is drawn, though FHWA's guide asks for a bike facility. The crosswalk is painted, at street level. ${rightOfWay(baseline)}`,
      cite: [CITE.fhwa, CITE.njpa, CITE.prowag],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `The baseline street, changed only where NACTO's guides say so. The lanes narrow to 10 ft and the parking lanes to 7 ft, the narrow end of its 7 to 9 ft. The sidewalk widens to 10 ft, inside its 8 to 12 ft for commercial areas. Bikes share the lanes, which NACTO calls workable up to 2,000 vehicles a day at 20 mph or less. ${rightOfWay(nacto)}`,
      cite: [CITE.laneWidth, CITE.walkZones],
      config: nacto,
    },
    ...STREETS.flatMap(s => (['off', 'on'] as Dining[]).map(d => commonway(s, d))),
    {
      id: 'dutch',
      description: `A Dutch access street at 30 km/h (19 mph). The whole roadway is 5.80 m (19 ft) wide, drawn as two halves with no line between them, and bikes share it. On each side is a 2.0 m (6.6 ft) sidewalk, the city of Maastricht's standard for the whole city, not a figure for shopping streets. The 6 ft planted strips are a typical width. No crosswalk is drawn, because people may cross anywhere on this kind of street. ${rightOfWay(dutch)}`,
      cite: [CITE.gow30, CITE.maastricht],
      config: dutch,
    },
  ],
}

export default data
