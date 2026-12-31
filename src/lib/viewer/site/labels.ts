// Words on a site plan. A building's name goes on its roof when it fits;
// everything else finds a free place through the junction drawings' code
// (junction/labels.ts), which then keeps off the roofs' words.
import type { P } from './types'
import type { Compiled } from './compile'
import { FONT, type Frame, layoutLabels, type Layout, type Options, type Tag, BADGE } from '../junction/labels'
import { edgeDistance } from './plan'
import { inside } from '../junction/geom'
import type { SiteConfig } from './types'
import type { Units } from '../types'
import { formatLength } from '../state'
import { routeLength } from './compile'

const LINE = 14.5

/** A walk's length as people would say it: to the nearest 10 ft (or whole meter) once it is long. */
export const walkText = (ft: number, units: Units): string =>
  units === 'm' ? `${Math.round(ft * 0.3048)} m` : formatLength(ft < 100 ? Math.round(ft) : Math.round(ft / 10) * 10, units)

export function layoutSite(cfg: SiteConfig, c: Compiled, f: Frame, opt: Options): Layout {
  const wide = (t: string) => opt.measure(t, { size: FONT })
  const tags: Tag[] = []
  const keep: [P, P][] = [...c.scene.keep]
  const onRoof = new Set<string>()
  const told = new Set<number>()
  for (const r of opt.labels ? c.roofs : []) {
    const mine = opt.changes.filter(q => q.marks.includes(r.id)).map(q => q.n).slice(0, 2)
    const pts = r.pts.map((p): P => [f.X(p[0]), f.Y(p[1])])
    const [xs, ys] = [pts.map(p => p[0]), pts.map(p => p[1])]
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    const words = r.label.split(' ')
    const forms = [
      ...(r.sub ? [[r.label, r.sub]] : []),
      [r.label],
      ...(words.length > 1 ? [[words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')]] : []),
    ]
    const place = () => {
      for (const lines of forms) {
        const w = Math.max(...lines.map(wide)) + 10 + mine.length * BADGE
        const h = Math.max(lines.length * LINE + 6, mine.length ? 23 : 0)
        // The middle first, then a coarse grid (an L-shaped roof has no middle).
        const grid = [0.5, 0.35, 0.65, 0.22, 0.78]
        for (const j of grid) {
          for (const i of grid) {
            const box = { x: x0 + (x1 - x0) * i - w / 2, y: y0 + (y1 - y0) * j - h / 2, w, h }
            const corners: P[] = [[box.x, box.y], [box.x + w, box.y], [box.x, box.y + h], [box.x + w, box.y + h], [box.x + w / 2, box.y], [box.x + w / 2, box.y + h]]
            if (corners.every(q => inside(pts, q) && edgeDistance(pts, q) > 2 && q[0] > 2 && q[1] > 2 && q[0] < f.w - 2 && q[1] < f.h - 2))
              return { lines, box }
          }
        }
      }
      return undefined
    }
    const spot = place()
    if (!spot)
      continue
    onRoof.add(r.id)
    mine.forEach(n => told.add(n))
    tags.push({ ...spot.box, key: `roof-${r.id}`, lines: spot.lines, kind: 'name', nums: mine })
    const ft = (x: number, y: number): P => [(x - f.X(0)) / f.S, (y - f.Y(0)) / f.S]
    keep.push([ft(spot.box.x, spot.box.y), ft(spot.box.x + spot.box.w, spot.box.y + spot.box.h)])
  }
  const lengths = new Map((cfg.routes ?? []).filter(r => r.measure).map(r => [r.id, walkText(routeLength(r.line), opt.units)] as const))
  const scene = {
    ...c.scene,
    keep,
    parts: c.scene.parts.map(p => onRoof.has(p.id) ? { ...p, rank: 0 } : p),
    trips: c.scene.trips.map(t => lengths.has(t.id) ? { ...t, label: `${t.label}, ${lengths.get(t.id)}` } : t),
  }
  const made = layoutLabels(scene, f, { ...opt, clearDims: true, changes: opt.changes.filter(q => !told.has(q.n)) })
  // On a phone, a name that found room only far from what it names is worse than none.
  const far = (t: Tag) => f.w < 480 && t.kind === 'label' && !t.nums.length && !!t.from && !!t.to && Math.hypot(t.to[0] - t.from[0], t.to[1] - t.from[1]) > 90
  return { ...made, tags: [...tags, ...made.tags.filter(t => !far(t))] }
}
