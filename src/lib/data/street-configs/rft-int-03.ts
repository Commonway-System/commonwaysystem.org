import type { IntersectionConfig, Island, Leg, LayoutJunction, Move, Near, Note, Point, Road } from '$lib/viewer/junction/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { feet, fixFacet, round, roundaboutSlice, target, turned, VIEWS, widthOf } from './_junction-retrofit'
import { specs } from './int-rab-01'
import rcu, { mainStrips, plan, sidePlan, sideRoad } from './int-rcu-13'

// Restricted Crossing U-Turn (RCUT) retrofit, RFT-INT-03. Nothing is cited
// here: int-rcu-13.ts and int-rab-01.ts say where their sizes come from, and
// the descriptions link to those pages.
//
// Before: the same highway and side road as the After (the `commonway` strips of
//   int-rcu-13.ts), with a plain median opening. Same strips on purpose: the
//   retrofit reuses the road and nothing is widened.
// After, design: int-rcu-13.ts, `commonway`, unchanged.
// After, roundabout: int-rab-01.ts's one-lane circle on those strips, with the
//   rules for outside town (docs/decisions.md): people biking yield, their
//   crossing about 33 ft from the circle, an 8 ft refuge island, a raised
//   crossing on every leg. One lane, up to about 25,000 vehicles a day.
// TYPICAL (not sourced): the 12 ft left bays and median opening before; the
//   circle's size; the 10 ft path round it, shared with people walking, and its
//   links to the shoulders; where the outer lane ends and the median narrows.
//   Those lengths are shortened in the drawing, as the zigzags say.

type Show = 'left' | 'through' | 'people'
const SHOWS: Show[] = ['left', 'through', 'people']
const LEGS = ['N', 'E', 'S', 'W'] as const

const highway = mainStrips.commonway
const names = { main: 'Divided highway, 55 mph', side: 'Rural collector' }
const MEDIAN = widthOf(highway, 'md') + widthOf(highway, 'si-l') + widthOf(highway, 'si-r')

// Hidden parts that let "What changed" compare what each leg gained or lost.
const legNotes: Note[] = LEGS.map(l => ({ id: `j.leg:${l}`, at: [0, 0], text: 'Leg' }))
const quiet = Object.fromEntries(LEGS.map(l => [`j.leg:${l}`, false as const]))

/** The cable barrier in two pieces a side, as in int-rcu-13.ts, so it isn't news. */
const cable = (from: number, split: number): Island[] => [-1, 1].flatMap(k => ([[from, split], [split, 600]] as const).map(([a, z], i): Island => ({
  id: `cable-${k}-${i}`,
  label: 'Cable barrier',
  points: [[k * a, -0.8], [k * z, -0.8], [k * z, 0.8], [k * a, 0.8]],
  fill: 'asphalt',
  radius: 0.2,
})))

// ---------------------------------------------------------------------------
// Before

const beforeLeg = (own: 'left-l' | 'left-r'): Leg => ({
  near: [
    { widths: { [own]: 12, md: 32 }, until: 190, taper: 30 },
    { widths: { md: 0, gap: 32 }, until: 34, taper: 6 },
  ],
})
const shoulder = widthOf(sideRoad('commonway', { space: 'shoulders' }), 'ln-r') + widthOf(sideRoad('commonway', { space: 'shoulders' }), 'sh-r') / 2
function beforeMoves(show: Show): Move[] {
  if (show === 'left') {
    const a: Move['points'] = [[-5.5, -130], [-5.5, 36, 32], [200, 36]]
    return [
      { id: 't1', n: 1, label: 'Turning left, east', points: a },
      { id: 't2', n: 2, label: 'Turning left, west', points: turned(a) },
    ]
  }
  if (show === 'through') {
    const a: Move['points'] = [[-5.5, -130], [-5.5, 130]]
    return [
      { id: 't3', n: 3, label: 'Going on south', points: a },
      { id: 't4', n: 4, label: 'Going on north', points: turned(a) },
    ]
  }
  return [{ id: 'under', n: 5, label: 'Walking or biking, across every lane', points: [[shoulder, 130], [shoulder, -130]] }]
}
const before = (show: Show): LayoutJunction => ({
  kind: 'intersection',
  form: 'layout',
  ground: 'field',
  view: [300, 150],
  phoneView: [285, 240],
  pieces: [{
    id: 'j',
    at: [0, 0],
    form: 'legs',
    main: plan('commonway'),
    side: sidePlan('commonway'),
    names,
    curbless: true,
    control: 'two-way-stop',
    radius: 40,
    crosswalk: false,
    legs: { E: beforeLeg('left-l'), W: beforeLeg('left-r') },
  }],
  islands: cable(42, 235),
  notes: [...legNotes, { id: 'opening', at: [0, 6], text: 'Open median: cross or turn left' }],
  labels: quiet,
  moves: beforeMoves(show),
})

