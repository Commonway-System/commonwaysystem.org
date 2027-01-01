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
// A CORNER, A RAMP, AN ISLAND (added for the Elements). A drawing of one corner
// is `ground: 'paving'`, two `streets` made of roadway strips only that stop
// where the intersection begins (`from`/`to`), one `corners` entry that lays
// the raised land, sidewalks and planting between them, and `ramps` on its
// curbs. Midblock, use an ordinary street with its own sidewalks, a 'walk' area
// with `points` for a curb extension, and ramps on the same curbs.
//
// PAINT, POSTS AND LIGHT (added for the other Elements). 'bike-box', 'turn-box'
// and 'conflict' areas are paint: cars and people still go over them. In a
// street seen from above, use the street's own strips for what they already do
// (`marking: 'sharrow'`, `line: 'dashed'` on a bike lane for advisory lanes)
// and the 'sharrow' thing where the spots matter. A row of posts is one
// `filters` entry, which works out the clear gaps. A barrier that turns cars
// (a diverter) is a 'planting' area with `points`; a cut for bikes is two of them.
//
// STATIONS, WATER, CABLES, CURBSIDE, WORK ZONES (the transit kit). Everything
// marked [kit] needs one more line in the config:
//   import { transitTop } from '$lib/viewer/site/transit'
//   site: { kind: 'site', kit: transitTop, size: [...], ... }
// It is a separate file so that only pages using it load it; checkSite says
// when it is missing. What to build from what:
//   a station    'walk' for the platform, 'track' for each track, a 'train'
//                thing, 'screen-doors' along the edge, 'stairs', 'escalator' and
//                'elevator' areas on the platform, a 'canopy' over it. Track
//                centers 5.3 ft from the platform's edge for a 10 ft wide train.
//   a dock       'water' over the whole harbor, then a pier ('walk'), a
//                'gangway' down to a floating landing ('deck', `open` where
//                people board), and a 'ferry' beside it. Piles are 'bollard's.
//   a gondola    one `cables` entry, with a 'canopy' (not a 'building', which
//                would lie under the rope) at each end for its stations.
//   deliveries   a loading zone is 'marked' with a label; 'van', 'box-truck' and
//                'cargo-bike' things stand in it. A scooter corral is 'marked'
//                with a row of type 'scooter' on it.
//   a work zone  a 'work-area', a 'detour' area for the walkway, 'barricade's across each end,
//                'cone's in a line, 'fence's. A covered walkway is 'walk' (or
//                'detour') with a 'canopy' over it.
//   land bridge  an 'overpass' area across the street, `open` at the ends where
//                it meets the land, with trees, shrubs, 'deer' and 'fence's.
//
// UP CLOSE. A drawing 10 to 45 ft across (an entry's `close`, view kind
// 'site-close') shows warning strips' domes at true size and gets a short
// scale bar. Write its small measurements with `inches: true`.
//
// MISTAKES (outside the drawing, unknown ids, two buildings on top of each
// other, a parking row over a building, a tree on a driving aisle) are printed
// to the console; checkSite(config) lists them.

import type { Stock } from '../cutaway/types'
import type { SiteKit } from './kit'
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

/**
 * How a crosswalk is painted, ft. 'bars' run the way cars do: `bar` wide with `gap` between, evenly from curb to curb
 * (default: bars 2 ft wide, about 4 ft from middle to middle). `clear` puts them instead on each lane's middle and each
 * lane line, out of the tire tracks. 'lines' are two lines across the street, `bar` wide (default 1).
 */
