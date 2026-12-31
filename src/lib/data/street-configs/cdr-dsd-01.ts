import arterial from './art-def-01'
import collector from './col-def-01'
import rural from './col-ftm-02'
import { COUNTRY, pick } from './cdr-rtg-02'
import { joinStreets } from '$lib/viewer/corridor/join'
import type { CorridorConfig } from '$lib/viewer/corridor/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'

// Density Step-Down / Step-Up, CDR-DSD-01. Traffic leaves town from the first
// stretch to the last. Citation numbers are this page's own References.
//
// Strips are imported from the street pages' data files, which source them:
//   Collector: Default Collector, 30 mph (col-def-01) and Rural Collector,
//     45 mph, with a separate path (col-ftm-02, through cdr-rtg-02)
//   Arterial: Default Arterial (art-def-01), one lane each way, and the Rural
//     Collector's roadside and path beside it in the country
// Decided (docs/decisions.md): no added lanes leaving town; the order (parking,
//   then close trees and lights, then curbs); lanes widen only where the higher
//   speed is posted (11 ft at 45, 12 ft at 55); path to road 6 ft up to 35 mph,
//   8 ft at 45, 16.5 ft at 55; raised median 10 ft at 35 mph, 22 ft at 55; no
//   parking on an Arterial; drivable edge only between raised edges.
// TYPICAL, not sourced: how much of each stretch is drawn; where the last
//   crossing sits; parking on one side, shown so that something can end; the
//   Arterial's shoulders in the country; all of each baseline that is not a
//   street page's own baseline (the widened road is a common pattern, not a
//   standard).

const set = (segs: Segment[], widths: Record<string, number>): Segment[] =>
  segs.map(s => s.id in widths ? { ...s, width: widths[s.id] } : s)

/**
 * joinStreets() can't tell that the town's strips stand between the road and
 * the country path, so this puts each side in order, from the lanes outward.
 */
const OUTWARD = ['de', 'sh', 'gs', 'pk', 'fs', 'bk', 'bf', 'sw', 'sep', 'pt', 'clr', 'dt', 'bd']
function ordered(segs: Segment[]): Segment[] {
  const rank = (s: Segment) => OUTWARD.indexOf(s.id.split(/[-.]/)[0]) + 1
  const first = segs.findIndex(s => s.id === 'ln-l' || s.id === 'lx-l')
  const last = segs.findLastIndex(s => s.id === 'ln-r' || s.id === 'lx-r')
  return [
    ...segs.slice(0, first).sort((a, b) => rank(b) - rank(a)),
    ...segs.slice(first, last + 1),
    ...segs.slice(last + 1).sort((a, b) => rank(a) - rank(b)),
  ]
}

// ---- Collector
const colTown = pick(collector, 'commonway', { parking: 'none', bikeway: 'one-way', bikes: 'sidewalk' })
// Parking on one side only, so the drawing can show it ending first.
const parkingLane = (collector.configs.find(c => c.id === 'commonway' && c.when?.parking === 'right' && c.when?.bikes === 'sidewalk' && c.when?.bikeway === 'one-way')!.config as { segments: Segment[] }).segments.find(s => s.id === 'pk-r')!
const colStreet = colTown.flatMap(s => s.id === 'ln-r' ? [s, parkingLane] : [s])
const col = joinStreets({ town: colStreet, country: set(COUNTRY, { sep: 8 }) })

// Past the last building: walking and biking go on as one path, on one side,
// behind a 6 ft planting strip. The lanes stay as narrow as in town.
const colPast: Record<string, number> = { ...col.widths.town, 'pk-r': 0, 'sw-l': 0, 'bk-l': 0, 'bk-r': 0, 'sw-r': 0, 'fs-r': 6, pt: 10, clr: 2 }

const TOWN = { left: 'buildings', right: 'buildings' } as const
const OUT = { left: 'field', right: 'field' } as const

const colCommonway: CorridorConfig = {
  kind: 'corridor',
  heading: 'Leaving town',
  segments: ordered(col.segments),
  stretches: [
    { id: 'town', name: 'Town street', sub: 'Default Collector', speed: 30, show: 70, widths: col.widths.town, frontage: TOWN },
    {
      id: 'last',
      name: 'Last block',
      sub: 'No parking',
      show: 66,
      widths: { ...col.widths.town, 'pk-r': 0 },
      frontage: TOWN,
      features: [{ id: 'last-xw', type: 'raised-crosswalk', at: 50, label: 'Raised crosswalk to the path' }],
    },
    { id: 'past', name: 'Past town', show: 46, widths: colPast, frontage: OUT },
    { id: 'notrees', name: 'No close trees', show: 46, widths: colPast, bare: ['fs-l', 'fs-r'], frontage: OUT },
    { id: 'nocurbs', name: 'No curbs', sub: 'Still 30 mph', show: 46, widths: colPast, bare: ['fs-l', 'fs-r'], curbless: true, frontage: OUT },
    { id: 'open', name: 'Rural Collector', sub: 'Lanes widen to 11 ft', speed: 45, show: 90, length: 'varies', cut: 56, widths: col.widths.country, curbless: true, frontage: OUT },
  ],
  marks: [
    { id: 'm-parking', in: 'last', at: 0, text: 'Parking ends', n: 1 },
    { id: 'm-last', in: 'past', at: 0, text: 'Last building and crossing' },
    { id: 'm-trees', in: 'notrees', at: 0, text: 'Close trees and lights end', n: 2 },
    { id: 'm-curbs', in: 'nocurbs', at: 0, text: 'Curbs end', n: 3 },
  ],
  signs: [{ id: 'limit', in: 'open', at: 14, type: 'speed', mph: 45, label: '45 mph starts here' }],
}