// ---------------------------------------------------------------------------
// After, design: the target page's drawing, unchanged.

const design = (show: Show): IntersectionConfig => {
  const c = target(rcu, { show }).config as LayoutJunction
  return { ...c, notes: [...(c.notes ?? []), ...legNotes], labels: { ...c.labels, ...quiet } }
}

// ---------------------------------------------------------------------------
// After, roundabout

const S = specs.commonway
/** How far out people biking cross, outside town. */
const OUT = 33
const WAY = 10
const R = S.diameter / 2
const PATH = R + OUT + WAY / 2
const RING = R - S.circulating / 2
const IN = S.splitter / 2 + S.lane / 2
const EDGE = 2

const main = highway.filter(s => s.width > 0).map((s): Segment => {
  const { vehicle, ...one } = s
  return s.id === 'md' ? { id: 'md', type: 'median', width: s.width } : one
})
const side = sideRoad('commonway', { space: 'shoulders' }).filter(s => s.width > 0)
const w = (id: string) => widthOf(main, id)
const both = (f: (k: 'l' | 'r') => Record<string, number>) => ({ ...f('l'), ...f('r') })
/** Grass takes what the road gives up, so the edges of the highway's land stay put. */
const grassOne = w('gr-l') + w('ln-l1')
const roadHalf = MEDIAN / 2 + w('ln-l2') + w('ln-l1') + w('so-l')
const slimHalf = S.splitter / 2 + S.lane + EDGE
const grassIn = w('gr-l') + roadHalf - slimHalf
const mainNear: Near[] = [
  { widths: both(k => ({ [`ln-${k}1`]: 0, [`gr-${k}`]: grassOne })), until: 210, taper: 32 },
  { widths: { md: S.splitter, ...both(k => ({ [`si-${k}`]: 0, [`ln-${k}2`]: S.lane, [`so-${k}`]: EDGE, [`gr-${k}`]: grassIn })) }, until: 128, taper: 62 },
]
const sideNear: Near = { widths: both(k => ({ [`ln-${k}`]: S.lane, [`sh-${k}`]: EDGE })), until: 130, taper: 30 }

/** Where the shoulder runs on the highway, from the middle: the links carry straight on from it. */
const MAIN_SHOULDER = roadHalf - w('so-l') / 2
const at = (r: number, bearing: number): Point => round(r, bearing, bearing + 1)[0]
/** One link from the shoulder to the path, for the east (or north) leg, on the side x or y below zero. */
const mainLink: Point[] = [[236, -MAIN_SHOULDER], [95, -MAIN_SHOULDER], at(PATH, 42)]
const sideLink: Point[] = [[shoulder, -205], [shoulder + 2, -178], [33, -135], [45, -99], at(PATH, 45)]
const flips: [string, number, number][] = [['ne', 1, 1], ['se', 1, -1], ['sw', -1, -1], ['nw', -1, 1]]
const links: Road[] = flips.flatMap(([id, x, y]) => ([['main', mainLink], ['side', sideLink]] as const).map(([name, line]): Road => ({
  id: `link-${name}-${id}`,
  label: 'Path to the shoulder',
  points: line.map(([a, b], i): [number, number, number] => [a * x, b * y, i ? 40 : 0]),
  segments: [{ id: 'p', type: 'protected-bike-lane', width: WAY, direction: 'outbound', label: 'Path' }],
  plain: true,
})))
/** Paved ground between each end of a crosswalk and the path. */
const landings: Island[] = LEGS.flatMap((l, i) => [-1, 1].map((k): Island => {
  const v = slimHalf + 0.5
  const near = (q: number) => Math.sqrt((PATH + WAY / 2) ** 2 - q ** 2)
  const spot = (u: number, q: number): Point => ([[k * q, -u], [u, k * q], [-k * q, u], [-u, -k * q]] as Point[])[i]
  return { id: `landing-${l}-${k}`, label: 'Landing', radius: 0.5, points: [spot(near(v), v), spot(near(v + 6), v + 6), spot(near(v + 15), v + 15), spot(PATH + WAY / 2 + 12, v + 15), spot(PATH + WAY / 2 + 12, v)] }
}))

