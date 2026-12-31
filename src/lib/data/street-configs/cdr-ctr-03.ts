import arterial from './art-def-01'
import { COUNTRY, BUILT, EDGE, OPEN, main, pick, plain, table } from './cdr-rtg-02'
import { joinStreets } from '$lib/viewer/corridor/join'
import type { CorridorConfig, Stretch } from '$lib/viewer/corridor/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'

// Character Transect, CDR-CTR-03. One road, one stretch for each kind of place.
// Citation numbers are this page's own References.
//
// Strips are imported from the street pages' data files, which source them:
//   towns: the Gateway page's Rural Collector, raised table and Main Street
//     (cdr-rtg-02, col-ftm-02, loc-mst-05)
//   city: Default Arterial (art-def-01), one lane each way, at each tier
// Decided (docs/decisions.md): a gap under about half a mile keeps the slower
//   speed, with slowing features every 200 to 250 ft and a path; a gateway has
//   a slowing zone before it; Arterial speeds 55, 45, 40, 35, 30 (Rural to
//   Core), lanes 12, 11, 11, 10, 10 ft, median 22 ft at 40 and up where there is
//   room and 10 ft at least, clear sidewalk 6, 6, 8, 10 ft (Suburban to Core),
//   trees close to traffic only at 35 and under, a red light at crossings at 40
//   and up.
// TYPICAL, not sourced: how much of each stretch is drawn; where crossings,
//   tables and signs sit; the gap's ditches; the baseline's 30 mph towns and its
//   posted limits; the Compact median of 10 ft and planting strips; the rural
//   Arterial's shoulders.

const set = (segs: Segment[], widths: Record<string, number>): Segment[] =>
  segs.map(s => s.id in widths ? { ...s, width: widths[s.id] } : s)
const stretch = (id: string) => table.stretches.find(s => s.id === id)!

// ---- Through two villages
const gate = stretch('gate')
const village = stretch('town')
/** The gap: open land, narrow lanes, no shoulders or curbs, and a path. */
const gapWidths: Record<string, number> = { ...main.widths.country, 'ln-l': 10, 'ln-r': 10, 'sh-l': 0, 'sh-r': 0, 'gs-l': 2, sep: 8 }
const country = (id: string, cut: number): Stretch =>
  ({ id, name: 'Rural Collector', speed: 45, show: 70, length: 'varies', cut, widths: main.widths.country, curbless: true, frontage: OPEN })

const towns: CorridorConfig = {
  kind: 'corridor',
  segments: main.segments,
  stretches: [
    country('rural', 30),
    { ...gate, sub: 'Raised table after a slowing zone' },
    { ...village, sub: 'First village', show: 96, features: [{ id: 'next', type: 'raised-crosswalk', at: 70, label: '' }] },
    {
      id: 'gap',
      name: 'Short gap',
      sub: 'Open land stays open',
      speed: 20,
      show: 150,
      length: 2640,
      lengthIs: 'under',
      cut: 78,
      widths: gapWidths,
      curbless: true,
      frontage: { left: 'field', right: 'field' },
      features: [
        { id: 'gap-1', type: 'speed-table', at: 38, length: 22, label: 'Slowing features every 200 to 250 ft' },
        { id: 'gap-2', type: 'speed-table', at: 120, length: 22, label: '' },
      ],
    },
    { ...village, id: 'town2', sub: 'Second village', show: 96, cut: 66, features: [{ id: 'next2', type: 'raised-crosswalk', at: 28, label: '' }] },
    {
      ...gate,
      id: 'gate2',
      sub: 'Raised table, town edge',
      show: 92,
      features: [
        { id: 'gate2-table', type: 'speed-table', at: 26, length: 24, label: '' },
        { id: 'gate2-xw', type: 'crosswalk', at: 26, marking: 'bars', label: '' },
      ],
    },
    country('rural2', 45),
  ],
  signs: [
    { id: 'ahead', in: 'rural', at: 52, type: 'speed-ahead', mph: 20 },
    { id: 'limit', in: 'gate', at: 14, type: 'speed', mph: 20, label: '20 mph sign' },
    { id: 'town-sign', in: 'gate', at: 34, type: 'town' },
    { id: 'town-sign2', in: 'gate2', at: 52, type: 'town', facing: 'back', label: '' },
    { id: 'limit2', in: 'rural2', at: 12, type: 'speed', mph: 45, label: '45 mph sign' },
  ],
}