// A typical Collector that widens at the edge of town: not a standard.
const sidewalk = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 4 })
const lane = (s: 'l' | 'r', width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: s === 'l' ? 'inbound' : 'outbound' })
const oldTown: Segment[] = [sidewalk('l'), lane('l', 11), lane('r', 11), { ...parkingLane, level: undefined, surface: undefined }, sidewalk('r')]
const widened: Segment[] = [sidewalk('l'), lane('l', 12), { id: 'tl', type: 'turn-lane', width: 12, label: 'Center turn lane', shortLabel: 'Turn lane' }, lane('r', 12), sidewalk('r')]
const colOld = joinStreets({
  town: oldTown,
  wide: widened,
  country: set(pick(rural, 'baseline'), { 'ln-l': 12, 'ln-r': 12 }),
})

const colBaseline: CorridorConfig = {
  kind: 'corridor',
  heading: 'Leaving town',
  segments: ordered(colOld.segments),
  stretches: [
    { id: 'town', name: 'Town street', sub: 'Two 11 ft lanes', speed: 30, show: 90, widths: colOld.widths.town, frontage: TOWN },
    { id: 'wide', name: 'Widens early', sub: 'A lane added, still in town', speed: 30, show: 130, taper: 40, widths: colOld.widths.wide, frontage: TOWN },
    { id: 'open', name: 'Country road', sub: 'Sidewalks stop', speed: 45, show: 110, length: 'varies', cut: 60, widths: colOld.widths.country, curbless: true, frontage: OUT },
  ],
  marks: [
    { id: 'm-wide', in: 'wide', at: 0, text: 'Road widens before the town ends' },
    { id: 'm-last', in: 'open', at: 0, text: 'Last building, sidewalks end' },
  ],
  signs: [{ id: 'limit', in: 'open', at: 14, type: 'speed', mph: 45, label: '45 mph starts here' }],
}

// ---- Arterial
const art = (id: 'baseline' | 'commonway', place: 'urban' | 'suburban', lanes: 'one' | 'two'): Segment[] =>
  pick(arterial, id, { place, lanes }).map(s => ({ ...s, vehicle: undefined }))

// The Rural Collector's roadside and path, with the Arterial's median and 12 ft lanes.
const median = art('commonway', 'urban', 'one').find(s => s.id === 'md')!
const artCountry = set(COUNTRY, { 'ln-l': 12, 'ln-r': 12, sep: 16.5 }).flatMap(s => s.id === 'ln-l' ? [s, { ...median, width: 22 }] : [s])
const at35 = set(art('commonway', 'urban', 'one'), { 'ln-l': 10, 'ln-r': 10, 'de-l': 4, 'de-r': 4 })
const main = joinStreets({ town: at35, country: artCountry })
const artPast: Record<string, number> = { ...main.widths.town, 'sw-l': 0, 'bk-l': 0, 'bk-r': 0, 'sw-r': 0, pt: 10, clr: 2 }
const BARE = ['fs-l', 'fs-r', 'md']

const artCommonway: CorridorConfig = {
  kind: 'corridor',
  heading: 'Leaving town',
  segments: ordered(main.segments),
  stretches: [
    {
      id: 'town',
      name: 'Town street',
      sub: 'Default Arterial, Urban',
      speed: 35,
      show: 84,
      widths: main.widths.town,
      frontage: TOWN,
      features: [{ id: 'last', type: 'crosswalk', at: 68, label: 'Crosswalk to the path' }],
    },
    { id: 'past', name: 'Past town', show: 52, widths: artPast, frontage: OUT },
    { id: 'notrees', name: 'No close trees', show: 52, widths: artPast, bare: BARE, frontage: OUT },
    { id: 'nocurbs', name: 'No curbs', sub: 'Still 35 mph', show: 52, widths: { ...artPast, 'de-l': 0, 'de-r': 0 }, bare: BARE, curbless: true, frontage: OUT },
    { id: 'open', name: 'Rural Arterial', sub: 'Lanes widen to 12 ft', speed: 55, show: 100, length: 'varies', cut: 62, taper: 40, widths: main.widths.country, bare: ['md'], curbless: true, frontage: OUT },
  ],
  marks: [
    { id: 'm-last', in: 'past', at: 0, text: 'Last building and crossing. No parking to end' },
    { id: 'm-trees', in: 'notrees', at: 0, text: 'Close trees and lights end', n: 1 },
    { id: 'm-curbs', in: 'nocurbs', at: 0, text: 'Curbs end', n: 2 },
  ],
  signs: [{ id: 'limit', in: 'open', at: 16, type: 'speed', mph: 55, label: '55 mph starts here' }],
}

