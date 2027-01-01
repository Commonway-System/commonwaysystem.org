// What a drawing kit adds to the side view (only types, so it costs a page
// nothing). The one kit is cutaway/transit.ts; a config names it in `kit`,
// and only the pages that do so load it.

import type { Ids } from '../art'
import type { Drawn } from '../art/cutaway-front'
import type { CutawayGeometry, Extent, Piece, Placed } from './compile'
import type { View } from './layout'
import type { CutawayThing } from './types'

export interface KitScene {
  ids: Ids
  g: CutawayGeometry
  v: View
  H: number
  /** The ground's own outline, down to the bottom of the cut (a path, px). */
  body: string
  /** Rails, warning strips and decks of a piece whose top runs from px `a` to px `b`. */
  dressing: (p: Piece, a: number, b: number) => string
  /** A planted or layered piece, its soil down to px `bottom`. */
  beds: (p: Piece, a: number, b: number, bottom: number) => string
  /** The paint of a piece's own surface. */
  paving: (p: Piece) => string
}

export interface CutawayKit {
  /** The room a thing takes; `rise` is the slope of what it stands on, ft up per ft to the right. */
  box: (t: CutawayThing, z: number, rise: number) => Extent | undefined
  item: (ids: Ids, q: Placed) => Drawn | undefined
  /** Water, stairs and slopes of soil. */
  ground: (c: KitScene, p: Piece, a: number, b: number) => string
  /** Tunnels, bridges and floats, and the passages between them. */
  levels: (c: KitScene) => string
  /** Stairs, escalators, elevators, gangways, cables: in front of trains, behind people. */
  links: (c: KitScene) => string
  check: (g: CutawayGeometry) => string[]
}
