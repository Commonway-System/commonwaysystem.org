import type { Area, NetworkConfig, Way } from '$lib/viewer/network/types'
import type { ViewerData } from '$lib/viewer/types'
import { measureLines, measureNetwork, smooth } from '$lib/viewer/network/compile'
import { freewayInterchange, type Interchange, parclo } from '$lib/viewer/network/interchange'
import { formatDistance, formatLength } from '$lib/viewer/state'

// Freeway-to-Freeway Interchange, INT-FFI-18: maps, all at one scale, so the
// land each shape takes can be compared. Citation numbers are the page's.
//
// Sourced: which ramp goes where in each shape (cloverleaf, two loops with two
//   flyovers, stack: California's Figure 502.3 [6]; turbine: Texas's figure
//   [5]; trumpet, directional T: South Carolina's [1]); ramps leave and join on
//   the right [1]; collector roads hold the weaving [5] [6].
// Decided (the page, this publication's own): the order of the shapes, no new
//   cloverleaf without collector roads, every street, path and stream carried
//   through, teardrop or round junctions when one freeway becomes a street.
// TYPICAL, this publication's own: every size and curve. Loops about 200 ft in
//   radius, flyovers about 850 ft, each shape sized to about the page's land
//   figures. The turbine's ramps and its 17 crossing points come from
//   docs/review/patterns/transit-2027/notes/INT-FFI-18.md. So are the streets,
//   homes, school, woods, pond and stream.
//
// The map can't show: lanes, heights, noise walls, sidewalks beside a street,
// or how wide an underpass is. The notes' right turns on the directional T
// cross its left turns; the ones here start farther out and don't.

type P = [number, number]
const SIZE: P = [5280, 4400]
const WIDE: P = [5280, 3520]

/** A quarter turn: what northbound drivers do becomes what eastbound drivers do. */
const quarter = ([x, y]: P): P => [-y, x]
const turned = (pts: P[], n: number): P[] => n ? turned(pts.map(quarter), n - 1) : pts
const from = ([cx, cy]: P, pts: P[]): P[] => pts.map(([x, y]): P => [cx + x, cy + y])
const middle = ([w, h]: P): P => [w / 2, h / 2]

const NAMES: [string, string] = ['Freeway A', 'Freeway B']

/** Left turns go over one freeway and under the other. Each is two pieces, split where it changes level. */
function turbine(): Interchange {
  const left: P[] = [[60, 2100], [130, 1700], [330, 1150], [520, 620], [600, 150], [590, -90], [500, -330], [310, -470], [60, -520], [-250, -480], [-650, -330], [-1150, -170], [-1700, -80], [-2100, -60]]
  const right: P[] = [[60, 2100], [150, 1800], [420, 1350], [800, 1000], [1000, 800], [1350, 420], [1800, 150], [2100, 60]]
  const line = smooth(left, false)
  const k = line.findIndex(p => p[1] < -190)
  const put = (pts: P[], n: number) => from(middle(SIZE), turned(pts, n))
  const ways: Way[] = [
    { id: 'a', kind: 'freeway', points: put([[0, 6000], [0, -6000]], 1), level: 1, label: NAMES[0] },
    { id: 'b', kind: 'freeway', points: put([[0, -6000], [0, 6000]], 0), level: 2, label: NAMES[1] },
  ]
  ;['r-nw', 'r-en', 'r-se', 'r-ws'].forEach((id, i) => {
    // Northbound and southbound drivers go over first; the others go under first.
    const high = i % 2 === 0
    ways.push({ id, kind: 'ramp', points: put(line.slice(0, k + 1), i), level: high ? 2 : 1 })
    ways.push({ id: `${id}-2`, kind: 'ramp', points: put(line.slice(k), i), level: high ? 1 : 2 })
  })
  ;['r-ne', 'r-es', 'r-sw', 'r-wn'].forEach((id, i) => ways.push({ id, kind: 'ramp', curve: true, points: put(right, i), level: 1 }))
  return { ways, weaves: [], controls: [], size: SIZE }
}

