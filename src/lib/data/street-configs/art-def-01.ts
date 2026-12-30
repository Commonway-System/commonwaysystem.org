import type { ConfigEntry, Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Default Arterial, ART-DEF-01.
// Citation numbers are this page's own References (CITE below). Widths:
//   Baseline: Florida's 15.5 ft raised median [5] and 6 ft sidewalk [19], and
//     11 ft lanes, inside FHWA's 10 to 12 ft range [6].
//   NACTO: 10 ft lanes [7] and a protected bike lane [15]; everything else as
//     the baseline. The page's NACTO sources give no bike lane width, so the
//     7 ft lane and 3 ft buffer are drawn, not sourced.
//   Commonway System (docs/decisions.md, 2026-12-29): lanes 10 ft at 35 mph and
//     11 ft at 45; median 10 ft, or 22 ft at 45 (Florida's figure [5]); clear
//     sidewalk 8 ft Urban, 6 ft Suburban; 7 ft one-way raised bike lanes [17].
//   Dutch: 3.5 m lanes, a median of at least 1.5 m, a separate bike path and no
//     parking [1]; the bike path, strip and sidewalk widths are typical.
// Not sourced, drawn as typical: planting strips (4, 6 and 8 ft), tree and light
// spacing, and where the crossing sits.
// No Complete Streets rung: Minneapolis's guide asks for "a trail" with no
// width, and leaving it out would read as if the guide wanted no bike space.
//
// At 45 mph the strips are drawn without trees: the page says to study the
// roadside first at 40 mph or more, and plant farther back.
// Crossings follow the page: a marked crosswalk with the median as its refuge at
// 35 mph and one lane each way; a hybrid beacon (a red light) with two lanes
// each way, or at 45 mph.

const CITE = { zeist: 1, floridaRoad: 5, fhwaClass: 6, laneWidth: 7, nactoBikes: 15, fhwaBikes: 17, crossings: 18, floridaWalk: 19, nactoWalk: 20 } as const

type Side = 'l' | 'r'
type Place = 'urban' | 'suburban'
type Lanes = 'one' | 'two'

const dir = (s: Side) => s === 'l' ? 'inbound' as const : 'outbound' as const
const greenery: Segment['items'] = [{ type: 'tree', spacing: 30 }, { type: 'street-light', spacing: 60, start: 15 }]

/** One side of a Commonway System Arterial, from the property line in. Also used by One-Way Street and Frontage Road. */
export function arterialSide(s: Side, opts: { walk?: number, strip?: number, trees?: boolean, bikes?: Segment['direction'], bikeLabel?: string } = {}): Segment[] {
  const strips: Segment[] = [
    { id: `sw-${s}`, type: 'sidewalk', width: opts.walk ?? 8 },
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: opts.bikes ?? dir(s), level: 'intermediate', label: opts.bikeLabel ?? 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' },
    { id: `fs-${s}`, type: 'furnishing', width: opts.strip ?? 6, ...(opts.trees === false ? {} : { items: greenery }) },
  ]
  return s === 'l' ? strips : strips.reverse()
}

const sections = [
  { id: 'midblock', label: 'Midblock', at: 80 },
  { id: 'crossing', label: 'At the crosswalk', at: 200 },
]
const crosswalk: StreetFeature = { id: 'xw', type: 'crosswalk', at: 200, length: 10, detectableWarnings: true }
const totalWidth = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10
const rightOfWay = (c: StreetConfig) => `Right of way: ${totalWidth(c)} ft.`

function commonway(place: Place, lanes: Lanes): ConfigEntry {
  const urban = place === 'urban'
  const w = urban ? 10 : 11
  const beacon = !urban || lanes === 'two'
  const opts = urban ? {} : { walk: 6, strip: 8, trees: false }
  const config: StreetConfig = {
    kind: 'street',
    frontage: urban ? { left: 'buildings', right: 'buildings' } : { left: 'lawn', right: 'lawn' },
    segments: [
      ...arterialSide('l', opts),
      ...(lanes === 'two' ? [{ id: 'lx-l', type: 'travel-lane' as const, width: w, direction: 'inbound' as const }] : []),
      { id: 'ln-l', type: 'travel-lane', width: w, direction: 'inbound' },
      { id: 'md', type: 'median', width: urban ? 10 : 22, label: 'Raised median', shortLabel: 'Median', ...(urban ? { items: [{ type: 'tree' as const, spacing: 30, start: 15 }] } : {}) },
      { id: 'ln-r', type: 'travel-lane', width: w, direction: 'outbound' },
      ...(lanes === 'two' ? [{ id: 'lx-r', type: 'travel-lane' as const, width: w, direction: 'outbound' as const }] : []),
      ...arterialSide('r', opts),
    ],
    features: [crosswalk, ...(beacon ? [{ id: 'phb', type: 'phb' as const, at: 200, label: 'Hybrid beacon', elementId: 'ELM-PHB-18' }] : [])],
    sections,
  }
  const road = lanes === 'one'
    ? `One ${w} ft lane each way, which serves up to about 20,000 vehicles a day.`
    : `Two ${w} ft lanes each way, the most an Arterial gets, for traffic above about 20,000 vehicles a day.`
  const text = [
    urban ? 'An Arterial in an Urban place, at 35 mph.' : 'An Arterial in a Suburban place, at 45 mph.',
    road,
    urban
      ? 'A raised median 10 ft wide with trees runs the whole length between the two directions. On a bus or truck route the outer lane is 11 ft instead.'
      : 'A raised median 22 ft wide, Florida\'s figure for this speed, runs the whole length between the two directions.',
    `On each side is a ${urban ? 6 : 8} ft planted strip, then a one-way bike lane 7 ft wide raised partway to sidewalk height, then ${urban ? 'an 8' : 'a 6'} ft sidewalk.`,
    urban ? '' : 'No trees are drawn beside the lanes: at 40 mph or more, the roadside is studied first and trees go farther back.',
    'There is no parking and no driveway.',
    beacon
      ? `The crosswalk has a hybrid beacon that stops traffic with a red light, because ${urban ? 'people cross two lanes going the same way' : 'traffic moves at 40 mph or more'}. The median is a place to wait halfway.`
      : 'The crosswalk is marked at street level, and the median is a place to wait halfway. Busier streets need more than this.',
    rightOfWay(config),
  ].filter(Boolean).join(' ')
  return { id: 'commonway', description: text, cite: [...(urban ? [] : [CITE.floridaRoad]), CITE.fhwaBikes, ...(beacon ? [CITE.crossings] : [])], config, when: { place, lanes } }
}

const plainSide = (s: Side, bikes: boolean): Segment[] => {
  const strips: Segment[] = [
    { id: `sw-${s}`, type: 'sidewalk', width: 6 },
    { id: `fs-${s}`, type: 'furnishing', width: 4, items: greenery },
    ...(bikes
      ? [
          { id: `bk-${s}`, type: 'protected-bike-lane' as const, width: 7, direction: dir(s) },
          { id: `bf-${s}`, type: 'buffer' as const, width: 3, items: [{ type: 'barrier' as const }] },
        ]
      : []),
  ]
  return s === 'l' ? strips : strips.reverse()
}
const plain = (lane: number, bikes: boolean): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments: [
    ...plainSide('l', bikes),
    { id: 'ln-l', type: 'travel-lane', width: lane, direction: 'inbound' },
    { id: 'md', type: 'median', width: 15.5, label: 'Raised median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 30, start: 15 }] },
    { id: 'ln-r', type: 'travel-lane', width: lane, direction: 'outbound' },
    ...plainSide('r', bikes),
  ],
  features: [crosswalk],
  sections,
})
const baseline = plain(11, false)
const nacto = plain(10, true)

