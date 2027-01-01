import art from './art-def-01'
import { concreteBarrier, grass, inner, lanes, outer } from './fre-def-01'
import { len, type P, roundCorners, sub } from '$lib/viewer/junction/geom'
import { flip } from '$lib/viewer/junction/strand'
import type { Actor, CircleJunction, LayoutJunction, LegsJunction, Move, Road } from '$lib/viewer/junction/types'
import type { ConfigId, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Grade-Separated Interchange, INT-GSI-10. Citation numbers are the page's
// References. An existing north-south city highway (55 mph) in a cut, and an
// east-west Urban Arterial (35 mph) over it on a bridge. Street strips come
// from art-def-01.ts, highway strips from fre-def-01.ts (state figures there).
//
// Sourced: ramp ends 250 to 350 ft apart and one signal controller for a tight
//   urban diamond [21]; Dutch preference for a roundabout at each ramp end [22].
// Decided (docs/decisions.md): teardrops linked over the highway, one lane each
//   way, raised crossings, one-way 7 ft bike path about 20 ft from the circle,
//   drivers yielding, 12 ft apron.
// TYPICAL: 340 ft between ramp ends in every version (inside [21]'s range, and
//   far enough apart for the bike paths to clear the highway); ramps (16 ft
//   lane, 4 and 8 ft shoulders); corner, entry and exit radii; circle sizes;
//   NACTO's and the Dutch path and crosswalk places; left-turn lanes on the
//   baseline bridge, drawn one after the other; the planting strip that becomes
//   a barrier strip on the bridge; the bridge wall.
//
// The other shapes (facet, Commonway System rung only):
//   Sourced: signals 550 ft apart, streams crossing at 40 degrees or more, 15 ft
//   lanes, 25 to 30 mph [20] and 150 to 300 ft curves [23] on the diverging
//   diamond; paired left turns round a small diamond island on one long bridge
//   [21] on the single point; loops of 150 ft radius, 700 ft between the two
//   intersections [21] and right-angle ramps [8] on the partial cloverleaf.
//   Decided: their order; sidewalk and one-way bike lane on both sides with a
//   crossing at every ramp; protected corners at a kept signal.
//   TYPICAL: one lane each way, every ramp, the path's line (14 to 20 ft from
//   the cars where it crosses), raised ramp crossings with a signal off the
//   highway and a yield onto it, the 210 ft curves and 84 ft ramp offset.
//
// The drawing can't show: the 20 ft drop to the highway, its retaining walls,
// or where the ramps leave and join it (past the edge). No complete-streets
// version: no US city guide gives an interchange layout.

/** Each ramp end's distance from the middle of the highway, ft. */
const X = 170

type Rung = 'baseline' | 'nacto' | 'commonway' | 'dutch'

const strips = (id: Rung, lanesEach: 'one' | 'two'): Segment[] => {
  const e = art.configs.find(c => c.id === (id as ConfigId) && (!c.when || (c.when.place === 'urban' && c.when.lanes === lanesEach)))!
  return (e.config as StreetConfig).segments.filter(s => s.width > 0).map(({ vehicle: _, ...s }) => s)
}
const bay = (id: string, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'turn-lane', width: 0, direction, label: 'Left-turn lane' })
const STREETS: Record<Rung, Segment[]> = {
  baseline: strips('baseline', 'two').flatMap(s => s.id === 'md' ? [bay('tl-l', 'inbound'), s, bay('tl-r', 'outbound')] : [s]),
  nacto: strips('nacto', 'one'),
  commonway: strips('commonway', 'one'),
  dutch: strips('dutch', 'one').map((s): Segment => s.id.startsWith('bk') ? { ...s, surface: 'red' } : s.id === 'md' ? { ...s, type: 'median', level: undefined, surface: 'concrete' } : s),
}
/** On the bridge nothing is planted: the strip becomes a barrier strip. */
const deck = (segs: Segment[]): Segment[] => segs.map((s): Segment => s.id.startsWith('fs')
  ? { id: s.id, type: 'buffer', width: s.width, level: 'sidewalk', surface: 'pavers', label: 'Barrier strip', shortLabel: 'Barrier' }
  : { ...s, items: undefined, ...(s.id === 'md' ? { surface: 'concrete' as const } : {}) })

const highway: Segment[] = [
  grass('gr-l', 21), outer('l', 12), ...lanes('l', 2), inner('l', 12), concreteBarrier('hb'),
  inner('r', 12), ...lanes('r', 2), outer('r', 12), grass('gr-r', 21),
]
const ramp: Segment[] = [
  { id: 'rs-l', type: 'shoulder', width: 4, variant: 'inside', label: 'Inside shoulder', mix: [] },
  { id: 'rl', type: 'travel-lane', width: 16, direction: 'outbound', label: 'Ramp' },
  { id: 'rs-r', type: 'shoulder', width: 8, label: 'Outside shoulder', mix: [] },
]
const off = (length: number) => ({ segments: flip(ramp), length, arrows: { rl: 'left-right' as const } })
const on = (length: number) => ({ segments: ramp, length, control: 'none' as const })