export interface CrosswalkMarking { style: 'bars' | 'lines', bar?: number, gap?: number, clear?: boolean }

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
   * `marking` says how a crosswalk is painted. `warningDepth` (2, or 3 for 36 in) adds warning strips at its ends; leave it
   * out where `ramps` bring their own. `bikes` adds a green bike crossing this wide beside the crosswalk, on the
   * drawing's right or lower side, on the same table if it is raised. `inset` stops the paint that far from both curbs, for curb extensions.
   */
  features?: { id: string, type: Extract<FeatureType, 'crosswalk' | 'raised-crosswalk' | 'driveway'>, at: number, length?: number, side?: 'left' | 'right', label?: string, marking?: CrosswalkMarking, warningDepth?: number, inset?: number, bikes?: number }[]
  /** Shows where tires run in each travel lane, as two worn bands: for a crosswalk whose bars keep clear of them. A string is written as their label. */
  tireTracks?: boolean | string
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
  /** A low, sloped paving that only large trucks drive over. `corners` draws a corner's own; use this for any other. */
  | 'apron'
  /** A raised island in the roadway with rounded ends. `cut` opens a street-level path through it, with a warning strip at both ends (`warningDepth`, default 2). `surface` 'grass' plants it. */
  | 'island'
  /** A milled rumble strip along the box's long side; `kind` and `gaps`. */
  | 'rumble'
  /** Paint on the ground only: hatching, a no-parking corner, a marked dockless bike area. */
  | 'marked'
  /** A green box with a white edge and the bike symbol, where riders wait ahead of cars. `facing` is the way they ride. Leave the stop line to `marked` or to its own edge. */
  | 'bike-box'
  /** A two-stage turn box: green, white edge, the bike symbol and an arrow. `facing` is the way riders come in, `turn` the way they leave. Keep it out of crosswalks and of the cars' way. */
  | 'turn-box'
  /** A bike lane's marking across a driveway or side street, along the box's long side: green dashes between dotted white lines, with the bike symbol. `color: 'red'` is the Dutch kind, red without gaps. `facing` turns the symbol; without it there is none. */
  | 'conflict'
  /** [kit] Open water, under everything else, streets included (a bridge). Lay it first and put piers, decks and land on it. Its edge is drawn as a bank where it ends inside the drawing. */
  | 'water'
  /** [kit] A sloped bridge down to a floating landing, with rails on both long sides. Needs a box and `facing`, the way it goes DOWN. `drop`, ft, works out its slope and writes it after the label. */
  | 'gangway'
  /** [kit] Steps, or a moving stairway. Needs a box and `facing`: the arrow points UP on stairs, and the way it runs on an escalator (say which in its label). Two escalators are two areas. */
  | 'stairs' | 'escalator'
  /** [kit] An elevator car in its shaft, marked with a cross. Needs a box (about 8 by 8) and `facing`, its door's side. */
  | 'elevator'
  /** [kit] A temporary walkway on the roadway or beside a work zone, with dashed edges along its long sides. Needs a box. */
  | 'detour'
  /** [kit] Ground closed for construction: striped, with a solid edge. */
  | 'work-area'
  /** [kit] A bridge planted over a road, for animals or a park: hides the cars under it, and carries the trees, shrubs, people and things you put on it. A wall along every edge but `open`. `surface` paves it. */
  | 'overpass'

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
  /** Decks: sides with no railing. Overpasses: ends that meet the land. */
  open?: Facing[]
  /** Edges with a 2 ft detectable strip just inside them. */
  warning?: Facing[]
  /** How deep `warning` strips and an island's are, ft (default 2). 0 on an island leaves them out. */
  warningDepth?: number
  /** Island: where the path through it runs, from and to, in the drawing's feet along its long side. */
  cut?: [number, number]
  /** Bike box, turn box, conflict marking: which way riders head. Kit areas: see each one. */
  facing?: Facing
  /** Gangway: how far down it goes, ft, at the tide or water level you draw. */
  drop?: number
  /** Turn box: which way they leave (default 'left'). */
  turn?: 'left' | 'right'
  /** Conflict marking (default 'green'). */
  color?: 'green' | 'red'
  /** Rumble strip: separate grooves (default), or one smooth wave. */
  kind?: 'standard' | 'wavy'
  /** Rumble strip: this many ft of strip, then this many ft of gap for people biking to cross it. */
  gaps?: [number, number]
  /** Marked: one solid white bar instead of an outline with stripes. For stop lines. */
  solid?: boolean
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
 *   scooter   [kit] kick scooters, 2 by 4 ft each, nose toward `facing`. Draw the corral itself as a 'marked' area.
 *   sawtooth  angled bus bays along a curb. `facing` is the side the platform is on. Buses always have it on their
 *             right, where their doors are, and pull out forward: facing 'up' they run left, 'down' right, 'left' down,
 *             'right' up. The row covers its depth plus the 6 ft indent (16 ft in all) and draws its own asphalt and
 *             the teeth of platform: put the platform's 'walk' right behind it and the bus roadway in front.
 * Parking lies on the lot's own paving, or brings its own where there is none.
 */