/** A cloverleaf's right turns and two of its loops; the other two left turns fly over, as on a stack. */
function twoLoops(): Interchange {
  const clover = freewayInterchange({ form: 'cloverleaf', names: NAMES, scale: CLOVER })
  const stack = freewayInterchange({ form: 'stack', names: NAMES, scale: 0.74 })
  const fly = ['r-nw', 'r-se']
  return { ...clover, weaves: [], ways: [...clover.ways.filter(w => !fly.includes(w.id)), ...stack.ways.filter(w => fly.includes(w.id)).map(w => ({ ...w, level: 3 }))] }
}

const CLOVER = 0.72
/** Both freeways drawn to the same far ends whatever the scale, so that "What changed" doesn't call them new. */
const level = (x: Interchange): Interchange => {
  const reach = (p: P, k: 0 | 1, half: number): P => Math.abs(p[k] - half) < 2400 ? p : k ? [p[0], half + Math.sign(p[1] - half) * 6000] : [half + Math.sign(p[0] - half) * 6000, p[1]]
  return { ...x, ways: x.ways.map(w => w.id === 'a' ? { ...w, points: w.points.map(p => reach(p, 0, x.size[0] / 2)) } : w.id === 'b' ? { ...w, points: w.points.map(p => reach(p, 1, x.size[1] / 2)) } : w) }
}
/** Moves a T up, so that its leg has the room. */
const RISE = 560
const tee = (form: 'directional-t' | 'trumpet', scale: number): Interchange => {
  const x = freewayInterchange({ form, names: NAMES, size: WIDE, scale })
  return { ...x, ways: x.ways.map(w => ({ ...w, points: w.points.map(([a, b]): P => [a, b - RISE]) })) }
}

/** Woods, a pond and a meadow inside the ramps: `f` is about how far out the ramps run. */
const land = (c: P, f: number, three: boolean, pondAt: P): Area[] => {
  const blob = (sx: number, sy: number): P[] => from(c, ([[0.2, 0.17], [0.52, 0.13], [0.8, 0.16], [0.62, 0.42], [0.42, 0.62], [0.17, 0.8], [0.14, 0.5]] as P[]).map(([x, y]): P => [x * f * sx, y * f * sy]))
  const pond = from(c, from(pondAt, [[-130, 20], [-40, -105], [105, -70], [95, 60], [-20, 115]]))
  return [
    ...(three ? [] : [{ id: 'woods-ne', kind: 'park' as const, curve: true, points: blob(1, -1), label: 'Woods' }, { id: 'woods-sw', kind: 'park' as const, curve: true, points: blob(-1, 1), label: 'Woods' }]),
    { id: 'meadow', kind: 'park', curve: true, points: blob(1, 1), label: 'Meadow' },
    { id: 'pond', kind: 'water', curve: true, points: pond, label: 'Pond' },
  ]
}

const LEGEND: NetworkConfig['legend'] = { park: 'Woods or meadow', water: 'Pond', collector: 'Street with sidewalks', distributor: 'Collector road' }
const STREET_X = 4200
const ends = (h: number): NetworkConfig['places'] => [
  { id: 'home', at: [STREET_X + 190, 420], kind: 'home', label: 'Home' },
  { id: 'school', at: [STREET_X + 190, h - 420], kind: 'school', label: 'School' },
]
const stream = (h: number): Way => ({ id: 'brook', kind: 'stream', curve: true, points: [[820, -60], [560, h * 0.24], [520, h * 0.5], [700, h * 0.76], [480, h + 60]], label: 'Stream' })

/** How far down the map Freeway A runs. */
const middleOf = (x: Interchange) => x.ways[0].points[0][1]

