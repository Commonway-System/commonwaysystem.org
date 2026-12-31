import type { CircleJunction, LegsJunction, Move, Near, Point } from '$lib/viewer/junction/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { feet, fixFacet, round, roundaboutSlice, target, turned, VIEWS, widthOf } from './_junction-retrofit'
import mut, { mains, names, sides } from './int-mut-12'
import { specs } from './int-rab-01'

// Median U-Turn (MUT) retrofit, RFT-INT-02. The page's References hold no
// widths, so nothing is cited here: int-mut-12.ts and int-rab-01.ts say where
// theirs come from, and the descriptions link to those pages.
//
// Before: the Baseline Arterial and Collector of int-mut-12.ts, same 60 ft
//   median, with a plain signal and direct left turns.
// After, design: int-mut-12.ts, `commonway`, unchanged.
// After, roundabout: int-rab-01.ts's one-lane circle (its `commonway` sizes) on
//   the `commonway` strips of int-mut-12.ts. One lane because a Collector meets
//   an Arterial; up to about 25,000 vehicles a day (docs/decisions.md). The
//   Arterial drops its outer lane before the circle, and its median narrows to
//   the splitter island. The property lines stay put: the room goes to planting.
// TYPICAL (not sourced): the whole before junction, its 12 ft left bays, 30 ft
//   corners and two-line crosswalks; where the lane ends and the median
//   narrows. Those lengths are shortened in the drawing, as the zigzag says.

type Show = 'main' | 'side' | 'people'
const SHOWS: Show[] = ['main', 'side', 'people']

// ---------------------------------------------------------------------------
// Before

const BAY = 12
const MD = widthOf(mains.baseline, 'md')
/** A left bay cut into the median: on the east leg for westbound drivers, on the west leg for eastbound. */
const bay = (id: 'left-l' | 'left-r'): Near => ({ widths: { [id]: BAY, md: MD - BAY }, until: 190, taper: 30 })

function beforeMoves(show: Show): Move[] {
  if (show === 'main') {
    const east: Move['points'] = [[-275, 35.5], [-222, 35.5, 30], [-188, 24, 30], [6, 24, 56], [6, -135]]
    return [
      { id: 't1', n: 1, label: 'From the west, going north', points: east },
      { id: 't2', n: 2, label: 'From the east, going south', points: turned(east) },
    ]
  }
  if (show === 'side') {
    const north: Move['points'] = [[6, 135], [6, -35.5, 45], [-160, -35.5]]
    return [
      { id: 't3', n: 3, label: 'From the south, going west', points: north },
      { id: 't4', n: 4, label: 'From the north, going east', points: turned(north) },
    ]
  }
  return [{ id: 'walk', n: 5, label: 'Walking across', points: [-120, -75, -25, 25, 120].map((y): Point => [39, y]) }]
}
const before = (show: Show): LegsJunction => ({
  kind: 'intersection',
  form: 'legs',
  main: mains.baseline,
  side: sides.baseline,
  names,
  control: 'signal',
  radius: 30,
  crosswalk: { marking: 'lines', setback: 22 },
  bikeCrossing: 'none',
  legs: { E: { near: bay('left-l') }, W: { near: bay('left-r') } },
  notes: [{ id: 'noleft', at: [-120, 24], text: 'Left-turn bays' }],
  moves: beforeMoves(show),
  view: [300, 165],
  phoneView: [285, 260],
})

/** The east leg at its crosswalk, bay included. */
const beforeStrips: Segment[] = mains.baseline.map(s => s.id === 'left-l' ? { ...s, width: BAY, label: 'Left-turn bay', shortLabel: 'Left turns' } : s.id === 'md' ? { ...s, width: MD - BAY } : s).filter(s => s.width > 0)
  // The 2 ft painted buffer counts as part of the bike lane here: its own label has no room on a phone.
  .flatMap((s): Segment[] => s.type === 'buffer' ? [] : s.type === 'bike-lane' ? [{ ...s, width: s.width + widthOf(mains.baseline, 'bf-l'), label: 'Painted bike lane and buffer' }] : [s])
const beforeSection: StreetConfig = {
  kind: 'street',
  frontage: { left: 'lawn', right: 'lawn' },
  segments: beforeStrips,
  length: 120,
  sections: [{ id: 'crossing', label: 'East leg at the crosswalk', at: 60 }],
  features: [{ id: 'xw', type: 'crosswalk', at: 60, length: 10, marking: 'lines', detectableWarnings: true, across: beforeStrips.filter(s => !['median', 'sidewalk', 'furnishing'].includes(s.type)).map(s => s.id) }],
}

