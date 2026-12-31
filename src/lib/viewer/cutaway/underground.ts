// What lies under the ground in a "Side view": named layers, a liner, a
// drain pipe, water, roots, and a channel sunk into planting. Drawn in
// pixels by scene.ts. Each material has a pattern of its own, so none is told
// by color alone; colors are tokens in styles/viewer-cutaway.css.
import type { Ids } from '../art'
import { ellipse, limb, r2, rect, rng, seedOf } from '../art'
import type { Bed, CutawayGeometry, Piece } from './compile'
import { channelFloor, heightAt } from './compile'
import type { View } from './layout'
import type { GroundLayer } from './types'

type What = GroundLayer['what']
const FILL: Record<What, string> = { 'soil': 'cw-soil', 'soil-paved': 'cw-soil', 'stone': 'cw-stone', 'gravel': 'gravel', 'sand': 'cw-sand', 'pervious': 'cw-pervious', 'asphalt': 'asphalt', 'concrete': 'concrete', 'mulch': 'cw-mulch' }

/** A tile of texture, `size` px square: pebbles, grains, pores. */
function tile(what: What): { size: number, body: string } | undefined {
  const mark = 'var(--pvx-cw-grain)'
  const dots = (size: number, list: [number, number, number][]) => ({ size, body: `<g style="fill:${mark}">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>` })
  const rocks = (size: number, list: string[]) => ({ size, body: `<g style="fill:var(--pvx-cw-rock);stroke:${mark};stroke-width:1;stroke-linejoin:round">${list.map(d => `<path d="${d}"/>`).join('')}</g>` })
  switch (what) {
    case 'soil': return { size: 14, body: `<g style="fill:none;stroke:var(--pvx-cw-soil-grain);stroke-width:1;stroke-linecap:round"><path d="M2 3l2.5 1M9 2l-1 2.4M5 9l2.4-.6M12 8l.6 2.2M2 12.4l1.8.6M9.5 12.6l2-.8"/></g>` }
    case 'soil-paved': return rocks(26, ['M3 4l5-2 4 3-2 5-5 1z', 'M16 13l5-2 3 4-3 4-5-1z', 'M4 18l4-1 2 3-3 3-4-1z', 'M17 2l3 0 1 3-3 1z'])
    case 'stone': return rocks(18, ['M1 3l4-2 4 2 0 4-4 2-4-2z', 'M10 1l4-1 3 3-2 4-4 0z', 'M2 11l3-2 4 2-1 4-4 1z', 'M10 9l5-1 2 4-3 4-4-2z'])
    case 'gravel': return dots(9, [[2, 2, 1.1], [6.5, 4, 0.8], [3.5, 7, 0.9]])
    case 'sand': return dots(6, [[1.5, 1.5, 0.6], [4.5, 4.3, 0.6]])
    case 'pervious': return { size: 8, body: `<g style="fill:none;stroke:var(--pvx-cw-pore);stroke-width:1.2"><circle cx="2.2" cy="2.4" r="1.3"/><circle cx="6.2" cy="6" r="1.3"/></g>` }
    case 'mulch': return { size: 10, body: `<g style="fill:none;stroke:${mark};stroke-width:1.6;stroke-linecap:round"><path d="M1.5 2l3 1.5M7 1.5l1 2.5M2 7.5l2.6-1.2M6 8l3-1"/></g>` }
    default: return undefined
  }
}

export interface Paving { /** Fill of a material, its base color first. */ paint: (d: string, what: What) => string, defs: () => string }
export function materials(ids: Ids): Paving {
  const made = new Map<What, string>()
  let defs = ''
  return {
    paint(d, what) {
      const flat = `<path d="${d}" style="fill:var(--pvx-${FILL[what]})"/>`
      const t = tile(what)
      if (!t)
        return flat
      let id = made.get(what)
      if (!id) {
        id = ids.next('ly')
        made.set(what, id)
        defs += `<pattern id="${id}" width="${t.size}" height="${t.size}" patternUnits="userSpaceOnUse">${t.body}</pattern>`
      }
      return `${flat}<path d="${d}" style="fill:url(#${id})"/>`
    },
    defs: () => defs ? `<defs>${defs}</defs>` : '',
  }
}

