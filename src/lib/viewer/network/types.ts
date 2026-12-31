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
// "WHAT CHANGED" compares ways, filters, areas and the two distances by id,
// so keep ids the same in every version. Street widths on the map are
// symbols, wider than true scale; positions and distances are to scale.

import type { Point } from '../junction/types'

export type WayKind = 'freeway' | 'arterial' | 'collector' | 'local' | 'living' | 'pedestrian' | 'path' | 'rail'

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
  points: Point[]
  curve?: boolean
  label?: string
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
  /** The sample trip between two places (or stations): both routes are drawn and measured. `walkOnly` leaves out the car route. */
  trip?: { from: string, to: string, walkOnly?: boolean }
  /** Building footprints filled in along the streets: 'houses', 'rows' (continuous, close to the street) or 'none' (a map of a whole town). Default 'houses'. */
  buildings?: 'houses' | 'rows' | 'none'
}
