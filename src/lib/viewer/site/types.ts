// Data model for the "Top down" drawings of places beside or on a street
// (PatternViewerSite.svelte): a parking lot, a bus station, a bike corral, a
// parklet. These comments are the manual.
//
//   site: {
//     kind: 'site',
//     size: [240, 180],
//     streets: [{ id: 'st', along: 'x', at: 140, segments: [...] }],
//     areas: [
//       { id: 'shop', type: 'building', box: [40, 60, 80, 60], label: 'Shops' },
//       { id: 'lot', type: 'paving', box: [20, 0, 200, 60] },
//     ],
//     rows: [{ id: 'cars', type: 'parking', at: [30, 0], count: 18, facing: 'down', label: 'Parking' }],
//     things: [{ id: 'tr', type: 'tree', at: [[30, 20], [57, 20]] }],
//     routes: [{ id: 'walk', by: 'walk', line: [[80, 140], [80, 120]], label: 'Sidewalk to the shop door' }],
//   }
//
// EVERYTHING IS IN FEET, from the drawing's top-left corner: x to the right,
// y down. Everything is to scale; nothing is stretched.
//
// WHICH WAY IT RUNS. On a phone a site much wider than it is tall is turned a
// quarter so it stays big enough to read. So never write "left", "above" or
// "to the right" in a description: say "between the shop and the street".
//
// SIZE. Keep a site under about 420 ft on its long side and 260 on the short
// one. Small things (a corral, a parklet) want 60 to 90 ft: draw the piece of
// street they sit on, not the whole street.
//
// WHAT GETS A NAME. Give a `label` only to what matters: about 8 on a drawing.
// Things that share a label are named once. `label` omitted: nothing written,
// and it is left out of "What changed".
//
// "WHAT CHANGED" compares everything with a label by `id`, so keep ids the
// same in every version: added, removed, a new size, a new count, or moved
// (`moved` words it). Aim for 8 numbers at most.
//
// MISTAKES (outside the drawing, unknown ids, two buildings on top of each
// other, a parking row over a building, a tree on a driving aisle) are printed
// to the console; checkSite(config) lists them.

import type { FeatureType, LaneVehicle, Segment, StripUser, Surface } from '../types'

export type P = [number, number]
/** x, y, width, height. */
export type Box = [number, number, number, number]
export type Facing = 'up' | 'down' | 'left' | 'right'

interface Named {
  id: string
  /** Written on the drawing and used in "What changed". */
  label?: string
  /** 1 is kept longest where space is short (default 2). */
  rank?: 1 | 2 | 3
  /** How "What changed" words a move: 'now behind the building'. Without it, a move is not reported. */
  moved?: string
}

/** A street, or a piece of one, painted by the same code as the junction drawings, with its people, trees and vehicles. */
export interface SiteStreet {
  id: string
  /** Runs the whole width ('x') or height ('y') of the drawing, unless `from`/`to` stop it short. */
  along: 'x' | 'y'
  /** y (or x) of its first strip's outer edge. */
  at: number
  from?: number
  to?: number
  /**
   * Strips in order of increasing y (or x). 'outbound' travels toward increasing x (or y). Take widths from the
   * street pages' own data. Those lists are written for a street that runs left to right: for `along: 'y'` pass them
   * through upDown() (site/plan.ts), or people would drive on the left. A strip with a `label` is named on the
   * drawing (rank 3) and counts for "What changed": drop the labels you don't want.
   * Parked cars, trees and people keep clear of whatever the site puts in the street.
   */
  segments: Segment[]
  curbless?: boolean
  /**
   * Only these kinds are drawn; `at` is the middle, measured in the site's own feet. A driveway needs `side`: 'left'
   * is the strips listed first. It reaches from the curb to the street's outer edge, under the sidewalk, which runs
   * flat across it: start the lot's `paving` at that edge. `length` defaults to 10 ft, a driveway's to 20.
   */
  features?: { id: string, type: Extract<FeatureType, 'crosswalk' | 'raised-crosswalk' | 'driveway'>, at: number, length?: number, side?: 'left' | 'right', label?: string }[]
  /** Written along it. */
  name?: string
  /** 'none' leaves it without people and vehicles. */
  cast?: 'auto' | 'none'
}

export type AreaType =
  /** A roof seen from above, with a parapet line. Its label is written on it. `doors` are marked on its edge. */
  | 'building'
  /** A roof you can see under (a canopy, a shelter roof, a covered walk): see-through, what stands below still shows. */
  | 'canopy'
  /** Drivable asphalt: a lot's aisles, a bus roadway. Paving and grass lie UNDER streets and everything else, so stop them at the street's edge; for an island in a lot use 'planting' or 'walk'. */
  | 'paving'
  /** Raised walking surface: walkways, waiting areas, station platforms (`warning` puts a detectable strip along the named edges). */
  | 'walk'
  /** Open paved public space. */
  | 'plaza'
  | 'planting'
  | 'grass'
  /** A parklet's deck: boards, with an edge railing on every side but `open`. */
  | 'deck'
  /** Railroad track(s), running along the box's long side. */
  | 'track'
  /** A fenced or walled room seen with its roof off: a bike cage, a bike station. Walls on every edge, gaps at `doors`. Don't put one inside a 'building': the roof would cover it. */
  | 'room'
  /** Paint on the ground only: hatching, a no-parking corner, a marked dockless bike area. */
  | 'marked'