const old = (id: string, name: string, speed: number, show: number, frontage: Stretch['frontage'], extra: Partial<Stretch> = {}): Stretch =>
  ({ id, name, speed, show, widths: plain.widths.country, curbless: true, frontage, ...extra })

const townsBaseline: CorridorConfig = {
  kind: 'corridor',
  segments: plain.segments,
  stretches: [
    old('rural', 'Country road', 45, 90, OPEN, { length: 'varies' }),
    old('town', 'First village', 30, 130, BUILT, { sub: 'The same road' }),
    old('gap', 'Short gap', 45, 130, OPEN, { sub: 'Speed goes back up', length: 2640, lengthIs: 'under' }),
    old('town2', 'Second village', 30, 130, BUILT, { sub: 'The same road' }),
    old('rural2', 'Country road', 45, 90, OPEN, { length: 'varies' }),
  ],
  signs: [
    { id: 'limit', in: 'town', at: 14, type: 'speed', mph: 30, label: '30 mph sign' },
    { id: 'up', in: 'gap', at: 14, type: 'speed', mph: 45, label: '45 mph sign' },
    { id: 'down', in: 'town2', at: 14, type: 'speed', mph: 30, label: '' },
    { id: 'limit2', in: 'rural2', at: 14, type: 'speed', mph: 45, label: '' },
  ],
}

// ---- Into a city
const art = (place: 'urban' | 'suburban'): Segment[] =>
  pick(arterial, 'commonway', { place, lanes: 'one' }).map(s => ({ ...s, vehicle: undefined }))
const urbanMedian = art('urban').find(s => s.id === 'md')!
const rural = set(COUNTRY, { 'ln-l': 12, 'ln-r': 12, sep: 16.5 }).flatMap(s => s.id === 'ln-l' ? [s, { ...urbanMedian, width: 22 }] : [s])
const sized = (segs: Segment[], lane: number, median: number, walk?: number): Segment[] => set(segs, {
  'ln-l': lane, 'ln-r': lane, 'de-l': 14 - lane, 'de-r': 14 - lane, md: median, ...(walk ? { 'sw-l': walk, 'sw-r': walk } : {}),
})
const city = joinStreets({
  rural,
  suburban: sized(art('suburban'), 11, 22),
  compact: sized(art('suburban'), 11, 10),
  urban: sized(art('urban'), 10, 10, 8),
  core: sized(art('urban'), 10, 10, 10),
})
// Both forms of the median belong between the two drivable edges.
const medians = city.segments.filter(s => s.type === 'median')
const cityStrips = city.segments.filter(s => s.type !== 'median').flatMap(s => s.id === 'de-l' ? [s, ...medians] : [s])
/** Trees close to traffic only at 35 mph and under. */
const NO_TREES = ['md', 'md.suburban']

const tier = (id: keyof typeof city.widths, name: string, sub: string, speed: number, extra: Partial<Stretch> = {}): Stretch =>
  ({ id, name, sub, speed, show: 96, length: 'varies', cut: 78, widths: city.widths[id], frontage: BUILT, ...extra })

const cityConfig: CorridorConfig = {
  kind: 'corridor',
  heading: 'Into the city',
  segments: cityStrips,
  stretches: [
    tier('rural', 'Rural', 'Path and shoulders', 55, { curbless: true, frontage: OPEN, bare: NO_TREES }),
    tier('suburban', 'Suburban', 'No trees close', 45, { show: 106, frontage: EDGE, bare: NO_TREES, features: [
      { id: 'x-sub', type: 'crosswalk', at: 24, label: 'Crosswalk with a red light' },
      { id: 'phb-sub', type: 'phb', at: 24, label: '' },
    ] }),
    tier('compact', 'Compact', 'Narrower median', 40, { bare: NO_TREES, features: [
      { id: 'x-com', type: 'crosswalk', at: 30, label: '' },
      { id: 'phb-com', type: 'phb', at: 30, label: '' },
    ] }),
    tier('urban', 'Urban', 'Trees beside traffic', 35, { features: [{ id: 'x-urb', type: 'crosswalk', at: 30, label: 'Crosswalk' }] }),
    tier('core', 'Core', 'Widest sidewalks', 30, { features: [{ id: 'x-core', type: 'crosswalk', at: 30, label: '' }] }),
  ],
}