const FAR = 520
function roads(street: Segment[], reach: number, widths?: Road['widths']): Road[] {
  // The deck spans the highway and its grass edges.
  const long = 2 * (X - reach)
  const half = Math.min(74, long / 2)
  // Each ramp: a stretch beside the highway, at its level, then the climb to the street.
  const r = (id: string, sx: 1 | -1, sy: 1 | -1, leaves: boolean, leg: string): Road[] => {
    const low: [number, number, number][] = [[sx * 50, sy * FAR, 0], [sx * 50, sy * 400, 300], [sx * 106, sy * 292, 0]]
    const high: Road['points'] = [[sx * 106, sy * 292, 0], leg]
    return leaves
      ? [{ id: `${id}-low`, level: 'under', points: low, segments: ramp, curbless: true }, { id, points: high, segments: ramp, curbless: true }]
      : [{ id: `${id}-low`, level: 'under', points: [...low].reverse(), segments: ramp, curbless: true }, { id, points: [...high].reverse(), segments: ramp, curbless: true }]
  }
  return [
    { id: 'highway', level: 'under', points: [[0, FAR], [0, -FAR]], segments: highway, curbless: true, label: 'Highway underneath, 55 mph' },
    { id: 'street', points: ['west.E', 'east.W'], segments: deck(street), bridge: [long / 2 - half, long / 2 + half], label: 'Bridge', widths },
    ...r('off-sb', -1, -1, true, 'west.N'),
    ...r('on-sb', -1, 1, false, 'west.S'),
    ...r('off-nb', 1, 1, true, 'east.S'),
    ...r('on-nb', 1, -1, false, 'east.N'),
  ]
}

const layout = (c: Omit<LayoutJunction, 'kind' | 'form' | 'view'> & { view?: LayoutJunction['view'] }): LayoutJunction => ({ kind: 'intersection', form: 'layout', view: [345, 235], phoneView: [285, 285], ground: 'lawn', ...c })

type Stop = Move['points'][number]
/** A point round one of the circles: feet from its middle, at a compass bearing. */
const at = (side: 'west' | 'east', r: number, bearing: number): Stop => {
  const a = (bearing * Math.PI) / 180
  return [Math.round(((side === 'west' ? -X : X) + r * Math.sin(a)) * 10) / 10, Math.round(-r * Math.cos(a) * 10) / 10, 34]
}
const round = (side: 'west' | 'east', r: number, ...bearings: number[]) => bearings.map(b => at(side, r, b))

/** The numbered trips. `ring`: the middle of the circulating lane. `walk` and `bike`: how far from the circle's middle people cross, and how far from the street's middle they travel. */
function trips(k: { ring: number, walk: [number, number], bike: [number, number], walkNorth?: boolean }): Move[] {
  const line = ([r, v]: [number, number], north: boolean): Stop[] => {
    // Swings out round each circle, about every 15 degrees.
    const a = (Math.acos(Math.min(1, v / r)) * 180) / Math.PI
    const steps = Array.from({ length: 9 }, (_, i) => a - (a * i) / 4)
    // South side eastbound, north side westbound: everyone keeps right.
    return north
      ? [[336, -v], ...round('east', r, ...steps), ...round('west', r, ...steps), [-336, -v]]
      : [[-336, v], ...round('west', r, ...steps.map(d => 180 + d)), ...round('east', r, ...steps.map(d => 180 + d)), [336, v]]
  }
  return [
    { id: 'on', label: 'Left onto the highway: over the bridge, then round', points: ['west.W.in@150', ...round('west', k.ring + 3, 235, 215, 195, 175, 155, 135), 'west.E.out@100', 'east.W.in@100', ...round('east', k.ring + 3, 225, 205, 185, 165, 145, 125, 105, 85, 65, 45), 'east.N.out@118'] },
    { id: 'off', label: 'Off the highway, turning left', points: ['east.S.in@118', ...round('east', k.ring - 3, 135, 115, 95, 75, 55, 35, 15, -5, -25, -45), 'east.W.out@100', 'west.E.in@100', ...round('west', k.ring - 3, 45, 25, 5, -15, -35, -55), 'west.W.out@150'] },
    { id: 'walk', label: 'On foot: along the street, over each ramp', points: line(k.walk, !!k.walkNorth) },
    { id: 'bike', label: 'By bike: a one-way path, over each ramp', points: line(k.bike, !k.walkNorth) },
  ]
}

const diamond = (): LayoutJunction => {
  const street = STREETS.baseline
  const legs = (id: string, x: number, l: LegsJunction['legs']): NonNullable<LayoutJunction['pieces']>[number] => ({ id, at: [x, 0], form: 'legs', control: 'signal', radius: 40, legs: l })
  const L = 92
  return layout({
    main: street,
    crosswalk: { marking: 'lines' },
    pieces: [
      legs('west', -X, { W: { name: 'City street, 35 mph' }, E: { length: L, near: { widths: { 'tl-l': 10, 'md': 5.5 }, until: 500 } }, N: off(120), S: on(120) }),
      legs('east', X, { E: {}, W: { length: L, near: { widths: { 'tl-r': 10, 'md': 5.5 }, until: 500 } }, S: off(120), N: on(120) }),
    ],
    roads: roads(street, L, [
      { from: -10, to: 30, taper: 30, widths: { 'tl-l': 10, 'md': 5.5 } },
      { from: 126, to: 200, taper: 30, widths: { 'tl-r': 10, 'md': 5.5 } },
    ]),
    moves: [
      { id: 'on', label: 'Left onto the highway, at the second signal', points: [[-336, 12.75], [85, 12.75, 40], [112, 2.75, 40], [168, 2.75, 40], [168, -50, 40], 'east.N.out@118'] },
      { id: 'off', label: 'Off the highway, turning left', points: ['west.N.in@118', [-168, -30, 40], [-168, 22.75, 40], [-110, 22.75], [336, 22.75]] },
      { id: 'walk', label: 'On foot: along the street, over each ramp', points: [-336, -250, -90, 0, 90, 250, 336].map((x): Stop => [x, 43.75]) },
      { id: 'bike', label: 'By bike: a painted lane, crossing the ramp traffic', points: [336, 250, 90, 0, -90, -250, -336].map((x): Stop => [x, -32.25]) },
    ],
  })
}