export interface SiteArea extends Named {
  type: AreaType
  box?: Box
  /** For anything that is not a rectangle (give this or `box`). */
  points?: P[]
  /** Rounds the corners, ft. */
  radius?: number
  surface?: Surface
  /** On the edge. A building's are 6 ft wide unless you say, a room's 4. A door's `label` gets its own line. */
  doors?: { at: P, width?: number, label?: string }[]
  /** Decks: sides with no railing. */
  open?: Facing[]
  /** Edges with a 2 ft detectable strip just inside them. */
  warning?: Facing[]
  /** Track: how many (default 1). */
  tracks?: number
  /** A second line under the label: a floor's use, a size. */
  sub?: string
}

/**
 * A run of the same thing at a regular spacing, starting at `at` (the outer
 * corner of the first one nearest the drawing's origin).
 *   parking   spaces with painted lines. `facing` is the way a parked car's nose points.
 *   accessible   the same, with the symbol and a hatched access aisle after each space.
 *   rack      upside-down U racks with bikes on them, square to `facing` (the way the bikes point).
 *   dock      bike-share docks with bikes, `facing` the dock.
 *   two-tier  two-level bike racks seen from above.
 *   locker    bike lockers.
 *             `facing` is the way the bikes point, so the doors are on the other side.
 *   sawtooth  angled bus bays along a curb. `facing` is the side the platform is on. Buses always have it on their
 *             right, where their doors are, and pull out forward: facing 'up' they run left, 'down' right, 'left' down,
 *             'right' up. The row covers its depth plus the 6 ft indent (16 ft in all) and draws its own asphalt and
 *             the teeth of platform: put the platform's 'walk' right behind it and the bus roadway in front.
 * Parking lies on the lot's own paving, or brings its own where there is none.
 */
export interface SiteRow extends Named {
  type: 'parking' | 'accessible' | 'rack' | 'dock' | 'two-tier' | 'locker' | 'sawtooth'
  at: P
  facing: Facing
  count: number
  /** Width of one along the run, and its depth, ft. Defaults: parking 9 by 18; accessible 8 by 18 with a 5 ft aisle; rack 4 by 6; dock 2.5 by 6; two-tier 1.5 by 6.5; locker 3 by 6.5; sawtooth 70 by 10 (plus a 6 ft indent). */
  pitch?: number
  depth?: number
  aisle?: number
  /** Racks and docks: how many degrees the bikes lean from square, clockwise. The default depth shrinks to match. */
  angle?: number
  /**
   * Which ones are taken, 0 to 1 (default 0.7), or the exact list, counted from 0. Racks count bikes, two to a rack.
   * Accessible spaces default to 0.4, with at least one left empty so its symbol shows; buses to 1.
   */
  full?: number | number[]
  /** What "What changed" counts: 'spaces', 'bikes', 'bays' (default by type). A rack holds two bikes. */
  counts?: string
}

export interface SiteThing extends Named {
  type:
    | 'tree' | 'shrub' | 'planter' | 'bench' | 'table' | 'street-light' | 'sign' | 'fountain'
    | 'bollard' | 'flex-post' | 'wheel-stop' | 'barrier-block'
    | 'kiosk' | 'shelter' | 'hydrant' | 'bin'
    | 'speed-hump' | 'arrow'
  /** One spot or several. */
  at: P | P[]
  /** Which way it faces (a bench, a shelter's open side, a painted arrow, a light's arm, the traffic a wheel stop, barrier block or hump lies across). Default 'down'. */
  facing?: Facing
  /** Degrees clockwise on top of `facing`, for a wheel stop or block at an angle. */
  turn?: number
  /** Trees: crown diameter, ft (default 24); shrubs 4. Wheel stops and barrier blocks: length (default 6). Shelters: length along the curb (default 11). Planters: side (3). Fountains: diameter (2.5, a drinking fountain). Speed humps: width across the lane (24). */
  size?: number
  /** Trees: a pale crown, so the parked cars it shades still show. For lots with a lot of shade. */
  seeThrough?: boolean
  /** Shelters: depth (default 5). */
  depth?: number
}

/** Someone or something at a chosen spot, on top of the people the streets and rows bring. */
export interface SiteFigure {
  who: StripUser | LaneVehicle
  at: P
  /** Degrees clockwise from facing down the drawing (toward increasing y). */
  turn?: number
  /** Sitting, for a walker at a table or bench (tables bring some people of their own). */
  seated?: boolean
}

/** A numbered line with an arrowhead: how someone gets from one place to another. Three at most. Only a `measure`d length counts for "What changed". */
export interface SiteRoute {
  id: string
  by: 'walk' | 'bike' | 'bus' | 'car'
  line: P[]
  /** Said beside its number: 'Sidewalk to the shop door'. */
  label: string
  /** Write the measured length after the label, to the nearest 10 ft past 100 ft (walking routes with a target). */
  measure?: boolean
}

/** A measured distance with end ticks, worked out from the two points, never typed. Shows with the Dimensions button. One with a `label` counts for "What changed" when its length differs. */
export interface SiteSpan {
  id: string
  from: P
  to: P
  label?: string
  /** 1 is kept on a phone too (default 2). */
  rank?: 1 | 2
}

export interface SiteConfig {
  kind: 'site'
  size: P
  /** What lies under everything else (default 'grass'). */
  ground?: 'grass' | 'paving' | 'walk'
  streets?: SiteStreet[]
  /** Drawn in this order within their own kind. */
  areas?: SiteArea[]
  rows?: SiteRow[]
  things?: SiteThing[]
  figures?: SiteFigure[]
  routes?: SiteRoute[]
  spans?: SiteSpan[]
}
