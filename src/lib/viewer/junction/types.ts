// Data model for the top-down junction drawings (PatternViewerJunction.svelte).
// These comments are the manual for writing a data file.
//
// THE SHORT VERSION
//
//   config: {
//     kind: 'intersection',
//     form: 'legs',                 // 'legs' | 'circle' | 'layout'
//     main: collector,              // the street running left to right (W and E legs)
//     side: local,                  // the street running up and down (N and S legs)
//     names: { main: 'Collector, 30 mph', side: 'Local street, 20 mph' },
//     control: 'two-way-stop',
//     radius: 10,
//   }
//
// `main` and `side` are the StreetConfigs (or bare Segment lists) the street
// pages already draw: import them from src/lib/data/street-configs/, so the
// widths match. Everything else has a default; set only what a source or a
// decision says. North is up, lengths are feet, traffic keeps right.
//
// LEFT AND RIGHT ON A LEG
//
// Stand in the middle of the junction and look OUT along the leg. Its
// segments run from your left hand to your right hand:
//
//            segments[0] ........ segments[last]
//   E leg:   north side           south side
//   S leg:   east side            west side
//   W leg:   south side           north side
//   N leg:   west side            east side
//
// 'inbound' lanes come toward the junction and sit on the left; 'outbound'
// lanes leave it, on the right. That is how every street config is already
// written, so one list works on every leg.
//
// A street passes straight through, so its two legs mirror each other. You
// don't do that by hand: `main` is read as the E leg and flipped for W;
// `side` is read as the N leg and flipped for S (order reversed, directions
// swapped, ids kept). An uneven street (parking on the north side only)
// therefore stays on its own side. In other words `main` lists the strips
// from north to south and `side` from west to east. A leg's own `segments`
// are never flipped: write those looking out from the middle.
//
// The two legs of a street line up on their center line: the middle of
// whatever lies between the last inbound and the first outbound travel lane
// (a median, a left-turn lane). `shift` moves a leg sideways if needed.
//
// WHERE THINGS ARE MEASURED FROM
//
// Distances along a leg (`at`, `until`, `length`) are from the middle of the
// junction. `setback`s are from the crossed street's curb line.
//
// INTERCHANGES of a freeway and a street are layouts (form: 'layout'): the
// freeway and the low ends of its ramps are roads with `level: 'under'`, and
// the street's bridge is a road with `bridge`.
//   - Teardrops, roundabouts, a tight diamond: a piece at each ramp end
//     (src/lib/data/street-configs/int-gsi-10.ts).
//   - Diverging diamond: no pieces. Each direction of the street is a one-way
//     road of its own; the two cross twice at the same level, and every
//     approach to a crossover gets `stops: [{ control: 'signal' }]`. Ramps are
//     roads that end on the lane they join. Give the two crossing roads only
//     lanes near the crossovers: planting would lie over the other road.
//   - Single point: two one-way roads on the bridge, four left-turn roads
//     ('level', `plain`) that curve through the one middle, and a signal stop
//     on each approach.
//   - A partial cloverleaf has loops too big for lane detail: draw it on a
//     network map (parclo() in network/interchange.ts). The same goes for any
//     interchange between two freeways.
//
// "WHAT CHANGED" compares the parts the renderer really drew, by id
// ('crosswalk:E', 'corner:SE', 'strip:W:ln-l'). Keep segment ids the same in
// every version. Parts of your own (islands, roads, moves) need ids that stay
// the same too.

import type { Segment, StreetConfig, StripUser } from '../types'

/** The legs, by compass point. Normally N, E, S, W; a leg can lean with `bearing`. */
export type LegId = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW'
/** The corners between N, E, S and W legs. Between other legs, the two ids clockwise: 'N-NE'. */
export type CornerId = 'NE' | 'SE' | 'SW' | 'NW' | (string & {})
/** Feet, x to the east (right), y to the south (down), from the middle of the drawing. */
export type Point = [number, number]
export type Street = StreetConfig | Segment[]

/**
 * Who gives way, and to what:
 *  'none'          no signs or lines at all
 *  'two-way-stop'  the N and S legs stop (set `control` on a leg to change which)
 *  'yield'         the N and S legs yield
 *  'all-way-stop'  every leg stops
 *  'signal'        every leg has a stop line and a signal
 */
export type Control = 'none' | 'two-way-stop' | 'yield' | 'all-way-stop' | 'signal'