const open = (made: Interchange, f: number, pondAt: P, along: string[], label: string): NetworkConfig => {
  const x = level(made)
  const [, h] = x.size
  const three = !x.ways.some(w => w.id === 'r-se')
  return {
    kind: 'network',
    buildings: 'none',
    legend: LEGEND,
    size: x.size,
    areas: land([x.size[0] / 2, three ? h / 2 - RISE : h / 2], f, three, pondAt),
    ways: [
      ...x.ways,
      stream(h),
      { id: 'path', kind: 'path', curve: true, points: [[520, -60], [290, h * 0.24], [250, h * 0.5], [400, h * 0.76], [200, h + 60]], label: 'Path' },
      // Two pieces, as on the typical map, where each is a dead end.
      { id: 'street', kind: 'collector', points: [[STREET_X, -60], [STREET_X, middleOf(x) + 230]], label: 'Street' },
      { id: 'street-2', kind: 'collector', points: [[STREET_X, middleOf(x) + 230], [STREET_X, h + 60]] },
    ],
    weaves: x.weaves,
    places: ends(h),
    trip: { from: 'home', to: 'school', walkOnly: true },
    route: { label, along },
  }
}

/** The typical version: the street stops at the freeway, there is no path, and the land inside is empty. */
const cutOff = (made: Interchange, along: string[], label: string): NetworkConfig => {
  const x = level(made)
  const [, h] = x.size
  const mid = middleOf(x)
  return {
    kind: 'network',
    buildings: 'none',
    legend: LEGEND,
    size: x.size,
    ways: [
      ...x.ways,
      stream(h),
      { id: 'street', kind: 'collector', points: [[STREET_X, -60], [STREET_X, mid - 230]], deadEnd: 'end', label: 'Street' },
      { id: 'street-2', kind: 'collector', points: [[STREET_X, mid + 230], [STREET_X, h + 60]], deadEnd: 'start', label: 'Street' },
    ],
    weaves: x.weaves,
    places: ends(h),
    trip: { from: 'home', to: 'school', walkOnly: true },
    route: { label, along },
  }
}

const LEFT = 'Turning left: east to north'
const LEFT_T = 'Turning left: west to south'
const clover = (collectorRoads: boolean) => freewayInterchange({ form: 'cloverleaf', collectorRoads, names: NAMES, scale: collectorRoads ? 0.62 : CLOVER })
const four = {
  turbine: open(turbine(), 1750, [-650, -860], ['a', 'r-en', 'r-en-2', 'b'], LEFT),
  stack: open(freewayInterchange({ form: 'stack', names: NAMES }), 1150, [-500, -470], ['a', 'r-en', 'b'], LEFT),
  loops: open(twoLoops(), 1100, [-312, -312], ['a', 'r-en', 'b'], LEFT),
  cloverleaf: open(clover(true), 1120, [-364, -364], ['a', 'cd-e', 'r-en', 'cd-n', 'b'], LEFT),
}
const three = {
  tee: open(tee('directional-t', 0.92), 1150, [-430, 380], ['a', 'r-ws', 'b'], LEFT_T),
  trumpet: open(tee('trumpet', 0.8), 1000, [-410, 330], ['a', 'r-ws', 'b'], LEFT_T),
}
const typical = {
  four: cutOff(clover(false), ['a', 'r-en', 'b'], LEFT),
  three: cutOff(tee('trumpet', 0.8), ['a', 'r-ws', 'b'], LEFT_T),
}

