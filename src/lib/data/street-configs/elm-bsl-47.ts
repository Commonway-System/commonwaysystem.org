import type { SiteArea, SiteConfig, SiteFigure, SiteThing } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, StreetConfig, StripUser, ViewerData } from '$lib/viewer/types'
import { commonwayStreet } from './art-atr-04'
import rftData from './rft-cdr-06'

// Bus Lane, ELM-BSL-47. Citation numbers are this page's own References.
//
// Sourced or decided (docs/decisions.md):
//   11 ft normally, 12 ft right against a curb or beside an oncoming bus with
//   no buffer; red, lettered BUS ONLY; 7 ft one-way protected bike lane apart
//   from it; 3 ft door buffer where vehicles park beside a bike lane; 10 ft
//   boarding island. An Arterial's lanes go in the center: that street is
//   ART-ATR-04's own 114 ft drawing, imported. A Collector gets a bus lane from
//   about 15 buses in the peak hour plus measured delay. The space comes from a
//   car lane: both Commonway Collectors are as wide as the street before.
// The streets before are RFT-CDR-06's own, imported (72 ft Collector, 114 ft
//   Arterial), with the outer lane signed for buses. Both are only typical.
// TYPICAL, not sourced: the Collector's other strips (6 ft sidewalk, 4 and 10 ft
//   planting), the 8 ft loading lane, island length, where the stop sits, who is
//   there, and the whole typical version.
// The renderers can't letter a lane, so "BUS ONLY" is in the lane's name. They
// have no dashed red entry for right turns either: that stays in the page text.

type Position = 'curb' | 'offset' | 'center'

// ---------------------------------------------------------------------------
// The streets, edge to edge.

const lane = (id: string, direction: 'inbound' | 'outbound', width = 10): Segment => ({ id, type: 'travel-lane', width, direction })
const bike = (s: 'l' | 'r'): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: s === 'l' ? 'inbound' : 'outbound', level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' })
const walk = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 6 })
const trees = (s: 'l' | 'r', width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30 }] })
const red = (width: number): Segment => ({ id: 'lx-r', type: 'transit-lane', width, direction: 'outbound', vehicle: 'bus', label: 'BUS ONLY lane', shortLabel: 'Bus lane' })
const inner = [walk('l'), bike('l'), trees('l', 4), lane('ln-l', 'inbound'), lane('ln-r', 'outbound')]
const island: Segment = { id: 'ba-r', type: 'platform', width: 0, label: 'Boarding island', shortLabel: 'Island', items: [{ type: 'transit-shelter', spacing: 1000, start: 150 }] }

const collector = (segments: Segment[], stop: Record<string, number>): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  length: 200,
  segments,
  overrides: [{ id: 'bs', type: 'platform', from: 124, to: 176, taper: 2, widths: { 'ba-r': 10, ...stop }, label: 'Bus stop' }],
  sections: [{ id: 'midblock', label: 'Between stops', at: 60 }, { id: 'stop', label: 'At the bus stop', at: 150 }],
})
const curbStreet = collector([...inner, red(12), island, trees('r', 10), bike('r'), walk('r')], { 'fs-r': 0 })
const offsetStreet = collector([
  ...inner, red(11), island,
  { id: 'pk-r', type: 'parking', width: 8, vehicle: 'truck', marking: 'none', label: 'Loading lane', shortLabel: 'Loading' },
  { id: 'bf-r', type: 'buffer', width: 3, level: 'sidewalk', surface: 'pavers', label: 'Door buffer', shortLabel: 'Buffer' },
  bike('r'), walk('r'),
], { 'pk-r': 0, 'bf-r': 1 })
const centerStreet = commonwayStreet('center', 'one')

/** RFT-CDR-06's street before, its outer lanes signed for buses but not painted, with a car parked in them. */
function before(road: string, ids: string[]): StreetConfig {
  const c = rftData.configs.find(e => e.id === 'before' && e.when?.road === road)!.config as StreetConfig
  return {
    ...c,
    segments: c.segments.map((s): Segment => ids.includes(s.id) ? { ...s, type: 'transit-lane', surface: 'asphalt', vehicle: 'sedan', label: 'Unpainted bus lane', shortLabel: 'Bus lane' } : s),
  }
}
const collectorBefore = before('collector', ['lx-r'])
const arterialBefore = before('arterial', ['ln-l', 'ln-r'])

const total = (c: StreetConfig) => c.segments.reduce((t, s) => t + s.width, 0)

// ---------------------------------------------------------------------------
// The same streets from above, 200 ft of each.

