import { elevated, LEVEL_CHANGE, sunken } from '$lib/viewer/art/freeway'
import type { Point } from '$lib/viewer/junction/types'
import { measureNetwork } from '$lib/viewer/network/compile'
import type { NetworkConfig, Way } from '$lib/viewer/network/types'
import { formatDistance } from '$lib/viewer/state'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { commonwayStreet } from './art-atr-04'
import { multiwayBoulevard } from './art-blv-02'
import { urbanArterial } from './art-def-01'
import { builtUp, total, trees } from './fre-def-01'
import { trenchStrips } from './rft-net-04'

// Freeway removal, RFT-NET-05.
// Sourced or decided: the freeway comes out, a street replaces it and joins
// every cross street, two general lanes each way at most (this page,
// docs/decisions.md). Each new street is the Commonway System's version from
// its own pattern page; the freeway's strips are the built-up version in
// fre-def-01.ts. The freed land is worked out: what the street leaves over.
// Only typical: the street plan, every distance, how deep or high the freeway
// is, its walls, deck and columns, and which side the freed land is on.

const way = (id: string, kind: Way['kind'], points: Point[], more: Partial<Way> = {}): Way => ({ id, kind, points, ...more })
type From = 'ground' | 'elevated' | 'sunken'
type To = 'boulevard' | 'transit' | 'arterial'

// ---- Cross-sections. The freeway's ids start with f-, so nothing of it is
// matched with a strip of the new street.
const LANES = 'two lanes each way'
const own = (s: Segment, partOf: string, more: Partial<Segment> = {}): Segment => ({ ...s, id: `f-${s.id}`, partOf, ...more })
const WALLS: [string, string] = ['f-wl-l', 'f-wl-r']
const base = (segments: Segment[]): StreetConfig => ({
  kind: 'street',
  curbless: true,
  length: 300,
  frontage: { left: 'buildings', right: 'buildings' },
  sections: [{ id: 'm', label: 'Between crossings', at: 60 }],
  segments,
})
const strips = builtUp(2)
const under = 'land under and beside the freeway'
const edge = (id: string): Segment => ({ id, type: 'divider', width: 2, surface: 'concrete', items: [{ type: 'median-barrier' }], label: 'Edge barrier', shortLabel: 'Barrier' })
/** The planting and grass on one side, as the trench has them. */
const beside = (side: 'l' | 'r') => trenchStrips().filter(s => s.id === `pl-${side}` || s.id === `gr-${side}`).map(s => own(s, under))
const roadStrips = strips.slice(strips.findIndex(s => s.id === 'so-l'), strips.findIndex(s => s.id === 'so-r') + 1)
const deck = [edge('eb-l'), ...roadStrips, edge('eb-r')].map(s => own(s, `freeway on columns, ${LANES}`))
const deckWidth = deck.reduce((t, s) => t + s.width, 0)

const freeways: Record<From, StreetConfig> = {
  ground: base(strips.map(s => own(s, `freeway, ${LANES}`))),
  sunken: {
    ...base(trenchStrips().map(s => own(s, `sunken freeway, ${LANES}`))),
    structure: sunken(WALLS),
  },
  elevated: {
    ...base([
      ...beside('l'),
      { id: 'f-un', type: 'verge', width: deckWidth, surface: 'gravel', label: 'Gravel under the freeway', shortLabel: 'Gravel', partOf: under },
      ...beside('r'),
    ]),
    structure: elevated({ segments: deck, over: ['f-un', 'f-un'], title: 'Freeway deck' }),
  },
}
const ROOM = total(freeways.ground)