export interface Crosswalk {
  /** Feet wide, along the leg (default 10). */
  width?: number
  /** From the crossed street's curb line (or a roundabout's edge) to the crosswalk's near edge. Default: in line with the sidewalk; just outside the bike crossing if there is one; 20 at a roundabout. */
  setback?: number
  /** 'bars' (high-visibility, default), 'lines' (two lines), or 'none': people cross here but nothing is painted. */
  marking?: 'bars' | 'lines' | 'none'
  /** Lifted to sidewalk height, with ramps for drivers. */
  raised?: boolean
  /** Yellow warning strips at each curb (default true). */
  warnings?: boolean
  /** A flashing beacon or a hybrid beacon at the crosswalk. */
  beacon?: 'rrfb' | 'phb'
}

/** Strips that change width close to the junction: a turn lane opening, parking ending, a median narrowing. */
export interface Near {
  /** New widths by segment id. 0 closes a strip; give a strip that exists only here `width: 0` in the street's list. */
  widths: Record<string, number>
  /** Feet from the middle of the junction where the change starts to fade. Default: 12 past the crosswalk. */
  until?: number
  /** Feet over which it fades back to the street's own widths (default 12). */
  taper?: number
}

export type LaneArrow = 'through' | 'left' | 'right' | 'left-through' | 'through-right' | 'left-right' | 'all' | 'none'

export interface Leg {
  /** This leg's own strips, listed looking out from the middle. Omit to use `main` or `side`. */
  segments?: Segment[]
  name?: string
  /** Degrees clockwise from north, for a leg that leans (E is 90). */
  bearing?: number
  /** Moves the leg sideways, ft, to your right looking out. */
  shift?: number
  /** Ends the leg this far from the middle (layouts; otherwise it runs to the edge of the drawing). */
  length?: number
  near?: Near | Near[]
  /** false: no crossing here. Values left out come from the junction's `crosswalk`. */
  crosswalk?: Crosswalk | false
  /** Overrides what the junction's `control` gives this leg. 'none' lets it run through. */
  control?: 'stop' | 'yield' | 'signal' | 'none'
  /** From the crosswalk back to the stop line, ft (default 4). false: none. */
  stopLine?: number | false
  /** Parking lanes end in planted curb extensions at the junction. */
  curbExtension?: boolean
  /** Parked cars stay this far from the crosswalk, ft (default 20). */
  parkingClear?: number
  /**
   * A refuge island this wide (across the leg) at the crosswalk. The room comes from parking, then planting; whatever is
   * missing widens the leg. A leg whose median is 6 ft or wider has a refuge without this.
   */
  refuge?: number
  /** The main street's sidewalk and bike lane carry straight on across this leg at their own height; drivers climb over. */
  continuous?: boolean
  /**
   * With `continuous`: this leg is a shop's driveway, not a street. Its lot is level with the sidewalk, so the only ramp
   * is in the planting strip; behind the sidewalk come a parking lot and the shop. No yield teeth or warning strips.
   * `clear` is how far trees and posts stop short of the opening on each side, ft.
   */
  driveway?: { clear?: { trees?: number, posts?: number } }
  /** Lanes that change paint for turning, by segment id. Turn lanes default to 'left' beside the center line and 'right' by the curb. */
  arrows?: Record<string, LaneArrow>
  /** A bike box this deep between the stop line and the crosswalk, ft. */
  bikeBox?: number
  /** A one-way U-turn opening through the median, for drivers who left the junction along this leg. */
  uturn?: {
    /** Where it is drawn, ft from the middle. */
    at: number
    /** Ft along the road (default 30). */
    width?: number
    /** Paved bulb on the far side for long vehicles: its depth, ft. */
    loon?: number
    control?: 'signal' | 'yield' | 'stop' | 'none'
  }
  /** Leaves out a stretch: a zigzag across the leg at `at`, with the real distance written on it. */
  break?: { at: number, distance: number, text?: string }
}

/** The Dutch-style corner: an island between turning cars and a bike crossing set back beside the crosswalk. Needs bike lanes in the streets. */
export interface Protected {
  /** From the car lane to the bike crossing, ft (default 14). */
  setback?: number
  /** Ft of low, mountable paving wrapped round the inside of each island for long trucks (default none). */
  apron?: number
}