export interface SiteRow extends Named {
  type: 'parking' | 'accessible' | 'rack' | 'dock' | 'two-tier' | 'locker' | 'sawtooth' | 'scooter'
  at: P
  facing: Facing
  count: number
  /** Width of one along the run, and its depth, ft. Defaults: parking 9 by 18; accessible 8 by 18 with a 5 ft aisle; rack 4 by 6; dock 2.5 by 6; two-tier 1.5 by 6.5; locker 3 by 6.5; scooter 2 by 4; sawtooth 70 by 10 (plus a 6 ft indent). */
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
    /** A hump, a flat-topped table, or one cushion of a row (give every cushion's spot in `at`). `size` across the lane, `depth` along the street. */
    | 'speed-hump' | 'speed-table' | 'speed-cushion' | 'arrow'
    /** Painted for people biking, `facing` the way they ride: the shared-lane marking, and the bike symbol with its arrow. */
    | 'sharrow' | 'bike-symbol'
    /** Laid flat and drawn larger than life, so they read from above. `at` is the post. */
    | 'signal' | 'beacon' | 'stop-sign' | 'yield-sign'
    /** Seen from above, lying along `facing`: a steel guardrail, and a crash cushion with its nose toward `facing`. `size` is the length (30, 20). A concrete barrier is a long 'barrier-block'. */
    | 'guardrail' | 'cushion'
    /** [kit] `facing` is its front. `stock` and `cars` set its length: metro cars are 75 ft, intercity and high-speed 85, a locomotive 70, freight cars 55 to 70, with 2.5 ft between. Draw a locomotive and its cars as two things. Runs off the drawing's edge if it is longer. */
    | 'train'
    /** [kit] `facing` is the bow. `size` is the length and `depth` the width: a walk-on ferry 70 by 22 ft, a car ferry with cars on deck 200 by 60, a barge with railcars 180 by 42. Lies under piers and gangways. */
    | 'ferry' | 'car-ferry' | 'barge'
    /** [kit] Platform screen doors: a glass wall `size` ft long (75) on the platform's edge, `facing` the track. Every third 5 ft pane is a pair of doors. */
    | 'screen-doors'
    /** [kit] `facing` is its front: the side with the cord, or the locker doors (`size` long, 8 ft). */
    | 'ev-charger' | 'parcel-locker'
    /** [kit] `facing` is the front of a parked cargo bike (8.5 ft), a van (7 by 20 ft) or a box truck (8 by 24 ft). */
    | 'cargo-bike' | 'van' | 'box-truck'
    /** [kit] Temporary: a cone, and a striped barrier `size` ft long (6) across the way people come at it (`facing`). */
    | 'cone' | 'barricade'
    /** [kit] `size` ft long (30), lying along `facing`. */
    | 'fence'
    /** [kit] A deer, head toward `facing`. */
    | 'deer'
  /** One spot or several. */
  at: P | P[]
  /** Which way it faces (a bench, a shelter's open side, a painted arrow, a light's arm, the traffic a wheel stop, barrier block or hump lies across). Default 'down'. */
  facing?: Facing
  /** Degrees clockwise on top of `facing`, for a wheel stop or block at an angle. */
  turn?: number
  /** Trees: crown diameter, ft (default 24); shrubs 4. Wheel stops and barrier blocks: length (default 6). Shelters: length along the curb (default 11). Planters: side (3). Fountains: diameter (2.5, a drinking fountain). Speed humps and tables: width across the lane (24); cushions 7. */
  size?: number
  /** Street lights: the pool of light on the ground, its width in ft, centered under the lamp (4 ft from the post). */
  pool?: number
  /** Trees: a pale crown, so the parked cars it shades still show. For lots with a lot of shade. */
  seeThrough?: boolean
  /** Shelters: depth (default 5). Humps: length along the street (12), tables 22, cushions 10. */
  depth?: number
  /** Trains: what kind (default 'metro') and how many cars (default 1). */
  stock?: Stock
  cars?: number
  /** Tables: how long each ramp is, inside `depth` (default 6). */
  ramp?: number
}

/**
 * A street corner: the raised land between two streets that meet, with its curb, sidewalks and planting strips. It lies on
 * the drawing's paving, so stop both streets where the intersection begins. x and y below mean "along the street that
 * runs that way".
 */
