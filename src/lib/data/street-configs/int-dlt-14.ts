import type { Island, LayoutJunction, Leg, LegId, LegsJunction, Move, Near, Point, Road } from '$lib/viewer/junction/types'
import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Displaced Left-Turn, INT-DLT-14. Citation numbers are the page's References.
// Two Suburban Arterials, 45 mph, two 11 ft through lanes each way, all four
// left turns displaced. No NACTO or complete-streets version (neither guide
// covers this design) and no Dutch one (no Dutch layout was found).
//
// Sourced, FHWA [1]: displaced lane 325 ft long and bay 350 ft (PDF pages 31
//   and 64); 10 ft median and 10 ft island beside the displaced lane, 6 ft
//   island beside the right-turn lane (64); displaced lane up to 15 ft, crossing
//   300 to 400 ft out under its own signal (33); 12 ft between it and the
//   joining lane (35, Baton Rouge); joining lanes 300 ft (64).
// Decided (docs/decisions.md): protected corners, 14 ft setback, 7 ft raised
//   one-way bike lanes, 8 ft refuges, no slip lanes, ladder crosswalks, a walk
//   phase every cycle.
// TYPICAL: 12 ft right-turn and joining lanes, 6 ft sidewalks and 8 ft planting
//   (as the Suburban Arterial), 5 ft painted bike lanes between the through and
//   right-turn lanes, corner radii (40 and 15 ft), triangular island shapes.
//
// Not to scale along the legs: the zigzag stands for the 325 ft lane, and the
// crossover is drawn 125 ft long and steeper than it is built (Louisiana: 10 to
// 15 degrees, [1] page 33). Overhead lane signs aren't drawn.

type Rung = 'baseline' | 'commonway'

/** Where the crossover ends and starts, ft from the middle as drawn. */
const K = 150
const RUN = 125
/** How far the drawing reaches. */
const VIEW = 335

const lane = (id: string, direction: 'inbound' | 'outbound', width = 11): Segment => ({ id, type: 'travel-lane', width, direction })
const island = (id: string, width: number, label: string): Segment => ({ id, type: 'median', width, surface: 'concrete', label, shortLabel: 'Island' })