/** Things any junction can add. */
interface Common {
  kind: 'intersection'
  main?: Street
  side?: Street
  names?: { main?: string, side?: string }
  /** Per leg: settings, or false for no leg there (a T). Missing legs of the four use the defaults. */
  legs?: Partial<Record<LegId, Leg | false>>
  /** Defaults for every leg's crosswalk; false: none anywhere. */
  crosswalk?: Crosswalk | false
  /** What stands behind the sidewalks. Default 'lawn'. Per corner if they differ. */
  ground?: Ground | Partial<Record<CornerId, Ground>>
  /** Green: a dashed green crossing (default). 'red': solid red (Dutch). 'dots': dotted white lines only. 'none'. */
  bikeCrossing?: 'green' | 'red' | 'dots' | 'none'
  /** No curbs: every edge is a plain line (rural roads, highways). */
  curbless?: boolean
  roads?: Road[]
  islands?: Island[]
  moves?: Move[]
  /** People and vehicles. 'auto' (default) places a sparse, lawful scene; 'none' leaves the street empty. `add` puts more in, either way. */
  cast?: 'auto' | 'none'
  add?: Actor[]
  /** Your own labels, or changes to the drawing's: part id to text, or false to hide it. Ids are listed at PART IDS below. */
  labels?: Record<string, string | false>
  notes?: Note[]
  /**
   * "What changed" in your own words, for a drawing laid out so differently from the version before it that comparing part
   * by part says little. Replaces the whole list. `marks` are PART IDS to highlight. No lengths in the text: readers may pick meters.
   */
  changes?: { kind: 'added' | 'removed' | 'changed', text: string, marks?: string[] }[]
  /** Half the width and height shown on a wide screen, ft. Default: worked out from the streets. */
  view?: [number, number]
  /** The same for a phone, nearer square. Default: worked out from `view`. */
  phoneView?: [number, number]
}

export type Ground = 'lawn' | 'buildings' | 'field' | 'paved'

/** Kind 1: streets meeting at corners. */
export interface LegsJunction extends Common {
  form: 'legs'
  /** Default 'none'. */
  control?: Control
  /** Curb radius at the corners, ft (default 15). */
  radius?: number | Partial<Record<CornerId, number>>
  /** Protected corners, all of them. Use with `control: 'signal'`. */
  protected?: true | Protected
  /** The whole junction lifted to sidewalk height, with a ramp on every leg. */
  raised?: true | { surface?: 'brick' | 'brick-red' | 'asphalt' | 'concrete' }
  /** A planted circle in the middle of an ordinary corner (a neighborhood traffic circle): its diameter. */
  trafficCircle?: number
  /** Two legs' medians run on through the middle, closing it to the cross street. */
  medianThrough?: 'main' | 'side'
}

/** Kind 2: a roundabout. */
export interface CircleJunction extends Common {
  form: 'circle'
  /**
   * 'one-lane', 'two-lane'; 'mini': a center island drivers can roll over;
   * 'turbo': spiral lanes kept apart by dividers (E-W is the bigger road);
   * 'teardrop': no way round the end that faces `point`: the island runs on
   * into that leg's median and closes it, so the leg needs a median segment.
   */
  type: 'one-lane' | 'two-lane' | 'mini' | 'turbo' | 'teardrop'
  /** Outside edge to outside edge, ft (one-lane 120, two-lane 160, mini 80). A turbo is sized by `turbo` instead. */
  diameter?: number
  /** Width of the roadway round the island, ft (16; two-lane 30; mini 15). */
  circulating?: number
  /** Truck apron width, ft (12; mini 0, since the whole island is one). */
  apron?: number
  /** Splitter island width at the crosswalk, ft (8; mini 4). */
  splitter?: number
  /** How far out the splitter islands reach from the circle's edge, ft (60; mini 25). */
  splitterLength?: number
  /** Curb radius where drivers enter and leave, ft (65 and 90; mini 25 and 30). */
  entryRadius?: number
  exitRadius?: number
  /**
   * The bikes' way round. Default: a one-way path outside the circle when the streets have bike lanes. `setback` is from the
   * circle's edge to the path (16). `yields`: who gives way where it crosses a leg ('drivers', default, or 'riders'; the teeth point at them).
   */
  bikePath?: false | { setback?: number, width?: number, yields?: 'drivers' | 'riders' }
  /** Bike lanes of these streets pass under the whole roundabout; the road is raised, the path level. */
  underpass?: 'main' | 'side' | 'both'
  /** Turbo sizes, ft: center island radius with its apron (50), inner lane (17), divider (1), outer lane (16). */
  turbo?: { island?: number, inner?: number, divider?: number, outer?: number, flat?: boolean }
  /** Teardrop: the leg its point faces. */
  point?: LegId
}

/**
 * Kind 3: drawings too big for one junction. `pieces` are junctions of the
 * first two kinds set down at a point; give each leg that should stop short a
 * `length`. `roads` (below) join them up: start or end a road at a leg with
 * 'pieceId.E'. Set `view`.
 */
