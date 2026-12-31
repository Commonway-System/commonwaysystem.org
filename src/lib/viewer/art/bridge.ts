// A street on a bridge (StreetConfig.bridge): the structure under the deck in
// the cross-section, and the water beside it in the top-down views. A typical
// girder bridge, not a real one: only the deck's strips carry real widths.

import type { Ids } from './core'
import { fillOf, r2, rect, rng } from './core'
import type { SceneBox } from './scene'

/** The concrete edge the railing stands on, outside the strips, ft. */
export const EDGE_BEAM = 1

/** Heights under the road surface, px from the top: the bottom of the slab and of the girders, and the water. */
export function bridgeLevels(b: SceneBox): { slab: number, girder: number, water: number } {
  const h = b.cutBottom - b.road
  return { slab: b.road + h * 0.08, girder: b.road + h * 0.35, water: b.road + h * 0.66 }
}

const outlined = (d: string, fill: string) => `<path d="${d}" style="fill:var(--pvx-${fill});stroke:var(--pvx-cut-line);stroke-width:0.75"/>`
const box = (x0: number, y0: number, x1: number, y1: number) => `M${r2(x0)} ${r2(y0)}H${r2(x1)}V${r2(y1)}H${r2(x0)}Z`

/** Small waves scattered over a stretch of water, seeded; about one every `step` px. */
function ripples(x: number, y: number, w: number, h: number, step: number, seed: number): string {
  const r = rng(seed)
  let d = ''
  for (let yy = y + step * 0.3; yy < y + h - 7; yy += step * 0.5) {
    for (let xx = x + 3 + r() * step; xx < x + w - 14; xx += step * (0.9 + r() * 0.8))
      d += `M${r2(xx)} ${r2(Math.min(yy + r() * step * 0.2, y + h - 3))}q3-3 6 0t6 0`
  }
  return d ? `<path d="${d}" style="fill:none;stroke:var(--pvx-ripple);stroke-width:1"/>` : ''
}

/** Water, from the side or from above. */
export function water(ids: Ids, x: number, y: number, w: number, h: number, seed: number): string {
  return rect(x, y, w, h, 'water') + rect(x, y, w, h, fillOf(ids, 'ht-t1'), 'class="only-print"') + ripples(x, y, w, h, 26, seed)
}

/** Everything under the road surface: a pier beyond the cut, water, the girders end on, the slab and its two edges. */
export function bridgeStructure(ids: Ids, b: SceneBox, seed: number): string {
  const { slab, girder, water: wy } = bridgeLevels(b)
  const [x0, x1] = [b.left - EDGE_BEAM * b.S, b.right + EDGE_BEAM * b.S]
  const w = b.right - b.left
  const mid = (b.left + b.right) / 2
  const ft = w / b.S
  // The pier: a tapered cap on one or two columns that stand in the water.
  const capB = girder + (wy - girder) * 0.45
  const half = w * 0.44
  let s = ''
  for (const cx of ft > 36 ? [mid - w * 0.24, mid + w * 0.24] : [mid])
    s += outlined(box(cx - 1.7 * b.S, capB - 1, cx + 1.7 * b.S, wy + 2), 'bldg-b')
  s += outlined(`M${r2(mid - half)} ${r2(girder)}H${r2(mid + half)}V${r2((girder + capB) / 2)}L${r2(mid + half * 0.8)} ${r2(capB)}H${r2(mid - half * 0.8)}L${r2(mid - half)} ${r2((girder + capB) / 2)}Z`, 'bldg-b')
  s += water(ids, 0, wy, b.w, b.cutBottom - wy, seed)
  s += `<path d="M0 ${r2(wy)}H${r2(b.w)}" style="fill:none;stroke:var(--pvx-ripple);stroke-width:1.5"/>`
  // Steel I-girders about 8 ft apart, with light cross bracing between them.
  const n = Math.max(3, Math.round(ft / 8))
  const at = Array.from({ length: n }, (_, i) => b.left + ((i + 0.5) * w) / n)
  const [flange, web, thick] = [0.75 * b.S, Math.max(0.2 * b.S, 1.2), Math.max((girder - slab) * 0.1, 1.5)]
  s += `<path d="${at.slice(1).map((x, i) => `M${r2(at[i])} ${r2(slab + thick)}L${r2(x)} ${r2(girder - thick)}M${r2(at[i])} ${r2(girder - thick)}L${r2(x)} ${r2(slab + thick)}`).join('')}" style="fill:none;stroke:var(--pvx-steel);stroke-width:1;opacity:0.55"/>`
  s += `<path d="${at.map(x => box(x - flange, slab, x + flange, slab + thick) + box(x - web, slab, x + web, girder) + box(x - flange, girder - thick, x + flange, girder)).join('')}" style="fill:var(--pvx-steel)"/>`
  s += rect(b.left, b.road, w, slab - b.road, 'concrete') + rect(b.left, slab - 1, w, 1, 'concrete-shade')
  for (const [a, z] of [[x0, b.left], [b.right, x1]])
    s += outlined(box(a, b.road - b.curbH, z, slab + thick), 'curb')
  return s
}

/** The concrete edge along one side of the deck from above (any axis). */
export function edgeBeamTop(x: number, y: number, w: number, h: number): string {
  return `<path d="${box(x, y, x + w, y + h)}" style="fill:var(--pvx-p-curb);stroke:var(--pvx-cut-line);stroke-width:0.75"/>`
}