/** (Also used by rft-int-04.ts.) Everything across a leg, looking out from the middle, with every strip at its width beside the junction. */
export function across(rung: Rung): Segment[] {
  const better = rung === 'commonway'
  const edge = (s: 'l' | 'r'): Segment[] => {
    const list: Segment[] = [
      { id: `sw-${s}`, type: 'sidewalk', width: 6 },
      ...(better ? [{ id: `bk-${s}`, type: 'protected-bike-lane' as const, width: 7, direction: s === 'l' ? 'inbound' as const : 'outbound' as const, level: 'intermediate' as const, label: 'Raised bike lane', shortLabel: 'Bike lane' }] : []),
      { id: `fs-${s}`, type: 'furnishing', width: 8, label: 'Planting strip' },
    ]
    return s === 'l' ? list : list.reverse()
  }
  const paint = (s: 'l' | 'r'): Segment[] => better ? [] : [{ id: `bk-${s}`, type: 'bike-lane', width: 5, direction: s === 'l' ? 'inbound' : 'outbound', surface: 'asphalt', label: 'Painted bike lane', shortLabel: 'Bike lane' }]
  return [
    ...edge('l'),
    { id: 'rt-in', type: 'turn-lane', width: 12, direction: 'inbound', label: 'Right-turn lane' },
    island('is-in', better ? 8 : 6, 'Island'),
    ...paint('l'),
    lane('lx-l', 'inbound'),
    lane('ln-l', 'inbound'),
    { id: 'bay', type: 'turn-lane', width: 0, direction: 'inbound', label: 'Left-turn lane before the crossover' },
    island('md', 10, 'Median'),
    lane('ln-r', 'outbound'),
    lane('lx-r', 'outbound'),
    ...paint('r'),
    island('is-out', 10, 'Island'),
    { id: 'dl', type: 'turn-lane', width: 15, direction: 'inbound', label: 'Displaced left-turn lane', shortLabel: 'Left turns' },
    island('sep', 12, 'Island'),
    { id: 'rt-out', type: 'turn-lane', width: 12, direction: 'outbound', label: 'Lane for right turns from the cross street', shortLabel: 'Joining lane' },
    ...edge('r'),
  ]
}
/** The same strips as they are out past the crossover; `near` gives them their widths beside the junction. */
const upstream = (segs: Segment[]): Segment[] => segs.map((s): Segment => {
  const far: Record<string, number> = { 'rt-in': 0, 'is-in': 0, 'bay': 11, 'md': 11, 'is-out': 0, 'dl': 0, 'sep': 0 }
  return s.id in far ? { ...s, width: far[s.id] } : s
})
/** A width that follows these [distance, width] points, straight between them. */
const follow = (id: string, points: [number, number][]): Near[] => points.slice(0, -1).map(([u, w], i): Near => ({ widths: { [id]: w }, until: u, taper: points[i + 1][0] - u })).reverse()
const ease = (t: number) => t * t * (3 - 2 * t)
function near(segs: Segment[]): Near[] {
  const w = (id: string) => segs.find(s => s.id === id)!.width
  const us = Array.from({ length: 11 }, (_, i) => K + (RUN * i) / 10)
  const down = (from: number, until: number, len: number) => (u: number) => from * (1 - ease(Math.max(0, Math.min(1, (u - until) / len))))
  // Everything right of the through lanes closes up smoothly; the last island takes what the others leave.
  const all = down(w('is-out') + w('dl') + w('sep'), K, RUN)
  const isle = (u: number) => Math.max(0, w('is-out') * (1 - (u - K) / 37.5))
  const left = (u: number) => Math.min(all(u) - isle(u), Math.max(0, w('dl') * (1 - (u - K) / 62.5)))
  const over = (f: (u: number) => number) => us.map((u): [number, number] => [u, Math.max(0, f(u))])
  return [
    ...follow('is-in', [[K, w('is-in')], [K + 35, 0]]),
    ...follow('rt-in', [[K + 30, 12], [K + 60, 7], [K + 100, 0]]),
    // The median stops for the crossing; the bay's pavement fills the gap.
    ...follow('md', [[K + 32, 10], [K + 34, 0], [K + RUN + 2, 0], [K + RUN + 4, 11]]),
    ...follow('bay', [[K + 32, 0], [K + 34, 10], [K + RUN + 2, 22], [K + RUN + 4, 11]]),
    ...follow('is-out', over(isle)),
    ...follow('dl', over(left)),
    ...follow('sep', over(u => all(u) - isle(u) - left(u))),
  ]
}

const BEARING: Record<'N' | 'E' | 'S' | 'W', number> = { N: 0, E: 90, S: 180, W: 270 }
const LEGS = ['N', 'E', 'S', 'W'] as const
/** `u` ft out along a leg, `v` ft to the right looking out. */
const spot = (leg: typeof LEGS[number], u: number, v: number): Point => {
  const a = (BEARING[leg] * Math.PI) / 180
  const [s, c] = [Math.round(Math.sin(a)), Math.round(Math.cos(a))]
  return [u * s + v * c, -u * c + v * s]
}
const bend = (leg: typeof LEGS[number], u: number, v: number, r: number): [number, number, number] => [...spot(leg, u, v), r]

