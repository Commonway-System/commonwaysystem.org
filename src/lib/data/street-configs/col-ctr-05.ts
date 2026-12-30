import type { ConfigEntry, Segment, ShapeOverride, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Collector Transit, COL-CTR-05.
// Citation numbers are this page's own References (CITE below). Widths by rung.
//   baseline: sourced: 5 ft sidewalk (Sacramento's collector minimum [11]), 4 ft
//     planted strip (Springfield, Oregon's least width for trees [12]), 12 ft
//     lanes (TxDOT, for lanes that carry buses [13]). 42 ft. At the stop the
//     planted strip is paved for the 8 by 5 ft clear space [25].
//   nacto: the baseline changed where NACTO says so: 11 ft lanes [2], 7 ft bike
//     lane and 2 ft buffer [3], 6 ft sidewalk (in its 5 to 7 ft [7]). At the
//     stop: an 8 ft island, NACTO's least, with the bike lane at 5 ft [4][3].
//     The 4 ft planted strip is Springfield's [12]; NACTO sets none.
//   complete-streets: city guides and one federal figure, labeled so, not
//     coalition policy [27]: 5 ft sidewalk [11], 4 ft planting [12], 7 ft bike
//     lane (FHWA [14]), 2 ft buffer (inside DC's range [17]), 11 ft lanes
//     (Seattle [10]). Island 8 ft (Montgomery County's least [16]).
//   commonway (docs/decisions.md): 64 ft everywhere. 6 ft sidewalk, 7 ft raised
//     one-way bike lane, 8 ft planted strip (worked out from the 64 ft and the
//     10 ft island), 11 ft lanes. Stop just past a raised crossing with an 8 ft
//     refuge, 40 ft between (at least 20). Island 10 ft, bike lane 5 ft behind.
//     Typical: the 8 ft strip's split with the refuge (4 ft each side), the pull-out
//     bay's 10 ft, the parked side's 3 ft buffer and 7 ft lane (as Default Collector).
//   dutch: Diepenbrocklaan, Nieuwegein, between stops [18]: 2.0, 1.9, 6.5, 1.9,
//     2.0 m. The raised table is more than 18 m long [18]; the platforms and
//     median at the stop have no printed widths, so they are not drawn.
// Typical on every rung: where the crossing and stop sit, ramp lengths, the
// shelter and tree spacing. The bus travels left to right.

const CITE = {
  nactoLane: 2, nactoBikes: 3, nactoIsland: 4, nactoSidewalk: 7, bct: 8, lanes: 9, seattle: 10, sacramento: 11, springfield: 12, txdot: 13,
  fhwaBikes: 14, fhwaCrossings: 15, montgomery: 16, dc: 17, utrecht: 18, prowag: 25, coalition: 27,
} as const

type Side = 'l' | 'r'
type Stop = 'island' | 'bay' | 'bike-lane'
type Parking = 'none' | 'across'

const dir = (s: Side) => s === 'l' ? 'inbound' as const : 'outbound' as const
const walk = (s: Side, width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })
const trees = (s: Side, width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30, start: 10 }] })
const lane = (s: Side, width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: dir(s), ...(s === 'r' ? { vehicle: 'bus' as const } : {}) })
const shelter = [{ type: 'transit-shelter' as const, spacing: 1000, start: 148 }]
const island = (label: string): Segment => ({ id: 'ba-r', type: 'sidewalk', width: 0, label, shortLabel: label === 'Boarding area' ? 'Boarding' : 'Island', items: shelter })
const bike = (s: Side, extra: Partial<Segment> = {}): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: dir(s), elementId: 'ELM-PBL-37', ...extra })
const raised = (s: Side): Segment => bike(s, { level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane' })

const lawns = { left: 'lawn', right: 'lawn' } as const
/** The stop first, so it is the cross-section a reader sees. */
const sections = [
  { id: 'stop', label: 'At the bus stop', at: 150 },
  { id: 'midblock', label: 'Midblock', at: 225 },
  { id: 'crossing', label: 'At the crossing', at: 80 },
]
const crosswalk: StreetFeature = { id: 'xw', type: 'crosswalk', at: 80, length: 10, detectableWarnings: true }
/** Raised crossings from the sidewalk to the island, one near each end; bikes yield. */
const islandCrossings = (from: number, to: number): StreetFeature[] =>
  [from + 6, to - 6].map((at, k) => ({ id: `ix-${k}`, type: 'raised-crosswalk' as const, at, length: 8, across: ['bk-r'], detectableWarnings: true }))
const street = (segments: Segment[], rest: Partial<StreetConfig> = {}): StreetConfig =>
  ({ kind: 'street', frontage: lawns, segments, length: 260, sections, features: [crosswalk], ...rest })

// The minimum: two wide lanes, a narrow sidewalk, the bus stopped at the curb.
const baseline = street(
  [walk('l', 5), trees('l', 4), lane('l', 12), lane('r', 12), island('Boarding area'), trees('r', 4), walk('r', 5)],
  { overrides: [{ id: 'bs', type: 'curb-extension', from: 125, to: 165, taper: 1, widths: { 'fs-r': 0, 'ba-r': 4 }, label: 'Bus stop' }] },
)

/** NACTO and Complete Streets share a layout: a buffered bike lane beside the lane, moved behind an 8 ft island at the stop. */
function usStreet(sidewalk: number): StreetConfig {
  const buffer = (s: Side): Segment => ({ id: `bf-${s}`, type: 'buffer', width: 2, items: [{ type: 'bollard' }] })
  return street(
    [walk('l', sidewalk), trees('l', 4), bike('l'), buffer('l'), lane('l', 11), lane('r', 11), island('Boarding island'), buffer('r'), bike('r'), trees('r', 4), walk('r', sidewalk)],
    {
      overrides: [{ id: 'bs', type: 'curb-extension', from: 125, to: 165, taper: 8, widths: { 'fs-r': 0, 'bf-r': 0, 'bk-r': 5, 'ba-r': 8 }, label: 'Bus stop' }],
      features: [crosswalk, ...islandCrossings(125, 165)],
    },
  )
}

function commonway(stop: Stop, parking: Parking): StreetConfig {
  const parked = parking === 'across'
  const left: Segment[] = parked
    ? [
        walk('l', 6), raised('l'),
        { id: 'buf-l', type: 'buffer', width: 3, level: 'intermediate', surface: 'brick' },
        { id: 'ce-l', type: 'furnishing', width: 0, label: 'Curb extension' },
        { id: 'pk-l', type: 'parking', width: 7, level: 'intermediate', surface: 'brick', marking: 'stalls' },
      ]
    : [walk('l', 6), raised('l'), trees('l', 8)]
  const segments: Segment[] = [
    ...left,
    lane('l', 11),
    // Zero wide except at the crossing, where the refuge island opens it.
    { id: 'md-c', type: 'buffer', width: 0, level: 'sidewalk', surface: 'pavers', label: 'Refuge island', shortLabel: 'Refuge' },
    stop === 'bay' ? { id: 'ln-r', type: 'travel-lane', width: 11, direction: 'outbound' } : lane('r', 11),
    ...(stop === 'bay' ? [{ id: 'bay-r', type: 'travel-lane' as const, width: 0, direction: 'outbound' as const, marking: 'none' as const, vehicle: 'bus' as const, label: 'Bus bay', shortLabel: 'Bay' }] : []),
    island(stop === 'bike-lane' ? 'Boarding area' : 'Boarding island'),
    trees('r', 8), raised('r'),
    stop === 'bike-lane' ? { ...walk('r', 6), items: shelter } : walk('r', 6),
  ]
  const atStop: ShapeOverride = stop === 'island'
    ? { id: 'bs', type: 'curb-extension', from: 125, to: 175, taper: 8, widths: { 'fs-r': 0, 'ba-r': 10, 'bk-r': 5 }, label: 'Bus stop' }
    : stop === 'bay'
      ? { id: 'bs', type: 'curb-extension', from: 125, to: 175, taper: 15, widths: { 'fs-r': 0, 'bay-r': 10, 'ba-r': 8, 'bk-r': 5 }, label: 'Bus pull-out bay' }
      : { id: 'bs', type: 'curb-extension', from: 125, to: 175, taper: 8, widths: { 'fs-r': 0, 'sw-r': 14 }, label: 'Bus stop' }
  return street(segments, {
    overrides: [
      // Parking ends 30 ft before the crossing on both sides of it [15].
      ...(parked ? [{ id: 'np', type: 'curb-extension' as const, from: 38, to: 122, taper: 6, widths: { 'pk-l': 0, 'buf-l': 0, 'ce-l': 10 }, label: 'No parking' }] : []),
      { id: 'ri', type: 'median-start', from: 62, to: 98, taper: 15, widths: { 'md-c': 8, 'fs-r': 4, ...(parked ? { 'ce-l': 6 } : { 'fs-l': 4 }) }, label: 'Refuge island' },
      atStop,
    ],
    features: [
      { id: 'xw', type: 'raised-crosswalk', at: 80, length: 24, detectableWarnings: true, label: 'Raised crossing' },
      ...(stop === 'bike-lane' ? [] : islandCrossings(125, 175)),
    ],
  })
}

const dutch = street(
  [
    walk('l', 6.6),
    { id: 'bk-l', type: 'protected-bike-lane', width: 6.2, direction: 'inbound', variant: 'cycle-track', surface: 'red', label: 'Bike path' },
    lane('l', 10.65), lane('r', 10.65),
    { id: 'bk-r', type: 'protected-bike-lane', width: 6.2, direction: 'outbound', variant: 'cycle-track', surface: 'red', label: 'Bike path' },
    walk('r', 6.6),
  ],
  { features: [{ id: 'table', type: 'speed-table', at: 150, length: 59, across: ['ln-l', 'ln-r'], label: 'Bus stop on a raised table' }], sections: sections.filter(s => s.id !== 'crossing') },
)

const STOP_TEXT: Record<Stop, string> = {
  'island': 'Just past it, on the right, the bus stops in its lane at a 10 ft boarding island, and the bike lane narrows to 5 ft behind it. Raised crossings near each end of the island take people over the bike lane, and riders yield.',
  'bay': 'On the right the bus pulls into a 10 ft bay, a discouraged choice: it must merge back into traffic, and the street grows to 72 ft there. An 8 ft island separates the bay from a 5 ft bike lane. The bay width is typical.',
  'bike-lane': 'On the right there is no island, a discouraged choice: riders step off the bus straight into the 7 ft bike lane to reach a 14 ft sidewalk. England has paused new stops of this kind.',
}

function commonwayEntry(stop: Stop, parking: Parking): ConfigEntry {
  const parked = parking === 'across'
  const description = [
    'A Collector street with buses, at 30 mph.',
    `From one side to the other, midblock: a 6 ft sidewalk, a 7 ft raised bike lane, ${parked ? 'a 3 ft door buffer, a 7 ft parking lane (discouraged)' : 'an 8 ft planted strip'}, two 11 ft lanes, an 8 ft planted strip, a 7 ft raised bike lane and a 6 ft sidewalk.`,
    `People cross on a raised table, 24 ft on top, with an 8 ft refuge island.${parked ? ' Parking ends 30 ft before it.' : ''}`,
    STOP_TEXT[stop],
    `Right of way: ${parked ? 66 : 64} ft.`,
  ].join(' ')
  const cite = [CITE.bct, CITE.lanes, CITE.seattle, CITE.fhwaBikes, CITE.prowag, ...(parked ? [CITE.fhwaCrossings] : [])]
  return { id: 'commonway', description, cite, config: commonway(stop, parking), when: { stop, parking } }
}

const STOPS: Stop[] = ['island', 'bay', 'bike-lane']
const PARKING: Parking[] = ['none', 'across']

const data: ViewerData = {
  id: 'COL-CTR-05',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'stop',
      label: 'Bus stop',
      default: 'island',
      options: [
        { id: 'island', label: 'Island, bike lane behind', advice: 'preferred' },
        { id: 'bay', label: 'Pull-out bay', advice: 'discouraged', note: 'The Commonway System discourages pull-out bays here. The bus has to merge back into traffic, the street gets wider, and a large German study found more injury crashes at bays than at stops in the lane.' },
        { id: 'bike-lane', label: 'Riders step into bike lane', advice: 'discouraged', note: 'The Commonway System discourages stops where riders step off the bus straight into a bike lane. England has paused new ones.' },
      ],
      why: { href: '#stops', label: 'More on bus stops' },
    },
    {
      id: 'parking',
      label: 'On-street parking',
      default: 'none',
      options: [
        { id: 'none', label: 'None', advice: 'preferred' },
        { id: 'across', label: 'One side, across from the stop', advice: 'discouraged', note: 'Parking is discouraged on a Collector with buses. It takes width, and one stopped car or van can block the route.' },
      ],
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: 'A minimum street put together from city and state figures, not one published design. From one side to the other: a 5 ft sidewalk, a 4 ft planted strip, two 12 ft lanes, a 4 ft planted strip and a 5 ft sidewalk. There is no bike lane and no parking. Just past a painted crosswalk, the bus stops in its lane at the curb, where the planted strip is paved to give the 8 by 5 ft clear space at the front door. Nothing but the posted limit slows cars. Right of way: 42 ft.',
      cite: [CITE.sacramento, CITE.springfield, CITE.txdot, CITE.prowag],
      config: baseline,
    },
    {
      id: 'nacto',
      description: 'The baseline street, changed where NACTO\'s guides say so. From one side to the other: a 6 ft sidewalk, a 4 ft planted strip, a 7 ft bike lane, a 2 ft buffer with posts, two 11 ft lanes, a 2 ft buffer, a 7 ft bike lane, 4 ft of planting and a 6 ft sidewalk. The planting width is a city standard. At the stop, past the crosswalk, an 8 ft boarding island, NACTO\'s least, takes the buffer and planting, and the bike lane narrows to 5 ft behind it. Right of way: 60 ft.',
      cite: [CITE.nactoLane, CITE.nactoBikes, CITE.nactoIsland, CITE.nactoSidewalk, CITE.springfield],
      config: usStreet(6),
    },
    {
      id: 'complete-streets',
      description: 'City guide and federal widths, not Complete Streets coalition policy, which gives none. From one side to the other: a 5 ft sidewalk, a 4 ft planted strip, a 7 ft bike lane, a 2 ft buffer with posts, two 11 ft lanes, a 2 ft buffer, a 7 ft bike lane, 4 ft of planting and a 5 ft sidewalk. At the stop, past the crosswalk, the bus stops in its lane at an 8 ft boarding island, with the bike lane narrowed to 5 ft behind it. Right of way: 58 ft.',
      cite: [CITE.coalition, CITE.sacramento, CITE.springfield, CITE.fhwaBikes, CITE.dc, CITE.seattle, CITE.montgomery],
      config: usStreet(5),
    },
    ...STOPS.flatMap(s => PARKING.map(p => commonwayEntry(s, p))),
    {
      id: 'dutch',
      description: 'Diepenbrocklaan in Nieuwegein, between stops. From one side to the other: a 6.6 ft (2.0 m) sidewalk, a 6.2 ft (1.9 m) red bike path, a 21.3 ft (6.5 m) two-lane roadway, a 6.2 ft (1.9 m) bike path and a 6.6 ft (2.0 m) sidewalk. Buses stop in the lane on a raised table more than 59 ft (18 m) long. At the real stop the street is wider, with platforms, bike paths bent behind them and a median that keeps cars from passing the bus. No widths are published for those, so they are not drawn. Right of way: 46.9 ft (14.3 m).',
      cite: [CITE.utrecht],
      config: dutch,
    },
  ],
}

export default data