const box = (x0: number, y0: number, x1: number, y1: number) => `M${r2(x0)} ${r2(y0)} H${r2(x1)} V${r2(y1)} H${r2(x0)} Z`
const line = (d: string, paint: string, width: number, extra = '') => `<path d="${d}" style="fill:none;stroke:var(--pvx-${paint});stroke-width:${r2(width)};${extra}"/>`

/** A piece's own soil, its channel and its layers, with whatever lies in them. */
export function drawBeds(m: Paving, p: Piece, beds: Bed[], v: View, a: number, b: number): string {
  const { X, Y, S } = v
  const planted = p.g.type === 'planting' || p.g.type === 'grass'
  const mine = beds.filter(q => q.piece === p.g.id)
  const top = p.g.channel ? `M${r2(a)} ${r2(Y(p.g.z))} ${channelFloor(p.g).map(u => `L${r2(X(p.x0 + u))} ${r2(Y(p.base))}`).join(' ')} L${r2(b)} ${r2(Y(p.g.z))}` : `M${r2(a)} ${r2(Y(p.base))} H${r2(b)}`
  let s = `<path d="${top} V${r2(v.cutBottom)} H${r2(a)} Z" style="fill:var(--pvx-soil)"/>`
  for (const q of mine) {
    const [x0, x1] = p.g.channel ? [X(q.x0), X(q.x1)] : [a, b]
    s += m.paint(box(x0, Y(q.top), x1, Y(q.bottom)), q.l.what)
    if (q !== mine[0])
      s += line(`M${r2(x0)} ${r2(Y(q.top))} H${r2(x1)}`, 'cut-line', 0.9)
  }
  const [first, last] = [mine[0], mine.at(-1)]
  if (first && last) {
    const [x0, x1] = p.g.channel ? [X(first.x0), X(first.x1)] : [a, b]
    const [y0, y1] = [Y(first.top), Y(last.bottom)]
    if (p.g.liner) {
      const w = Math.max(0.09 * S, 2.6)
      const d = p.g.liner === 'all' ? `M${r2(x0 + w / 2)} ${r2(y0)} V${r2(y1)} H${r2(x1 - w / 2)} V${r2(y0)}` : `M${r2(x0 + w / 2)} ${r2(y0)} V${r2(y1)} M${r2(x1 - w / 2)} ${r2(y1)} V${r2(y0)}`
      s += line(d, 'paper', w + 2) + line(d, 'cw-liner', w)
    }
    else {
      s += line(`M${r2(x0)} ${r2(y0)} V${r2(y1)} H${r2(x1)} V${r2(y0)}`, 'cut-line', 0.9)
    }
    if (p.g.soaks) {
      // Water going on down: arrows, clear of a line's own color.
      const n = Math.max(2, Math.min(6, Math.round((x1 - x0) / 46)))
      const reach = Math.min(16, v.cutBottom - y1 - 5)
      let d = ''
      for (let i = 0; i < n; i++) {
        const x = x0 + ((i + 0.5) * (x1 - x0)) / n
        d += `M${r2(x)} ${r2(y1 - 6)} V${r2(y1 + reach)} m-4 -4.5 l4 4.5 l4 -4.5 `
      }
      s += line(d, 'paper', 4.6, 'stroke-linecap:round;stroke-linejoin:round') + line(d, 'cw-water-line', 2, 'stroke-linecap:round;stroke-linejoin:round')
    }
    if (p.g.pipe) {
      const { size, up = 0.15, x = p.g.width / 2, solid } = p.g.pipe
      const [cx, cy, r] = [X(p.x0 + x), Y(last.bottom + up + size / 2), Math.max((size / 2) * S, 3)]
      s += `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" style="fill:var(--pvx-cw-pipe-in);stroke:var(--pvx-paper);stroke-width:4"/><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" style="fill:var(--pvx-cw-pipe-in);stroke:var(--pvx-cw-pipe);stroke-width:${r2(Math.max(0.05 * S, 2))};${solid ? '' : `stroke-dasharray:${r2(r * 0.55)} ${r2(r * 0.235)}`}"/>`
      s += `<path d="M${r2(cx - r * 0.72)} ${r2(cy + r * 0.45)} A${r2(r * 0.85)} ${r2(r * 0.85)} 0 0 0 ${r2(cx + r * 0.72)} ${r2(cy + r * 0.45)} Z" style="fill:var(--pvx-cw-water)"/>`
    }
  }
  if (p.g.water) {
    const z = p.base + p.g.water.depth
    let [wa, wb] = [a, b]
    if (p.g.channel) {
      const run = channelFloor(p.g)[0] * (p.g.water.depth / p.g.channel.depth)
      ;[wa, wb] = [X(p.x0 + channelFloor(p.g)[0] - run), X(p.x0 + channelFloor(p.g)[1] + run)]
    }
    const y = Y(z)
    s += `<path d="M${r2(wa)} ${r2(y)} H${r2(wb)} ${p.g.channel ? `L${r2(X(p.x0 + channelFloor(p.g)[1]))} ${r2(Y(p.base))} H${r2(X(p.x0 + channelFloor(p.g)[0]))}` : `V${r2(Y(p.base))} H${r2(wa)}`} Z" style="fill:var(--pvx-cw-water)"/>`
    s += line(`M${r2(wa)} ${r2(y)} H${r2(wb)}`, 'cw-water-line', 2)
    // The mark a level is given by in every section drawing: a triangle on the line.
    const tx = wb - Math.min(18, (wb - wa) * 0.2)
    s += `<path d="M${r2(tx - 5)} ${r2(y - 8)} H${r2(tx + 5)} L${r2(tx)} ${r2(y - 1)} Z" style="fill:var(--pvx-cw-water-line)"/>`
  }
  if (planted) {
    s += `<path d="${top}" style="fill:none;stroke:var(--pvx-turf);stroke-width:${r2(Math.max(0.18 * S, 2.5))};stroke-linejoin:round"/>`
    const r = rng(seedOf(p.g.id, 'tufts'))
    const n = Math.max(2, Math.round((b - a) / (1.7 * S)))
    for (let i = 0; i < n && !p.g.water; i++) {
      const x = a + ((i + 0.5) * (b - a)) / n
      const k = (0.45 + r() * 0.25) * S
      s += ellipse(x, Y(heightAt(p.g, (x - X(p.x0)) / S)) - 0.5, k, k * 0.42, 'groundcover', 'class="o"')
    }
  }
  return s
}

