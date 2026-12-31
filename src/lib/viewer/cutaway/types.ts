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
// SMALL PIECES OF A STREET (added for the Elements): a curb, a ramp, a hump, a
// wheel stop. 12 to 24 ft across is fine: the drawing gets a bigger scale, so
// 6 in is about 1/4 in on screen. Slopes and heights stay true, so never widen
// one to be seen: give it a `detail`.
//   A ramp or an apron is a piece with `z` and `zEnd`; the next piece starts at
//   its `zEnd`, or a curb is drawn there.
//     { id: 'rp', type: 'walk', width: 6, z: 0, zEnd: 0.5, label: 'Ramp', warning: 'left' }
//     slopes: [{ id: 's', on: 'rp', label: 'Slope' }]      writes "Slope: 8.3%"
//   A hump is on a road piece as long as itself, cut ALONG the street:
//     { id: 'hp', type: 'road', width: 12, z: 0, hump: { shape: 'smooth', height: 0.25 } }
//   A car seen from its side stands on whatever is under its wheels and tips
//   with it: { type: 'car', side: true, x: 9, on: 'hp' }, x its middle, 15 ft long.
//
// UNDER THE GROUND (planting, paving that drains, street trees). `layers` on a
// ground piece lists what lies under it, top to bottom, each with its real
// `depth`; every one with a label is named and its depth written:
//     { id: 'pp', type: 'parking', width: 8, z: 0, label: 'Parking lane', layers: [
//       { id: 'pave', what: 'pervious', depth: 0.33, label: 'Pervious paving' },
//       { id: 'st', what: 'stone', depth: 1.5, label: 'Stone storage' }],
//       liner: 'all', pipe: { size: 0.5, label: 'Drain pipe' } }
//   Pieces without layers stay plain soil. A planter's concrete wall is a piece
//   0.5 ft wide, a little higher than the sidewalk, with one 'concrete' layer.
//   A bioswale is a planting piece with a `channel`; its z is the ground beside
//   it, and `slopes` on it writes "Side slope: 4:1".
//   A tree's `roots` reach into the soil; `volumes` writes how many cubic feet
//   of soil that is, worked out from the layers. 12 to 40 ft across; name at
//   most about 5 layers. Pipes and thin layers under 3 in want a `detail`.
//
// ROADSIDE THINGS (signs, signals, lights, barriers, furniture) have their own
// fields on CutawayThing. A barrier seen ALONG the road needs `side: true` and a
// `length`; the ground then runs along the road, so use one long piece.
//
// MISTAKES go to the console; checkCutaway(config) lists them.

import type { PersonVariant, Surface } from '../types'

/**
 * The edge of a piece that stands higher than its neighbor. 'upright' (default): a normal curb face.
 * 'sloped': a face as wide as it is high (45 degrees). 'low': a gentle face three times as wide as it
 * is high, for wheels. The face takes its width from the higher piece.
 */
export type CurbShape = 'upright' | 'sloped' | 'low'

export interface GroundPiece {
  id: string
  type: 'road' | 'parking' | 'bike-lane' | 'walk' | 'platform' | 'deck' | 'planting' | 'grass' | 'track' | 'floor'
  width: number
  /** Height of its top surface, ft (a track's: the top of its rails). Curbs are drawn for you wherever two pieces differ. */
  z: number
  surface?: Surface
  /** Height at its right end, for a ramp or an apron (default: flat). `slopes` writes how steep it is. */
  zEnd?: number
  /**
   * Road pieces: a hump as long as the piece, on top of `z`. 'smooth' is a sine wave, 'round' part of a circle,
   * 'table' a flat top between two straight ramps `ramp` ft long (default 6). The page's ground runs along the street here.
   */
  hump?: { shape: 'smooth' | 'round' | 'table', height: number, ramp?: number }
  /** The shape of its own edges, where it is the higher side. */
  curb?: { left?: CurbShape, right?: CurbShape }
  /** Road pieces: milled grooves from one distance to another, ft from the piece's left end. Under 1 in deep, so only a `detail` shows them. See Rumble. */
  rumble?: Rumble
  /** A detectable warning strip along this edge, or both. Its domes show at true size in a `detail` of 0.4 to 0.55 ft radius. */
  warning?: 'left' | 'right' | 'both'
  /** How deep the strip is, ft (default 2). */
  warningDepth?: number
  /** What lies under it, from its surface down. Flat pieces only; under a `channel` they fill the width of its bottom. */
  layers?: GroundLayer[]
  /** A watertight liner round the layers: 'all' sides and the bottom, or the 'sides' alone, so water can still soak down. */
  liner?: 'all' | 'sides'
  linerLabel?: string
  /** A round pipe lying in the layers, seen from its end: `size` across, its underside `up` ft above the bottom of the layers (default 0.15), in the middle unless `x` (ft from the piece's left end) says. Drawn with drain holes unless `solid`. */
  pipe?: { size: number, up?: number, x?: number, solid?: boolean, label?: string }
  /** Water standing on it, ft deep: in a `channel`, or between higher neighbors. */
  water?: { depth: number, label?: string }
  /** Arrows under the layers: water soaking on down into the ground. For an open bottom or a stone layer with no liner. */
  soaks?: boolean
  /** Planting or grass: a channel sunk into it, `depth` ft deep with a flat `bottom` ft wide in the middle; its sides take the rest of the width. 4 ft of side for 1 ft of depth is a 4:1 slope. */
  channel?: { depth: number, bottom: number }
  /** Deck only: the drain channel left under it at the curb, ft square. */
  drain?: { side: 'left' | 'right', size: number }
  label?: string
  shortLabel?: string
}