const LAND: Segment = { id: 'land', type: 'verge', width: 0, items: trees, label: 'Freed land for homes or a park', shortLabel: 'Freed land' }
const withLand = (c: StreetConfig, partOf: string): StreetConfig => ({
  ...c,
  segments: [...c.segments.map(s => ({ ...s, partOf })), { ...LAND, width: Math.round((ROOM - total(c)) * 10) / 10 }],
  frontage: { left: 'buildings', right: 'buildings' },
})
const midblock = (c: StreetConfig): StreetConfig => ({ ...c, features: undefined, overrides: undefined, sections: c.sections?.filter(s => s.id === 'midblock') })
const station = commonwayStreet('center', 'one')
const plain: Record<To, StreetConfig> = { boulevard: multiwayBoulevard, transit: station, arterial: urbanArterial }
const freed = (to: To) => Math.round((ROOM - total(plain[to])) * 10) / 10
const streets: Record<To, StreetConfig> = {
  boulevard: withLand(midblock(multiwayBoulevard), 'boulevard, one through lane each way'),
  // Drawn at a station all along, so the platform counts as part of the street.
  transit: withLand({
    ...station,
    features: undefined,
    overrides: undefined,
    sections: [{ id: 'station', label: 'At a station', at: 200 }],
    segments: station.segments.filter(s => s.id !== 'md-r' && s.id !== 'pf-l').map(s => s.id === 'pf-r' ? { ...s, width: station.segments.find(m => m.id === 'md-r')!.width } : s),
  }, 'street with bus lanes, one general lane each way'),
  arterial: withLand(midblock(urbanArterial), 'arterial, one lane each way'),
}

// ---- The map.
const AXIS = 880
const crossing = (id: string, x: number): Way[] => [
  way(`n-${id}`, 'local', [[x, -60], [x, 750]], { deadEnd: 'end' }),
  way(`s-${id}`, 'local', [[x, 1010], [x, 1820]], { deadEnd: 'start' }),
]
/** Streets that join the new one for cars, at least 660 ft apart (docs/decisions.md), and the ones between, for walking and biking only. */
const THROUGH: [string, number][] = [['a', 330], ['c', 1000], ['e', 1670]]
const BETWEEN: [string, number][] = [['b', 665], ['d', 1335], ['f', 2005]]
const around: Way[] = [
  way('n-col', 'collector', [[-60, 210], [2700, 210]], { label: 'Collector' }),
  way('n-elm', 'local', [[-60, 510], [2340, 510]]),
  way('s-oak', 'local', [[-60, 1230], [2340, 1230]]),
  way('s-col', 'collector', [[-60, 1540], [2700, 1540]], { label: 'Collector' }),
]
const map = (ways: Way[], more: Partial<NetworkConfig> = {}): NetworkConfig => ({
  kind: 'network',
  size: [2640, 1760],
  ways: [...around, ...ways],
  places: [
    { id: 'home', at: [780, 360], kind: 'home', label: 'Home' },
    { id: 'shop', at: [1420, 1390], kind: 'shop', label: 'Shops' },
  ],
  trip: { from: 'home', to: 'shop' },
  ...more,
})
const mapBefore = (from: From) => map([
  way('fwy', 'freeway', [[-60, AXIS], [2700, AXIS]], { label: 'Freeway' }),
  way('art', 'arterial', [[2340, -60], [2340, 1820]], { [from === 'elevated' ? 'under' : 'over']: ['fwy'], label: 'Arterial' }),
  ...[...THROUGH, ...BETWEEN].flatMap(([id, x]) => crossing(id, x)),
])
const NAMES: Record<To, string> = { boulevard: 'Boulevard', transit: 'Arterial Transit', arterial: 'New arterial' }
/** The new street sits against the north edge of the old freeway's land; the freed land is along the south edge. */
function mapAfter(to: To): NetworkConfig {
  const north = AXIS - ROOM / 2
  const y = north + total(plain[to]) / 2
  const [y0, y1] = [north + total(plain[to]), north + ROOM]
  return map([
    way('new', 'arterial', [[-60, y], [2700, y]], { label: NAMES[to], ...(to === 'transit' ? { inStreet: 'bus' as const } : {}) }),
    way('art', 'arterial', [[2340, -60], [2340, 1820]], { label: 'Arterial' }),
    ...THROUGH.flatMap(([id, x]) => [way(`n-${id}`, 'local', [[x, -60], [x, y]]), way(`s-${id}`, 'local', [[x, y], [x, 1820]])]),
    ...BETWEEN.flatMap(([id, x]) => [...crossing(id, x), way(`p-${id}`, 'path', [[x, 750], [x, 1010]])]),
  ], { areas: [{ id: 'land', kind: 'freed', points: [[-60, y0], [2700, y0], [2700, y1], [-60, y1]] }] })
}