const shoulder = (s: 'l' | 'r'): Segment => ({ id: `sh-${s}`, type: 'shoulder', width: 6, mix: [], label: 'Paved shoulder', shortLabel: 'Shoulder' })
const highway: Segment[] = [
  shoulder('l'),
  { id: 'ln-l', type: 'travel-lane', width: 12, direction: 'inbound' },
  { id: 'ln-r', type: 'travel-lane', width: 12, direction: 'outbound' },
  shoulder('r'),
]
const asBuilt = (id: string, name: string, speed: number, frontage: Stretch['frontage']): Stretch =>
  ({ id, name, speed, show: 96, length: 'varies', cut: 70, curbless: true, frontage })

const cityBaseline: CorridorConfig = {
  kind: 'corridor',
  heading: 'Into the city',
  segments: highway,
  stretches: [
    asBuilt('rural', 'Rural', 55, OPEN),
    asBuilt('suburban', 'Suburban', 45, EDGE),
    asBuilt('compact', 'Compact', 45, BUILT),
    asBuilt('urban', 'Urban', 35, BUILT),
    asBuilt('core', 'Core', 35, BUILT),
  ],
}

const version = (id: 'baseline' | 'commonway', road: string, config: CorridorConfig, description: string, cite?: number[]): ConfigEntry =>
  ({ id, when: { road }, config, description, cite, ...(id === 'baseline' ? { label: 'One street throughout' } : {}) })

const data: ViewerData = {
  id: 'CDR-CTR-03',
  views: [{ id: 'road', label: 'Along the road', kind: 'corridor-strip' }],
  facets: [{
    id: 'road',
    label: 'Which road',
    default: 'towns',
    options: [
      { id: 'towns', label: 'Through two villages' },
      { id: 'city', label: 'From country to city center' },
    ],
    why: { href: '#the-method', label: 'More on the method' },
  }],
  configs: [
    version('baseline', 'towns', townsBaseline, 'One road built the same way from end to end. Through open country, two villages and the short gap between them, it has the same two 11 ft lanes and gravel shoulders, with no sidewalks, bike space or crossings. Only the signs change: 45 mph in the country, 30 mph in each village, and 45 mph again in the gap, which is under half a mile. Drivers speed up and slow down again, on a road that never looks any different. The posted limits are typical examples.'),
    version('commonway', 'towns', towns, 'One road, with a street for each kind of place. A 45 mph Rural Collector reaches a village: after a slowing zone at least 555 ft long, a raised table and a town sign mark the edge. Through the village it is a 20 mph Main Street. The gap to the second village is under half a mile, so 20 mph carries through it. The gap stays open land, with no curbs or buildings, slowing features every 200 to 250 ft and a path for walking and biking. After the second Main Street, another raised table marks the edge, and the 45 mph Rural Collector returns. Lengths drawn are shortened.', [3]),
    version('baseline', 'city', cityBaseline, 'A rural highway carried into a city unchanged: two 12 ft lanes and paved shoulders, from open country to the center. There is no median, sidewalk, bike lane or crossing anywhere. Only the posted limit drops, from 55 mph to 45 and then 35, while homes and shops crowd closer to the road. Nothing gives people walking or biking a place of their own. The road tells drivers nothing about where they are. It is shown as an example, not a standard, and the posted limits are typical.'),
    version('commonway', 'city', cityConfig, 'One Arterial through five density tiers, with one lane each way and a raised median throughout. Rural: 55 mph, 12 ft lanes, shoulders and a path. Suburban: 45 mph, 11 ft lanes, sidewalks, bike lanes and a crossing with a red light. Compact: 40 mph, a narrower median and another red light. Urban: 35 mph, 10 ft lanes, trees beside traffic and 8 ft sidewalks. Core: 30 mph and 10 ft sidewalks. Where curbs are built, paved edges let fire trucks get past a stopped car. No source was found for how long a change inside a town should be, so no lengths are given.', [1]),
  ],
}

export default data