const rounds = (rung: Exclude<Rung, 'baseline'>, c: Partial<Omit<CircleJunction, 'kind' | 'form' | 'legs'>>, moves: Move[]): LayoutJunction => {
  const street = STREETS[rung]
  const L = 104
  const piece = (id: string, x: number, legs: CircleJunction['legs'], point: 'E' | 'W'): NonNullable<LayoutJunction['pieces']>[number] =>
    ({ id, at: [x, 0], form: 'circle', type: 'one-lane', ...c, ...(c.type === 'teardrop' ? { point } : {}), legs })
  return layout({
    main: street,
    bikeCrossing: rung === 'dutch' ? 'red' : 'green',
    pieces: [
      piece('west', -X, { W: { name: 'City street, 35 mph' }, E: { length: L }, N: off(120), S: on(120) }, 'E'),
      piece('east', X, { E: {}, W: { length: L }, S: off(120), N: on(120) }, 'W'),
    ],
    roads: roads(street, L),
    moves,
  })
}

const baseline = diamond()
const nacto = rounds('nacto', { diameter: 110, circulating: 16, apron: 12, splitter: 8, entryRadius: 50, exitRadius: 50 }, trips({ ring: 47, walk: [83, 37.75], bike: [74.5, 24.25] }))
const commonway = rounds('commonway', { type: 'teardrop', diameter: 120, circulating: 16, apron: 12, splitter: 8, entryRadius: 50, exitRadius: 50, crosswalk: { raised: true } }, trips({ ring: 52, walk: [89.5, 36], bike: [79.5, 28.5] }))
const dutch = rounds('dutch', { diameter: 105, circulating: 16, apron: 12, splitter: 8, entryRadius: 40, exitRadius: 40, crosswalk: { raised: true } }, trips({ ring: 44.5, walk: [82, 35.4], bike: [72, 23], walkNorth: true }))

// ---- The other shapes the page ranks, for the Commonway System rung.

type Pt = [number, number, number] | [number, number]
/** The same road half a turn round the middle. */
const halfTurn = (pts: Pt[]): Pt[] => pts.map(([x, y, r]) => r === undefined ? [-x, -y] : [-x, -y, r])
/** A road on the north side and its twin, half a turn round, on the south. */
const pair = (ids: string | [string, string], points: Pt[], r: Omit<Road, 'id' | 'points'>): Road[] => {
  const [n, s] = typeof ids === 'string' ? [`${ids}-n`, `${ids}-s`] : ids
  return [{ ...r, id: n, points }, { ...r, id: s, points: halfTurn(points) }]
}
/** Ramps named as on the other rungs. */
const OFF: [string, string] = ['off-sb', 'off-nb']
const ON: [string, string] = ['on-nb', 'on-sb']
const named = (ids: [string, string], more: string) => ids.map(i => `${i}-${more}`) as [string, string]
/** How far along the line it first gets to this y. */
function whereY(pts: Pt[], y: number): number {
  const line = roundCorners(pts.map((p): P => [p[0], p[1]]), pts.map(p => p[2] ?? 0))
  let far = 0
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    const step = len(sub(b, a))
    if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1])
      return far + step * (y - a[1]) / (b[1] - a[1])
    far += step
  }
  throw new Error('int-gsi-10: a ramp misses its crossing')
}

