import type { Segment, SegmentItem, ShapeOverride, StreetConfig, StreetFeature, StripUser, ViewerData } from '$lib/viewer/types'

// Living Street / Woonerf, LOC-LSW-06.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: no federal or state living street was found, so the ordinary
//     street: New Jersey's "Neighborhood" street [17]: 4 ft sidewalks, a 30 ft
//     roadway (two 7 ft parking lanes and a 16 ft traveled way) in 50 ft. The
//     6 ft planting strips are worked out: (50 - 30) / 2 - 4.
//   NACTO: Residential Shared Street drawing [9]: a 20 ft shared way in 30 ft.
//     The 5 ft edges are the remainder split evenly.
//   Complete Streets (a city guide): Seattle's Neighborhood Curbless graphic
//     [18]: 7 flex, 11 travel lane, 7 flex, then 12 to 14 landscape (12 drawn)
//     and 6 clear walking. Only one side's walking strips are dimensioned; the
//     other side is mirrored. The tactile edge has no width there; 1 ft is typical.
//   Commonway System (docs/decisions.md): 6 ft walking paths, a 1 ft edge
//     people can feel [1], a 7 ft planting or parking strip, a 16 ft shared zone
//     [4], narrowed to 12 about every 100 ft, and a 20 by 50 ft fire area [4].
//     Shopping street: Montgomery County's 60 ft default [4] (7, 8, 6, 18, 6,
//     8, 7), with the 1 ft edge inside each 6 ft planting strip.
//   Dutch: Waddinxveen's Otto-erf and Woubrechterf, cross-section 7 [19]:
//     4.80 m shared road, 5.20 m square-on parking, 1.95 m walking strip.
// Not sourced, drawn as typical: tree, bench and rack places, the entrance's
// drawing, and where the narrowings, fire area and bays fall along the street.

const PEOPLE: StripUser[] = ['adult-child', 'sedan', 'walker', 'child-cyclist']
const tree = (at: number): SegmentItem => ({ type: 'tree', start: at })
const rightOfWay = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10

const baseline: StreetConfig = {
  kind: 'street',
  segments: (() => {
    const side = (s: 'l' | 'r'): Segment[] => [
      { id: `sw-${s}`, type: 'sidewalk', width: 4 },
      { id: `pl-${s}`, type: 'furnishing', width: 6, label: 'Planting and utilities', shortLabel: 'Planting', items: [{ type: 'tree', spacing: 40, start: s === 'l' ? 20 : 40 }] },
      { id: `pk-${s}`, type: 'parking', width: 7 },
    ]
    return [...side('l'), { id: 'sz', type: 'travel-lane', width: 16, direction: 'both', marking: 'none', label: 'Shared two-way lane', shortLabel: 'Lane' }, ...side('r').reverse()]
  })(),
}

const sharedZone = (width: number, extra: Partial<Segment> = {}): Segment => ({ id: 'sz', type: 'shared-zone', width, surface: 'pavers', label: 'Shared zone', mix: PEOPLE, ...extra })

const nactoEdge = (s: 'l' | 'r'): Segment => ({ id: `pl-${s}`, type: 'furnishing', width: 5, label: 'Planting, furniture or parking', shortLabel: 'Edge', items: [{ type: 'planter', spacing: 40, start: s === 'l' ? 30 : 50 }] })
const nacto: StreetConfig = {
  kind: 'street',
  curbless: true,
  frontage: { left: 'lawn', right: 'lawn' },
  segments: [nactoEdge('l'), sharedZone(20, { label: 'Shared way' }), nactoEdge('r')],
}

const seattleSide = (s: 'l' | 'r'): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 6, label: 'Walking path', shortLabel: 'Path' },
  { id: `pl-${s}`, type: 'furnishing', width: 12, label: 'Planting and furniture', shortLabel: 'Planting', items: [{ type: 'tree', spacing: 30, start: s === 'l' ? 15 : 30 }] },
  { id: `de-${s}`, type: 'curb', width: 1, variant: 'detectable-edge', label: 'Edge you can feel', shortLabel: 'Edge' },
  { id: `pk-${s}`, type: 'parking', width: 7, label: 'Flex zone', shortLabel: 'Flex' },
]
const seattle: StreetConfig = {
  kind: 'street',
  curbless: true,
  segments: [...seattleSide('l'), sharedZone(11, { label: 'Travel lane' }), ...seattleSide('r').reverse()],
}

