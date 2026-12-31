import type { CircleJunction, LayoutJunction, Leg, LegId, Move, Near, Note, Point } from '$lib/viewer/junction/types'
import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { compile } from '$lib/viewer/junction/compile'
import { feet, fixFacet, round, target, VIEWS, widthOf } from './_junction-retrofit'
import dlt, { across, pavement } from './int-dlt-14'
import trb from './int-trb-02'

// Displaced Left-Turn (DLT) retrofit, RFT-INT-04. Nothing is cited here:
// int-dlt-14.ts and int-trb-02.ts say where their sizes come from, and the
// descriptions link to those pages.
//
// Before: the Baseline strips of int-dlt-14.ts (two Suburban Arterials, 45 mph)
//   without its displaced lane, joining lane and islands: a plain signal.
// After, design: int-dlt-14.ts, `commonway`, unchanged.
// After, roundabout: int-trb-02.ts, `commonway` with the underpass, unchanged:
//   two Arterials above 25,000 vehicles a day (docs/decisions.md). Only the
//   three numbered trips are added.
// TYPICAL (not sourced): the whole before junction: the 11 ft left-turn lane in
//   a 22 ft median, the 12 ft right-turn lane, their lengths, 40 ft corners and
//   two-line crosswalks.

const LEGS = ['N', 'E', 'S', 'W'] as const

// Hidden parts that let "What changed" compare what each leg gained or lost.
const legNotes: Note[] = LEGS.map(l => ({ id: `main.leg:${l}`, at: [0, 0], text: 'Leg' }))
const quiet = Object.fromEntries(LEGS.map(l => [`main.leg:${l}`, false as const]))

// ---------------------------------------------------------------------------
// Before

const GONE = ['is-in', 'is-out', 'dl', 'sep', 'rt-out']
const LEFT = 11
const MEDIAN = 22
/** Beside the junction, with both turn lanes open. */
const strips: Segment[] = across('baseline').filter(s => !GONE.includes(s.id)).map(s => s.id === 'bay'
  ? { ...s, width: LEFT, label: 'Left-turn lane', shortLabel: 'Left turns' }
  : s.id === 'md' ? { ...s, width: MEDIAN - LEFT } : s)
const RIGHT = widthOf(strips, 'rt-in')
/** Farther out: neither turn lane has started. */
const street = strips.map(s => s.id === 'bay' || s.id === 'rt-in' ? { ...s, width: 0 } : s.id === 'md' ? { ...s, width: MEDIAN } : s)
const near: Near[] = [
  { widths: { bay: LEFT, md: MEDIAN - LEFT }, until: 230, taper: 40 },
  { widths: { 'rt-in': RIGHT }, until: 190, taper: 40 },
]
const leg = (id: LegId): Leg => ({ segments: street, near, name: id === 'N' || id === 'W' ? 'Arterial, 45 mph' : undefined, arrows: { 'bay': 'left', 'rt-in': 'right', 'ln-l': 'through', 'lx-l': 'through' } })

/** The middle of the inside lane out along a leg, of the left-turn lane, and of the painted bike lane. */
const LANE = MEDIAN / 2 + 5.5
const TURN = MEDIAN / 2 - LEFT / 2
const BIKE = MEDIAN / 2 + 22 + 2.5
const WALK = 77
const beforeMoves: Move[] = [
  { id: 'left', label: 'Left turn: wait in the left-turn lane, then cross', points: [[-LANE, -285], [-LANE, -268, 30], [-TURN, -226, 30], [-TURN, LANE, 48], [285, LANE]] },
  { id: 'walk', label: 'On foot: two stages, with one island', points: [72, 36, 5, -5, -36, -60].map((x): Point => [x, WALK]) },
  { id: 'bike', label: 'By bike: a painted lane, cars turning right on one side', points: [[-325, BIKE], [325, BIKE]] },
]
const after = target(dlt)
const design = after.config as LayoutJunction
const before: LayoutJunction = {
  kind: 'intersection',
  form: 'layout',
  view: design.view,
  phoneView: design.phoneView,
  pieces: [{
    id: 'main',
    at: [0, 0],
    form: 'legs',
    control: 'signal',
    radius: 40,
    bikeCrossing: 'dots',
    crosswalk: { setback: 22, marking: 'lines' },
    legs: Object.fromEntries(LEGS.map(l => [l, leg(l)])),
  }],
  notes: legNotes,
  labels: quiet,
  moves: beforeMoves,
}
/** The north leg at its crosswalk, as int-dlt-14.ts cuts it. */
const beforeSection: StreetConfig = {
  kind: 'street',
  length: 120,
  frontage: { left: 'lawn', right: 'lawn' },
  segments: strips.map((s): Segment => s.type === 'median' ? { id: s.id, type: 'buffer', width: s.width, level: 'sidewalk', surface: 'pavers', label: s.label, shortLabel: 'Island' } : s),
  features: [{ id: 'xw', type: 'crosswalk', at: 60, length: 10, marking: 'lines', detectableWarnings: true, across: strips.filter(s => ['travel-lane', 'turn-lane', 'bike-lane'].includes(s.type)).map(s => s.id) }],
  sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
}

// ---------------------------------------------------------------------------
// After, roundabout