const lengthOf = (pts: Pt[]) => {
  const line = roundCorners(pts.map((p): P => [p[0], p[1]]), pts.map(p => p[2] ?? 0))
  return line.reduce((t, p, i) => i ? t + len(sub(p, line[i - 1])) : 0, 0)
}
const BIKE = 7
const WALK = 8
/** North side, walking east: the sidewalk outside, the one-way bike lane (westbound) next to the street. */
const sidepath = (barrier = false): Segment[] => [
  { id: 'sw-l', type: 'sidewalk', width: WALK },
  { id: 'bf-l', type: 'buffer', width: 1.5, level: 'sidewalk', surface: 'pavers', label: 'Edge people can feel', shortLabel: 'Edge' },
  { id: 'bk-l', type: 'protected-bike-lane', width: BIKE, direction: 'inbound', level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane' },
  ...(barrier ? [{ id: 'fs-l', type: 'buffer' as const, width: 8, level: 'sidewalk' as const, surface: 'pavers' as const, label: 'Barrier strip', shortLabel: 'Barrier' }] : []),
]
const HALF = (WALK + 1.5 + BIKE) / 2
/**
 * A raised crossing of a one-lane ramp on the north side, where the path's middle is at y = c. Off the highway: a signal,
 * then the crosswalk, then the bike crossing. Onto it: the bike crossing first, and drivers yield.
 */
const crossing = (pts: Pt[], c: number, leaving: boolean): NonNullable<Road['stops']> => [{
  id: 'x',
  at: whereY(pts, leaving ? c - HALF - 5 : c + HALF + 4),
  control: leaving ? 'signal' : 'yield',
  crosswalk: { raised: true, bikes: { width: BIKE, side: leaving ? 'after' : 'before' } },
}]
/** A ramp between its low end and the street: the shoulders fade out. */
const climb = (id: string | [string, string], pts: Pt[], c: number, leaving: boolean, plain = false, joins = 16): Road[] => pair(id, pts, {
  segments: ramp,
  widths: plain ? [{ from: -10, to: 1e4, widths: { 'rs-l': 0, 'rs-r': 0 } }, ...(joins < 16 ? [leaving ? { from: lengthOf(pts) - 32, to: 1e4, taper: 12, widths: { rl: joins } } : { from: -10, to: 32, taper: 12, widths: { rl: joins } }] : [])] : [leaving ? { from: 70, to: 1e4, taper: 60, widths: { 'rs-l': 0, 'rs-r': 0 } } : { from: -10, to: whereY(pts, -150), taper: 60, widths: { 'rs-l': 0, 'rs-r': 0 } }],
  stops: crossing(pts, c, leaving),
})
const lowRamps = (x: number): Road[] => [
  ...pair(named(OFF, 'low'), [[-50, -FAR], [-50, -400, 300], [-x, -292]], { level: 'under', segments: ramp, curbless: true }),
  ...pair(named(ON, 'low'), [[x, -292], [50, -400, 300], [50, -FAR]], { level: 'under', segments: ramp, curbless: true }),
]
const under: Road = { id: 'highway', level: 'under', points: [[0, FAR], [0, -FAR]], segments: highway, curbless: true, label: 'Highway underneath, 55 mph' }

/** One 15 ft lane each way, on the left between the signals. The crossovers are at x = -275 and 275. */
const ddiLane = (id: string, direction: 'inbound' | 'outbound' = 'outbound'): Segment => ({ id, type: 'travel-lane', width: 15, direction })
const ddiDeck: Segment[] = [
  ...sidepath(true), ddiLane('ln-r'),
  { id: 'md', type: 'median', width: 17, surface: 'concrete', label: 'Raised median', shortLabel: 'Median' },
  ddiLane('ln-l', 'inbound'), ...flip(sidepath(true)).map(s => ({ ...s, id: s.id.replace('-l', '-r') })),
]
function divergingDiamond(): LayoutJunction {
  const DECK = 76
  const IN: Pt[] = [[-700, 12], [-490, 12, 200], [-384, 40, 150], [-232, -16, 150], [-DECK, -16]]
  const OUT: Pt[] = [[DECK, -16], [232, -16, 150], [384, 40, 150], [490, 12, 200], [700, 12]]
  const offRight: Pt[] = [[-106, -292], [-152, -202, 70], [-405, -142, 50], [-405, -36, 26], [-446, -24]]
  const offLeft: Pt[] = [[-106, -292], [-170, -166, 90], [-170, -16, 26], [-130, -16]]
  const onLeft: Pt[] = [[130, -16], [170, -16, 26], [170, -166, 90], [106, -292]]
  const onRight: Pt[] = [[446, -24], [405, -36, 26], [405, -142, 50], [152, -202, 70], [106, -292]]
  const [near, far] = [-52, -66]
  const side = (id: string, points: Pt[]) => pair(id, points, { segments: sidepath(), curbless: true })
  const M = -39.75
  return layout({
    view: [480, 262],
    phoneView: [440, 440],
    changes: [
      { kind: 'changed', text: 'Two roundabouts: now two signals, where the two directions of the street cross over each other', marks: [...marks('stop', ['in-n', 'in-s'], 'first'), ...marks('stop', ['out-n', 'out-s'], 'second')] },
      { kind: 'changed', text: 'Bridge: traffic now drives on the left, in one wide lane each way', marks: ['street'] },
      ...rampCrossings('Ramp crossings: now four on each side of the street, one lane each, and raised'),
      { kind: 'added', text: 'Added: separate ramps for right turns', marks: [...named(OFF, 'right'), ...named(ON, 'right')] },
    ],
    roads: [
      under,
      { id: 'street', points: [[-DECK, 0], [DECK, 0]], segments: ddiDeck, bridge: [0, 2 * DECK], label: 'Bridge: traffic drives on the left' },
      ...pair('in', IN, { segments: [ddiLane('ln')], stops: [{ id: 'first', at: whereY(IN, 11), control: 'signal' }], label: 'City street, 35 mph' }),
      ...pair('out', OUT, { segments: [ddiLane('ln')], stops: [{ id: 'second', at: whereY(OUT, -11), control: 'signal' }] }),
      ...lowRamps(106),
      ...climb(named(OFF, 'right'), offRight, far, true, true),
      ...climb(OFF, offLeft, near, true),
      ...climb(ON, onLeft, near, false),
      ...climb(named(ON, 'right'), onRight, far, false, true),
      ...side('path-1', [[-700, -36], [-520, -36, 60], [-462, far, 60], [-413, far]]),
      ...side('path-2', [[-397, far], [-350, far, 90], [-240, near, 90], [-178, near]]),
      ...side('path-3', [[-162, near], [-138, near, 30], [-104, M, 30], [-DECK, M]]),
      ...side('path-4', [[DECK, M], [104, M, 30], [138, near, 30], [162, near]]),
      ...side('path-5', [[178, near], [240, near, 90], [350, far, 90], [397, far]]),
      ...side('path-6', [[413, far], [462, far, 60], [520, -36, 60], [700, -36]]),
    ],
    add: who([
      ['stroller', -300, -66, 90], ['walker', 20, -44, 90], ['wheelchair', 272, -60, 270], ['cane', 205, -56, 270], ['adult-child', -60, -44, 270], ['runner', -440, -69, 90],
      ['cyclist', -205, 47, 90], ['child-cyclist', 330, 59, 90], ['cargo-bike', 40, 35, 90], ['cyclist', -330, 60, 90],
    ]),
    moves: [
      { id: 'on', label: 'Left onto the highway: no oncoming cars to cross', points: [[-470, 12], [-462, 16, 100], [-384, 40, 150], [-232, -16, 150], [170, -16, 26], [170, -166, 90], [130, -245]] },
      { id: 'off', label: 'Off the highway, turning left', points: [[-130, -245], [-170, -166, 90], [-170, -16, 26], [232, -16, 150], [384, 40, 150], [470, 17]] },
      // South side eastbound, north side westbound: everyone keeps right.
      { id: 'walk', label: 'On foot: one sidewalk, over four ramps', points: walkLine(far, near, M, 4.25, 1) },
      { id: 'bike', label: 'By bike: a one-way lane, over the same four', points: walkLine(far, near, M, -4.75, -1) },
    ],
  })
}
/** Along the path's middle, `off` ft farther out; south side eastbound (1) or north side westbound (-1). */
const who = (list: [Actor['who'], number, number, number][]): Actor[] => list.map(([w, x, y, heading]) => ({ who: w, at: [x, y], heading }))
/** The same part on both sides of a pair: 'stop:', 'roadwalk:' or 'roadbikes:' by road and stop id. */
const marks = (kind: string, ids: string[], stop = 'x') => ids.map(id => `${kind}:${id}.${stop}`)
const ENDS = [...OFF, ...ON]
const ALL = [...ENDS, ...named(OFF, 'right'), ...named(ON, 'right')]
const rampCrossings = (text: string): NonNullable<LayoutJunction['changes']> => [
  { kind: 'changed', text, marks: [...marks('roadwalk', ALL), ...marks('roadbikes', ALL)] },
  { kind: 'added', text: 'Added: a signal at each crossing for drivers leaving the highway, a yield sign for drivers heading onto it', marks: marks('stop', ALL) },
]
const walkLine = (far: number, near: number, M: number, off: number, way: 1 | -1): Move['points'] =>
  ([[-470, far], [-350, far], [-240, near], [-138, near], [-104, M], [104, M], [138, near], [240, near], [350, far], [470, far]] as P[])
    .map(([x, y]): Stop => [way * x, way * (-y + off), 40])

/** Single point: ramps 84 ft out, left turns on a 210 ft curve, all through one signal. */
const SPUI = { x: 84, r: 210, lane: 21.5, pocket: 10.5 }
const spuiStreet: Segment[] = [
  { id: 'ln-l', type: 'travel-lane', width: 11, direction: 'inbound' },
  { id: 'md', type: 'median', width: 21, surface: 'concrete', label: 'Raised median', shortLabel: 'Median' },
  { id: 'tl-r', type: 'turn-lane', width: 11, direction: 'outbound', label: 'Left-turn lane' },
  { id: 'ln-r', type: 'travel-lane', width: 11, direction: 'outbound' },
]
function singlePoint(): LayoutJunction {
  const { x, r, lane, pocket } = SPUI
  const EDGE = 74
  const DECK_Y = -98
  const offLeft: Pt[] = [[-x, -292], [-x, lane, r], [140, lane]]
  const onLeft: Pt[] = [[-140, pocket], [x, pocket, r], [x, -292]]
  const offRight: Pt[] = [[-x, -292], [-98, -240, 60], [-196, -196, 50], [-196, -lane, 26], [-240, -lane]]
  const onRight: Pt[] = [[240, -lane], [196, -lane, 26], [196, -196, 50], [98, -240, 60], [x, -292]]
  const c = -27 - 16 - HALF
  const side = (id: string, points: Pt[], bridge?: Road['bridge']) => pair(id, points, { segments: sidepath(), curbless: true, bridge })
  return layout({
    view: [330, 232],
    phoneView: [300, 300],
    changes: [
      { kind: 'changed', text: 'Two roundabouts: now one big signal in the middle', marks: marks('stop', ['street-n', 'street-s'], 'in') },
      { kind: 'changed', text: 'Bridge: now one wide deck that holds every left turn', marks: ['deck'] },
      { kind: 'added', text: 'Added: a small diamond-shaped island that the left turns swing around', marks: ['diamond'] },
      { kind: 'added', text: 'Added: left-turn lanes on the street', marks: ['strip:street-n:tl-r', 'strip:street-s:tl-r'] },
      ...rampCrossings('Ramp crossings: now four on each side of the street, one lane each, and raised'),
      { kind: 'added', text: 'Added: separate ramps for right turns', marks: [...named(OFF, 'right'), ...named(ON, 'right')] },
    ],
    islands: [{ id: 'diamond', points: [[0, -7], [13, 0], [0, 7], [-13, 0]], radius: 2, fill: 'paved', label: 'Small middle island' }],
    roads: [
      under,
      { id: 'deck', points: [[-EDGE, 0], [EDGE, 0]], segments: [{ id: 'deck', type: 'travel-lane', width: 2 * (-DECK_Y - HALF), direction: 'outbound', label: 'Bridge' }], plain: true, curbless: true, label: 'One wide bridge' },
      ...pair('street', [[-420, 0], [-128, 0]], { segments: spuiStreet, stops: [{ id: 'in', at: -18, control: 'signal', crosswalk: {} }], label: 'City street, 35 mph' }),
      { id: 'middle', points: [[-130, 0], [130, 0]], segments: [{ id: 'middle', type: 'travel-lane', width: 54, direction: 'outbound' }], plain: true },
      // From the crosswalks over the street to the paths.
      ...pair('link-w', [[-136, -28], [-136, -61]], { segments: [{ id: 'sw', type: 'sidewalk', width: WALK }], curbless: true }),
      ...pair('link-e', [[136, -28], [136, -61]], { segments: [{ id: 'sw', type: 'sidewalk', width: WALK }], curbless: true }),
      ...lowRamps(x),
      ...climb(OFF, offLeft, DECK_Y, true),
      ...climb(ON, onLeft, DECK_Y, false),
      ...climb(named(OFF, 'right'), offRight, c, true, true, 11),
      ...climb(named(ON, 'right'), onRight, c, false, true, 11),
      ...side('path-1', [[-420, -43], [-300, -43, 60], [-250, c, 60], [-204, c]]),
      ...side('path-2', [[-188, c], [-160, c, 30], [-112, DECK_Y, 30], [-EDGE, DECK_Y]]),
      ...side('path-3', [[-56, DECK_Y], [56, DECK_Y]], [0, 112]),
      ...side('path-4', [[EDGE, DECK_Y], [112, DECK_Y, 30], [160, c, 30], [188, c]]),
      ...side('path-5', [[204, c], [250, c, 60], [300, -43, 60], [420, -43]]),
    ],
    cast: 'none',
    add: who([
      ['sedan', -84, -214, 180], ['suv', 84, 214, 0], ['sedan', -215, 21.5, 90], ['sedan', -172, 21.5, 90], ['suv', 205, -21.5, 270], ['sedan', 40, 21.5, 90],
      ['sedan', -250, -21.5, 270], ['suv', 285, 21.5, 90], ['sedan', 196, -130, 0], ['suv', -196, -150, 180],
      ['sedan', 18, 190, 0], ['suv', 30, 150, 0], ['truck', 30, -170, 0], ['sedan', 18, -140, 0], ['sedan', -18, -200, 180], ['suv', -30, -150, 180], ['sedan', -18, 160, 180],
      ['stroller', -235, -56, 90], ['walker', 20, -103, 90], ['wheelchair', 232, -55, 270], ['cane', 150, -66, 270], ['adult-child', -30, -101, 270], ['runner', -300, -48, 90], ['walker-dress', 136, -48, 180],
      ['cyclist', -270, 43, 90], ['child-cyclist', 88, 93, 90], ['cargo-bike', 250, 46.5, 90],
    ]),
    moves: [
      { id: 'on', label: 'Left onto the highway', points: [[-322, pocket], [x, pocket, r], [x, -222]] },
      { id: 'off', label: 'Off the highway, turning left', points: [[x, 222], [x, -lane, r], [-322, -lane]] },
      { id: 'pair', label: 'The opposite left turn, at the same time', points: [[-x, -222], [-x, lane, r], [322, lane]] },
      { id: 'walk', label: 'On foot: one sidewalk, over four ramps', points: spuiLine(c, DECK_Y, 4.25, 1) },
      { id: 'bike', label: 'By bike: a one-way lane, over the same four', points: spuiLine(c, DECK_Y, -4.75, -1) },
    ],
  })
}

const spuiLine = (c: number, deckY: number, off: number, way: 1 | -1): Move['points'] =>
  ([[-322, -43], [-300, -43], [-250, c], [-160, c], [-112, deckY], [112, deckY], [160, c], [250, c], [300, -43], [322, -43]] as P[])
    .map(([x, y]): Stop => [way * x, way * (-y + off), 30])

/** Partial cloverleaf, type A: loops onto the highway in two opposite corners. */
const PARCLO = { x: 355, r: 148 }
function partialCloverleaf(): LayoutJunction {
  const { x, r } = PARCLO
  const street = STREETS.commonway.flatMap(s => s.id === 'md' ? [bay('tl-l', 'inbound'), s, bay('tl-r', 'outbound')] : [s])
  const [DECK, LEG] = [76, 110]
  const lane = (id: string, direction: 'inbound' | 'outbound', label: string): Segment => ({ id, type: 'travel-lane', width: 16, direction, label })
  // Looking out from the street: cars coming off the highway on the left, the loop onto it on the right.
  const foot = { segments: [lane('off', 'inbound', 'Ramp off the highway'), { id: 'md', type: 'median' as const, width: 8, surface: 'concrete' as const }, lane('loop', 'outbound', 'Loop onto the highway')], length: LEG, arrows: { off: 'left-right' as const } }
  const pocket = (id: string) => ({ near: { widths: { [id]: 10 }, until: 110, taper: 50 } })
  const end = (id: string, at: number, legs: LegsJunction['legs']): NonNullable<LayoutJunction['pieces']>[number] => ({ id, at: [at, 0], form: 'legs', control: 'signal', radius: 15, protected: true, legs })
  const loop: Pt[] = [[x - 12, LEG], [x - 12, LEG + r, r], [x - 12 - 2 * r, LEG + r, r], [x - 12 - 2 * r, 150]]
  const loopLow: Pt[] = [[x - 12 - 2 * r, 150], [x - 12 - 2 * r, -150, 300], [44, -480]]
  const offLow: Pt[] = [[34, 760], [50, 560, 300], [85, 487]]
  const off: Pt[] = [[85, 487], [130, 394, 120], [x + 12, 262, 90], [x + 12, LEG]]
  const narrow = { 'rs-l': 0, 'rs-r': 0 }
  return layout({
    main: street,
    view: [520, 372],
    phoneView: [430, 430],
    changes: [
      { kind: 'changed', text: 'Two roundabouts: now two signals, much farther apart, with protected corners', marks: ['west.control:N', 'west.control:W', 'west.control:E', 'east.control:S', 'east.control:W', 'east.control:E'] },
      { kind: 'added', text: 'Added: a loop onto the highway in two opposite corners', marks: ['loop-nb', 'loop-sb'] },
      { kind: 'removed', text: 'Removed: all ramps in the other two corners' },
      { kind: 'changed', text: 'Ramp crossings: now one on each side of the street, in two steps with an island between', marks: ['west.crosswalk:N', 'east.crosswalk:S'] },
      { kind: 'changed', text: 'Ramps off the highway: now meet the street at a right angle, beside the loop', marks: ['off-nb', 'off-sb'] },
    ],
    pieces: [
      end('west', -x, { W: { name: 'Street, 35 mph', ...pocket('tl-r') }, E: { length: LEG }, N: foot, S: false }),
      end('east', x, { E: pocket('tl-l'), W: { length: LEG }, S: foot, N: false }),
    ],
    roads: [
      under,
      { id: 'street-w', points: ['west.E', [-DECK, 0]], segments: street },
      { id: 'street', points: [[-DECK, 0], [DECK, 0]], segments: deck(street), bridge: [0, 2 * DECK], label: 'Bridge' },
      { id: 'street-e', points: [[DECK, 0], 'east.W'], segments: street },
      ...pair(['loop-nb-low', 'loop-sb-low'], loopLow, { level: 'under', segments: ramp, curbless: true }),
      ...pair(['off-nb-low', 'off-sb-low'], offLow, { level: 'under', segments: ramp, curbless: true }),
      ...pair(['loop-nb', 'loop-sb'], loop, { segments: ramp, widths: [{ from: -10, to: 20, taper: 60, widths: narrow }], label: 'Loop onto the highway' }),
      ...pair(['off-nb', 'off-sb'], off, { segments: ramp, widths: [{ from: whereY(off, 190), to: 1e4, taper: 60, widths: narrow }], label: 'Ramp off the highway' }),
    ],
    moves: [
      { id: 'on', label: 'Onto the highway: over the bridge, then right, round the loop', points: ['west.W.in@150', 'west.E.out@60', 'east.W.in@60', 'east.S.out@100', ...loop.slice(1, 3), [x - 12 - 2 * r, 70]] },
      { id: 'off', label: 'Off the highway, turning left', points: [...off.slice(0, 3), 'east.S.in@100', 'east.W.out@60', 'west.E.in@60', 'west.W.out@150'] },
      { id: 'walk', label: 'On foot: along the street, over one ramp end', points: [[-510, 36], [285, 36], [315, 47], [395, 47], [425, 36], [510, 36]] },
      { id: 'bike', label: 'By bike: a one-way lane, over one ramp end', points: [[510, -28.5], [-290, -28.5], [-318, -38.5], [-392, -38.5], [-420, -28.5], [-510, -28.5]] },
    ],
  })
}

const shapes = { diverging: divergingDiamond(), single: singlePoint(), parclo: partialCloverleaf() }

const width = (id: Rung) => Math.round(STREETS[id].reduce((t, s) => t + s.width, 0) * 10) / 10

/** The paved island people wait on halfway. */
const refuge = (s: Segment): Segment => ({ id: s.id, type: 'buffer', width: s.width, level: 'sidewalk', surface: 'pavers', label: 'Paved median', shortLabel: 'Median' })

/** The slice: the street as it runs onto the bridge, at its crossing beside the ramps, bike lanes included. */
function slice(id: Rung, raised = id === 'commonway' || id === 'dutch'): StreetConfig {
  const wall = (k: string): Segment => ({ id: `pw-${k}`, type: 'divider', width: 1.5, surface: 'concrete', items: [{ type: 'median-barrier' }], label: 'Bridge wall', shortLabel: 'Wall' })
  const segs = deck(STREETS[id]).filter(s => s.width > 0).map((s): Segment => s.id === 'md' ? refuge(s) : s)
  return {
    kind: 'street',
    length: 160,
    frontage: { left: 'lawn', right: 'lawn' },
    segments: [wall('l'), ...segs, wall('r')],
    features: [{ id: 'xw', type: raised ? 'raised-crosswalk' : 'crosswalk', at: 40, length: 10, marking: id === 'baseline' ? 'lines' : 'bars', detectableWarnings: true, across: segs.filter(s => ['travel-lane', 'bike-lane', 'protected-bike-lane', 'buffer'].includes(s.type) && !s.id.startsWith('fs') && s.id !== 'md').map(s => s.id), ...(raised ? { label: 'Raised crossing' } : {}) }],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 40 }, { id: 'bridge', label: 'On the bridge', at: 110 }],
  }
}