const ft = (feet: number | undefined) => formatDistance(feet ?? 0, 'ft')
const SECTION: Record<From, string> = {
  ground: 'The cross-section shows it at ground level: two lanes each way with shoulders and a concrete barrier, between two 14 ft sound walls, with grass and a planted strip on each side.',
  elevated: `The cross-section shows it on columns, about ${LEVEL_CHANGE} ft up: two lanes each way with shoulders and concrete barriers, on a deck ${deckWidth} ft wide. The land underneath is gravel, in shade. The height and columns are typical.`,
  sunken: `The cross-section shows it in a trench about ${LEVEL_CHANGE} ft deep: two lanes each way with shoulders and a concrete barrier, between two retaining walls with fences on top. The depth is typical.`,
}
const beforeText = (from: From) => {
  const m = measureNetwork(mapBefore(from))
  return `An example drawing, not a real place. A freeway cuts a neighborhood in two. The local streets stop at it, and the only way past is one arterial that goes ${from === 'elevated' ? 'under' : 'over'} it. Home and the shops are ${ft(m.straight)} apart in a straight line, but the trip is ${ft(m.walkBike)}, by car, by bike or on foot. ${SECTION[from]} The freeway's land is ${total(freeways[from])} ft wide.`
}
const STREET: Record<To, string> = {
  boulevard: 'a Boulevard: one through lane each way in the middle, and on each side a planted median, a slow side lane, parking, a raised bike lane and a sidewalk',
  transit: 'an Arterial Transit street: bus lanes in the center with stations, one general lane each way, and on each side a planted strip, a raised bike lane and a sidewalk',
  arterial: 'a Default Arterial: one lane each way with a raised median, and on each side a planted strip, a raised bike lane and a sidewalk',
}
const afterText = (to: To) => {
  const m = measureNetwork(mapAfter(to))
  return `The same place with the freeway gone. Every local street now meets the new street and carries on across it, every other one for walking and biking only. From home to the shops is now ${ft(m.walkBike)}, by car, by bike or on foot. The new street is ${STREET[to]}. It is not sized to carry all the freeway's traffic, and two general lanes each way is the most it should ever have. It takes ${total(plain[to])} ft and leaves ${freed(to)} ft for homes or a park. New homes there raise the question of who can afford to stay. The street plan is only typical. The land is still ${total(streets[to])} ft wide.`
}

const FROM: From[] = ['ground', 'elevated', 'sunken']
const TO: To[] = ['boulevard', 'transit', 'arterial']

const data: ViewerData = {
  id: 'RFT-NET-05',
  views: [
    { id: 'map', label: 'Map', kind: 'network-map' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [
    {
      id: 'freeway',
      label: 'Freeway before',
      options: [{ id: 'ground', label: 'At ground level' }, { id: 'elevated', label: 'Elevated' }, { id: 'sunken', label: 'Sunken' }],
    },
    {
      id: 'street',
      label: 'Street after',
      options: [{ id: 'boulevard', label: 'Boulevard' }, { id: 'transit', label: 'Arterial Transit' }, { id: 'arterial', label: 'Default Arterial' }],
      why: { href: '#where-this-leads-target-patterns', label: 'Which street, and when' },
    },
  ],
  configs: [
    ...FROM.map((from): ConfigEntry => ({ id: 'before', when: { freeway: from }, description: beforeText(from), config: mapBefore(from), section: freeways[from] })),
    ...TO.map((to): ConfigEntry => ({ id: 'after', when: { street: to }, description: afterText(to), config: mapAfter(to), section: streets[to] })),
  ],
}

export default data