export interface SiteCorner extends Named {
  /** Where the two curb lines would meet if the corner were square. */
  at: P
  /** Which way the land lies from there. */
  land: 'up-left' | 'up-right' | 'down-left' | 'down-right'
  /** Curb radius, ft: how tightly a car turns. */
  radius: number
  /** Measures the radius on the drawing. */
  measure?: boolean
  /** Sidewalk width along the x street and along the y street (default 6 each). */
  walk?: [number, number]
  /** Planting strip between curb and sidewalk, the same way (default none). */
  strip?: [number, number]
  /** Paved all the way to the curb up to this far from `at` along each street (default: past the curve and any extension). Make it reach past the ramps. */
  paved?: [number, number]
  /** The inside corner of the sidewalks is cut back this far, ft, so a wide curve or a diagonal ramp's landing has paving behind it. */
  cutBack?: number
  /**
   * Curb extensions along each street: how far the curb moves out, how far from `at` it stays out, and the taper back
   * (default 5). With both, the corner itself moves out.
   */
  extension?: { x?: { depth: number, length: number, taper?: number }, y?: { depth: number, length: number, taper?: number } }
  /** A truck apron: the full-height curb moves back to this larger radius, and what lies between is low paving. Never where people cross: checkSite looks. */
  apron?: { radius: number, label?: string }
}

/**
 * A slope between the street and a sidewalk, for people or (`by: 'cars'`) at a driveway. An arrow points downhill.
 *   straight   up from the curb, then a level landing. Turn it 45 for a diagonal ramp on the curve.
 *   along      a level landing at street level by the curb, and the sidewalk sloping down to it from both sides. At a
 *              driveway this is the sidewalk that dips.
 *   both       a short slope from the curb across the planting strip to a landing, and the sidewalk sloping down to that.
 * Its slope is worked out from `rise` over the length of the slope and written after its label.
 */
export interface SiteRamp extends Named {
  shape: 'straight' | 'along' | 'both'
  /** The middle of its lower edge, on the curb line. */
  at: P
  /** Which way it climbs, away from the street. */
  up: Facing
  /** Degrees clockwise on top of `up`: 45 for a diagonal ramp. */
  turn?: number
  /** Not counting sloped sides (default 4; cars 12). */
  width?: number
  /** Of the slope up from the curb (default 6). For 'along', of the slope on each side. */
  length?: number
  /** 'both': length of the sidewalk's slope on each side (default 4). */
  arm?: number
  /** The level landing's depth (default 4; none for cars, except the dip of an 'along' one). */
  landing?: number
  /** Curb height, ft (default 0.5). */
  rise?: number
  /** Beside the slope: 'flared' slopes people may walk across (1 in 10; default for 'straight'), or 'curb', a low curb beside planting. */
  sides?: 'flared' | 'curb'
  /** Depth of the warning strip at the bottom (default 2; none for cars). 0 leaves it out. */
  warning?: number
  by?: 'people' | 'cars'
}

/**
 * Posts or planters in a row between two edges, evenly spaced, with the same clear gap everywhere: a modal filter, bollards
 * across a path. The gap is worked out from the two ends, the count and the size, and written on the drawing.
 */
export interface SiteFilter extends Named {
  /** The two edges the row runs between (curb to curb, path edge to path edge). */
  from: P
  to: P
  count: number
  type?: 'bollard' | 'flex-post' | 'planter'
  /** Across the row, ft (default: bollard 0.7, flex post 0.35, planter 4). */
  size?: number
  /** Which one lifts out for fire trucks, counted from 0: drawn with a dashed ring. */
  removable?: number
  /** The clear gap's name (default 'Clear gap'); false leaves it off. */
  measure?: string | false
}

/**
 * [kit] A gondola line or an aerial tram seen from above: two ropes side by side along `line`, drawn over trees and roofs.
 * A gondola's rope turns round a wheel at each end, with a small cabin every `every` ft on both sides; a tram has one
 * large cabin on each side. End the line inside each station.
 */
export interface SiteCable extends Named {
  line: P[]
  cabin?: 'gondola' | 'tram'
  /** Spots on the line. */
  towers?: P[]
  /** Gondolas: ft between cabins on one rope (default 120). */
  every?: number
  /** Ft between the two ropes (default 20; tram 32). */
  gauge?: number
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
  /** Written in inches: for the small measurements of a drawing up close. */
  inches?: boolean
}

export interface SiteConfig {
  kind: 'site'
  /** `transitTop` from '$lib/viewer/site/transit': draws everything marked [kit]. */
  kit?: SiteKit
  size: P
  /** What lies under everything else (default 'grass'). */
  ground?: 'grass' | 'paving' | 'walk'
  streets?: SiteStreet[]
  /** Drawn in this order within their own kind. */
  areas?: SiteArea[]
  corners?: SiteCorner[]
  ramps?: SiteRamp[]
  rows?: SiteRow[]
  things?: SiteThing[]
  filters?: SiteFilter[]
  cables?: SiteCable[]
  figures?: SiteFigure[]
  routes?: SiteRoute[]
  spans?: SiteSpan[]
}