const turbo = target(trb, { bikes: 'under' })
const circle = turbo.config as CircleJunction
const frame = compile(circle)
// The turbo's two half circles have shifted centers (junction/circle.ts): the
// west half, where this driver enters by the inner lane, and the east half,
// where the same lane has become the outer one.
const [WEST, EAST]: Point[] = [[4.8, 7.6], [-4.8, -7.6]]
const about = (c: Point, r: number, from: number, to: number): [number, number, number][] => round(r, from, to).map(([x, y]) => [x + c[0], y + c[1], 20])
const roundaboutMoves: Move[] = [
  { id: 'left', label: 'Left turn: pick the left lane, go around, never change lanes', points: [[-9.5, -frame.wide[1] + 8], [-10.5, -100, 40], ...about(WEST, 58.5, 335, 152), ...about(EAST, 76, 146, 116), [100, 22, 30], [160, 20.5, 40], [frame.wide[0] - 14, 25.5]] },
  { id: 'walk', label: 'On foot: a raised crossing, with one island', points: [62, 30, 4, -4, -30, -62].map((x): Point => [x, 100]) },
  { id: 'bike', label: 'By bike: under the whole roundabout', points: [[-frame.wide[0] + 14, 42.5], [-160, 37.5, 40], [160, 37.5, 40], [frame.wide[0] - 14, 42.5]] },
]
/** The same names as the before, so "What changed" lists changes and not new words. */
const NAMES: Record<string, string> = { 'md': 'Median', 'fs-l': 'Planting strip', 'fs-r': 'Planting strip' }
const named = (list: Segment[]) => list.map((s): Segment => NAMES[s.id] ? { ...s, label: NAMES[s.id], shortLabel: undefined } : s)
const streets = named(circle.main as Segment[])
const { kind, ...piece } = circle
const roundabout: LayoutJunction = {
  kind,
  form: 'layout',
  view: frame.wide,
  phoneView: frame.narrow,
  pieces: [{
    ...piece,
    id: 'main',
    at: [0, 0],
    main: streets,
    side: streets,
    // Past where the median has widened again.
    legs: Object.fromEntries(LEGS.map(l => [l, { ...(circle.legs![l] as Leg), length: 270 }])),
  }],
  notes: legNotes,
  labels: quiet,
  moves: roundaboutMoves,
}

// ---------------------------------------------------------------------------
// How much wider the design is, worked out from the strips.

const curbs = strips.slice(strips.findIndex(s => s.id === 'rt-in'), strips.findIndex(s => s.id === 'bk-r') + 1)
const CURBS = { before: feet(curbs), design: pavement('commonway') }
const ALL = { before: feet(strips), design: feet(across('commonway')) }
const more = (x: { before: number, design: number }) => Math.round((x.design - x.before) * 10) / 10

const link = (href: string, label: string) => ({ href, label })

const data: ViewerData = {
  id: 'RFT-INT-04',
  views: VIEWS,
  facets: [fixFacet('Displaced Left-Turn')],
  configs: [
    {
      id: 'before',
      description: `A typical junction, not a real one: two Suburban Arterials at 45 mph cross at a traffic signal, with two 11 ft lanes each way. A driver turning left waits in an ${LEFT} ft lane in the median, then turns across the oncoming lanes. Right turns have a ${RIGHT} ft lane. A person walking crosses in two stages, with an ${MEDIAN - LEFT} ft island between. A person biking rides in a 5 ft painted lane between cars going straight and cars turning right. Beside the junction each street is ${CURBS.before} ft from curb to curb, and ${ALL.before} ft between the sidewalks' outer edges.`,
      link: link('/patterns/intersections/displaced-left-turn/', 'Where the lane and strip widths come from'),
      config: before,
      section: beforeSection,
    },
    {
      id: 'after',
      when: { fix: 'design' },
      description: `Only with written reasons why a roundabout won't work. A driver turning left now crosses the oncoming lanes at a first signal, drives 325 ft on their far side, then turns left while traffic goes straight. Five signals work together. This design adds width: curb to curb goes from ${CURBS.before} to ${CURBS.design} ft, ${more(CURBS)} ft more, and the whole street from ${ALL.before} to ${ALL.design} ft, ${more(ALL)} ft more. A person walking goes from two stages to five, with islands between and a walk phase every cycle. A person biking gets a 7 ft raised lane behind the planting strip and turns left in two steps. Distances along the streets are shortened.`,
      link: link('/patterns/intersections/displaced-left-turn/', 'Displaced Left-Turn sizes and their sources'),
      config: { ...design, notes: [...(design.notes ?? []), ...legNotes], labels: { ...design.labels, ...quiet } },
      section: after.section,
    },
    {
      id: 'after',
      when: { fix: 'roundabout' },
      description: `The first choice where two Arterials carry more than 25,000 vehicles a day through the junction: a turbo-roundabout, with no signal. It has more than one lane, so it needs written reasons too. A driver turning left picks the left lane before entering, goes around and never changes lanes. A person biking passes under the whole roundabout on a path at least 14 ft wide, while the road rises over it (the rise is not drawn). A person walking crosses a raised crosswalk with a flashing beacon: two lanes, an 8 ft refuge island, then the other side. Drivers yield. The circle is about 186 ft across, so this takes real construction and often some corner land.`,
      link: link('/patterns/intersections/turbo-roundabout/', 'Turbo-Roundabout sizes and their sources'),
      config: roundabout,
      section: { ...turbo.section!, segments: named(turbo.section!.segments.map(s => s.id === 'isle' ? { ...s, id: 'md' } : s)).map(s => s.id === 'md' ? { ...s, label: 'Refuge island', shortLabel: 'Island' } : s) },
    },
  ],
}

export default data