// ---------------------------------------------------------------------------
// After, roundabout

const S = specs.commonway
const wide = mains.commonway.filter(s => s.width > 0)
const LANE = widthOf(wide, 'ln-l')
const FS = widthOf(wide, 'fs-l')
/** Planting takes the outer lane first, then what the median gives up less what the lane gains. */
const FS_ONE = FS + widthOf(wide, 'lx-l')
const FS_IN = FS_ONE + (MD - S.splitter) / 2 - (S.lane - LANE)
const narrowing: Near[] = [
  { widths: { 'lx-l': 0, 'lx-r': 0, 'fs-l': FS_ONE, 'fs-r': FS_ONE }, until: 190, taper: 32 },
  { widths: { 'md': S.splitter, 'ln-l': S.lane, 'ln-r': S.lane, 'fs-l': FS_IN, 'fs-r': FS_IN }, until: 108, taper: 62 },
]
const sideNear: Near = { widths: { 'ln-l': S.lane, 'ln-r': S.lane }, until: S.diameter / 2 + 36, taper: 30 }

/** The middle of the circulating lane, the bike path round it, and a lane beside the splitter. */
const RING = S.diameter / 2 - S.circulating / 2
const PATH = S.diameter / 2 + S.path! + 3.5
const IN = S.splitter / 2 + S.lane / 2
/** The middle of the bike lane on each street, from its center line. */
const bikeAt = (list: Segment[], extra: Record<string, number> = {}) => {
  const w = (id: string) => extra[id] ?? list.find(s => s.id === id)?.width ?? 0
  return w('md') / 2 + w('ln-r') + w('lx-r') + w('fs-r') + w('bk-r') / 2
}
const mainBike = bikeAt(wide)
const sideBike = bikeAt(sides.commonway)

function roundaboutMoves(show: Show): Move[] {
  if (show === 'main') {
    const east: Move['points'] = [[-222, 35.5], [-168, 35.5, 70], [-110, IN, 70], [-72, IN + 2, 30], ...round(RING, 238, 32).map((p): [number, number, number] => [...p, 20]), [IN + 2, -72, 30], [IN - 3, -100, 40], [6, -135]]
    return [
      { id: 't1', n: 1, label: 'From the west, going north', points: east },
      { id: 't2', n: 2, label: 'From the east, going south', points: turned(east) },
    ]
  }
  if (show === 'side') {
    const north: Move['points'] = [[6, 135], [IN - 3, 100, 40], [IN + 2, 72, 30], ...round(RING, 148, -58).map((p): [number, number, number] => [...p, 20]), [-72, -IN - 2, 30], [-110, -IN, 70], [-168, -35.5, 70], [-222, -35.5]]
    return [
      { id: 't3', n: 3, label: 'From the south, going west', points: north },
      { id: 't4', n: 4, label: 'From the north, going east', points: turned(north) },
    ]
  }
  const x = PATH + 3.5 + 1.5 + S.width / 2
  return [
    { id: 'walk', n: 5, label: 'Walking across', points: [[x, -115], [x, -60], [x, 0], [x, 60], [x, 115]] },
    { id: 'bike', n: 6, label: 'Biking left, round the outside', points: [[-220, mainBike], [-90, mainBike, 30], ...round(PATH, 222, 42).map((p): [number, number, number] => [...p, 20]), [sideBike, -90, 30], [sideBike, -140]] },
  ]
}
const roundabout = (show: Show): CircleJunction => ({
  kind: 'intersection',
  form: 'circle',
  type: 'one-lane',
  main: wide,
  side: sides.commonway,
  names,
  diameter: S.diameter,
  circulating: S.circulating,
  apron: S.apron,
  splitter: S.splitter,
  splitterLength: S.splitterLength,
  entryRadius: S.enter,
  exitRadius: S.exit,
  crosswalk: { marking: 'bars', width: S.width, raised: true },
  bikePath: { setback: S.path!, width: 7, yields: 'drivers' },
  legs: {
    E: { near: narrowing, break: { at: 180, distance: 0, text: 'Shortened' } },
    W: { near: narrowing, break: { at: 180, distance: 0, text: 'Shortened' } },
    N: { near: sideNear },
    S: { near: sideNear },
  },
  notes: [{ id: 'drop', at: [207, -44], text: 'Outer lane ends' }],
  moves: roundaboutMoves(show),
  view: [262, 160],
  phoneView: [240, 215],
})
const half = wide.slice(0, wide.findIndex(s => s.id === 'lx-l')).map((s): Segment => {
  const { items, ...plain } = s
  return s.id === 'fs-l' ? { ...plain, width: FS_IN } : plain
})
const roundaboutSection = roundaboutSlice(half, S.lane, S.splitter, S.width, 'lawn')

