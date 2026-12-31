// A freeway below or above the street, for the cross-section view: sunken()
// between retaining walls, capped() with land people can use on top, and
// elevated() on columns. Each returns a `structure` for a StreetConfig, art
// included, so only a page whose data file calls one loads this file: import
// it by its own path and keep it out of art/index.ts.
// The walls, beams, columns and soil are typical, not a real structure: only
// the strips carry real widths.

import type { Segment, Structure, StructureView } from '../types'
import type { Ids } from './core'
import { r2, rect, seedOf } from './core'
import { fence } from './items'
import { pedestrianSide, pedestrianTop } from './people'
import { plainPedestrianSide } from './plain'
import type { SceneColumn } from './scene'
import { surfacePaint } from './scene'

/** Street to road, ft, for a sunken or an elevated freeway (typical). */
export const LEVEL_CHANGE = 22
/** A cap's soil, slab and beams together, ft (typical); what is left over the road is its clear height. */
export const CAP_THICKNESS = 5

type Walls = [string, string]

const box = (x0: number, y0: number, x1: number, y1: number) => `M${r2(x0)} ${r2(y0)}H${r2(x1)}V${r2(y1)}H${r2(x0)}Z`
const solid = (d: string, fill: string) => `<path d="${d}" style="fill:var(--pvx-${fill});stroke:var(--pvx-cut-line);stroke-width:0.75"/>`
/** A thin paper line, so that solid parts laid on each other stay apart in Drafting ink and Two-ink print. */
const seam = (d: string) => `<path class="no-muted" d="${d}" style="fill:none;stroke:var(--pvx-paper);stroke-width:0.9"/>`
const find = (cols: SceneColumn[], id: string) => cols.find(c => c.s.id === id)!
/** Pixels down from the street's level. */
const down = (v: StructureView, ft: number) => v.b.road + ft * v.b.gs

/** The open air between the walls, shaded under a cap. */
function air(v: StructureView, [l, r]: Walls, depth: number, shaded: boolean): string {
  const [x0, x1] = [find(v.cols, l).x1, find(v.cols, r).x0]
  const hole = (fill: string) => rect(x0, v.b.road - 1, x1 - x0, depth * v.b.gs + 1, fill)
  return hole('sky-bottom') + (shaded ? hole('pf-shade') : '')
}

/** The two retaining walls, each on a footing under the land beside it. */
function walls(v: StructureView, [l, r]: Walls, depth: number): string {
  const [top, foot, bottom] = [v.b.road, down(v, depth + 0.8), down(v, depth + 2.4)]
  return ([[find(v.cols, l), -1], [find(v.cols, r), 1]] as const).map(([c, out]) => {
    const heel = (out < 0 ? c.x0 : c.x1) + out * 7 * v.b.S
    const [near, far] = out < 0 ? [c.x1, c.x0] : [c.x0, c.x1]
    const d = `M${r2(near)} ${r2(top)}V${r2(bottom)}H${r2(heel)}V${r2(foot)}H${r2(far)}V${r2(top)}Z`
    return solid(d, 'concrete') + seam(`M${r2(far)} ${r2(top + 2)}V${r2(foot)}H${r2(heel)}V${r2(bottom)}`)
  }).join('')
}

/** A freeway in a trench, open to the sky. `between` names the two wall strips; everything between them is `depth` ft down. */
export function sunken(between: Walls, depth = LEVEL_CHANGE): Structure {
  return {
    level: `about ${depth} ft below the street`,
    trench: { between, depth },
    ground: (_, v) => air(v, between, depth, false),
    // A fence along the top of each wall.
    deck: (_, v) => walls(v, between, depth) + between.map((id) => {
      const c = find(v.cols, id)
      return `<g transform="translate(${r2((c.x0 + c.x1) / 2)} ${r2(v.b.road)}) scale(${r2(v.b.gs)})">${fence()}</g>`
    }).join(''),
    height: { at: [between[0], 6], from: 0, to: -depth },
  }
}