export interface LayoutJunction extends Common {
  form: 'layout'
  pieces?: ({ id: string, at: Point } & (Omit<LegsJunction, 'kind'> | Omit<CircleJunction, 'kind'>))[]
  view: [number, number]
}

export type IntersectionConfig = LegsJunction | CircleJunction | LayoutJunction

/**
 * A road, ramp, path or railway drawn along points. Its strips are listed as
 * you'd see them travelling from the first point to the last, left to right;
 * 'outbound' lanes go that way. A ramp that ends at a leg is listed the other
 * way round on that leg (which looks out): use flip(list) from ./strand.
 */
export interface Road {
  id: string
  /** Corners of the line: [x, y] or [x, y, bend radius]. The first and last may name a leg's end: 'west.N'. */
  points: ([number, number] | [number, number, number] | string)[]
  segments: Street
  /** Default 'level': joins the roads it meets. 'over': on top of them (a crossover lane, a bridge). 'under': below (an underpass, a highway). */
  level?: 'under' | 'level' | 'over'
  /** Railings along both sides and a shadow: this road is a bridge between these two distances along it. */
  bridge?: [number, number]
  /** Widths that change along the road: from and to in ft along it. */
  widths?: { from: number, to: number, taper?: number, widths: Record<string, number> }[]
  curbless?: boolean
  /** No painted arrows. */
  plain?: boolean
  /** Signals, stop or yield lines and crosswalks along it, where it crosses or joins another road without a junction piece. */
  stops?: RoadStop[]
  label?: string
  break?: { at: number, distance: number, text?: string }
}

/**
 * What drivers meet partway along a road. The line lies across the lanes of
 * one direction, with its signal or sign on their right; the crosswalk, if
 * any, lies just past the line.
 */
export interface RoadStop {
  /** Unique on its road. */
  id: string
  /** Where the line is, ft along the road. Below 0 counts back from the road's end. */
  at: number
  control: 'signal' | 'stop' | 'yield' | 'none'
  /** Whose line it is: lanes running with the road's points ('outbound', default) or against them. */
  lanes?: 'outbound' | 'inbound'
  /** Across every lane of the road, curb to curb, less a median 6 ft or wider. */
  crosswalk?: {
    width?: number
    marking?: 'bars' | 'lines'
    raised?: boolean
    /** A green bike crossing this wide beside it, for a bike path that runs along the sidewalk: drivers meet it 'before' the crosswalk or 'after' it. */
    bikes?: { width: number, side: 'before' | 'after' }
  }
}

/** A raised island of any shape, its corners rounded. */
export interface Island {
  id: string
  points: Point[]
  /** Corner rounding, ft (default 2). */
  radius?: number
  fill?: 'planted' | 'paved' | 'apron' | 'asphalt'
  label?: string
}

/**
 * A numbered arrow following a rerouted trip. A point is [x, y], [x, y, bend
 * radius], or a lane: 'W.in' (where drivers wait on the W leg), 'N.out' (where
 * they leave by the N leg), 'W.in@140' (that lane 140 ft out). The line keeps
 * to a named lane right up to the junction. With more than one travel lane that
 * way, 'W.in' is the one nearest the center; 'W.in.2' is the next one out, and
 * 'W.in.2@140' works too. Turn pockets aren't counted: use [x, y]. In a layout, put
 * the piece first: 'west.N.out'. Round a roundabout, 'ring@225' is the
 * circulating lane at that bearing (drivers go 270, 225, 180, 135...): give
 * one about every 45 degrees.
 */
export interface Move {
  id: string
  points: ([number, number] | [number, number, number] | string)[]
  label: string
  /** Default: its place in the list. */
  n?: number
}

/** Someone placed by hand. `heading` in degrees clockwise from north. */
export interface Actor {
  who: StripUser
  at: Point | string
  heading?: number
}

/** A label pointing at a spot. */
export interface Note {
  id: string
  at: Point
  text: string
}

// PART IDS (for `labels`, and what "What changed" compares). X is a leg, C a corner.
//   leg:X  strip:X:<segment id>  crosswalk:X  refuge:X  control:X  stopline:X  bikebox:X  uturn:X
//   extension:X  continuous:X  driveway:X  lot:X  shop:X  corner:C  island:C  apron:C  bikecrossing:X
//   stop:<road>.<stop id>  roadwalk:<road>.<stop id>
//   raised  trafficcircle  circle  center  truckapron  tail:X  splitter:X  bikepath  dividers  underpass
//   and your own roads, islands, moves and notes by their id.
// In a layout, a piece's parts start with its id: 'west.crosswalk:N'.