/** A tree's roots: a few that run out near the surface, more that go down between them, each splitting as it goes. */
export function drawRoots(g: CutawayGeometry, v: View): string {
  const { X, Y, S } = v
  let s = ''
  for (const t of g.things) {
    const { roots } = t.t
    if (!roots)
      continue
    const r = rng(seedOf(t.t.id, 'roots'))
    const [x, y] = [X(t.x), Y(t.z)]
    const h = (t.t.size ?? 20)
    let casing = ''
    let wood = ''
    const root = (pts: [number, number][], w: number) => {
      casing += limb(pts, 'cw-root-edge', w + 2)
      wood += limb(pts, 'cw-root', w)
    }
    const thick = Math.max(0.018 * h * S, 3)
    for (const [side, reach] of [[-1, roots.left], [1, roots.right]] as const) {
      const far = reach * S
      for (const [k, deep] of [[1, 0.34], [0.8, 0.66], [0.45, 1]] as const) {
        const end: [number, number] = [x + side * far * k, y + roots.depth * S * deep * (0.9 + r() * 0.1)]
        const at = (q: number): [number, number] => [x + (end[0] - x) * q, y + (end[1] - y) * Math.min(1, q * (1.9 - 0.9 * q)) + (r() - 0.5) * 4]
        const pts = [[x + side * thick * 0.4, y + 1] as [number, number], at(0.3), at(0.62), end]
        root(pts, thick * (0.62 - deep * 0.18))
        // Finer ones off it.
        for (const [i, from] of [pts[1], pts[2]].entries()) {
          const len = far * k * (0.2 + r() * 0.12)
          const tip: [number, number] = [Math.max(x - roots.left * S, Math.min(x + roots.right * S, from[0] + side * len)), Math.max(y + 5, Math.min(y + roots.depth * S, from[1] + (i ? -1 : 1) * len * 0.5))]
          root([from, tip], thick * 0.24)
        }
      }
    }
    s += casing + wood + rect(x - thick * 0.5, y - 1, thick, 3, 'cw-root')
  }
  return s
}