export interface CapOptions {
  /** The strips on the cap, wall to wall, walls included. */
  segments: Segment[]
  title: string
  /** The strip a row of columns stands on in the middle of the freeway. */
  column: string
  /** Where a path crosses the cap from side to side, ft along the street, and how wide it is. Put it a little past the cut, clear of the trees. */
  path: { at: number, width: number }
  depth?: number
}

/** The same trench under a cap: strips at street level with people walking across, over soil, a slab and beams. */
export function capped(between: Walls, o: CapOptions): Structure {
  const depth = o.depth ?? LEVEL_CHANGE
  const clear = depth - CAP_THICKNESS
  return {
    level: `about ${depth} ft below the street`,
    trench: { between, depth },
    upper: { segments: o.segments, over: between, height: 0, title: o.title },
    ground: (_, v) => air(v, between, depth, true),
    deck: (_, v) => {
      const [x0, x1] = [find(v.cols, between[0]).x0, find(v.cols, between[1]).x1]
      const [slab, beam, under] = [down(v, 2.2), down(v, 3), down(v, CAP_THICKNESS)]
      const mid = find(v.cols, o.column)
      const cx = (mid.x0 + mid.x1) / 2
      let s = walls(v, between, depth)
      s += solid(box(cx - 1.25 * v.b.S, under - 1, cx + 1.25 * v.b.S, down(v, depth)), 'bldg-b')
      s += rect(x0, v.b.road, x1 - x0, slab - v.b.road, 'soil')
      s += solid(box(x0, slab, x1, beam), 'concrete') + solid(box(x0, beam, x1, under), 'curb')
      s += seam(`M${r2(x0)} ${r2(slab)}H${r2(x1)}M${r2(x0)} ${r2(beam)}H${r2(x1)}`)
      for (const c of v.upper) s += paving(v, c)
      return s + `<path d="M${r2(x0)} ${r2(v.b.road)}H${r2(x1)}" style="fill:none;stroke:var(--pvx-cut-line);stroke-width:1"/>`
    },
    // People walking across, on the path just beyond the cut.
    figures: (v) => {
      const [x0, x1] = [find(v.cols, between[0]).x0, find(v.cols, between[1]).x1]
      return ([[0.1, 'walker', true], [0.36, 'wheelchair', false], [0.66, 'walker-dress', false], [0.9, 'cane', true]] as const)
        .map(([t, who, right], k) => ({ x: x0 + t * (x1 - x0), art: pedestrianSide(who, seedOf('cap', k), right), plain: plainPedestrianSide(who, right) }))
    },
    fromAbove: (ids, v, f) => crossingPath(ids, v, f, o.path),
    height: { at: [between[0], 6], from: -depth + clear, to: -depth, label: 'clear' },
  }
}

/** One strip's own surface on a cap or a deck. */
function paving(v: StructureView, c: SceneColumn): string {
  const y = v.b.road + (c.drop ?? 0)
  const grass = surfacePaint(c.s) === 'turf'
  return rect(c.x0, y - (grass ? 1 : 0), c.x1 - c.x0, Math.max((grass ? 0.3 : 0.4) * v.b.S, 2.5), surfacePaint(c.s))
}