// ---- One already in a city.
const cityPlaces: NetworkConfig['places'] = [
  { id: 'home', at: [1560, 1010], kind: 'home', label: 'Home' },
  { id: 'school', at: [1560, 2510], kind: 'school', label: 'School' },
]
const ROWS = [180, 760, 2760, 3340]
const row = (i: number, x0: number, x1: number, more: Partial<Way> = {}): Way => ({ id: `row-${i}${x0 > 0 ? 'e' : ''}`, kind: 'local', points: [[x0, ROWS[i]], [x1, ROWS[i]]], ...more })
const column = (id: string, x: number, y0: number, y1: number, more: Partial<Way> = {}): Way => ({ id, kind: 'local', points: [[x, y0], [x, y1]], ...more })
const LEFT_CITY = 'Turning left: north to west'
const MID = WIDE[1] / 2
const cityBefore = (): NetworkConfig => {
  const x = freewayInterchange({ form: 'cloverleaf', names: NAMES, scale: CLOVER, size: WIDE })
  const stub = (id: string, at: number, off: number): Way[] => [column(id, at, -60, MID - off, { deadEnd: 'end' }), column(`${id}-s`, at, MID + off, WIDE[1] + 60, { deadEnd: 'start' })]
  return {
    kind: 'network',
    size: WIDE,
    ways: [
      ...x.ways,
      row(0, -60, WIDE[0] + 60), row(3, -60, WIDE[0] + 60),
      row(1, -60, 2240, { deadEnd: 'end' }), row(1, 3040, WIDE[0] + 60, { deadEnd: 'start' }),
      row(2, -60, 2240, { deadEnd: 'end' }), row(2, 3040, WIDE[0] + 60, { deadEnd: 'start' }),
      column('col-1', 300, -60, WIDE[1] + 60, { over: ['a'] }), column('col-6', 4980, -60, WIDE[1] + 60, { over: ['a'] }),
      ...stub('col-2', 1000, 190), ...stub('col-5', 4280, 190),
      ...stub('col-3', 1750, 480), ...stub('col-4', 3530, 480),
    ],
    weaves: x.weaves,
    places: cityPlaces,
    trip: { from: 'home', to: 'school', walkOnly: true },
    route: { label: LEFT_CITY, along: ['b', 'r-nw', 'a'] },
  }
}
const cityAfter = (): NetworkConfig => {
  const x = parclo({ form: 'diamond', ends: 'roundabout', names: [NAMES[0], 'City street, once Freeway B'], size: WIDE, scale: 0.6 })
  return {
    kind: 'network',
    size: WIDE,
    legend: { arterial: 'City street' },
    areas: [{ id: 'park', kind: 'park', points: [[2770, 2230], [3470, 2230], [3470, 2700], [2770, 2700]], label: 'New park' }],
    ways: [
      ...x.ways,
      ...ROWS.map((_, i) => row(i, -60, WIDE[0] + 60)),
      ...[300, 1000, 1750, 3530, 4280, 4980].map((at, i) => column(`col-${i + 1}`, at, -60, WIDE[1] + 60, { over: ['a'] })),
    ],
    controls: x.controls,
    places: cityPlaces,
    trip: { from: 'home', to: 'school', walkOnly: true },
    route: { label: LEFT_CITY, along: ['-street', 'on-w', 'a'] },
  }
}
const city = { before: cityBefore(), after: cityAfter() }

const walk = (c: NetworkConfig) => formatDistance(measureNetwork(c).walkBike!, 'ft')
const ramp = (c: NetworkConfig) => formatDistance(measureLines(c).ramps!, 'ft')
const weave = (c: NetworkConfig) => formatLength(Math.round(Object.values(measureLines(c).weaves)[0] / 10) * 10, 'ft')

const SIZES = 'Sizes are typical, and the acres are this publication\'s own estimate.'
const through = (c: NetworkConfig, under = 'everything', land = 'Woods, meadow and a pond fill') =>
  `A street with sidewalks to the east, and a walking and biking path and a stream to the west, run straight under ${under}. A home and a school on opposite sides are ${walk(c)} apart on foot or by bike. ${land} the land inside the ramps.`
const throughT = (c: NetworkConfig) => through(c, 'Freeway A', 'Meadow and a pond fill')

