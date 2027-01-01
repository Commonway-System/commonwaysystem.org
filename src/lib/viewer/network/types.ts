// Data model for the neighborhood maps (PatternViewerNetwork.svelte): how
// streets, paths and closures join up. These comments are the manual.
//
//   config: {
//     kind: 'network',
//     size: [2640, 1760],
//     ways: [
//       { id: 'main', kind: 'collector', points: [[0, 880], [2640, 880]], label: 'Collector' },
//       { id: 'elm', kind: 'local', points: [[660, 0], [660, 1760]] },
//       { id: 'cut', kind: 'path', points: [[660, 400], [990, 400]] },
//     ],
//     filters: [{ id: 'f1', at: [660, 600] }],
//     places: [
//       { id: 'home', at: [660, 200], kind: 'home', label: 'Home' },
//       { id: 'school', at: [1980, 1500], kind: 'school', label: 'School' },
//     ],
//     trip: { from: 'home', to: 'school' },
//   }
//
// Lengths are feet: x to the east (right), y to the south (down), from the
// top left corner. North is up. Points outside `size` are fine; the map is
// cut at its edge, so run a street that carries on past it.
//
// WHAT JOINS: two ways join wherever they cross or touch (an end within 15 ft
// of another way counts, so a street can stop on a curve). You never list intersections. The exceptions:
//   - a 'freeway' or 'rail' way joins nothing, and nothing crosses it unless
//     the crossing way names it in `under` or `over`
//   - a way that names another in `under` or `over` passes it without joining
//
// A LINE IN THE STREET (a corridor map): give the street's pieces `inStreet`,
// the stops as `stations`, dense blocks as areas of kind 'dense', and set
// `trip.walkOnly` where a car route would mislead. A lane gap is a piece of
// the same street, end to end with the rest, set to 'bus-shared'.
//
// WHO GOES WHERE: cars use arterials, collectors, locals and living streets,
// stop at a filter, and follow `oneWay`. Walking and biking uses everything
// except freeways and rail, passes filters, and may ride against a one-way.
//
// THE DRAWING WORKS OUT both routes (the shortest) and measures them. Never
// type a distance: in a description call measureNetwork() (compile.ts).
//
// A FREEWAY INTERCHANGE: call freewayInterchange() or parclo() in
// interchange.ts; they return the ways (and weaving stretches) of a stack,
// turbine, cloverleaf, trumpet, directional T or partial cloverleaf, which
// you spread into the config. By hand: ramps are ways of kind 'ramp', always
// one-way, points in the direction of travel, with each end about 45 ft to
// the side of the freeway's line (inside its roadway) so that it merges.
//   - On such a map streets are drawn at their real widths (never thinner
//     than can be read), so a map 1/2 to 1 mile across works best.
//   - `level` says how high a way runs. Where two ways of different levels
//     cross, the higher one is drawn over the other with railings, and no
//     `over` or `under` is needed. Ends join whatever they touch. No level
//     counts as 0, the ground: a street or path without one passes beneath
//     freeways at level 1 and up. With three or more levels, tags (L1, L2...)
//     are written on the roads.
//   - `under` and `over` still work and win over `level`: a turbine's ramps
//     go over one freeway and under the other.
//   - `weaves` marks where merging and leaving traffic cross; `route` lights
//     up one way through ("Turning left"); `controls` puts a traffic signal
//     or a roundabout where ramps meet a street.
//   - A 'stream' passes beneath everything by itself. A 'wildlife' way is a
//     planted crossing: give it `over` or `under` (or a level).
//   - For lanes, islands and crosswalks where ramps meet a street (diamond,
//     teardrops, diverging diamond, single point) use a junction layout
//     instead: junction/types.ts, "INTERCHANGES".
//
// A TRANSIT MAP: ways of kind 'metro', 'train', 'highspeed', 'ferry' or
// 'cable', with `stops`. They join nothing and may cross anything. Give
// lines that share a map a letter (`line: 'A'`); `alt` draws a second line
// open instead of solid. A branch is a way that starts at a stop of another.
//   - A stop is a plain 'stop', a 'transfer' between lines, or a 'hub' where
//     trains wait for each other. `walk` draws a circle that far around it.
//   - `times` writes a travel time beside a line. Type only a sourced time.
//   - Water is an area of kind 'water'; draw islands after it as 'land'.
//     'hill' is steep ground, 'town' a built-up area on a regional map.
//   - Any size works, up to a whole country: 1 mile is 5,280. Set
//     `buildings: 'none'` and leave streets out of a regional map.
//   - measureLines() (compile.ts) gives each line's length and the distance
//     between its stops, for descriptions.
//
// "WHAT CHANGED" compares everything with an id, the two distances and the route,
// so keep ids the same in every version. Street widths on the map are
// symbols, wider than true scale; positions and distances are to scale.

import type { Point } from '../junction/types'

export type WayKind = 'freeway' | 'arterial' | 'collector' | 'local' | 'living' | 'pedestrian' | 'path' | 'rail'
  /** A freeway's one-way ramp, and the one-way road beside a freeway that gathers its ramps (collector-distributor road). */
  | 'ramp' | 'distributor'
  /** Transit lines on a transit map. */
  | 'metro' | 'train' | 'highspeed' | 'ferry' | 'cable'
  /** A stream, and a planted crossing for animals. */
  | 'stream' | 'wildlife'