/** The crossing path seen from above, from one property line to the other. */
function crossingPath(ids: Ids, v: StructureView, f: { y: number, h: number, at: number }, path: CapOptions['path']): string {
  const { S, left, right } = v.b
  const [w, h] = [right - left, path.width * S]
  const y = f.y + f.h / 2 + (path.at - f.at) * S - h / 2
  const clip = ids.next('cap')
  let s = rect(left, y, w, h, 'p-concrete') + `<path d="M${r2(left)} ${r2(y)}H${r2(right)}M${r2(left)} ${r2(y + h)}H${r2(right)}" style="fill:none;stroke:var(--pvx-edge);stroke-width:1"/>`
  let joints = ''
  for (let x = left + 6 * S; x < right; x += 6 * S) joints += `M${r2(x)} ${r2(y)}V${r2(y + h)}`
  s += `<path d="${joints}" style="fill:none;stroke:var(--pvx-p-joint);stroke-width:1"/>`
  for (const [k, [t, who, toRight]] of ([[0.14, 'walker', true], [0.33, 'walker-dress', false], [0.55, 'wheelchair', true], [0.79, 'walker', false]] as const).entries())
    s += `<g transform="translate(${r2(left + t * w)} ${r2(y + h * (toRight ? 0.7 : 0.3))}) rotate(${toRight ? -90 : 90}) scale(${r2(S)})">${pedestrianTop(who, seedOf('cap', 'top', k), true)}</g>`
  return `<clipPath id="${clip}"><rect x="${r2(left)}" y="${r2(f.y)}" width="${r2(w)}" height="${r2(f.h)}"/></clipPath><g class="art art--slice" clip-path="url(#${clip})">${s}</g>`
}

export interface ElevatedOptions {
  /** The freeway's own strips, from one edge of the deck to the other. */
  segments: Segment[]
  /** The ground strips the deck stands over, first and last (the same one twice for a single strip). */
  over: Walls
  title: string
  height?: number
}

/** A freeway on a deck: slab and girders on a beam and two columns, with the ground under it in its shade. */
export function elevated(o: ElevatedOptions): Structure {
  const height = o.height ?? LEVEL_CHANGE
  return {
    level: `about ${height} ft above the street`,
    upper: { segments: o.segments, over: o.over, height, title: o.title },
    ground: () => '',
    deck: (_, v) => {
      const { S, road } = v.b
      const [x0, x1] = [v.upper[0].x0, v.upper[v.upper.length - 1].x1]
      const [w, mid] = [x1 - x0, (x0 + x1) / 2]
      const [top, slab, girder, beam] = [down(v, -height), down(v, -height + 0.9), down(v, -height + 3.6), down(v, -height + 6.2)]
      // The deck's shade, on the ground and up between the girders.
      let s = rect(x0, road, w, 3, 'pf-shade') + rect(x0, slab, w, girder - slab, 'pf-shade')
      for (const cx of [mid - w * 0.24, mid + w * 0.24])
        s += solid(box(cx - 4 * S, road, cx + 4 * S, road + 1.6 * S), 'bldg-b') + solid(box(cx - 2 * S, beam - 1, cx + 2 * S, road), 'bldg-b')
      const half = w * 0.42
      s += solid(`M${r2(mid - half)} ${r2(girder)}H${r2(mid + half)}V${r2((girder + beam) / 2)}L${r2(mid + half * 0.75)} ${r2(beam)}H${r2(mid - half * 0.75)}L${r2(mid - half)} ${r2((girder + beam) / 2)}Z`, 'bldg-b')
      // Steel girders end on, about 8 ft apart.
      const n = Math.max(3, Math.round(w / S / 8))
      const [flange, web, thick] = [0.75 * S, Math.max(0.2 * S, 1.2), Math.max((girder - slab) * 0.12, 1)]
      s += `<path d="${Array.from({ length: n }, (_, i) => x0 + ((i + 0.5) * w) / n).map(x => box(x - flange, slab, x + flange, slab + thick) + box(x - web, slab, x + web, girder) + box(x - flange, girder - thick, x + flange, girder)).join('')}" style="fill:var(--pvx-steel)"/>`
      s += solid(box(x0, top, x1, slab), 'concrete')
      for (const c of v.upper) s += paving(v, c)
      return s + `<path d="M${r2(x0)} ${r2(top)}H${r2(x1)}" style="fill:none;stroke:var(--pvx-cut-line);stroke-width:1"/>`
    },
    height: { at: [o.over[0], -5], from: height, to: 0 },
  }
}
