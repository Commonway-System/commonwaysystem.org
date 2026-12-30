import art from './art-def-01'
import { concreteBarrier, grass, inner, lanes, outer } from './fre-def-01'
import { flip } from '$lib/viewer/junction/strand'
import type { CircleJunction, LayoutJunction, LegsJunction, Move, Road } from '$lib/viewer/junction/types'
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

const layout = (c: Omit<LayoutJunction, 'kind' | 'form' | 'view'>): LayoutJunction => ({ kind: 'intersection', form: 'layout', view: [345, 235], phoneView: [285, 285], ground: 'lawn', ...c })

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

const width = (id: Rung) => Math.round(STREETS[id].reduce((t, s) => t + s.width, 0) * 10) / 10

/** The paved island people wait on halfway. */
const refuge = (s: Segment): Segment => ({ id: s.id, type: 'buffer', width: s.width, level: 'sidewalk', surface: 'pavers', label: 'Paved median', shortLabel: 'Median' })

/** The slice: the street as it runs onto the bridge, at its crossing beside the ramps, bike lanes included. */
function slice(id: Rung): StreetConfig {
  const raised = id === 'commonway' || id === 'dutch'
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

const UNDER = 'The highway below has two lanes each way at 55 mph.'
const data: ViewerData = {
  id: 'INT-GSI-10',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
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
      description: `For a highway already in a city, once removing or capping it has been ruled out. Two teardrop roundabouts are linked by a bridge over the highway, with no signals. Each teardrop is closed on its bridge side, so there is no way back round there: a driver who wants to turn back goes on to the other teardrop. Turning left onto the highway: pass the first teardrop, cross the bridge, and go around the second to the ramp. Leaving it and turning left: go around the first teardrop, then over the bridge. A person walking stays on one sidewalk and crosses one ramp at each teardrop. A person biking does the same on a one-way 7 ft path. Each crossing is raised, about 20 ft from the circle, and drivers yield. The teardrops are 120 ft across, with a 16 ft roadway and a 12 ft truck apron. The street keeps one 11 ft lane each way, with a 3 ft drivable edge, a 10 ft median and 8 ft sidewalks: ${width('commonway')} ft, which fits on the baseline bridge. ${UNDER} The ramps and the ${2 * X} ft between teardrops are typical.`,
      cite: [16, 17],
      config: commonway,
      section: slice('commonway'),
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