const LONG = 200
const EDGE = 8
/** Strips for the top-down view: only the named ones keep a label, and the site places its own trees and people. */
const plain = (c: StreetConfig, names: Record<string, string> = {}): Segment[] =>
  c.segments.filter(s => s.width > 0).map(({ label, shortLabel, items, ...s }) => names[s.id] ? { ...s, label: names[s.id] } : s)
/** A strip's two edges in the drawing. */
function edges(c: StreetConfig, id: string): [number, number] {
  let y = EDGE
  for (const s of c.segments) {
    if (s.id === id)
      return [y, y + s.width]
    y += s.width
  }
  throw new Error(`No strip ${id}`)
}
const middle = (c: StreetConfig, id: string) => { const [a, b] = edges(c, id); return (a + b) / 2 }

const RIGHT = 270
const LEFT = 90
const put = (who: StripUser, x: number, y: number, turn: number): SiteFigure => ({ who, at: [x, y], turn })
const queue = (y: number, turn: number, xs: number[]) => xs.map((x, i) => put(i % 3 === 1 ? 'suv' : 'sedan', x, y, turn))

/** Trees down the middle of planted strips, small enough to leave the lanes and platforms in view. */
const grove = (c: StreetConfig, id: string, size: number, xs: number[]): SiteThing =>
  ({ id: `trees-${id}`, type: 'tree', at: xs.map((x): [number, number] => [x, middle(c, id)]), size })
const EVERY = [14, 44, 74, 104, 134, 164, 194]
/** Shops along both property lines. */
const shops = (c: StreetConfig): SiteArea[] => [0, EDGE + total(c) + 2].flatMap((y, i) => [[2, 62], [68, 60], [132, 66]].map(([x, w], j): SiteArea => ({ id: `shop-${i}${j}`, type: 'building', box: [x, y, w, EDGE - 2] })))

/** A Collector with one bus lane: the bus runs past the queue toward its stop. */
function collectorSite(c: StreetConfig, place: 'curb' | 'offset'): SiteConfig {
  const [bus0, bus1] = edges(c, 'lx-r')
  const [bk0, bk1] = edges(c, 'bk-r')
  const sw = middle(c, 'sw-r')
  const segments = plain(c, { ...(place === 'curb' && { 'lx-r': 'BUS ONLY lane' }), 'bk-r': 'Protected bike lane' })
  // The loading lane is a piece of street of its own, so that it can end before the stop.
  const k = segments.findIndex(s => s.id === (place === 'offset' ? 'bf-r' : 'bk-r'))
  const loading = segments.find(s => s.id === 'pk-r')
  const ramp = (id: string, x: number): SiteArea => ({ id, type: 'walk', box: [x - 4, bus1 + 6, 8, 4], warning: ['down'] })
  const areas: SiteArea[] = [
    ...shops(c),
    { id: 'island', type: 'walk', box: [124, bus1, 52, 10], radius: 1, label: 'Bus stop island', rank: 1 },
    ramp('ra', 130),
    ramp('rb', 170),
  ]
  const things: SiteThing[] = [{ id: 'shelter', type: 'shelter', at: [146, bus1 + 4], facing: 'up', size: 11, depth: 5 }, grove(c, 'fs-l', 9, EVERY)]
  const figures = [
    put('bus', 96, (bus0 + bus1) / 2, RIGHT),
    ...queue(middle(c, 'ln-r'), RIGHT, [12, 35, 58, 81, 104, 127, 150, 173]),
    put('sedan', 52, middle(c, 'ln-l'), LEFT),
    put('suv', 138, middle(c, 'ln-l'), LEFT),
    put('wheelchair', 160, bus1 + 4, 180),
    put('walker', 155, bus1 + 3.5, 180),
    put('cyclist', 104, (bk0 + bk1) / 2, RIGHT),
    put('child-cyclist', 96, (bk0 + bk1) / 2, RIGHT),
    put('cyclist', 110, middle(c, 'bk-l'), LEFT),
    put('adult-child', 150, sw, RIGHT),
    put('cane', 40, sw, RIGHT),
    put('stroller', 76, middle(c, 'sw-l'), LEFT),
  ]
  if (place === 'curb')
    things.push(grove(c, 'fs-r', 12, [14, 44, 74, 104, 190]))
  if (place === 'offset') {
    // Planted ends close the loading lane before the stop and after it.
    areas.push(
      { id: 'end-a', type: 'planting', box: [106, bus1, 18, 8], radius: 2 },
      { id: 'end-b', type: 'planting', box: [176, bus1, 24, 8], radius: 2 },
    )
    figures.push(put('truck', 32, middle(c, 'pk-r'), RIGHT), put('suv', 74, middle(c, 'pk-r'), RIGHT))
  }
  return {
    kind: 'site',
    size: [LONG, total(c) + 2 * EDGE],
    streets: [
      { id: 'st', along: 'x', at: EDGE, cast: 'none', segments: segments.slice(0, k).filter(s => s !== loading) },
      ...(loading ? [{ id: 'load', along: 'x' as const, at: bus1, from: 0, to: 108, cast: 'none' as const, segments: [{ ...loading, label: 'Loading lane' }] }] : []),
      {
        id: 'back', along: 'x', at: place === 'offset' ? bk0 - 3 : bk0, cast: 'none', segments: segments.slice(k),
        features: [130, 170].map((at, i) => ({ id: `xb-${i}`, type: 'raised-crosswalk' as const, at, length: 8, warningDepth: 2 })),
      },
    ],
    areas,
    things,
    figures,
    spans: [
      // Beside a loading lane the measurement names the lane too, which keeps a second label off the bus shelter.
      { id: 'bus', from: [20, bus0], to: [20, bus1], label: place === 'curb' ? 'Bus lane' : 'BUS ONLY lane', rank: 1 },
    ],
  }
}

