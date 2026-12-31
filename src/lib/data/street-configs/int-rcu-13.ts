import type { Island, IntersectionConfig, Leg, Move, Near, Point } from '$lib/viewer/junction/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import colData from './col-ftm-02'
import expData from './fre-exp-02'

// Restricted Crossing U-Turn, INT-RCU-13. Citation numbers are the page's
// References. A four-lane divided highway at 55 mph (east-west) and a rural
// collector (north-south) with stop signs. Highway strips are the
// Expressway's (fre-exp-02.ts) with a 60 ft median, shoulders included; the
// side road is the Rural Collector's (col-ftm-02.ts).
//
// Sourced: U-turn openings 400 to 800 ft from the side road [2] (600 drawn);
// direct left turns from the highway through islands between them, and a
// raised island that lets side road drivers turn only right [1]; no loon at
// 60 ft [1]. Commonway: a 16 ft walk and bike underpass beside the side road,
// since a crossing at 40 mph or more needs a red light, roundabout or
// underpass (docs/decisions.md); no widening. Dutch: a 1997 study for
// regional through roads, a crossing over or under with no connection [17].
// TYPICAL (not sourced): 600 ft, the 12 ft bays, the 30 ft openings, island
// shapes and sizes (drawn schematically), 40 ft corner radius, the path's
// place 80 ft from the side road.
//
// The drawing is not to scale along the highway: the zigzags stand for the
// stretch left out. It can't draw ramps down to the underpass.

type Show = 'left' | 'through' | 'people'
type Rung = 'baseline' | 'commonway'

const U = 250
const strips = (c: unknown) => (c as StreetConfig).segments
const highway = (id: string, side?: string) => strips(expData.configs.find(e => e.id === id && (!side || e.when?.side === side))!.config)
/** Also used by rft-int-03.ts. */
export const sideRoad = (id: string, when?: Record<string, string>) => strips(colData.configs.find(e => e.id === id && (!when || Object.entries(when).every(([k, v]) => e.when?.[k] === v)))!.config)

/** The highway as cross-section: a 44 ft middle between 8 ft inside shoulders. */
const sectionStrips = (list: Segment[]): Segment[] => list.map(s => s.id === 'md' ? { ...s, width: 44 } : s)
export const mainStrips: Record<Rung | 'dutch', Segment[]> = {
  baseline: sectionStrips(highway('baseline')),
  commonway: highway('commonway', 'stop'),
  dutch: highway('dutch'),
}

/** (Also used by rft-int-03.ts.) For the junction: a plain median, zero-width bays, and a zero-width paved strip that opens where the median breaks. */
export const plan = (rung: Rung): Segment[] => mainStrips[rung].flatMap((s): Segment[] => {
  const bay = (id: string, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'turn-lane', width: 0, direction })
  const one: Segment = { ...s, vehicle: undefined }
  if (s.id === 'si-l')
    return [bay('left-l', 'inbound'), one]
  if (s.id === 'si-r')
    return [one, bay('left-r', 'outbound')]
  if (s.id === 'md')
    return [{ id: 'md', type: 'median', width: 44 }, { id: 'gap', type: 'shoulder', variant: 'inside', width: 0, mix: [], label: 'Median opening', shortLabel: 'Opening' }]
  return [one]
})

/** A raised island between the side road's lanes, widest at the highway. */
export const sidePlan = (rung: Rung): Segment[] => {
  const list = rung === 'baseline' ? sideRoad('baseline') : sideRoad('commonway', { space: 'shoulders' })
  return list.flatMap((s): Segment[] => s.id === 'ln-l'
    ? [s, { id: 'split', type: 'median', width: 0, surface: 'concrete', label: 'Island: right turns only' }]
    : [s])
}
const splitter: Near = { widths: { split: 12 }, until: 78, taper: 36 }

/**
 * One highway leg. `own` is the bay by the junction, for left turns off the
 * highway; `far` is the bay before the U-turn opening.
 */
const leg = (own: 'left-l' | 'left-r', far: 'left-l' | 'left-r'): Leg => ({
  near: [
    { widths: { [far]: 12, md: 32 }, until: U + 12, taper: 4 },
    { widths: { [far]: 0, md: 44 }, until: 190, taper: 30 },
    { widths: { [own]: 12, md: 32 }, until: 125, taper: 30 },
    { widths: { md: 0, gap: 32 }, until: 46, taper: 6 },
  ],
  uturn: { at: U, width: 30, control: 'yield' },
  break: { at: 150, distance: 600 },
})