// Commonway: a home or a shopping street, with a few parking bays or none.
const entrance: StreetFeature = { id: 'en', type: 'speed-table', at: 12, length: 10, across: ['sz'], label: 'Entrance' }
const commonway = (kind: 'home' | 'shop', bays: boolean): StreetConfig => {
  const shop = kind === 'shop'
  const planting = shop ? 5 : 7
  const zone = shop ? 18 : 16
  const narrow = planting + zone - 12
  const fire = planting - (20 - zone) / 2
  const path = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: shop ? 8 : 6, label: 'Walking path', shortLabel: 'Path', people: s === 'l' ? ['walker', 'cane'] : ['adult-child'] })
  const front = (s: 'l' | 'r'): Segment[] => shop ? [{ id: `fz-${s}`, type: 'frontage-zone', width: 7, variant: 'dining', label: 'Frontage zone', shortLabel: 'Frontage' }] : []
  const edge = (s: 'l' | 'r'): Segment => ({ id: `de-${s}`, type: 'curb', width: 1, variant: 'detectable-edge', label: 'Edge you can feel', shortLabel: 'Edge' })
  const strip = (s: 'l' | 'r', items: SegmentItem[]): Segment => ({ id: `pl-${s}`, type: 'furnishing', width: planting, label: 'Planting', items })
  const left = [tree(20), tree(50), tree(137), tree(155), tree(250), ...(bays ? [] : [tree(180), tree(205)]), { type: 'bench' as const, start: 65 }]
  const right = [tree(30), tree(60), tree(150), tree(180), tree(210), tree(240), { type: 'bike-rack' as const, start: 20 }]
  const over: ShapeOverride[] = [
    { id: 'n1', type: 'chicane', label: 'Narrowing', from: 40, to: 60, taper: 6, widths: { 'pl-l': narrow, 'sz': 12 } },
    { id: 'fa', type: 'passing-place', from: 75, to: 125, taper: 4, widths: { 'pl-l': fire, 'pl-r': fire, 'sz': 20 }, label: 'Fire area' },
    { id: 'n2', type: 'chicane', label: 'Narrowing', from: 140, to: 160, taper: 6, widths: { 'pl-r': narrow, 'sz': 12 } },
    { id: 'n3', type: 'chicane', label: 'Narrowing', from: 240, to: 260, taper: 6, widths: { 'pl-l': narrow, 'sz': 12 } },
  ]
  if (bays)
    over.push({ id: 'pb', type: 'wide-bay', from: 170, to: 214, taper: 3, widths: { 'pl-l': 0, 'pk-l': 7, 'sz': shop ? 17 : 16 }, label: 'Two parking bays' })
  return {
    kind: 'street',
    curbless: true,
    length: 260,
    frontage: shop ? { left: 'buildings', right: 'buildings' } : { left: 'lawn', right: 'lawn' },
    segments: [
      ...front('l'), path('l'), edge('l'), strip('l', left),
      { id: 'pk-l', type: 'parking', width: 0, label: 'Parking bay', shortLabel: 'Parking', surface: 'brick' },
      sharedZone(zone),
      strip('r', right), edge('r'), path('r'), ...front('r'),
    ],
    features: [entrance],
    overrides: over,
    sections: [
      { id: 'midblock', label: 'Midblock', at: 228 },
      { id: 'narrow', label: 'Narrowing', at: 50 },
      { id: 'fire', label: 'Fire area', at: 100 },
      ...(bays ? [{ id: 'bay', label: 'Parking bays', at: 190 }] : []),
    ],
  }
}