/** The diverging diamond's bridge, and the single point's street where people cross it. */
const other = (segments: Segment[], where: string, label: string): StreetConfig => ({
  kind: 'street',
  length: 160,
  frontage: { left: 'lawn', right: 'lawn' },
  segments: segments.map(s => s.id === 'md' ? refuge(s) : s),
  features: [],
  sections: [{ id: where, label, at: 110 }],
})
const wallOf = (k: string): Segment => ({ id: `pw-${k}`, type: 'divider', width: 1.5, surface: 'concrete', items: [{ type: 'median-barrier' }], label: 'Bridge wall', shortLabel: 'Wall' })
const south = (segs: Segment[]) => flip(segs).map(s => ({ ...s, id: s.id.replace('-l', '-r') }))
const strip = (k: string): Segment => ({ id: `fs-${k}`, type: 'furnishing', width: 16, items: [{ type: 'tree', spacing: 30 }] })
const SECTIONS = {
  diverging: other([wallOf('l'), ...ddiDeck, wallOf('r')], 'bridge', 'On the bridge'),
  single: other([...sidepath(), strip('l'), ...spuiStreet, strip('r'), ...south(sidepath())], 'street', 'Before the bridge'),
  parclo: slice('commonway', false),
}

const wide = (c: StreetConfig) => Math.round(c.segments.reduce((n, s) => n + s.width, 0))