// The islands in the opening, between the two left-turn paths (drawn schematically).
const mirror = (p: Point[]): Point[] => p.map(([x, y]) => [-x, -y])
const east: Point[] = [[50, -10], [50, 22], [9, 22], [13, 10], [20, 0], [31, -10]]
const middle: Point[] = [[-41, 22], [-9, 22], [-3, 10], [5, 0], [16, -10], [41, -22], [9, -22], [3, -10], [-5, 0], [-16, 10]]
const lefts: Island[] = [
  { id: 'island-m', label: 'Left-turn island', points: middle, fill: 'paved', radius: 3 },
  { id: 'island-e', label: 'Left-turn island', points: east, fill: 'paved', radius: 3 },
  { id: 'island-w', label: 'Left-turn island', points: mirror(east), fill: 'paved', radius: 3 },
]
/** The cable barrier: a thin line down the middle, broken at the openings. */
const cable: Island[] = [-1, 1].flatMap(k => ([[52, 186], [272, 600]] as const).map(([a, z], i): Island => ({
  id: `cable-${k}-${i}`,
  label: 'Cable barrier',
  points: [[k * a, -0.8], [k * z, -0.8], [k * z, 0.8], [k * a, 0.8]],
  fill: 'asphalt',
  radius: 0.2,
})))

// Trips. Eastbound lanes are at y 36 (inside) and 48 (outside), the eastbound
// U-turn bay at 24; westbound is the mirror image. Side road lanes are about
// 11 ft either side of the middle by the junction.
const turned = (points: Move['points']): Move['points'] => points.map(p => Array.isArray(p) ? (p.length === 3 ? [-p[0], -p[1], p[2]] : [-p[0], -p[1]]) : p)
// From the north: right (west), over to the bay, U-turn, back east.
const start: Move['points'] = [[-11.5, -120], [-11.5, -48, 30], [-60, -48, 30], [-100, -36, 30], [-190, -36, 30], [-222, -24, 30], [-264, -24, 28], [-264, 36, 28], [-200, 36]]
function moves(show: Show): Move[] {
  if (show === 'left') {
    const a: Move['points'] = [...start, [75, 36]]
    return [
      { id: 't1', n: 1, label: 'Turning left, east', points: a },
      { id: 't2', n: 2, label: 'Turning left, west', points: turned(a) },
    ]
  }
  if (show === 'through') {
    const a: Move['points'] = [...start, [-95, 36, 30], [-60, 48, 30], [-11.5, 48, 30], [-11.5, 130]]
    return [
      { id: 't3', n: 3, label: 'Going on south', points: a },
      { id: 't4', n: 4, label: 'Going on north', points: turned(a) },
    ]
  }
  return []
}

const names = { main: 'Divided highway, 55 mph', side: 'Rural collector' }
const views = { view: [300, 150] as Point, phoneView: [285, 240] as Point }

function junction(rung: Rung, show: Show): IntersectionConfig {
  const common = {
    control: 'two-way-stop' as const,
    radius: 40,
    crosswalk: false as const,
    legs: { E: leg('left-l', 'left-r'), W: leg('left-r', 'left-l'), N: { near: splitter }, S: { near: splitter } },
  }
  if (rung === 'baseline')
    return { kind: 'intersection', form: 'legs', main: plan(rung), side: sidePlan(rung), names, ground: 'field', curbless: true, ...common, islands: lefts, moves: moves(show), ...views }
  // The Commonway drawing adds the underpass, so it is laid out as a piece and a road.
  return {
    kind: 'intersection',
    form: 'layout',
    ground: 'field',
    ...views,
    pieces: [{ id: 'j', at: [0, 0], form: 'legs', main: plan(rung), side: sidePlan(rung), names, curbless: true, ...common }],
    roads: [{
      id: 'underpass',
      label: 'Walk and bike underpass, 16 ft',
      level: 'under',
      points: [[80, -200], [80, 200]],
      segments: [
        { id: 'u-l', type: 'verge', width: 3 },
        { id: 'u-p', type: 'path', width: 10, mix: ['walker', 'cyclist'], label: 'Path' },
        { id: 'u-r', type: 'verge', width: 3 },
      ],
      curbless: true,
    }],
    islands: [...lefts, ...cable],
    moves: show === 'people' ? [{ id: 'under', n: 5, label: 'Walking or biking, under the highway', points: [[80, 130], [80, 100], [80, 70], [80, -90], [80, -130]] }] : moves(show),
  }
}