/** The typical Collector: a parked car in the lane, and the bus stuck in the queue beside it. */
function collectorBeforeSite(place: 'curb' | 'offset'): SiteConfig {
  const c = collectorBefore
  const [bus0, bus1] = edges(c, 'lx-r')
  const mid = (bus0 + bus1) / 2
  return {
    kind: 'site',
    size: [LONG, total(c) + 2 * EDGE],
    streets: [{ id: 'st', along: 'x', at: EDGE, cast: 'none', segments: plain(c, place === 'curb' ? { 'lx-r': 'Unpainted bus lane' } : {}) }],
    areas: shops(c),
    things: [{ id: 'sign', type: 'sign', at: [176, bus1 + 2] }, grove(c, 'fs-l', 10, EVERY), grove(c, 'fs-r', 10, [14, 44, 74, 104, 134, 194])],
    figures: [
      put('sedan', 128, mid, RIGHT),
      put('bus', 86, mid, RIGHT),
      put('sedan', 46, mid, RIGHT),
      ...queue(middle(c, 'ln-r'), RIGHT, [12, 35, 58, 81, 104, 127, 150, 173]),
      put('sedan', 60, middle(c, 'ln-l'), LEFT),
      put('suv', 150, middle(c, 'lx-l'), LEFT),
      put('walker', 168, middle(c, 'sw-r'), 180),
      put('wheelchair', 180, middle(c, 'sw-r'), 180),
      put('adult-child', 60, middle(c, 'sw-l'), LEFT),
    ],
    routes: [{ id: 'stuck', by: 'bus', line: [[107, mid], [119, mid]], label: 'Parked car blocks the bus' }],
    spans: [{ id: 'bus', from: [place === 'curb' ? 20 : 168, bus0], to: [place === 'curb' ? 20 : 168, bus1], label: place === 'curb' ? 'Bus lane' : 'Unpainted bus lane', rank: 1 }],
  }
}

/** Its `marking` also makes the renderer break the lane lines cleanly at the crosswalk; without it they vanish. */
const CROSSWALK = { id: 'xw', type: 'crosswalk' as const, at: 100, length: 10, warningDepth: 2, marking: { style: 'bars' as const } }
/** Stop lines 4 ft before the crosswalk, across one direction's lanes. */
const stopLine = (id: string, x: number, y0: number, y1: number): SiteArea => ({ id, type: 'marked', solid: true, box: [x, y0, 1.5, y1 - y0] })