const smooth = (list: Point[]): [number, number, number][] => list.map(p => [...p, 20])
function roundaboutMoves(show: Show): Move[] {
  // From the north, in on the west side of the splitter island.
  const enter: Move['points'] = [[-5.5, -175], [-IN, -125, 40], [-IN - 1, -72, 30]]
  if (show === 'left') {
    const a: Move['points'] = [...enter, ...smooth(round(RING, 328, 122)), [72, IN + 2, 30], [128, IN, 70], [188, 36, 70], [238, 36]]
    return [
      { id: 't1', n: 1, label: 'Turning left, east', points: a },
      { id: 't2', n: 2, label: 'Turning left, west', points: turned(a) },
    ]
  }
  if (show === 'through') {
    const a: Move['points'] = [...enter, ...smooth(round(RING, 328, 212)), [-IN - 1, 72, 30], [-IN, 125, 40], [-5.5, 175]]
    return [
      { id: 't3', n: 3, label: 'Going on south', points: a },
      { id: 't4', n: 4, label: 'Going on north', points: turned(a) },
    ]
  }
  // From the south up the east side, over the highway's east leg.
  const trip: Move['points'] = [[shoulder + 1, 183], [33, 135, 40], [45, 99, 40], ...smooth(round(PATH, 135, 45)), [45, -99, 40], [33, -135, 40], [shoulder + 1, -183]]
  return [{ id: 'under', n: 5, label: 'Walking or biking, across the highway', points: trip }]
}
const roundabout = (show: Show): LayoutJunction => ({
  kind: 'intersection',
  form: 'layout',
  ground: 'field',
  view: [285, 180],
  phoneView: [255, 235],
  pieces: [{
    id: 'j',
    at: [0, 0],
    form: 'circle',
    type: 'one-lane',
    main,
    side,
    names,
    diameter: S.diameter,
    circulating: S.circulating,
    apron: S.apron,
    splitter: S.splitter,
    splitterLength: S.splitterLength,
    entryRadius: S.enter,
    exitRadius: S.exit,
    crosswalk: { marking: 'bars', width: S.width, raised: true },
    bikePath: { setback: OUT, width: WAY, yields: 'riders' },
    legs: {
      E: { near: mainNear, break: { at: 200, distance: 0, text: 'Shortened' } },
      W: { near: mainNear, break: { at: 200, distance: 0, text: 'Shortened' } },
      N: { near: sideNear },
      S: { near: sideNear },
    },
  }],
  roads: links,
  islands: [...landings, ...cable(200, 420)],
  notes: [...legNotes, { id: 'drop', at: [228, -48], text: 'Outer lane ends' }],
  labels: { ...quiet, ...Object.fromEntries(landings.map(i => [i.id, false as const])), 'j.bikepath': 'Path round the circle' },
  moves: roundaboutMoves(show),
})

// ---------------------------------------------------------------------------
// Cross-sections

/** Where the U-turn bay goes in: the one place the highway's own strips change. */
const highwaySection = (bay: boolean): StreetConfig => ({
  kind: 'street',
  curbless: true,
  frontage: { left: 'field', right: 'field' },
  segments: highway.flatMap((s): Segment[] => bay && s.id === 'md'
    ? [{ ...s, width: s.width - 12 }]
    : bay && s.id === 'si-r'
      ? [s, { id: 'bay', type: 'turn-lane', width: 12, direction: 'outbound', label: 'Bay for U-turns', shortLabel: 'U-turn bay' }]
      : [s]),
  length: 120,
  sections: [{ id: 'highway', label: 'The highway east of the side road', at: 60 }],
})
/** Across the east leg at its crosswalk: the link to the shoulder, then the landing people walk from. */
const LANDING = 15
const beyond = feet(highway) / 2 - MAIN_SHOULDER - WAY / 2
const crossing = roundaboutSlice([
  { id: 'gr-l', type: 'verge', width: beyond, label: 'Clear grass', shortLabel: 'Grass' },
  { id: 'pt-l', type: 'path', mix: ['walker', 'cyclist'], width: WAY, direction: 'inbound', level: 'sidewalk', label: 'Path to the shoulder', shortLabel: 'Path' },
  { id: 'gi-l', type: 'verge', width: feet(highway) / 2 - beyond - WAY - LANDING - slimHalf, label: 'Grass' },
  { id: 'ld-l', type: 'buffer', width: LANDING, level: 'sidewalk', surface: 'pavers', label: 'Landing' },
  { id: 'so-l', type: 'shoulder', width: EDGE, mix: [], label: 'Paved edge', shortLabel: 'Edge' },
], S.lane, S.splitter, S.width, 'field', { curbless: true })
/** The crosswalk runs from landing to landing; it doesn't reach the path. */
const roundaboutSection: StreetConfig = { ...crossing, features: crossing.features!.map(f => ({ ...f, across: ['so-l', 'ln-l', 'ln-r', 'so-r'] })) }