const dutchSide = (s: Side): Segment[] => {
  const strips: Segment[] = [
    { id: `sw-${s}`, type: 'sidewalk', width: 8 },
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 8, direction: dir(s), variant: 'cycle-track', surface: 'red', label: 'Bike path' },
    { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
  ]
  return s === 'l' ? strips : strips.reverse()
}
const dutch: StreetConfig = {
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments: [
    ...dutchSide('l'),
    { id: 'ln-l', type: 'travel-lane', width: 11.5, direction: 'inbound' },
    { id: 'md', type: 'median', width: 4.9, label: 'Median' },
    { id: 'ln-r', type: 'travel-lane', width: 11.5, direction: 'outbound' },
    ...dutchSide('r'),
  ],
}

const data: ViewerData = {
  id: 'ART-DEF-01',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'place',
      label: 'Place and speed',
      default: 'urban',
      options: [
        { id: 'urban', label: 'Urban, 35 mph' },
        { id: 'suburban', label: 'Suburban, 45 mph' },
      ],
      why: { href: '#lane-width', label: 'More on width and speed' },
    },
    {
      id: 'lanes',
      label: 'Lanes each way',
      default: 'one',
      options: [
        { id: 'one', label: 'One', advice: 'preferred' },
        { id: 'two', label: 'Two, the most' },
      ],
      why: { href: '#lanes', label: 'More on lanes' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `An urban Arterial at 35 mph as federal and state guides allow it. One 11 ft lane each way, inside FHWA's typical 10 to 12 ft, with Florida's 15.5 ft raised median between them. On each side, a 4 ft planted strip, a typical width, and a 6 ft sidewalk, Florida's figure. There is no bike lane. Florida allows curb parking at this speed; none is drawn. ${rightOfWay(baseline)}`,
      cite: [CITE.floridaRoad, CITE.fhwaClass, CITE.floridaWalk],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `The baseline street, changed only where NACTO's guides say so. The lanes narrow to 10 ft, and each side gains a protected bike lane, NACTO's only choice for all ages above 25 mph. The bike lane is drawn 7 ft wide behind a 3 ft buffer with a barrier; both widths are typical, not NACTO's. The 6 ft sidewalk meets its desired minimum. ${rightOfWay(nacto)}`,
      cite: [CITE.laneWidth, CITE.nactoBikes, CITE.nactoWalk],
      config: nacto,
    },
    ...(['urban', 'suburban'] as Place[]).flatMap(p => (['one', 'two'] as Lanes[]).map(l => commonway(p, l))),
    {
      id: 'dutch',
      description: `A Dutch distributor road at 50 km/h (31 mph), in the ideal layout of the town of Zeist's plan. One lane each way, 3.5 m (11.5 ft) wide, with a strip 1.5 m (4.9 ft) wide between them that can't be driven over. A bike path separated from the road runs on each side. There is no parking along the road and, ideally, no property access. The planted strip, bike path and sidewalk widths are typical, not sourced. No crossing is drawn. ${rightOfWay(dutch)}`,
      cite: [CITE.zeist],
      config: dutch,
    },
  ],
}

export default data