const data: ViewerData = {
  id: 'INT-FFI-18',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  facets: [
    {
      id: 'where',
      label: 'Where',
      options: [
        { id: 'four', label: 'Between cities, four directions', advice: 'preferred' },
        { id: 'three', label: 'Between cities, three directions', advice: 'preferred' },
        { id: 'city', label: 'In a city', advice: 'discouraged', note: 'The Commonway System builds no new ones in a city. One already there is removed if it can be, or else shrunk, or else opened up. This shows the second choice.' },
      ],
      why: { href: '#in-a-city', label: 'In a city' },
    },
    {
      id: 'four',
      label: 'Shape, four directions',
      options: [
        { id: 'turbine', label: '1. Turbine', advice: 'preferred' },
        { id: 'stack', label: '2. Stack' },
        { id: 'loops', label: '3. Two loops, two flyovers' },
        { id: 'cloverleaf', label: '4. Cloverleaf, collector roads', advice: 'discouraged', note: 'Only where turning traffic is light and expected to stay so. None is built new without the collector roads.' },
      ],
      why: { href: '#which-to-choose', label: 'Which to choose' },
    },
    {
      id: 'three',
      label: 'Shape, three directions',
      options: [
        { id: 'tee', label: '1. Directional T', advice: 'preferred' },
        { id: 'trumpet', label: '2. Trumpet' },
      ],
      why: { href: '#which-to-choose', label: 'Which to choose' },
    },
  ],
  configs: [
    { id: 'baseline', label: 'Typical US', shortLabel: 'Typical US', when: { where: 'four' }, description: `A typical American cloverleaf, in open country. Freeway A runs east and west, and Freeway B crosses over it. The four right turns cut the corners. The four left turns are loops: to go from east to north, a driver passes under Freeway B, leaves on the right and circles right through a loop, ${ramp(typical.four)} of ramp. Between each pair of loops, cars joining and cars leaving trade places in about ${weave(typical.four)} of the freeway's own lanes. That is called weaving, and it happens in four places. It covers about 75 acres. The local street stops at the freeway on both sides, so there is no way through from the home to the school on this map. The land inside the ramps is left empty. ${SIZES}`, config: typical.four },
    { id: 'baseline', label: 'Typical US', shortLabel: 'Typical US', when: { where: 'three' }, description: `A typical trumpet, where Freeway B comes from the south and ends at Freeway A. To go from west to south, a driver passes the bridges, leaves on the right and circles right through a loop, then crosses over Freeway A and heads south, ${ramp(typical.three)} of ramp in all. Drivers turning left the other way, from north to west, curve around the outside of that loop. The two right turns cut the corners. There is no weaving. It covers about 45 acres. What makes this the typical version is what it leaves out: the local street stops at the freeway on both sides, so there is no way through from the home to the school on this map, and the land inside the ramps is left empty. ${SIZES}`, config: typical.three },
    { id: 'baseline', label: 'Typical US', shortLabel: 'Typical US', when: { where: 'city' }, description: `A typical cloverleaf built through a city. Freeway A runs east and west, and Freeway B crosses over it. To go from north to west, a driver crosses over Freeway A, leaves on the right and circles right through a loop. Cars joining and leaving trade places, or weave, in about ${weave(city.before)} of the freeway's own lanes, in four places. Around it, city streets stop short at the freeways and ramps. A home and a school sit on opposite sides of Freeway A, close to each other, but the walk or ride between them is ${walk(city.before)}, out to the nearest street that crosses. The land inside the ramps, about 75 acres, holds no homes, shops or parks. Sizes, curves, streets and homes are typical, and the land figure is this publication's own estimate.`, config: city.before },
    { id: 'commonway', when: { where: 'four', four: 'turbine' }, description: `The Commonway System's first choice for four directions, where land is open. Freeway B crosses over Freeway A. To go from east to north, a driver leaves Freeway A early, passes under Freeway B south of the middle, sweeps around in a wide curve, passes over Freeway A, and joins Freeway B: ${ramp(four.turbine)} of ramp, with no loop and no weaving. The other left turns do the same. It needs many small bridges, 17 crossings as drawn, but stays at two levels, so it is easier to screen. It covers about 180 acres, the most of any shape. ${through(four.turbine)} ${SIZES}`, cite: [5, 6], config: four.turbine },
    { id: 'commonway', when: { where: 'four', four: 'stack' }, description: `The second choice for four directions, where the extra land a turbine takes would be homes, habitat or a stream. Freeway A is at the lowest level and Freeway B crosses over it. Each left turn has its own long bridge through the middle, on two more levels, four in all. To go from east to north, a driver leaves on the right, climbs, curves left over both freeways and joins Freeway B on the right: ${ramp(four.stack)} of ramp, with no loop and no weaving. High ramps are harder to hide and to screen for noise. It covers about 85 acres. ${through(four.stack)} ${SIZES}`, cite: [6], config: four.stack },
    { id: 'commonway', when: { where: 'four', four: 'loops' }, description: `The third choice for four directions, and a way to fix an old cloverleaf. Two left turns stay as loops, in opposite corners, and two fly over both freeways on a third level. To go from east to north, a driver passes under Freeway B, leaves on the right and circles right through a loop, ${ramp(four.loops)} of ramp. To go from north to west, a driver takes one of the flyovers instead. With the loops apart, cars joining and cars leaving never trade places, so there is no weaving. California gives this shape a moderate cost. ${through(four.loops)} Sizes and curves are typical.`, cite: [6], config: four.loops },
    { id: 'commonway', when: { where: 'four', four: 'cloverleaf' }, description: `The last choice for four directions, only where turning traffic is light and expected to stay so. All four left turns are loops. Beside each freeway runs a separate one-way collector road, and the loops join that, never the freeway. To go from east to north, a driver moves onto the collector road, passes under Freeway B, circles right through a loop, and follows a second collector road onto Freeway B. Cars joining and leaving still trade places, or weave, over about ${weave(four.cloverleaf)}, but on the collector roads and not in the freeway's own lanes. It has two levels and covers 80 to 90 acres. ${through(four.cloverleaf)} Sizes and curves are typical.`, cite: [1, 5, 6], config: four.cloverleaf },
    { id: 'commonway', when: { where: 'three', three: 'tee' }, description: `The first choice where one freeway ends at another. Freeway B comes from the south and ends at Freeway A. Both left turns get their own bridges, with no loop and no weaving. To go from west to south, a driver leaves Freeway A on the right, climbs to the top level, curves left over Freeway A and comes down onto Freeway B: ${ramp(three.tee)} of ramp. Drivers going from north to west do the same one level lower. This one has three levels; three separate bridges can keep it to two. It covers about 50 acres, and is hard to extend if Freeway B may one day continue. ${throughT(three.tee)} ${SIZES}`, cite: [1, 5], config: three.tee },
    { id: 'commonway', when: { where: 'three', three: 'trumpet' }, description: `The second choice where one freeway ends at another. It costs less than a directional T and is fine where one left turn is light enough for a loop, which carries about 800 to 1,200 vehicles an hour. Freeway B comes from the south and ends at Freeway A. To go from west to south, a driver passes the bridges, leaves on the right, circles right through the loop and crosses over Freeway A: ${ramp(three.trumpet)} of ramp. Drivers going from north to west curve around the outside of the loop. There are two levels and no weaving, and it covers about 45 acres. ${throughT(three.trumpet)} ${SIZES}`, cite: [1], config: three.trumpet },
    { id: 'commonway', when: { where: 'city' }, description: `An interchange already in a city, made smaller. The first choice is to remove it; this is the second, when one of the freeways becomes a street. Freeway B is now an ordinary city street that crosses over Freeway A. In place of the cloverleaf there is a small diamond with a roundabout at each ramp end, drawn as plain circles; the Commonway System asks for teardrops, linked across the bridge. To go from north to west, a driver crosses the bridge, goes through the second roundabout and turns left down a ramp. City streets run through, and several cross Freeway A. A home and a school on opposite sides of it are ${walk(city.after)} apart on foot or by bike. Most of the land goes back to homes and a park. No lanes are added. Texas chose an ordinary diamond for one in Dallas. Sizes, streets and homes are typical.`, cite: [13], config: city.after },
  ],
}

export default data
