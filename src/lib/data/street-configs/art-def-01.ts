import type { ConfigEntry, Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Default Arterial, ART-DEF-01.
// Citation numbers are this page's own References (CITE below). Widths, by rung:
//   Baseline (Florida DOT): sourced: 6 ft sidewalk [19]; 7 ft painted buffered
//     bike lane, buffer included, drawn as 5 + 2 [33]; 10 ft lanes at 35 mph,
//     11 ft at 45 [5]; raised median 15.5 ft, or 22 ft [5]. Worked out: the
//     planting strip is Florida's minimum border (12 ft, or 14 ft at 45) minus
//     the 6 ft sidewalk [5]. The 5 + 2 split is typical.
//   NACTO: from the urban baseline, only what NACTO changes: 8 ft sidewalk [20],
//     10 ft lanes [7], protected lane (7 ft, in NACTO's 6 to 9 [36]) with a 3 ft
//     buffer above 25 mph [36]. NACTO gives no median width, so Florida's stays.
//   Complete Streets (a city guide): Raleigh's Avenue 4-Lane, Divided [35], all
//     of it, 109 ft. The curb and gutter width is worked out from its drawing.
//   Commonway System (docs/decisions.md, 2026-12-29): lanes 10 ft at 35 mph (11 ft
//     for the outer one, since a bus route is drawn) and
//     11 ft at 45; median 10 ft, or 22 ft at 45 (Florida's figure [5]); clear
//     sidewalk 8 ft Urban, 6 ft Suburban; 7 ft one-way raised bike lanes [17].
//     Bus stop: 10 ft boarding island, bike lane narrowed to 5 ft behind it,
//     median never under 8 ft at 35 mph. One-lane versions add a 3 ft drivable
//     edge each way, so 14 ft is clear for fire trucks (2026-12-30).
//   Dutch: Utrecht's Langerakbaan, middle section [34]. Sourced: 6.9 ft bike
//     paths, 9.8 ft paved verge, lanes and paved median, 4.9 ft verge. The
//     sidewalk width is "variable" in the source; 8 ft is typical.
// Not sourced, drawn as typical: the Commonway planting strips (6 and 8 ft),
// tree and light spacing, and where the crossing and the bus stop sit.
//
// At 45 mph the strips are drawn without trees: the page says to study the
// roadside first at 40 mph or more, and plant farther back.
// Crossings follow the page: a marked crosswalk with the median as its refuge at
// 35 mph and one lane each way; a hybrid beacon (a red light) with two lanes
// each way, or at 45 mph.

const CITE = { floridaRoad: 5, laneWidth: 7, nactoBikes: 15, fhwaBikes: 17, crossings: 18, floridaWalk: 19, nactoWalk: 20, floridaBikes: 33, utrecht: 34, raleigh: 35, nactoProtected: 36, sanFrancisco: 37 } as const

type Side = 'l' | 'r'
type Place = 'urban' | 'suburban'
type Lanes = 'one' | 'two'

const PLACES: Place[] = ['urban', 'suburban']
const LANES: Lanes[] = ['one', 'two']
const dir = (s: Side) => s === 'l' ? 'inbound' as const : 'outbound' as const
const light = { type: 'street-light', spacing: 60, start: 15 } as const
const greenery: Segment['items'] = [{ type: 'tree', spacing: 30 }, light]

/** A paved edge with a low sloped curb, wide enough that fire trucks have 14 ft clear beside a one-lane roadway. */
export const drivableEdge = (id: string, lane: number): Segment =>
  ({ id, type: 'buffer', width: 14 - lane, level: 'sidewalk', surface: 'pavers', label: 'Drivable edge', shortLabel: 'Edge' })

/** One side of a Commonway System Arterial, from the property line in. Also used by One-Way Street. */
export function arterialSide(s: Side, opts: { walk?: number, strip?: number, trees?: boolean, bikes?: Segment['direction'], bikeLabel?: string } = {}): Segment[] {
  const strips: Segment[] = [
    { id: `sw-${s}`, type: 'sidewalk', width: opts.walk ?? 8 },
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: opts.bikes ?? dir(s), level: 'intermediate', label: opts.bikeLabel ?? 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' },
    { id: `fs-${s}`, type: 'furnishing', width: opts.strip ?? 6, items: opts.trees === false ? [light] : greenery },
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

/** A travel lane each way, or two, either side of the median. */
const roadway = (lanes: Lanes, lane: number, median: Segment, outer = lane): Segment[] => [
  ...(lanes === 'two' ? [{ id: 'lx-l', type: 'travel-lane' as const, width: outer, direction: 'inbound' as const }] : []),
  { id: 'ln-l', type: 'travel-lane', width: lanes === 'one' ? outer : lane, direction: 'inbound' },
  median,
  { id: 'ln-r', type: 'travel-lane', width: lanes === 'one' ? outer : lane, direction: 'outbound' },
  ...(lanes === 'two' ? [{ id: 'lx-r', type: 'travel-lane' as const, width: outer, direction: 'outbound' as const }] : []),
]
const raisedMedian = (width: number, trees: boolean): Segment =>
  ({ id: 'md', type: 'median', width, label: 'Raised median', shortLabel: 'Median', ...(trees ? { items: [{ type: 'tree' as const, spacing: 30, start: 15 }] } : {}) })
const street = (segments: Segment[]): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments,
  features: [crosswalk],
  sections,
})

// Florida: sidewalk, planted border, then a painted buffered bike lane on the roadway.
function floridaSide(s: Side, strip: number, trees: boolean): Segment[] {
  const strips: Segment[] = [
    { id: `sw-${s}`, type: 'sidewalk', width: 6 },
    { id: `fs-${s}`, type: 'furnishing', width: strip, items: trees ? greenery : [light] },
    { id: `bk-${s}`, type: 'bike-lane', width: 5, direction: dir(s), surface: 'asphalt', label: 'Painted bike lane', shortLabel: 'Bike lane' },
    { id: `bf-${s}`, type: 'buffer', width: 2, label: 'Painted buffer', shortLabel: 'Buffer' },
  ]
  return s === 'l' ? strips : strips.reverse()
}

function baseline(place: Place, lanes: Lanes): ConfigEntry {
  const urban = place === 'urban'
  const strip = urban ? 6 : 8
  const lane = urban ? 10 : 11
  const median = urban ? 15.5 : 22
  const base = street([...floridaSide('l', strip, urban), ...roadway(lanes, lane, raisedMedian(median, urban)), ...floridaSide('r', strip, urban)])
  const config: StreetConfig = urban
    ? base
    : { ...base, frontage: { left: 'lawn', right: 'lawn' }, features: [crosswalk, { id: 'phb', type: 'phb', at: 200, label: 'Hybrid beacon', elementId: 'ELM-PHB-18' }] }
  const text = `${urban ? 'An urban Arterial at 35 mph' : 'A suburban Arterial at 45 mph'}, using Florida DOT's figures, a state standard. ${lanes === 'one' ? 'One' : 'Two'} ${lane} ft lane${lanes === 'one' ? '' : 's'} each way, with a ${median} ft raised median between the directions. On each side, from the roadway out: a painted bike lane 7 ft wide including its painted buffer (drawn as 5 plus 2), a ${strip} ft planted strip worked out from Florida's minimum border, and a 6 ft sidewalk. ${urban ? 'Florida allows curb parking at this speed; none is drawn.' : 'A hybrid beacon at the crosswalk follows federal advice for 40 mph or more.'} Where the crossing sits, and tree and light spacing, are typical. ${rightOfWay(config)}`
  return { id: 'baseline', description: text, cite: [CITE.floridaRoad, CITE.floridaWalk, CITE.floridaBikes, ...(urban ? [] : [CITE.crossings])], config, when: { place, lanes } }
}

// The bus stop sits past the crosswalk, on the right-hand (outbound) side.
const STOP = { from: 240, to: 280, taper: 6 }

function commonway(place: Place, lanes: Lanes): ConfigEntry {
  const urban = place === 'urban'
  const w = urban ? 10 : 11
  const beacon = !urban || lanes === 'two'
  const opts = urban ? {} : { walk: 6, strip: 8, trees: false }
  const median = urban ? 10 : 22
  const strips: Segment[] = [
    ...arterialSide('l', opts),
    ...roadway(lanes, w, raisedMedian(median, urban), 11).flatMap(s => s.id === 'md' && lanes === 'one' ? [drivableEdge('de-l', 11), s, drivableEdge('de-r', 11)] : [s]),
    // Zero wide except at the bus stop, where the override opens it.
    { id: 'ba-r', type: 'sidewalk', width: 0, label: 'Boarding island', shortLabel: 'Island', items: [{ type: 'transit-shelter', spacing: 1000, start: 252 }] },
    ...arterialSide('r', opts),
  ]
  const curbLane = lanes === 'one' ? 'ln-r' : 'lx-r'
  const config: StreetConfig = {
    kind: 'street',
    frontage: urban ? { left: 'buildings', right: 'buildings' } : { left: 'lawn', right: 'lawn' },
    segments: strips.map(s => s.id === curbLane ? { ...s, vehicle: 'bus' as const } : s),
    overrides: [{ id: 'bs', type: 'curb-extension', ...STOP, widths: { 'fs-r': 0, 'ba-r': 10, 'bk-r': 5, ...(urban ? { md: 8 } : {}) }, label: 'Bus stop with a boarding island' }],
    features: [
      // People cross the drivable edges and wait only on the median itself.
      { ...crosswalk, across: strips.filter(s => s.type !== 'median' && s.id !== 'ba-r' && s.type !== 'sidewalk' && s.type !== 'furnishing').map(s => s.id) },
      ...(beacon ? [{ id: 'phb', type: 'phb' as const, at: 200, label: 'Hybrid beacon', elementId: 'ELM-PHB-18' }] : []),
      // Crossings from the sidewalk to the island, over the bike lane.
      ...[246, 274].map((at, k) => ({ id: `ix-${k}`, type: 'raised-crosswalk' as const, at, length: 8, across: ['bk-r'], detectableWarnings: true })),
    ],
    sections: [...sections, { id: 'stop', label: 'At the bus stop', at: 260 }],
  }
  const text = [
    urban ? 'An Arterial in an Urban place, at 35 mph.' : 'An Arterial in a Suburban place, at 45 mph.',
    `${lanes === 'one' ? `One 11 ft lane each way${urban ? ', the width for a bus route (10 ft without buses)' : ''}` : urban ? 'Two lanes each way, 10 ft inside and 11 ft outside for buses' : 'Two 11 ft lanes each way'}, with a ${median} ft raised median${urban ? ' with trees' : ''}.`,
    `On each side: a ${urban ? 6 : 8} ft planted strip with ${urban ? 'trees and lights' : 'lights but no trees'}, a 7 ft one-way bike lane raised partway, and ${urban ? 'an 8' : 'a 6'} ft sidewalk.`,
    'No parking or driveways.',
    beacon
      ? 'A hybrid beacon stops traffic at the crosswalk, and the median is a place to wait.'
      : 'The crosswalk is marked, with the median as a place to wait.',
    `Past it, a 10 ft bus boarding island sits between the lane and the bike lane, which narrows to 5 ft behind it.${urban ? ' The median narrows to 8 ft there, shifting a lane.' : ''}`,
    lanes === 'one' ? 'Beside the median, a 3 ft paved edge with a low sloped curb gives fire trucks 14 ft clear to get past a stopped car. The fire department has to agree in writing.' : '',
    rightOfWay(config),
  ].filter(Boolean).join(' ')
  return { id: 'commonway', description: text, cite: [...(urban ? [] : [CITE.floridaRoad]), CITE.fhwaBikes, ...(lanes === 'one' ? [CITE.sanFrancisco] : []), ...(beacon ? [CITE.crossings] : [])], config, when: { place, lanes } }
}

/** The Urban street at 35 mph with one lane each way, for Freeway removal (RFT-NET-05). */
export const urbanArterial = commonway('urban', 'one').config as StreetConfig

const nactoSide = (s: Side): Segment[] => {
  const strips: Segment[] = [
    { id: `sw-${s}`, type: 'sidewalk', width: 8 },
    { id: `fs-${s}`, type: 'furnishing', width: 6, items: greenery },
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: dir(s) },
    { id: `bf-${s}`, type: 'buffer', width: 3, items: [{ type: 'barrier' }] },
  ]
  return s === 'l' ? strips : strips.reverse()
}
const nacto = street([...nactoSide('l'), ...roadway('one', 10, raisedMedian(15.5, true)), ...nactoSide('r')])