// ---------------------------------------------------------------------------

const ROW = { before: feet(beforeStrips), design: feet(wide), roundabout: feet(roundaboutSection.segments) }
const SAME = `The Arterial stays ${ROW.design} ft between the sidewalks' outer edges.`

const beforeText: Record<Show, string> = {
  main: 'Arrow 1: a driver from the west who wants north moves into the left bay in the median, waits at the signal, and turns left across the oncoming lanes. Arrow 2 is the same from the east, going south.',
  side: 'Arrow 3: a driver from the south who wants west waits at the signal, crosses the eastbound lanes and the median, then turns left into the westbound lanes. Arrow 4 is the same from the north, going east.',
  people: 'Arrow 5: a person walking waits for the walk signal, crosses two lanes, the median and the left bay, then two more lanes, while turning cars may cross the same crosswalk. Painted bike lanes end at the junction, so people biking share it with turning cars.',
}
const designText: Record<Show, string> = {
  main: 'Arrow 1: the same driver from the west now goes straight through, moves into a left bay, makes a U-turn at a signal in an opening 660 ft past the junction, comes back, and turns right to go north. Arrow 2 is the same from the east, going south.',
  side: 'Arrow 3: the same driver from the south now turns right, moves over to the left bay, makes a U-turn at a signal 660 ft east, and drives back west through the junction. Arrow 4 is the same from the north, going east.',
  people: 'Arrow 5: a person walking crosses a bike lane and two car lanes to the 60 ft median, then the other half, and no car turns left across them. Arrow 6: a person biking turns left in two steps, waiting at the corner between them. Bikes never use the U-turns.',
}
const circleText: Record<Show, string> = {
  main: 'Arrow 1: the same driver from the west yields, goes around to the right past two streets, and leaves going north. Arrow 2 is the same from the east, going south.',
  side: 'Arrow 3: the same driver from the south yields, goes around to the right past two streets, and leaves going west. Arrow 4 is the same from the north, going east.',
  people: `Arrow 5: a person walking uses a raised crosswalk over one lane, an ${S.splitter} ft island, then one more lane. Arrow 6: a person biking left rides a 7 ft one-way path around the outside and never enters the car lane. Drivers yield to both at every leg.`,
}

const link = (href: string, label: string) => ({ href, label })
const entries: ConfigEntry[] = SHOWS.flatMap((show): ConfigEntry[] => {
  const design = target(mut, { show })
  return [
    {
      id: 'before',
      when: { show },
      description: `A typical junction, not a real one. A 45 mph Arterial, two lanes each way with a ${MD} ft median, crosses a 30 mph Collector at a traffic signal, and drivers turn left at the junction itself. ${beforeText[show]} The Arterial has 11 ft lanes, ${BAY} ft left bays cut into the median, painted bike lanes and 6 ft sidewalks. It is ${ROW.before} ft between the sidewalks' outer edges.`,
      link: link('/patterns/arterials/default/', 'Default Arterial widths and their sources'),
      config: before(show),
      section: beforeSection,
    },
    {
      id: 'after',
      when: { show, fix: 'design' },
      description: `Only with written reasons why a roundabout won't work, on a road that is already wide and divided. No driver turns left at the junction any more, and signals run the junction and both U-turn openings. ${designText[show]} The painted bike lanes become 7 ft raised lanes behind corner islands, and corners get tighter. Nothing is widened. ${SAME}`,
      link: link('/patterns/intersections/median-u-turn/', 'Median U-Turn sizes and their sources'),
      config: design.config,
      section: design.section,
    },
    {
      id: 'after',
      when: { show, fix: 'roundabout' },
      description: `The first choice: a one-lane roundabout, with no signal. The Arterial's outer lane ends well before the circle, and starts again past it, and the ${MD} ft median narrows to an ${S.splitter} ft island. Those distances are shortened in the drawing. ${circleText[show]} The circle is ${S.diameter} ft across, and it takes some land at the corners. One lane is planned for up to about 25,000 vehicles a day through the junction. More lanes need written reasons and, on every leg, a raised crossing, flashing beacon and refuge island. ${SAME}`,
      link: link('/patterns/intersections/roundabout/', 'Roundabout sizes and their sources'),
      config: roundabout(show),
      section: roundaboutSection,
    },
  ]
})

const data: ViewerData = {
  id: 'RFT-INT-02',
  views: VIEWS,
  facets: [...mut.facets!, fixFacet('Median U-Turn')],
  configs: entries,
}

export default data