function layout(rung: Rung, moves: Move[]): LayoutJunction {
  const better = rung === 'commonway'
  const segs = across(rung)
  const mid = segs.find(s => s.id === 'is-out')!
  // Middle of the displaced lane beside the junction, and of the bay out past the crossover.
  const V1 = 5 + 22 + (better ? 0 : 5) + mid.width + 7.5
  const V0 = -5.5
  const leg = (id: LegId): Leg => ({
    segments: upstream(segs),
    near: near(segs),
    name: id === 'N' || id === 'W' ? 'Arterial, 45 mph' : undefined,
    arrows: { 'dl': 'left', 'bay': 'none', 'rt-in': 'right', 'rt-out': 'none', 'ln-l': 'through', 'lx-l': 'through' },
    break: { at: K - 14, distance: 325, text: '325 ft' },
  })
  const main = { id: 'main', at: [0, 0] as Point, form: 'legs' as const, control: 'signal' as const, radius: better ? 15 : 40, ...(better ? { protected: { setback: 14 } } : { crosswalk: { setback: 20, marking: 'lines' as const } }), legs: Object.fromEntries(LEGS.map(l => [l, leg(l)])) }
  const cross = LEGS.map((l): Road => ({
    id: `cross-${l}`,
    level: 'over',
    curbless: true,
    plain: true,
    label: 'Crossover',
    points: [bend(l, K + RUN + 14, V0, 0), bend(l, K + RUN, V0, 90), bend(l, K, V1, 90), bend(l, K - 4, V1, 0)],
    segments: [{ id: 'lane', type: 'travel-lane', width: 15, direction: 'outbound', label: 'Crossover' }],
    widths: [{ from: 0, to: 10, taper: 60, widths: { lane: 11 } }],
  }))
  // The signals at each crossover: one for the bay, one for the through lanes it cuts across.
  const lights = LEGS.flatMap((l) => {
    const make = (id: string, u: number, v: number, dir: 'out' | 'in', s: Segment[]): NonNullable<LayoutJunction['pieces']>[number] => {
      const back: Record<string, LegId> = { N: 'S', S: 'N', E: 'W', W: 'E' }
      const facing = dir === 'in' ? l : back[l]
      const legs: LegsJunction['legs'] = { N: false, E: false, S: false, W: false }
      legs[facing] = { segments: s, length: 16, crosswalk: false, stopLine: 4, arrows: Object.fromEntries(s.map(q => [q.id, 'none' as const])) }
      return { id: `${id}-${l}`, at: spot(l, u, v), form: 'legs', control: 'signal', crosswalk: false, cast: 'none', legs }
    }
    return [
      make('bay', K + RUN + 14, V0, 'in', [lane('b', 'inbound')]),
      make('thru', K + 26, 5 + 11, 'out', [lane('t1', 'inbound'), lane('t2', 'inbound')]),
    ]
  })
  const at = (who: 'sedan' | 'suv' | 'walker' | 'cyclist' | 'wheelchair', l: typeof LEGS[number], u: number, v: number, heading: number) => ({ who, at: spot(l, u, v), heading: (heading + BEARING[l]) % 360 })
  const stop = better ? 126 : 128
  // North-south has the green: its through and left-turning cars move together. East-west waits.
  const add = [
    ...(['N', 'S'] as const).flatMap(l => [at('sedan', l, 62, -10.5, 180), at('suv', l, 226, -16, 180), at('sedan', l, K + RUN + 32, V0, 180)]),
    ...(['E', 'W'] as const).flatMap(l => [at('suv', l, stop, -10.5, 180), at('sedan', l, stop, -21.5, 180), at('sedan', l, stop, V1, 180), at('sedan', l, 168, 10.5, 0)]),
  ]
  return { kind: 'intersection', form: 'layout', view: [VIEW, VIEW * 0.86], phoneView: [VIEW * 0.92, VIEW], cast: 'none', pieces: [main, ...lights], roads: cross, islands: better ? [] : LEGS.map(porkChop), add, moves }
}

/** The raised triangle at each corner of the baseline: right turns go round it on their own lane. */
function porkChop(leg: typeof LEGS[number]): Island {
  const n = (x: number, y: number): Point => spot(leg, -y, x)
  // The turning lane's inner edge: an arc about the corner's center.
  const arc = [18, 34, 50, 66, 82].map((d) => {
    const a = (d * Math.PI) / 180
    return n(-90 + 52 * Math.cos(a), -121 + 52 * Math.sin(a))
  })
  return { id: `turn-${leg}`, label: 'Island beside the right-turn lane', points: [n(-32.5, -100), n(-32.5, -57.5), n(-98, -57.5), n(-98, -69), ...arc.reverse()], fill: 'paved' }
}

const END = 268
const left = (v1: number): Move => ({ id: 'left', label: 'Left turn: cross over early, then turn with the straight-on traffic', points: [spot('N', END, -5.5), bend('N', K + RUN, -5.5, 90), bend('N', K, v1, 90), bend('N', -10.5, v1, 42), spot('E', 325, 10.5)] })
const walk = (u: number, from: number, to: number): Move => ({ id: 'walk', label: 'On foot: five stages, island to island', points: [0, 0.2, 0.4, 0.6, 0.8, 1].map(t => spot('S', u, from + (to - from) * t)) })