/** The Arterial with center lanes: cars wait at the crosswalk, a bus stands at its platform. */
function centerSite(): SiteConfig {
  const c = centerStreet
  const [l0, l1] = edges(c, 'tr-l')
  const [r0, r1] = edges(c, 'tr-r')
  const [ml0, ml1] = edges(c, 'md-l')
  const [mr0, mr1] = edges(c, 'md-r')
  const [cl0, cl1] = edges(c, 'ln-l')
  const [cr0, cr1] = edges(c, 'ln-r')
  return {
    kind: 'site',
    size: [LONG, total(c) + 2 * EDGE],
    streets: [{
      id: 'st', along: 'x', at: EDGE, cast: 'none',
      segments: plain(c, { 'tr-r': 'BUS ONLY lanes', 'tr-l': 'BUS ONLY lanes', 'bk-r': 'Protected bike lanes', 'bk-l': 'Protected bike lanes' }),
      features: [CROSSWALK],
    }],
    areas: [
      ...shops(c),
      { id: 'pf-l', type: 'walk', box: [20, ml0, 75, ml1 - ml0], warning: ['down'], label: 'Station platform', rank: 2 },
      { id: 'pf-r', type: 'walk', box: [105, mr0, 75, mr1 - mr0], warning: ['up'], label: 'Station platform', rank: 2 },
      stopLine('s-cl', 109, cl0, cl1),
      stopLine('s-bl', 109, l0, l1),
      stopLine('s-cr', 89.5, cr0, cr1),
      stopLine('s-br', 89.5, r0, r1),
    ],
    things: [
      grove(c, 'fs-l', 10, [14, 44, 74, 134, 164, 194]),
      grove(c, 'fs-r', 10, [14, 44, 74, 134, 164, 194]),
      grove(c, 'md-l', 10, [8, 120, 150, 180]),
      grove(c, 'md-r', 10, [20, 50, 80, 192]),
      { id: 'sh-l', type: 'shelter', at: [56, (ml0 + ml1) / 2 - 2], facing: 'down', size: 11, depth: 5 },
      { id: 'sh-r', type: 'shelter', at: [144, (mr0 + mr1) / 2 + 2], facing: 'up', size: 11, depth: 5 },
    ],
    figures: [
      put('bus', 138, (r0 + r1) / 2, RIGHT),
      put('bus', 134, (l0 + l1) / 2, LEFT),
      ...queue((cr0 + cr1) / 2, RIGHT, [12, 35, 58, 80]),
      ...queue((cl0 + cl1) / 2, LEFT, [120, 143, 166, 189]),
      put('wheelchair', 98, (mr0 + mr1) / 2 + 9, 180),
      put('adult-child', 102, cl0 + 5, 0),
      put('walker', 160, mr0 + 4, 180),
      put('cane', 126, mr0 + 5, 180),
      put('walker', 40, ml1 - 4, 0),
      put('cyclist', 40, middle(c, 'bk-r'), RIGHT),
      put('cargo-bike', 150, middle(c, 'bk-l'), LEFT),
      put('stroller', 60, middle(c, 'sw-r'), RIGHT),
      put('dog-walker', 60, middle(c, 'sw-l'), LEFT),
    ],
    spans: [
      { id: 'bus', from: [20, r0], to: [20, r1], label: 'Bus lane', rank: 1 },
    ],
  }
}

/** The typical Arterial: an unpainted outer lane each way, blocked by parked cars. */
function centerBeforeSite(): SiteConfig {
  const c = arterialBefore
  const [r0, r1] = edges(c, 'ln-r')
  const mid = (r0 + r1) / 2
  return {
    kind: 'site',
    size: [LONG, total(c) + 2 * EDGE],
    streets: [{
      id: 'st', along: 'x', at: EDGE, cast: 'none',
      segments: plain(c, { 'ln-l': 'Unpainted bus lanes' }),
      features: [CROSSWALK],
    }],
    areas: [...shops(c), stopLine('s-cr', 89.5, middle(c, 'tl') + 6, r1), stopLine('s-cl', 109, edges(c, 'ln-l')[0], middle(c, 'tl') - 6)],
    things: [grove(c, 'fs-l', 10, [14, 44, 74, 134, 164, 194]), grove(c, 'fs-r', 10, [14, 44, 74, 134, 164, 194])],
    routes: [{ id: 'stuck', by: 'bus', line: [[51, mid], [67, mid]], label: 'Parked car blocks the bus' }],
    figures: [
      put('sedan', 77, mid, RIGHT),
      put('bus', 30, mid, RIGHT),
      ...queue(middle(c, 'md-r'), RIGHT, [12, 35, 58, 80]),
      ...queue(middle(c, 'tr-r'), RIGHT, [35, 58, 80]),
      ...queue(middle(c, 'md-l'), LEFT, [120, 143, 166]),
      ...queue(middle(c, 'tr-l'), LEFT, [120, 143]),
      put('sedan', 150, edges(c, 'ln-l')[0] + 4, LEFT),
      put('wheelchair', 98, middle(c, 'md-r') + 2, 180),
      put('adult-child', 102, middle(c, 'tr-l'), 0),
      put('walker', 150, middle(c, 'sw-r'), RIGHT),
    ],
    spans: [{ id: 'bus', from: [140, r0], to: [140, r1], label: 'Bus lane', rank: 1 }],
  }
}

// ---------------------------------------------------------------------------

const KEEP = 'Drivers may not drive, wait or stop in the lane. People biking have their own 7 ft raised lane, because a bus lane is not a bike lane.'

