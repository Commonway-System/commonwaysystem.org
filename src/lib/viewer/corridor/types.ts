// Data model for the "Along the road" drawings (PatternViewerCorridor.svelte):
// one road seen from above, changing as it goes. These comments are the manual.
//
//   config: {
//     kind: 'corridor',
//     segments: [edge, ditch, shoulder, lane, lane, ...],
//     stretches: [
//       { id: 'rural', name: 'Rural Collector', speed: 45, show: 90, widths: { 'sw-l': 0, 'sw-r': 0 }, curbless: true },
//       { id: 'slow', name: 'Slowing zone', show: 150, length: 555, widths: { 'sw-l': 0, 'sw-r': 0 }, curbless: true },
//       { id: 'town', name: 'Main Street', speed: 20, show: 200, frontage: { left: 'buildings', right: 'buildings' }, widths: { 'sh-l': 0 } },
//     ],
//   }
//
// ONE LIST OF STRIPS. `segments` holds every strip that exists anywhere along
// the road, in order from the left of someone travelling from the first
// stretch to the last. Each stretch then says how wide a strip is there, 0 for
// none; a strip it doesn't name keeps its own width. So a planting strip that
// only the town has is listed once and set to 0 in the country. Take widths
// from the street pages' own data files, never typed again.
//
// WHICH WAY IT RUNS. On a wide screen the road runs left to right; on a phone
// it runs top to bottom, so it stays big enough to read. Never write "left",
// "above" or "to the right" in a description: say "leaving town" or "toward
// the town".
//
// LENGTHS. Across the road everything is to scale. Along it, a stretch is
// drawn `show` ft long at that same scale, however long it really is. Set
// `length` when a source or a decision gives a real length: it is written on
// the drawing ("555 ft") and a zigzag marks what was left out. Set
// `length: 'varies'` for a stretch that is longer than drawn with no sourced
// length: zigzag, no number. Leave it out where what you see is the length.
//
// THE CHANGE between two stretches happens over the later one's `taper`,
// centered on the line between them. For something that ends inside a stretch
// (parking, then trees, then curbs), make a stretch for each step.
//
// WHO KEEPS GOING. Where people biking change strips between two stretches (a
// path that becomes a bike lane, a shoulder that becomes one), the way across
// is drawn for you; so is the way from a path to a sidewalk. A bike lane on
// the side that had nothing before starts with no link: put a crossing there.
//
// MISTAKES (a feature outside its stretch, an unknown strip, an island wider
// than its room) are printed to the console; checkCorridor(config) lists them.
//
// "WHAT CHANGED" compares stretches, strips, features and marks by id, so
// keep ids the same in every version.

import type { CircleJunction } from '../junction/types'
import type { FrontageType, Segment, StreetFeature } from '../types'

export interface Stretch {
  id: string
  /** Written over the stretch, short: 'Main Street', 'Slowing zone'. */
  name?: string
  /** A second, quieter line: a density tier, or the pattern used there. */
  sub?: string
  /** Posted (and design) speed, mph. Drawn as a small speed plate. Omit where it is still changing. */
  speed?: number
  /** The posted limit in km/h, where that is what the source gives: shown when the reader picks meters. */
  kmh?: number
  /** Feet of this stretch that are drawn. */
  show: number
  /** The real length, ft, written on the drawing; 'varies' marks a cut with no number. */
  length?: number | 'varies'
  /** The number is an upper limit or a minimum: 'under 0.5 mi', 'at least 555 ft'. */
  lengthIs?: 'at-least' | 'under'
  /** Where the zigzag goes, drawn feet from the start (default the middle). Only with `length`. Features past it are really farther on. */
  cut?: number
  /** Widths here by segment id, ft; 0 leaves a strip out. joinStreets() in ./join works them out from the streets' own lists. */
  widths?: Record<string, number>
  /** Feet over which the widths change from the stretch before (default 20). */
  taper?: number
  /** No curbs here. */
  curbless?: boolean
  /** Strips that keep their width here but have nothing standing in them (trees and lights have ended). */
  bare?: string[]
  frontage?: { left?: FrontageType, right?: FrontageType }
  /**
   * `at` is measured from the START OF THIS STRETCH, in drawn feet. Drawn: crosswalk, raised-crosswalk, speed-table,
   * speed-hump, speed-cushion, refuge-island, phb, rrfb and driveway. A crosswalk on top of a longer speed-table is one
   * raised crossing with a long flat top. A crosswalk that meets a median or a refuge-island is cut through it. A
   * refuge-island with no median to stand in moves the lanes out around it, `length` ft long (default 40), 8 ft wide.
   * A feature's name is written once, for the first one with that label; `label: ''` writes nothing.
   */
  features?: StreetFeature[]
  /**
   * A roundabout takes up this stretch, centered in it; `show` must be long enough for it. Its W and E legs are the
   * road itself (left out here); give `side` for the crossing street. Everything else is as in junction/types.ts.
   */
  circle?: Omit<CircleJunction, 'kind' | 'form' | 'main'>
  /**
   * An island in the middle that shifts drivers sideways: how wide, how long, and the taper before and after it.
   * The lanes move out around it, into parking, planting, grass and gravel strips, and only then the shoulder; paths,
   * bike lanes and sidewalks stay where they are. Always drawn paved and bare: nothing rigid stands on it.
   */
  island?: { width: number, length: number, taper: number, label?: string }
}

/** A signpost beside the road, on the side of drivers going `facing` ('on' = first stretch to last). */
export interface RoadSign {
  id: string
  /** Stretch id, and drawn feet from its start. */
  in: string
  at: number
  /** 'speed' and 'speed-ahead' need `mph`; 'town' is the town's name sign on its own structure. */
  type: 'speed' | 'speed-ahead' | 'town'
  mph?: number
  facing?: 'on' | 'back'
  label?: string
}

/** A line across the road where something ends or begins, with a short label: "1. Parking ends". */
export interface Mark {
  id: string
  in: string
  at: number
  text: string
  /** A number in a circle on the line, repeated beside the text. */
  n?: number
}

export interface CorridorConfig {
  kind: 'corridor'
  segments: Segment[]
  stretches: Stretch[]
  signs?: RoadSign[]
  marks?: Mark[]
  /** Which way the stretches run, in a few words, written at the start with an arrow: 'Into town'. */
  heading?: string
  /** People and vehicles: 'auto' (default) places a sparse, lawful scene; 'none' leaves the road empty. */
  cast?: 'auto' | 'none'
}