const raleighTree = [{ type: 'tree' as const, spacing: 40 }]
const raleighSide = (s: Side): Segment[] => {
  const strips: Segment[] = [
    { id: `mt-${s}`, type: 'frontage-zone', width: 1, label: 'Maintenance strip', shortLabel: 'Strip' },
    { id: `sw-${s}`, type: 'sidewalk', width: 6 },
    { id: `fs-${s}`, type: 'furnishing', width: 6, items: raleighTree },
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 5, direction: dir(s), level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane' },
    { id: `bf-${s}`, type: 'buffer', width: 3.5, level: 'sidewalk', surface: 'pavers' },
    { id: `cb-${s}`, type: 'curb', width: 2.5, label: 'Curb and gutter', shortLabel: 'Curb' },
  ]
  return s === 'l' ? strips : strips.reverse()
}
const raleigh = street([...raleighSide('l'), ...roadway('two', 11, raisedMedian(17, true)), ...raleighSide('r')])

const dutch: StreetConfig = {
  kind: 'street',
  // Water lies past the bank on the right.
  frontage: { left: 'buildings', right: 'field' },
  segments: [
    { id: 'sw-l', type: 'sidewalk', width: 8 },
    { id: 'bk-l', type: 'protected-bike-lane', width: 6.9, direction: 'inbound', variant: 'cycle-track', surface: 'asphalt', label: 'Bike path' },
    { id: 'fs-l', type: 'buffer', width: 9.8, level: 'sidewalk', surface: 'pavers', label: 'Paved verge with trees', shortLabel: 'Verge', items: [{ type: 'tree', spacing: 30 }] },
    { id: 'ln-l', type: 'travel-lane', width: 9.8, direction: 'inbound' },
    { id: 'md', type: 'buffer', width: 9.8, level: 'sidewalk', surface: 'pavers', label: 'Paved median', shortLabel: 'Median' },
    { id: 'ln-r', type: 'travel-lane', width: 9.8, direction: 'outbound' },
    { id: 'fs-r', type: 'furnishing', width: 4.9, label: 'Verge' },
    { id: 'bk-r', type: 'protected-bike-lane', width: 6.9, direction: 'outbound', variant: 'cycle-track', surface: 'asphalt', label: 'Bike path' },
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
    ...PLACES.flatMap(p => LANES.map(l => baseline(p, l))),
    {
      id: 'nacto',
      description: `The urban baseline street at 35 mph, changed only where NACTO's guides say so. One 10 ft lane each way. Each side's painted lane becomes a protected bike lane, 7 ft wide (in NACTO's preferred 6 to 9) behind a 3 ft buffer with a barrier. Each sidewalk widens to 8 ft, NACTO's desired width beside moving traffic. The 6 ft planted strips and the 15.5 ft raised median stay Florida's, because NACTO gives no median width. ${rightOfWay(nacto)}`,
      cite: [CITE.laneWidth, CITE.nactoBikes, CITE.nactoWalk, CITE.nactoProtected],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Raleigh's Avenue 4-Lane, Divided. Two 11 ft lanes each way, with a 17 ft planted median. On each side, from the roadway out: a 2.5 ft curb and gutter, a 3.5 ft paved buffer, a 5 ft raised bike lane, a 6 ft planted strip with trees about 40 ft apart, a 6 ft sidewalk and a 1 ft maintenance strip at the property line. Raleigh's tables give no speed or crossing; the crosswalk drawn is typical. ${rightOfWay(raleigh)}`,
      cite: [CITE.raleigh],
      config: raleigh,
    },
    ...PLACES.flatMap(p => LANES.map(l => commonway(p, l))),
    {
      id: 'dutch',
      description: `A city through street in Utrecht, the Netherlands: the middle section of the Langerakbaan, with buildings on one side and water on the other. From the buildings: a sidewalk whose width varies (8 ft drawn, typical), a one-way bike path 6.9 ft (2.10 m), beige asphalt in the plan and drawn gray here, a paved verge with trees 9.8 ft (3.00 m), a lane 9.8 ft (3.00 m), a paved median 9.8 ft (3.00 m), a lane 9.8 ft (3.00 m), a verge 4.9 ft (1.50 m) and another 6.9 ft (2.10 m) bike path, then a bank down to the water, not drawn. The profile prints no speed or crossing. ${rightOfWay(dutch)}`,
      cite: [CITE.utrecht],
      config: dutch,
    },
  ],
}

export default data
