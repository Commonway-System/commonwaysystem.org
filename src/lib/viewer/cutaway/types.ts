// Data model for the "Side view" of a place (PatternViewerCutaway.svelte): a
// straight cut through the ground, seen from the side, for things whose
// heights matter: a platform edge beside a bus floor, a shelter roof, a
// garage's floors, two-level bike racks. These comments are the manual.
//
//   cutaway: {
//     kind: 'cutaway',
//     ground: [
//       { id: 'sw', type: 'walk', width: 8, z: 0.5, label: 'Sidewalk' },
//       { id: 'pl', type: 'platform', width: 10, z: 0.8, label: 'Platform' },
//       { id: 'ln', type: 'road', width: 11, z: 0, label: 'Bus lane' },
//     ],
//     things: [{ id: 'bus', type: 'bus', x: 23.5, on: 'ln' }],
//     heights: [{ id: 'h', x: 17, from: 0, to: 0.8, label: 'Platform height' }],
//   }
//
// EVERYTHING IS IN FEET. x runs to the right from the drawing's edge, z is up;
// z 0 is the roadway. One scale for lengths and heights; nothing is stretched.
//
// SIZE. 25 to 45 ft across for a platform, shelter, parklet or corral; up to
// about 130 for a garage. A height under about 1 ft is too small to see at
// those sizes, so anything the page is about at that scale also needs a
// `detail`: a round magnified inset.
//
// NAMES, IDS and "WHAT CHANGED" work as in site/types.ts: only what has a
// label is written and compared, by id; widths, heights, floors and counts are
// reported; about 8 numbers at most. The view is never turned on a phone, so
// "left" and "right" are safe here, but the same description also serves the
// top-down view: don't use them.
//
// BUILDINGS stand on ground pieces too: put a 'floor' piece as wide as the
// building under it, so its width is written. `x` counts from the drawing's
// edge, so it is the sum of the pieces before it. Rooms fill themselves (cars
// in a parking floor, shelves in a shop, racks in a bike room) until you put a
// thing on that floor; then a bike room shows only yours, and a parking floor
// keeps clear of yours. Give each use one label: a name used twice is written once.
//
// ROOM FOR WORDS. Names and measurements find their own places, but only what
// earns a label should have one: about 4 things, 3 heights and spans. A ground
// piece under about 60 px (12 ft in a 130 ft garage, 6 ft in a 35 ft cut on a
// phone) needs a `shortLabel`, or its name is turned on its side.
//
// MISTAKES go to the console; checkCutaway(config) lists them.

import type { PersonVariant, Surface } from '../types'

export interface GroundPiece {
  id: string
  type: 'road' | 'parking' | 'bike-lane' | 'walk' | 'platform' | 'deck' | 'planting' | 'grass' | 'track' | 'floor'
  width: number
  /** Height of its top surface, ft (a track's: the top of its rails). Curbs are drawn for you wherever two pieces differ. */
  z: number
  surface?: Surface
  /** A detectable warning strip, 2 ft deep, along this edge. */
  warning?: 'left' | 'right'
  /** Deck only: the drain channel left under it at the curb, ft square. */
  drain?: { side: 'left' | 'right', size: number }
  label?: string
  shortLabel?: string
}

/** A building or roofed structure standing on the ground pieces, cut open. */
export interface Structure {
  id: string
  x: number
  width: number
  /** z of its lowest floor (default 0.5). */
  z?: number
  /** Bottom to top. `slope`: percent, a garage's sloped parking floor; it rises to the right (negative: to the left) from this height, so give every parking floor of a building the same slope. `use` picks what is drawn inside. */
  floors: { id: string, height: number, use: 'shop' | 'home' | 'office' | 'parking' | 'bikes' | 'open', slope?: number, label?: string }[]
  /** Part of a floor given another use, from one side: shops along the sidewalk with parking behind them. */
  liners?: { id: string, floor: string, side: 'left' | 'right', width: number, use: 'shop' | 'home' | 'office', label?: string }[]
  /**
   * Outer walls (default solid): open like a garage's, or 'glass', a storefront with
   * an awning on the lowest floor; above it parking is open and other floors have windows.
   */
  walls?: { left?: 'solid' | 'open' | 'glass', right?: 'solid' | 'open' | 'glass' }
  /** 'none' leaves the last floor open to the sky, with a low wall: a garage's roof deck. */
  roof?: 'flat' | 'none'
  label?: string
}

export interface CutawayThing {
  id: string
  type:
    | 'bus' | 'train' | 'car' | 'truck'
    | 'tree' | 'planter' | 'barrier-block' | 'flex-post' | 'bollard' | 'wheel-stop' | 'street-light' | 'sign'
    | 'bench' | 'table' | 'railing' | 'kiosk' | 'shelter' | 'canopy'
    /** A bike on a U rack, or in a dock, side on (it points across the drawing). */
    | 'bike-rack' | 'bike-dock'
    /** Two-level rack with a bike on each level. */
    | 'two-tier'
    | 'locker'
  /** Its middle, ft from the drawing's edge. */
  x: number
  /** Stands on this ground piece, or on this structure floor (`structure/floor`), at its height. */
  on: string
  /**
   * Which way a shelter opens, a bench faces or a bike points (default 'right').
   * A bus or train: the side its door is on (default: the higher ground beside it).
   * Cars and trucks are always seen end on; 'left' shows the back of one.
   */
  facing?: 'left' | 'right'
  /** Shelter: depth (default 5). Canopy: width (12). Railing: height (3). Tree: height (20). Planter and barrier block: width (3, 2). */
  size?: number
  /** Buses and trains: height of the floor above the road or rail, drawn as a line with an open door (bus default 1.17, 14 in; train 3.25). The bus is 8.5 ft wide, the train 8.8: `x` less half of that, less the platform's edge, is the gap. */
  floor?: number
  /** Shelter: panels, a gap under them, a roof on posts only. */
  panels?: 'back' | 'back-gap' | 'none'
  label?: string
}

/** Seen from the front unless `facing` is given; only walker, walker-dress, cane, wheelchair and seated have a side view. A cyclist on a lane is seen end on. */
export interface CutawayPerson { who: PersonVariant | 'cyclist' | 'seated', x: number, on: string, facing?: 'left' | 'right' }

export interface CutawayConfig {
  kind: 'cutaway'
  ground: GroundPiece[]
  structures?: Structure[]
  things?: CutawayThing[]
  people?: CutawayPerson[]
  /** Measured heights, drawn at x from one z to another; the figure is worked out, never typed. */
  heights?: { id: string, x: number, from: number, to: number, label?: string, rank?: 1 | 2 }[]
  /** Measured lengths, x to x, drawn at height z. The ground pieces' own widths are always written under the drawing. */
  spans?: { id: string, from: number, to: number, z: number, label?: string, rank?: 1 | 2 }[]
  /**
   * One round magnified inset of a small spot, with its own heights and lengths:
   * a platform edge and a bus floor. The same drawing, closer. `radius` 1 to 1.5 ft;
   * both ends of each measurement have to be inside the circle. At most 2 measurements a side.
   */
  detail?: { x: number, z: number, radius: number, label?: string, heights?: { from: number, to: number, x: number, label?: string }[], spans?: { from: number, to: number, z: number, label?: string }[] }
  /** Height drawn, ft (default: what stands there plus a little sky). */
  top?: number
}