const COMMONWAY: Record<Position, { description: string, cite: number[], config: SiteConfig, section: StreetConfig }> = {
  curb: {
    description: `One lane of a Collector is kept for buses, painted red across its full width and lettered BUS ONLY. It runs along the curb, so it is 12 ft wide. The bus passes a line of waiting cars and stops in its lane at a 10 ft island. ${KEEP} The lane fits where there is no parking and few driveways. From one side to the other: a 6 ft sidewalk, a 7 ft bike lane, 4 ft of planting, two 10 ft car lanes, the bus lane, 10 ft of planting, a 7 ft bike lane and a 6 ft sidewalk. The street is ${total(curbStreet)} ft wide, no wider than before: the space came from a car lane. No crossing of the street is drawn. Planting and sidewalk widths are typical.`,
    cite: [3],
    config: collectorSite(curbStreet, 'curb'),
    section: curbStreet,
  },
  offset: {
    description: `The bus lane on this Collector runs beside a loading lane that has to stay. It is 11 ft wide, painted red and lettered BUS ONLY. The bus passes both the waiting cars and the parked truck, then stops in its lane at a 10 ft island built where loading ends. ${KEEP} From one side to the other: a 6 ft sidewalk, a 7 ft bike lane, 4 ft of planting, two 10 ft car lanes, the bus lane, an 8 ft loading lane, a 3 ft buffer for opening doors, a 7 ft bike lane and a 6 ft sidewalk. The street is ${total(offsetStreet)} ft wide, no wider than before. No crossing of the street is drawn. Loading, planting and sidewalk widths are typical.`,
    cite: [2, 3],
    config: collectorSite(offsetStreet, 'offset'),
    section: offsetStreet,
  },
  center: {
    description: `On an Arterial, bus lanes go in the center of the street by default. Each is 12 ft wide, because it runs beside an oncoming bus with no buffer. Both are painted red and lettered BUS ONLY. Cars wait at the crosswalk while a bus stands at its platform, clear of the line. ${KEEP} From each side in: an 8 ft sidewalk, the bike lane, 6 ft of planting, one 10 ft car lane, a 4 ft low edge for fire trucks, a 10 ft median and the bus lane. At a station the median becomes a platform. The street is ${total(centerStreet)} ft wide, no wider than before. A signal serves the crosswalk. This is the street drawn on the Arterial Transit page.`,
    cite: [3],
    config: centerSite(),
    section: centerStreet,
  },
}

const TYPICAL = { id: 'baseline', label: 'Typical, no red paint', shortLabel: 'Typical' } as const
const typicalCollector = 'A typical US bus lane, not from one source: the outer 12 ft lane of a four-lane Collector, with a sign but no red paint. A driver has parked in it, so the bus is stuck behind the parked car and beside the line of waiting cars, and saves no time. There are no bike lanes, so people biking ride among the buses and cars. From one side to the other: a 6 ft sidewalk, a 6 ft planted strip, four 12 ft lanes, a 6 ft planted strip and a 6 ft sidewalk, 72 ft in all. No crossing of the street is drawn. All the widths are typical.'
const typicalArterial = 'A typical US bus lane, not from one source: the outer 12 ft lane on each side of a wide Arterial, with no red paint. Drivers have parked in both, so the bus is stuck behind a parked car and saves no time. There are no bike lanes. From one side to the other: an 8 ft sidewalk, a 7 ft planted strip, seven 12 ft lanes with a turn lane in the middle, a 7 ft planted strip and an 8 ft sidewalk, 114 ft in all. People cross all seven lanes at one signal with no place to stop halfway. All the widths are typical.'

const data: ViewerData = {
  id: 'ELM-BSL-47',
  views: [
    { id: 'street', label: 'On the street', kind: 'site-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [{
    id: 'position',
    label: 'Where the lane goes',
    default: 'curb',
    options: [
      { id: 'curb', label: 'Along the curb' },
      { id: 'offset', label: 'Beside a loading lane' },
      { id: 'center', label: 'Center of an Arterial' },
    ],
    why: { href: '#where-it-goes', label: 'Where it goes' },
  }],
  configs: [
    ...(['curb', 'offset', 'center'] as const).map((position): ConfigEntry => ({
      ...TYPICAL,
      when: { position },
      description: position === 'center' ? typicalArterial : typicalCollector,
      config: position === 'center' ? centerBeforeSite() : collectorBeforeSite(position === 'offset' ? 'offset' : 'curb'),
      section: position === 'center' ? arterialBefore : collectorBefore,
    })),
    ...(['curb', 'offset', 'center'] as const).map((position): ConfigEntry => ({ id: 'commonway', when: { position }, ...COMMONWAY[position] })),
  ],
}

export default data