const describe = (kind: 'home' | 'shop', bays: boolean, c: StreetConfig) => [
  kind === 'home'
    ? 'A home street with no curbs or center line, designed for 10 mph. From each side: a 6 ft walking path, a 1 ft edge people can feel and a 7 ft planting strip, around a 16 ft shared zone.'
    : 'A shopping street, the discouraged use, only up to 1,000 vehicles a day. From each side: a 7 ft frontage zone, an 8 ft walking path, a 1 ft edge people can feel and 5 ft of planting, around an 18 ft shared zone.',
  'People walk and a child rides beside one slow car. There is no crosswalk, and the sidewalk carries across the entrance, drawn as a raised table.',
  'About every 100 ft, planting narrows the zone to 12 ft. A 50 ft fire area widens it to 20.',
  bays ? 'Two parking bays on one side take the planting\'s place.' : 'There is no parking; planting fills the strips.',
  `Right of way: ${rightOfWay(c)} ft.`,
].join(' ')

const dutch: StreetConfig = {
  kind: 'street',
  curbless: true,
  segments: [
    sharedZone(15.7, { surface: 'brick', label: 'Shared road' }),
    { id: 'pk-r', type: 'parking', width: 17.1, surface: 'brick', label: 'Square-on parking', shortLabel: 'Parking' },
    { id: 'sw-r', type: 'sidewalk', width: 6.4, surface: 'brick', label: 'Walking strip', shortLabel: 'Walk' },
  ],
}

const commonwayEntries = (['home', 'shop'] as const).flatMap(kind => [true, false].map((bays) => {
  const config = commonway(kind, bays)
  return { id: 'commonway' as const, when: { kind, bays: bays ? 'few' : 'none' }, description: describe(kind, bays, config), cite: [1, 4], config }
}))

const data: ViewerData = {
  id: 'LOC-LSW-06',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'kind',
      label: 'Kind of street',
      options: [
        { id: 'home', label: 'Home street', advice: 'preferred' },
        { id: 'shop', label: 'Shopping street', advice: 'discouraged', note: 'Situational. Only up to 1,000 vehicles a day; above that, use Main Street or Pedestrian Street.' },
      ],
    },
    { id: 'bays', label: 'Parking', options: [{ id: 'few', label: 'A few bays' }, { id: 'none', label: 'None' }] },
  ],
  configs: [
    {
      id: 'baseline',
      description: `No federal or state living street was found, so this is the ordinary street that would be there: New Jersey's neighborhood street. From each side: a 4 ft sidewalk, a 6 ft planting strip and 7 ft of parking, around one 16 ft lane shared both ways, with curbs and no center line. New Jersey's widths are a state standard for homes, not a shared street. No crossing or slowing feature is drawn. Right of way: ${rightOfWay(baseline)} ft.`,
      cite: [17],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO's Residential Shared Street, with no curbs, at 10 mph or less. A 20 ft shared way, where people walk and a child rides beside one slow car, sits between two 5 ft edges for planting, furniture or parking. NACTO's drawing gives the shared way and the 30 ft total; the even split of the edges is worked out. No center line, crosswalk or separate walking path is drawn. Right of way: ${rightOfWay(nacto)} ft.`,
      cite: [9],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Seattle's curbless neighborhood street. From each side: a 6 ft walking path, 12 ft of planting and furniture, an edge people can feel and a 7 ft flex zone for parking and other uses, around an 11 ft travel lane shared by people and one slow car. Seattle dimensions one walking side; the other is mirrored. The 1 ft edge is typical, and no speed is given. Right of way: ${rightOfWay(seattle)} ft.`,
      cite: [18],
      config: seattle,
    },
    ...commonwayEntries,
    {
      id: 'dutch',
      description: `A real Dutch living street: Otto-erf and Woubrechterf in Waddinxveen, from the 2024 tender drawing. No curbs. From one side: a 15.7 ft (4.80 m) shared brick road, 17.1 ft (5.20 m) of square-on parking and a 6.4 ft (1.95 m) walking strip. People walk and a child rides beside one slow car. The drawing doesn't show the parked cars standing crosswise. No detectable edge is shown. The limit is 9 mph (15 km/h). Right of way: ${rightOfWay(dutch)} ft.`,
      cite: [6, 19],
      config: dutch,
    },
  ],
}

export default data