const UNDER = 'The highway below has two lanes each way at 55 mph.'
const data: ViewerData = {
  id: 'INT-GSI-10',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [{
    id: 'shape',
    label: 'Shape',
    options: [
      { id: 'teardrops', label: '1. Teardrops', advice: 'preferred' },
      { id: 'diverging', label: '3. Diverging diamond', advice: 'discouraged', note: 'Only where few people walk. The second choice, a tight diamond with square corners, is close to the Baseline drawing.' },
      { id: 'parclo', label: 'Partial cloverleaf', advice: 'discouraged', note: 'Not for a city. Only outside town, where a river, a railroad or a steep slope blocks one or more corners.' },
      { id: 'single', label: 'Single-point', advice: 'highly-discouraged', note: 'The Commonway System advises against this one.' },
    ],
    why: { href: '#in-a-city-start-with-a-different-question', label: 'The order to choose in' },
  }],
  configs: [
    {
      id: 'baseline',
      description: `A tight diamond, with signals. A city street at 35 mph crosses a city highway on a bridge, and the ramps meet it at two signals ${2 * X} ft apart. South Carolina puts them 250 to 350 ft apart, run by one controller. A driver heading for the highway goes over the bridge and turns left at the second signal. A driver leaving it climbs the ramp, stops and turns at the street. A person walking follows the sidewalk and crosses one ramp at each signal, on a painted crosswalk. A person biking rides in a 5 ft painted lane and crosses the path of cars turning on and off the ramps. The street has two 10 ft lanes each way, a 15.5 ft median and 6 ft sidewalks: ${width('baseline')} ft across. ${UNDER} The ramps, the left-turn lanes on the bridge and the 40 ft corners are typical.`,
      cite: [21],
      config: baseline,
      section: slice('baseline'),
    },
    {
      id: 'nacto',
      description: `NACTO has no interchange design. This puts its general rule, a one-lane roundabout, at both ramp ends in place of the signals. Drivers yield on the way in and go around to the right. Someone turning left onto the highway goes around the first circle, crosses the bridge and goes most of the way round the second. A person biking leaves the street for a one-way 7 ft path outside each circle and crosses one ramp there. A person walking crosses the same ramp just behind, on a 10 ft crosswalk. The street has one 10 ft lane each way, protected bike lanes and 8 ft sidewalks: ${width('nacto')} ft across. ${UNDER} The 110 ft circles, the ramps, the path's place and the ${2 * X} ft between circles are typical.`,
      cite: [6],
      config: nacto,
      section: slice('nacto'),
    },
    {
      id: 'commonway',
      when: { shape: 'teardrops' },
      description: `For a highway already in a city, once removing or capping it has been ruled out. Two teardrop roundabouts are linked by a bridge over the highway, with no signals. Each teardrop is closed on its bridge side, so there is no way back round there: a driver who wants to turn back goes on to the other teardrop. Turning left onto the highway: pass the first teardrop, cross the bridge, and go around the second to the ramp. Leaving it and turning left: go around the first teardrop, then over the bridge. A person walking stays on one sidewalk and crosses one ramp at each teardrop. A person biking does the same on a one-way 7 ft path. Each crossing is raised, about 20 ft from the circle, and drivers yield. The teardrops are 120 ft across, with a 16 ft roadway and a 12 ft truck apron. The street keeps one 11 ft lane each way, with a 3 ft drivable edge, a 10 ft median and 8 ft sidewalks: ${width('commonway')} ft, which fits on the baseline bridge. ${UNDER} The ramps and the ${2 * X} ft between teardrops are typical.`,
      cite: [16, 17],
      config: commonway,
      section: slice('commonway'),
    },
    {
      id: 'commonway',
      when: { shape: 'diverging' },
      description: `The third choice, and only where few people walk. Cars cross to the left side of the bridge at one signal and back at the next, 550 ft away, as in a Missouri design. Turning left onto the highway: cross over at the first signal, then turn left off the bridge without meeting oncoming cars. Leaving it and turning left: join the same lane at the near end of the bridge. A person walking stays on one sidewalk, outside the cars, and crosses four ramps, one lane each. A person biking does the same on a one-way 7 ft lane. Every crossing is raised. Drivers leaving the highway stop at a signal; drivers heading onto it yield. The two directions cross at about 40 degrees, in 15 ft lanes for 25 to 30 mph. The bridge is ${wide(SECTIONS.diverging)} ft across. ${UNDER} One lane each way, the ramps and the path are typical.`,
      cite: [20, 23],
      config: shapes.diverging,
      section: SECTIONS.diverging,
    },
    {
      id: 'commonway',
      when: { shape: 'parclo' },
      description: `Not for a city. It is for places outside town where a river, a railroad or a steep slope blocks one or more corners. This is type A, with a loop onto the highway in two opposite corners, and no ramps in the other two. Turning left onto the highway: drive over the bridge, then turn right into the loop, which circles under the street. Leaving it and turning left: climb the ramp beside the loop and turn at the signal. Each ramp meets the street at a right angle, at a signal with protected corners. A person walking or biking has a sidewalk and a one-way 7 ft bike lane on each side, and crosses the ramps once, in two short steps with an 8 ft island between. The loops have a radius of about 150 ft, which puts the signals about 700 ft apart. ${UNDER} The ramps, lanes and trees are typical.`,
      cite: [8, 21],
      config: shapes.parclo,
      section: SECTIONS.parclo,
    },
    {
      id: 'commonway',
      when: { shape: 'single' },
      description: `The Commonway System advises against this one. All four left turns go through one big signal in the middle of one wide bridge. Turning left onto the highway: wait at the signal, then swing left on a wide curve. Leaving it and turning left: wait at the signal at the top of the ramp, then do the same. The opposite left turn goes at the same time, and the two swing past each other around a small diamond-shaped island. A person walking crosses four ramps on each side, one lane each, and so does a person biking on a one-way 7 ft lane. Every ramp crossing is raised, with a signal coming off the highway and a yield sign going on. In a North Carolina comparison, these had more than twice the crashes of diamonds. The bridge runs about ${Math.round(2 * (98 + HALF) / 10) * 10} ft along the highway. ${UNDER} Lanes, the 210 ft curves, ramps and the path are typical.`,
      cite: [19, 21],
      config: shapes.single,
      section: SECTIONS.single,
    },
    {
      id: 'dutch',
      description: `A Dutch study for the national roads agency (1997) prefers a roundabout at each ramp end, a layout it calls "bril", or spectacles. It was written for regional through roads and gives no sizes, so this is the closest match, not a built example. The highway is the same as in the other versions. Two 105 ft (32 m) roundabouts sit either side of the bridge, and drivers yield on the way in. A person biking rides around the outside on a one-way red path and crosses one ramp at each circle, on a raised crossing, with priority. A person walking crosses just behind, on the side that has a sidewalk. The street is Utrecht's Langerakbaan, as on the Arterial page: 9.8 ft (3.00 m) lanes and median, 6.9 ft (2.10 m) bike paths and a sidewalk on one side only, ${width('dutch')} ft across. Circle sizes, ramps and distances are typical.`,
      cite: [22],
      config: dutch,
      section: slice('dutch'),
    },
  ],
}

export default data