const baseline = layout('baseline', [
  left(49.5),
  walk(106, -66, 94),
  { id: 'bike', label: 'By bike: a painted lane, cars turning right on one side', points: [-325, -240, -190, -70, 40, 240, 325].map((x): Point => [x, x < -230 || x > 230 ? 35.5 : 29.5]) },
])
const commonway = layout('commonway', [
  left(44.5),
  walk(104, -66, 98),
  { id: 'bike', label: 'By bike, turning left: two crossings, never among the cars', points: [[-325, 44.5], [-250, 44.5, 60], [-215, 50, 60], [-180, 56.5, 60], [-146, 58.5, 40], [-112, 93.5, 30], [93.5, 93.5, 12], [93.5, -108, 40], [87.5, -146, 40], [83.7, -175, 60], [71, -212, 60], [58.6, -250, 60], [57, -END]] },
])

/** The slice: the north leg at its crosswalk, every lane, island and bike lane people cross. */
function slice(rung: Rung): StreetConfig {
  // Islands are paved, as in the top-down view.
  const segs = across(rung).filter(s => s.width > 0).map((s): Segment => s.type === 'median' ? { id: s.id, type: 'buffer', width: s.width, level: 'sidewalk', surface: 'pavers', label: s.label, shortLabel: 'Island' } : s)
  return {
    kind: 'street',
    length: 120,
    frontage: { left: 'lawn', right: 'lawn' },
    segments: segs,
    features: [{ id: 'xw', type: 'crosswalk', at: 60, length: 10, marking: rung === 'baseline' ? 'lines' : 'bars', detectableWarnings: true, across: segs.filter(s => ['travel-lane', 'turn-lane', 'bike-lane', 'protected-bike-lane'].includes(s.type)).map(s => s.id) }],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
  }
}
/** Curb to curb, ft. */
export const pavement = (rung: Rung) => {
  const segs = across(rung)
  return segs.slice(segs.findIndex(s => s.id === 'rt-in'), segs.findIndex(s => s.id === 'rt-out') + 1).reduce((t, s) => t + s.width, 0)
}

const HOW = 'Two Suburban Arterials at 45 mph meet, two 11 ft lanes each way, with five signals working together: one in the middle and one on each leg. A driver turning left waits in a lane in the median, crosses the oncoming lanes at the first signal, then drives 325 ft on their far side. At the middle, that driver turns left at the same time as traffic going straight.'
const SCALE = 'Distances along the streets are shortened, and the crossovers are drawn steeper than they are built.'

const data: ViewerData = {
  id: 'INT-DLT-14',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `${HOW} Right turns have their own lane around a raised island. A person walking crosses each street in five stages: the right-turn lane, two lanes, two lanes, the displaced left-turn lane, then the lane where right turns from the other street join. Islands of 6, 10, 10 and 12 ft lie between. A person biking rides in a 5 ft painted lane between cars going straight and cars turning right. Curb to curb is ${pavement('baseline')} ft. FHWA gives the island widths and the 15 ft left-turn lane. The 12 ft right-turn lanes, bike lanes and corners are typical. ${SCALE}`,
      cite: [1],
      config: baseline,
      section: slice('baseline'),
    },
    {
      id: 'commonway',
      description: `Rarely the answer, and only with written reasons why a roundabout won't work. ${HOW} The rest is a protected intersection. There are no slip lanes: right turns wait at the corner for their own green, with no turn on red. A person walking has a walk phase every cycle and a straight ladder crosswalk in five stages, with islands of 8, 10, 10 and 12 ft between. A person biking has a 7 ft raised lane behind the planting strip, all the way past the crossovers, and is never among the cars. To turn left they cross one street, wait behind the corner island, then cross the other. Bike crossings sit 14 ft back from the car lanes. Curb to curb is ${pavement('commonway')} ft. FHWA gives most lane and island widths; the 12 ft right-turn lanes are typical. ${SCALE}`,
      cite: [1],
      config: commonway,
      section: slice('commonway'),
    },
  ],
}

export default data