/**
 * Rumble strip grooves. `cut` is how the drawing cuts them: 'across' (default) is a view across the road, one shallow dip
 * as wide as the strip; 'along' runs with the traffic and shows one groove after another, which is where the two kinds
 * differ: 'standard' ones are separate round dips, 'wavy' ones one smooth wave. Defaults are typical, not sourced: a
 * groove every 1 ft, 7 in long and 1/2 in deep; a wave every 14 in, 3/8 in deep.
 */
export interface Rumble { kind: 'standard' | 'wavy', from: number, to: number, cut?: 'across' | 'along', pitch?: number, length?: number, depth?: number }

/**
 * One layer under a ground piece. Every kind has its own pattern, so none is told by color alone.
 *   soil   planting soil.   soil-paved   soil that holds up paving, for roots under a sidewalk.
 *   stone   open stone that stores water.   gravel   the packed base under ordinary paving.   sand   a filter or bedding layer.
 *   pervious   paving with open pores.   asphalt, concrete   ordinary paving, a planter's wall.   mulch
 */
export interface GroundLayer {
  id: string
  what: 'soil' | 'soil-paved' | 'stone' | 'gravel' | 'sand' | 'pervious' | 'asphalt' | 'concrete' | 'mulch'
  /** ft */
  depth: number
  label?: string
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
    /** Signals and beacons (`head`), barriers cut across or along the road (`side`), and how a barrier ends (`end`). Generic shapes: never a product. */
    | 'signal' | 'guardrail' | 'concrete-barrier' | 'cable-barrier' | 'barrier-end'
    | 'bin' | 'fountain'
    /** A wave rack face on, with bikes end on; the upside-down U is 'bike-rack'. */
    | 'wave-rack'
    /** Tall planting for a bioswale or planter: `size` high, `length` across. */
    | 'grasses'
    /**
     * The raised end of a refuge island, beyond the path cut through it. Stand it on the path's own piece, `length` as
     * wide as the piece, `size` its height above the ROAD (default 0.5, a curb), so it is right whether the path is at
     * street level or on a raised crosswalk. What the path hides is a dashed outline. `planted` puts low plants on it.
     */
    | 'island-end'
  /** Its middle, ft from the drawing's edge. */
  x: number
  /** Stands on this ground piece, or on this structure floor (`structure/floor`), at its height. */
  on: string
  /**
   * Which way a shelter opens, a bench faces or a bike points (default 'right').
   * A bus or train: the side its door is on (default: the higher ground beside it).
   * Cars and trucks are seen end on unless they have `side`; 'left' shows the back of one.
   */
  facing?: 'left' | 'right'
  /** Signs: the shape of the panel (default 'tall'). Blank on purpose; the sign's face has its own drawing. `size` is its height (2.5). Give a sign `mount`, `panel` or `size` and it is drawn to those; `facing` then turns it edge on. */
  panel?: 'tall' | 'wide' | 'octagon' | 'diamond' | 'triangle' | 'circle'
  /** Signs and signals: height of the bottom of the panel or housing over what it stands on, ft (signs 7; signals 10, over a road 17, people's 8). */
  mount?: number
  /** Signals: which kind (default 'cars'). 'hybrid' has two lenses over one; 'flashing' is the pair of bars of a rapid flashing beacon. */
  head?: 'cars' | 'bikes' | 'people' | 'hybrid' | 'flashing'
  /** Signals and lights: how far an arm reaches toward `facing`, ft (default none; a light over 20 ft high 6). */
  arm?: number
  /** Lights, once `size` gives the height of the lamp (12 to 20 walking-scale, 25 to 40 for a road): where its light ends on the ground, ft to the left and right of the lamp. */
  cone?: [number, number]
  /** Guardrails: a second, lower rail that keeps a motorcyclist from the posts. */
  lowerRail?: boolean
  /** Barrier ends: 'blunt' (the rail just stops), 'buried' in a slope, a 'terminal' whose posts snap, a 'cushion' of bays that fold. Its tip points the way it is `facing`. */
  end?: 'blunt' | 'buried' | 'terminal' | 'cushion'
  /** Barriers along the road (25), barrier ends (25; blunt 12, cushion 20), wave racks (6), grasses (3), island ends (8): ft from end to end. */
  length?: number
  /** Fountains: height of each spout, lowest first (default [2.75, 3.4]); one number for a single bowl. */
  spouts?: number[]
  /** Fountains: a bottle filler. */
  bottle?: boolean
  /** 'bike-rack': a longer cargo bike, or the rack alone. Wave racks: how many bikes (default 3). */
  bike?: 'cargo' | 'none'
  bikes?: number
  /** Trees: roots reaching this far to each side and down, ft. Keep them inside the soil you draw. */
  roots?: { left: number, right: number, depth: number }
  planted?: boolean
  /** Cars and buses: seen from the side, pointing the way it is `facing` (default right). A car is 15 ft long with its front 3 ft past the front axle; a bus is 40 ft. */
  side?: boolean
  /** Light: height of the lamp. Barrier: height (guardrail 2.6, concrete 2.7, cable 2.9). Shelter: depth (default 5). Canopy: width (12). Railing: height (3). Tree: height (20). Bin: height (3.4); its opening stays 32 in up. Planter and barrier block: width (3, 2). Wheel stop: height (0.5; the usual 4 in is 1 / 3). */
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
  /** Measured heights, drawn at x from one z to another; the figure is worked out, never typed. `inches` keeps one over 2 ft in inches, for a seat, a spout or an opening. */
  heights?: { id: string, x: number, from: number, to: number, label?: string, rank?: 1 | 2, inches?: boolean }[]
  /** Measured lengths, x to x, drawn at height z. The ground pieces' own widths are always written under the drawing. */
  spans?: { id: string, from: number, to: number, z: number, label?: string, rank?: 1 | 2 }[]
  /**
   * How much soil: the size of the named layers ('piece/layer') times `along`, how far they run along the street, ft,
   * shared between `trees` (default 1). Worked out, never typed, and written in the first layer: "Soil per tree: 600 cu ft".
   */
  volumes?: { id: string, of: string[], along: number, trees?: number, label?: string }[]
  /** How steep a sloped piece is, a channel's sides, or the ramps of a table: worked out from its heights, never typed, with an arrow pointing downhill. */
  slopes?: { id: string, on: string, label?: string, rank?: 1 | 2 }[]
  /**
   * One round magnified inset of a small spot, with its own heights and lengths:
   * a platform edge and a bus floor. The same drawing, closer. `radius` 1 to 1.5 ft;
   * both ends of each measurement have to be inside the circle. At most 2 measurements a side.
   *
   * `cut` magnifies a different cut through the same spot, with ground of its own: a rumble strip cut lengthwise in a
   * drawing that runs across the road. `x` and `z` still say where the spot is; the circle's middle, `heights` and
   * `spans` then count in the cut's own ground. Say in `label` that it is cut the other way ("Cut along the road").
   */
  detail?: { x: number, z: number, radius: number, label?: string, cut?: { ground: GroundPiece[], x: number, z: number }, heights?: { from: number, to: number, x: number, label?: string }[], spans?: { from: number, to: number, z: number, label?: string }[] }
  /** Height drawn, ft (default: what stands there plus a little sky). */
  top?: number
}
