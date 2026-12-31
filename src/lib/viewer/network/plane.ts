// Pixel geometry for the network maps: lines cut and moved sideways, and the
// "is there room here" tests every label and building goes through. Pure.
import type { P } from '../junction/geom'
import { add, dot, inside, len, right, sub, unit } from '../junction/geom'

/** A rectangle, turned or not: center, size, and the direction its long side runs. */
export interface Box { c: P, w: number, h: number, dir: P }
/** A line things keep clear of: `half` is half its width, `weight` what it costs to cover it (Infinity: never). */
export interface Wall { a: P, b: P, half: number, weight: number, key: string }

/**
 * Whole tenths. The build and the browser can differ in the last digit of a
 * sine or a square root, so a value halfway between two tenths always goes up:
 * otherwise the two could write different markup.
 */
const tenths = (n: number) => Math.round(n * 10 + 1e-5)
export const r1 = (n: number): number => tenths(n) / 10 || 0
export const n1 = (n: number): string => String(r1(n))

/** An SVG path with tenth-of-a-pixel steps, which keeps the markup small. */
export function trace(pts: P[], closed = false): string {
  let out = ''
  let [x, y] = [0, 0]
  for (const p of pts) {
    const [px, py] = [tenths(p[0]), tenths(p[1])]
    if (!out) {
      out = `M${px / 10} ${py / 10}`
    }
    else if (px !== x || py !== y) {
      const [dx, dy] = [(px - x) / 10, (py - y) / 10]
      out += dy === 0 ? `h${dx}` : dx === 0 ? `v${dy}` : `l${dx} ${dy}`
    }
    x = px
    y = py
  }
  return out + (closed ? 'z' : '')
}

/** Drops points a line doesn't need, within `tol` px. */
export function thin(pts: P[], tol = 0.25): P[] {
  if (pts.length < 3)
    return pts
  const [a, b] = [pts[0], pts[pts.length - 1]]
  let [far, at] = [0, 0]
  for (let i = 1; i < pts.length - 1; i++) {
    const d = toSegment(pts[i], a, b)
    if (d > far)
      [far, at] = [d, i]
  }
  return far <= tol ? [a, b] : [...thin(pts.slice(0, at + 1), tol).slice(0, -1), ...thin(pts.slice(at), tol)]
}

export function toSegment(p: P, a: P, b: P): number {
  const v = sub(b, a)
  const t = Math.max(0, Math.min(1, dot(sub(p, a), v) / (dot(v, v) || 1)))
  return len(sub(p, add(a, v, t)))
}

/** A line with a sideways shift on each stretch: positive is to the right of travel. */
export function shifted(parts: { a: P, b: P, off: number }[]): P[] {
  const list = parts.filter(s => len(sub(s.b, s.a)) > 0.05)
  if (!list.length)
    return []
  const dir = list.map(s => unit(sub(s.b, s.a)))
  const side = list.map((s, i) => ({ a: add(s.a, right(dir[i]), s.off), b: add(s.b, right(dir[i]), s.off) }))
  const out: P[] = [side[0].a]
  for (let i = 0; i < list.length - 1; i++) {
    const [d, e] = [dir[i], dir[i + 1]]
    const turn = Math.acos(Math.max(-1, Math.min(1, dot(d, e))))
    const [p, q] = [side[i].b, side[i + 1].a]
    if (turn > 0.3 && turn < 2.9) {
      const k = d[0] * e[1] - d[1] * e[0]
      const v = sub(q, p)
      const x = add(p, d, (v[0] * e[1] - v[1] * e[0]) / k)
      if (len(sub(x, list[i].b)) < 14) {
        out.push(x)
        continue
      }
    }
    if (Math.abs(list[i].off - list[i + 1].off) < 0.01 && turn <= 0.3) {
      out.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2])
    }
    else {
      const [l0, l1] = [len(sub(list[i].b, list[i].a)), len(sub(list[i + 1].b, list[i + 1].a))]
      out.push(add(p, d, -Math.min(4, l0 / 2)), add(q, e, Math.min(4, l1 / 2)))
    }
  }
  out.push(side[side.length - 1].b)
  return out
}