// ---------------------------------------------------------------------------

const SAME = `The highway stays ${feet(highway)} ft from grass edge to grass edge.`
const SETTING = `A typical junction, not a real one. A four-lane divided highway at 55 mph, with a ${MEDIAN} ft median, meets a rural collector. The median is open in the middle, and side road drivers have stop signs.`

const beforeText: Record<Show, string> = {
  left: 'Arrow 1: a driver from the north who wants east stops, crosses two lanes of fast traffic and the median, then turns left into fast traffic from the other side. Arrow 2 is the same from the south, going west.',
  through: 'Arrow 3: a driver from the north stops, then crosses all four fast lanes and the median to go on south. Arrow 4 is the same from the south, going north.',
  people: 'Arrow 5: a person walking or biking along the side road\'s shoulder crosses all four lanes and the median at street level. Nothing marks a crossing, and highway traffic doesn\'t stop.',
}
const designText: Record<Show, string> = {
  left: 'Arrow 1: the same driver from the north now turns right, moves over to a left bay, yields in an opening 600 ft away, makes a U-turn and drives east past the side road. Arrow 2 is the same from the south, going west.',
  through: 'Arrow 3: the same driver from the north now turns right, makes a U-turn in an opening 600 ft away, drives back, moves to the right lane and turns right to go south. Arrow 4 is the same from the south, going north.',
  people: 'Arrow 5: a person walking or biking takes a path beside the side road and passes under all four lanes and the median in a 16 ft underpass. The ramps down to it are not drawn. They never use the U-turn openings.',
}
const circleText: Record<Show, string> = {
  left: 'Arrow 1: the same driver from the north yields, goes around to the right and leaves going east. Arrow 2 is the same from the south, going west.',
  through: 'Arrow 3: the same driver from the north yields, goes halfway around to the right and goes on south. Arrow 4 is the same from the south, going north.',
  people: `Arrow 5: a person biking leaves the shoulder for a ${WAY} ft path around the outside, yields to cars at each leg, and crosses one lane, an ${S.splitter} ft refuge island and one more lane, ${OUT} ft from the circle. A person walking uses the same path and the raised crosswalk beside it.`,
}
const link = (href: string, label: string) => ({ href, label })

const entries: ConfigEntry[] = SHOWS.flatMap((show): ConfigEntry[] => [
  { id: 'before', when: { show }, description: `${SETTING} ${beforeText[show]} Highway drivers turn left from 12 ft bays. Lanes are 12 ft, outside shoulders 12 ft and inside shoulders 8 ft. From grass edge to grass edge the highway is ${feet(highway)} ft.`, link: link('/patterns/freeways/expressway/', 'Expressway widths and their sources'), config: before(show), section: highwaySection(false) },
  { id: 'after', when: { show, fix: 'design' }, description: `Only with written reasons why a roundabout won't work, on a road that is already wide and divided. Islands close the open median to side road drivers, who may now only turn right. Highway drivers still turn left directly, between the islands. ${designText[show]} The cross-section is cut where the 12 ft bay for U-turns is taken out of the median. Nothing is widened. ${SAME}`, link: link('/patterns/intersections/restricted-crossing-u-turn/', 'Restricted Crossing U-Turn sizes and their sources'), config: design(show), section: highwaySection(true) },
  { id: 'after', when: { show, fix: 'roundabout' }, description: `The first choice: a one-lane roundabout. The highway's outer lane ends well before the circle, and starts again past it, and the median narrows to an ${S.splitter} ft island. Those distances are shortened in the drawing. ${circleText[show]} The circle is ${S.diameter} ft across, a typical size, and it takes some land at the corners. One lane is planned for up to about 25,000 vehicles a day through the junction. More lanes need written reasons and, on every leg, a raised crossing, flashing beacon and refuge island.`, link: link('/patterns/intersections/roundabout/', 'Roundabout sizes and their sources'), config: roundabout(show), section: roundaboutSection },
])

const data: ViewerData = {
  id: 'RFT-INT-03',
  views: VIEWS,
  facets: [...rcu.facets!, fixFacet('Restricted Crossing U-Turn')],
  configs: entries,
}

export default data
