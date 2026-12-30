// Side views along a walking and biking path that goes under or over
// something: the manual for writing one. Everything is in feet.
//
// The smallest useful one is a path and what it crosses:
//
//   profile: {
//     kind: 'profile',
//     path: 'under',
//     level: 6.5,                       // the road is raised 6.5 ft
//     segments: [
//       { id: 'sw-l', type: 'sidewalk', width: 6 },
//       { id: 'ln-l', type: 'travel-lane', width: 11, direction: 'inbound' },
//       { id: 'ln-r', type: 'travel-lane', width: 11, direction: 'outbound' },
//       { id: 'sw-r', type: 'sidewalk', width: 6 },
//     ],
//   }
//
// and the view `{ id: 'side', label: 'Side view', kind: 'profile' }`.
//
// YOU GIVE the clearance, the road's height and the steepest slope. THE
// DRAWING WORKS OUT how high or low the path goes, how long each ramp is,
// the landings, the climb and the distance end to end, and writes them on.
// Never work these out by hand; to quote one in a description, read it off
// the drawing (or call measureProfile() in compile.ts).
//
// The four usual cases:
//   Underpass, road raised       path: 'under', level: 6.5
//   Underpass, road at ground    path: 'under'
//   Overpass over a street       path: 'over'               (long ramps: about 390 ft each at 5%)
//   Bridge over a road in a cut  path: 'over', level: -17   (hardly any ramp)
// Over water: path: 'over', crosses: 'water', width: 60. Over tracks:
// path: 'over', crosses: 'rail', tracks: 2.
//
// Heights and lengths share one scale. Ramps too long to fit are cut at a
// zigzag break mark, with their real length written; heights never stretch.
//
// The defaults below are ordinary drawing values, not sourced figures. If a
// page or its sources give a number, set it.

import type { Segment, StripUser } from '../types'

export interface ProfileConfig {
  kind: 'profile'
  /** Whether people go under or over it. */
  path: 'under' | 'over'
  /** What the path crosses (default 'road'). 'water' only works with path: 'over'. */
  crosses?: 'road' | 'rail' | 'water'
  /**
   * Roads: the road's strips, left to right, the same `Segment`s as a street
   * page (vehicles, people, trees and barriers come from them). A median of
   * `variant: 'open'` over an underpass is a gap that lets daylight in.
   */
  segments?: Segment[]
  /** Rail: how many tracks (default 1) and how far apart their centers are (default 14). */
  tracks?: number
  spacing?: number
  /** Water: how wide it is (default 40). */
  width?: number
  /** How far the road, track or water surface sits above (6.5) or below (-17) the original ground. Default 0; water -6. */
  level?: number
  /** Clear height: over the path in an underpass (default 10), over what's crossed on a bridge (default road 17.5, rail 23.5, water 8). */
  headroom?: number
  /** Thickness of the bridge between that clear height and the surface on top (default 2.5 under a road, 2 under a path). */
  depth?: number
  /** Steepest slope of the ramps, in percent (default 5). Above 5, level landings are added: 5 ft long, one for every 2.5 ft of height. */
  grade?: number
  /** The ramps' shape. All are drawn straight; the others are named, with a small plan symbol (default 'straight'). */
  ramps?: 'straight' | 'switchback' | 'spiral'
  /** Edges of the cutting: 'wall' or a grassy 'slope' (default walls beside an underpass, slopes beside a road in a cut or water). */
  sides?: 'wall' | 'slope'
  /** Height of the railing on a bridge and its ramps (default 3.5; use 4.5 where people bike). 8 and up is drawn as a mesh fence over the crossing, with 4.5 on the ramps. */
  railing?: number
  /** Path width; only written on the drawing, since a side view can't show it. */
  pathWidth?: number
  /** Who is on the path, in order (a sensible mix if omitted; [] draws nobody). Vehicles are ignored. */
  mix?: StripUser[]
  /** What the crossed thing is called on the drawing ("Main Street"); default "Road", "Railroad" or "Water". */
  label?: string
}