const dutchPath = sideRoad('dutch', { layout: 'path' })
const dutch: IntersectionConfig = {
  kind: 'intersection',
  form: 'layout',
  ground: 'field',
  view: [200, 130],
  phoneView: [110, 150],
  roads: [
    { id: 'highway', label: 'Regional through road, median unbroken', points: [[-500, 0], [500, 0]], segments: mainStrips.dutch, curbless: true, plain: true },
    { id: 'side', label: 'Local road and bike path, passing under', level: 'under', points: [[0, -300], [0, 300]], segments: dutchPath, curbless: true },
  ],
  moves: [{ id: 'under', n: 1, label: 'Biking under, no way on to the road', points: [[-23.7, 115], [-23.7, 90], [-23.7, 70], [-23.7, -60], [-23.7, -115]] }],
}

/** The cross-section: the highway beside the side road. */
const section = (segments: Segment[]): StreetConfig => ({
  kind: 'street',
  curbless: true,
  frontage: { left: 'field', right: 'field' },
  segments,
  length: 120,
  sections: [{ id: 'highway', label: 'The highway beside the side road', at: 60 }],
})

const SETTING = 'A four-lane divided highway at 55 mph with a 60 ft median meets a rural collector. Side road drivers have stop signs, and raised islands let them turn only right. Highway drivers can turn left directly, from a bay, between islands in the median.'
const ROUTE: Record<Show, string> = {
  left: 'Arrow 1: a driver from the north who wants east turns right, going west, moves to the left lane and the bay, yields in the opening 600 ft away, makes a U-turn and drives east past the side road. Arrow 2 is the same from the south, going west.',
  through: 'Arrow 3: a driver from the north who wants south turns right, going west, uses the left bay, makes a U-turn 600 ft away, drives back east, moves to the right lane and turns right. Arrow 4 is the same from the south, going north.',
  people: '',
}
const WALK: Record<Rung, string> = {
  baseline: 'No crossing for people walking or biking is drawn. People biking on the highway ride its shoulders; side road riders can only turn right with the cars.',
  commonway: 'Arrow 5: a person walking or biking takes the path beside the side road, goes down, passes under all four lanes and the median in a 16 ft underpass, and comes up on the far side. Ramps are not drawn. They never use the U-turn openings.',
}
const SIZE: Record<Rung, string> = {
  baseline: 'Lanes are 12 ft, outside shoulders 10 ft, inside shoulders 8 ft; side road lanes 11 ft. The 600 ft and the island shapes are typical.',
  commonway: 'Lanes and outside shoulders are 12 ft, inside shoulders 8 ft, with rumble strips and a cable barrier. The side road has 6.5 ft paved shoulders. Nothing is widened. Only where a roundabout will not work. The 600 ft and island shapes are typical.',
}

const usRungs: ConfigEntry[] = (['baseline', 'commonway'] as Rung[]).flatMap(rung => (['left', 'through', 'people'] as Show[]).map(show => ({
  id: rung,
  when: { show },
  config: junction(rung, show),
  section: section(mainStrips[rung]),
  cite: rung === 'baseline' ? [1, 2] : [1, 2],
  description: [SETTING, show === 'people' ? WALK[rung] : ROUTE[show], SIZE[rung]].join(' '),
})))

const data: ViewerData = {
  id: 'INT-RCU-13',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [
    {
      id: 'show',
      label: 'Arrows show',
      default: 'left',
      options: [
        { id: 'left', label: 'Left from the side road' },
        { id: 'through', label: 'Across from the side road' },
        { id: 'people', label: 'Walking and biking' },
      ],
    },
  ],
  configs: [
    ...usRungs,
    {
      id: 'dutch',
      description: 'A 1997 Dutch study for regional through roads, 100 km/h (62 mph), replaces a street-level junction like this with a crossing over or under and no connection. Drivers on the local road cannot get on or off the through road here. A person walking or biking follows arrow 1 under it on the path, and farm traffic uses the road beside the path. The through road keeps an unbroken 7.2 ft (2.2 m) median with a guardrail. Lane widths are about 10.1 ft (3.1 m) including lines. The local road\'s widths are from a Dutch rural road standard, and the underpass itself is schematic.',
      cite: [17],
      config: dutch,
      section: section(mainStrips.dutch),
    },
  ],
}

export default data