export function corners({ c, w, h, dir }: Box, grow = 0): P[] {
  const n = right(dir)
  const [x, y] = [w / 2 + grow, h / 2 + grow]
  return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P[]).map(([i, j]) => add(add(c, dir, i * x), n, j * y))
}

/** Whether two turned rectangles overlap. */
export function overlap(a: P[], b: P[]): boolean {
  for (const q of [a, b]) {
    for (let i = 0; i < 2; i++) {
      const axis = sub(q[i + 1], q[i])
      const [pa, pb] = [a.map(p => dot(p, axis)), b.map(p => dot(p, axis))]
      if (Math.max(...pa) <= Math.min(...pb) || Math.max(...pb) <= Math.min(...pa))
        return false
    }
  }
  return true
}

const cross = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
const meets = (a: P, b: P, c: P, d: P) => cross(a, b, c) * cross(a, b, d) < 0 && cross(c, d, a) * cross(c, d, b) < 0

/** Whether a line comes within `half` px of a turned rectangle. */
export function touches(q: P[], a: P, b: P, half: number): boolean {
  if (inside(q, a) || inside(q, b))
    return true
  for (let i = 0; i < 4; i++) {
    const [c, d] = [q[i], q[(i + 1) % 4]]
    if (meets(a, b, c, d) || toSegment(c, a, b) < half || toSegment(a, c, d) < half || toSegment(b, c, d) < half)
      return true
  }
  return false
}

/** Whether a turned rectangle shares any ground with a shape. */
export function onShape(q: P[], shape: P[]): boolean {
  if (q.some(p => inside(shape, p)) || shape.some(p => inside(q, p)))
    return true
  return shape.some((p, i) => q.some((c, j) => meets(p, shape[(i + 1) % shape.length], c, q[(j + 1) % 4])))
}

/** Walls sorted into squares, so a test only looks at the ones nearby. */
export class Ground {
  private cells = new Map<string, Set<Wall>>()
  constructor(private size = 48) {}

  add(w: Wall): void {
    const n = Math.max(1, Math.ceil(len(sub(w.b, w.a)) / (this.size / 2)))
    const reach = Math.ceil((w.half + 2) / this.size)
    for (let i = 0; i <= n; i++) {
      const p = add(w.a, sub(w.b, w.a), i / n)
      const [x, y] = [Math.floor(p[0] / this.size), Math.floor(p[1] / this.size)]
      for (let dx = -reach; dx <= reach; dx++) {
        for (let dy = -reach; dy <= reach; dy++) {
          const k = `${x + dx},${y + dy}`
          const cell = this.cells.get(k)
          if (cell)
            cell.add(w)
          else
            this.cells.set(k, new Set([w]))
        }
      }
    }
  }

  near(q: P[]): Set<Wall> {
    const [xs, ys] = [q.map(p => p[0]), q.map(p => p[1])]
    const out = new Set<Wall>()
    for (let x = Math.floor(Math.min(...xs) / this.size); x <= Math.floor(Math.max(...xs) / this.size); x++) {
      for (let y = Math.floor(Math.min(...ys) / this.size); y <= Math.floor(Math.max(...ys) / this.size); y++) {
        for (const w of this.cells.get(`${x},${y}`) ?? []) out.add(w)
      }
    }
    return out
  }

  /** What covering these ways would cost, each way counted once; Infinity where something can't be covered. `but` leaves one way out. */
  cost(q: P[], but?: string): number {
    const hit = new Map<string, number>()
    for (const w of this.near(q)) {
      if (w.key !== but && (hit.get(w.key) ?? 0) < w.weight && touches(q, w.a, w.b, w.half)) {
        if (w.weight === Infinity)
          return Infinity
        hit.set(w.key, w.weight)
      }
    }
    return [...hit.values()].reduce((a, b) => a + b, 0)
  }
}