// Florida's urban street, then a four lane road with a wide median.
const wide = set(art('baseline', 'suburban', 'two'), { 'lx-l': 12, 'ln-l': 12, 'ln-r': 12, 'lx-r': 12 })
const shoulder = (s: 'l' | 'r'): Segment => ({ id: `sh-${s}`, type: 'shoulder', width: 8, mix: [], label: 'Paved shoulder', shortLabel: 'Shoulder' })
const highway: Segment[] = [shoulder('l'), ...wide.filter(s => s.type === 'travel-lane' || s.type === 'median').map(s => s.type === 'median' ? { ...s, items: undefined } : s), shoulder('r')]
const artOld = joinStreets({ town: art('baseline', 'urban', 'one'), wide, country: highway })

const artBaseline: CorridorConfig = {
  kind: 'corridor',
  heading: 'Leaving town',
  segments: artOld.segments,
  stretches: [
    { id: 'town', name: 'Town street', sub: 'Two 10 ft lanes', speed: 35, show: 90, widths: artOld.widths.town, frontage: TOWN },
    { id: 'wide', name: 'Widens early', sub: 'Two lanes added, still in town', speed: 35, show: 130, taper: 40, widths: artOld.widths.wide, frontage: TOWN },
    { id: 'open', name: 'Country road', sub: 'Sidewalks stop', speed: 55, show: 110, length: 'varies', cut: 60, widths: artOld.widths.country, curbless: true, frontage: OUT },
  ],
  marks: [
    { id: 'm-wide', in: 'wide', at: 0, text: 'Road widens before the town ends' },
    { id: 'm-last', in: 'open', at: 0, text: 'Last building, sidewalks end' },
  ],
  signs: [{ id: 'limit', in: 'open', at: 16, type: 'speed', mph: 55, label: '55 mph starts here' }],
}

const version = (id: 'baseline' | 'commonway', road: string, config: CorridorConfig, description: string, cite?: number[]): ConfigEntry =>
  ({ id, when: { road }, config, description, cite, ...(id === 'baseline' ? { label: 'Widens early' } : {}) })

const data: ViewerData = {
  id: 'CDR-DSD-01',
  views: [{ id: 'road', label: 'Along the road', kind: 'corridor-strip' }],
  facets: [{
    id: 'road',
    label: 'Which road leaves town',
    default: 'collector',
    options: [
      { id: 'collector', label: 'Collector, 30 to 45 mph' },
      { id: 'arterial', label: 'Arterial, 35 to 55 mph' },
    ],
    why: { href: '#stepping-down-out-of-town', label: 'More on leaving town' },
  }],
  configs: [
    version('baseline', 'collector', colBaseline, 'A common way a road leaves town, shown as an example and not as a standard. The town street has two 11 ft lanes, parking on one side and narrow sidewalks, at 30 mph. While there are still buildings on both sides, the lanes widen to 12 ft, parking ends and a center turn lane is added. The posted limit is still 30 mph, but the road now looks built for more. At the last building the sidewalks stop, with no path or crossing for people walking or biking. The country road keeps the 12 ft lanes, with gravel shoulders, and 45 mph starts there.'),
    version('commonway', 'collector', colCommonway, 'A 30 mph town street becomes a 45 mph Rural Collector. No lane is added, and the lanes stay 10 ft wide until the town has ended. The town features end in order. Parking ends first, a block before the last building. There, a raised crosswalk takes people to a path that carries walking and biking on. Past it, the closely spaced trees and lights end, then the curbs. Only after that is 45 mph posted and the lanes widened to 11 ft. The path is 6 ft from the road while the limit is 30 mph. At 45 mph, 8 ft of grass lies between the shoulder and the path. Parking is discouraged on a Collector and is drawn on one side to show what ends first. The order is the Commonway System\'s own judgment, and the distances drawn are typical.', [3]),
    version('baseline', 'arterial', artBaseline, 'A common way a bigger road leaves town, shown as an example and not as a standard. The town street has one 10 ft lane each way, a median, painted bike lanes and sidewalks, at 35 mph. While there are still buildings on both sides, it widens to two 12 ft lanes each way. The posted limit is still 35 mph, but drivers see a highway. At the last building the sidewalks and bike lanes stop, with no path or crossing. The country road has four lanes, a wide median and paved shoulders, and 55 mph starts there.'),
    version('commonway', 'arterial', artCommonway, 'A 35 mph Arterial in an Urban place becomes a 55 mph Rural Arterial. It adds no lanes, and they stay 10 ft wide until the town has ended. At the last building, a crosswalk with the median as a place to wait leads to a path. A busy road needs more than paint there. An Arterial never has parking, so the order starts with the closely spaced trees and lights, then the curbs. The paved edges for fire trucks end with the curbs. Only then is 55 mph posted, the lanes widened to 12 ft and the median to 22 ft. At 55 mph, 16.5 ft of grass lies between the shoulder and the path. The order is the Commonway System\'s own judgment. Shoulder widths and distances along the road are typical.', [3]),
  ],
}

export default data
