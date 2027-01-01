// What a drawing kit adds to the top-down site drawings (only types, so it
// costs a page nothing). The one kit is site/transit.ts; a config names it in
// `kit`, and only the pages that do so load it.
import type { Ids } from '../art'
import type { Draw, Fact } from '../junction/scene'
import type { RowPlan, SitePlan } from './plan'
import type { P, SiteArea, SiteThing } from './types'

export interface SiteKitScene {
  b: Draw
  p: SitePlan
  /** A point of the site, and a list of them, as drawn (a phone may turn the site). */
  T: (q: P) => P
  all: (pts: P[]) => P[]
  /** Degrees that turn art facing down the page so it faces this way. */
  way: (d: P) => number
}

export interface SiteKit {
  area: (c: SiteKitScene, a: SiteArea, pts: P[]) => void
  /** Written after an area's label: a gangway's slope. */
  facts: (a: SiteArea) => Fact[]
  row: (c: SiteKitScene, r: RowPlan) => void
  thing: (t: SiteThing) => { key: string, z: number, art: (ids: Ids, px: number) => string } | undefined
  /** Across and along the way it faces, ft. */
  size: (t: SiteThing) => P
  cables: (c: SiteKitScene) => void
  check: (p: SitePlan) => string[]
}