export interface Way {
  id: string
  kind: WayKind
  points: Point[]
  /** Smooth curve through the points (default straight lines). */
  curve?: boolean
  /** Joins the last point back to the first (a ring). */
  closed?: boolean
  /** Written along or beside the line, short. Unlabeled ways are named by kind in "What changed". */
  label?: string
  /** Cars may only go the way the points run; drawn with small arrows. */
  oneWay?: boolean
  /** Ends in a turnaround: 'start', 'end' or 'both'. */
  deadEnd?: 'start' | 'end' | 'both'
  /** Ids of ways this one passes beneath or above. */
  under?: string[]
  over?: string[]
  /** How high it runs where it crosses others: 0 (default) is the ground. See A FREEWAY INTERCHANGE. */
  level?: number
  /** Transit lines: one or two letters or digits, shown in a disc near both ends. Ways with the same one count as one line in the legend. */
  line?: string
  /** Transit lines: drawn open (pale with dark sides) to tell it from a solid one. */
  alt?: boolean
  /** Buses or trains run along it; drawn as a second line with a mark. */
  transit?: boolean
  /** A fire route kept 20 ft clear; drawn with an edge line and a mark. */
  fireRoute?: boolean
  /**
   * Transit running in the middle of this street: in lanes or tracks of its
   * own, or ('-shared') mixed with cars, drawn as a broken line. (`transit`
   * above is the older symbol: a line beside a street or path.)
   */
  inStreet?: 'bus' | 'bus-shared' | 'train' | 'train-shared'
}

/** A stop on the line, drawn as a square with its letter on the street. Can be a trip's end. */
export interface Station {
  id: string
  at: Point
  /** One letter, in order along the line. */
  name: string
  /** A crossing of the street with a traffic signal beside the station. */
  signal?: boolean
}

/** A modal filter: closed to cars, open to people walking and biking. `at` must lie on a way. */
export interface Filter {
  id: string
  at: Point
  label?: string
}

export interface Place {
  id: string
  at: Point
  kind: 'home' | 'shop' | 'school' | 'station' | 'center'
  label: string
}

export interface Area {
  id: string
  /**
   * 'cell' is an outlined and lightly tinted area with no through cars, such as
   * a superblock. 'dense' has more homes and jobs: its footprints are drawn as
   * rows, close together. 'cap' is a park on a deck over a freeway, drawn on
   * top of it: a path that goes `over` the freeway inside one gets no bridge.
   * 'freed' is land a removed road leaves over.
   */
  kind: 'park' | 'water' | 'square' | 'cell' | 'dense' | 'cap' | 'freed'
    /** Ground with a shoreline (an island, drawn after its water), steep ground, and a town's built-up area. */
    | 'land' | 'hill' | 'town'
  points: Point[]
  curve?: boolean
  label?: string
}

/** A stop on a transit line. Can be a trip's end. */
export interface Stop {
  id: string
  /** On a line, or close to it. */
  at: Point
  label: string
  /** 'transfer': change lines here. 'hub': trains and buses arrive together and wait for each other. */
  kind?: 'stop' | 'transfer' | 'hub'
  /** A second, smaller line of text, such as "Trains meet at :00 and :30". */
  note?: string
  /** Draws a circle this many feet around the stop: the straight-line distance. */
  walk?: number
}

/** A travel time between two stops, written beside the line that joins them. */
export interface Time {
  id: string
  from: string
  to: string
  /** As you want it read: "56 min". */
  text: string
  /** The way it belongs to, where several join the two stops. */
  on?: string
}

/** A stretch of a roadway where people joining and leaving cross each other's path: a striped band along its side. */
export interface Weave {
  id: string
  /** The way it runs along. */
  on: string
  /** Its two ends, near that way. Going from the first to the second, the band is on the right. */
  from: Point
  to: Point
}

/** What stands where a ramp meets a street. */
export interface RampControl { id: string, at: Point, kind: 'signal' | 'roundabout' }

/** One way through an interchange, drawn as a line with arrows from the map's edge to its edge. */
export interface Drive {
  /** "Turning left: east to north". */
  label: string
  /** Ids of the ways it follows, in order. Put '-' first to travel a two-way street against its points, where the ramp meets it square-on. */
  along: string[]
}

/** A measured distance with end ticks ("530 ft"). The number is worked out from the two points. */
export interface Span {
  id: string
  from: Point
  to: Point
  /** Written before the number, for example "Links". */
  label?: string
}

export interface NetworkConfig {
  kind: 'network'
  /** Feet, width then height. Around 3:2. */
  size: Point
  ways: Way[]
  filters?: Filter[]
  places?: Place[]
  areas?: Area[]
  spans?: Span[]
  /** Stops on a line in the street, listed in order. */
  stations?: Station[]
  stops?: Stop[]
  times?: Time[]
  weaves?: Weave[]
  controls?: RampControl[]
  route?: Drive
  /** The sample trip between two places (or stations): both routes are drawn and measured. `walkOnly` leaves out the car route. */
  trip?: { from: string, to: string, walkOnly?: boolean }
  /** Building footprints filled in along the streets: 'houses', 'rows' (continuous, close to the street) or 'none' (a map of a whole town). Default 'houses'. */
  buildings?: 'houses' | 'rows' | 'none'
  /** Your own words in the legend, by kind of way or area: a 'park' that is really "Woods or meadow". */
  legend?: Partial<Record<WayKind | Area['kind'], string>>
}
