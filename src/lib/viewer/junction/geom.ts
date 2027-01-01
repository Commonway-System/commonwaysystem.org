// Plane geometry for the junction drawings: feet, x east, y south. Pure.
export type P = [number, number]

export const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k]
export const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]]
export const dot = (a: P, b: P): number => a[0] * b[0] + a[1] * b[1]
export const len = (a: P): number => Math.hypot(a[0], a[1])
export const unit = (a: P): P => {
  const l = len(a) || 1
  return [a[0] / l, a[1] / l]
}
/** The direction to the right of `d` (y runs down the page). */
export const right = (d: P): P => [-d[1], d[0]]
export const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t
export const dirOf = (bearing: number): P => {
  const r = (bearing * Math.PI) / 180
  return [clean(Math.sin(r)), clean(-Math.cos(r))]
}
const clean = (n: number) => Math.abs(n) < 1e-9 ? 0 : n
/** SVG rotation for art drawn heading down the page (+y), so that it heads along `d`. */
export const turnOf = (d: P): number => (Math.atan2(-d[0], d[1]) * 180) / Math.PI

/** Two decimals at most, without "-0". */
export const f2 = (n: number): string => String(Math.round(n * 100) / 100 || 0)

export const poly = (pts: P[], closed = true): string => {
  // Each point is written as the step from the one before: about a third smaller.
  let out = ''
  let [x, y] = [0, 0]
  for (const p of pts) {
    const [px, py] = [Math.round(p[0] * 100), Math.round(p[1] * 100)]
    if (!out)
      out = `M${px / 100} ${py / 100}l`
    else if (px !== x || py !== y)
      out += `${(px - x) / 100} ${(py - y) / 100} `
    x = px
    y = py
  }
  out = out.trimEnd()
  return out + (closed ? 'Z' : '')
}
export const disc = (c: P, r: number): string =>
  `M${f2(c[0] - r)} ${f2(c[1])}a${f2(r)} ${f2(r)} 0 1 1 ${f2(2 * r)} 0a${f2(r)} ${f2(r)} 0 1 1 ${f2(-2 * r)} 0Z`

/** Points on an arc from angle a0 to a1 (radians, clockwise on the page as they grow), about one every 6 degrees. */
export function arc(c: P, r: number, a0: number, a1: number): P[] {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.1))
  return Array.from({ length: n + 1 }, (_, i): P => {
    const a = a0 + ((a1 - a0) * i) / n
    return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]
  })
}
export const angle = (c: P, p: P): number => Math.atan2(p[1] - c[1], p[0] - c[0])
const TAU = Math.PI * 2
/** The arc from p to q about c, the short way round. */
export function arcTo(c: P, p: P, q: P): P[] {
  const a = angle(c, p)
  let d = angle(c, q) - a
  while (d > Math.PI) d -= TAU
  while (d < -Math.PI) d += TAU
  return arc(c, len(sub(p, c)), a, a + d)
}
/** Clockwise on the page from p round to q. */
export function arcCw(c: P, r: number, p: P, q: P): P[] {
  const a = angle(c, p)
  let d = angle(c, q) - a
  while (d < 0) d += TAU
  return arc(c, r, a, a + d)
}

/** Where line a + s*da meets line b + t*db; undefined if they run alongside. */
export function meet(a: P, da: P, b: P, db: P): P | undefined {
  const k = da[0] * db[1] - da[1] * db[0]
  if (Math.abs(k) < 0.03)
    return undefined
  const s = ((b[0] - a[0]) * db[1] - (b[1] - a[1]) * db[0]) / k
  return add(a, da, s)
}

/** Rounds the corners of a line or shape: each corner gets its own radius, less where the sides are too short. */
export function roundCorners(pts: P[], radius: number | number[], closed = false): P[] {
  const n = pts.length
  const out: P[] = []
  const rad = (i: number) => Array.isArray(radius) ? radius[i] ?? 0 : radius
  // How much of its sides each corner would like: two corners share a side in proportion.
  const want = pts.map((p, i) => {
    if (!closed && (i === 0 || i === n - 1))
      return 0
    const phi = Math.acos(Math.max(-1, Math.min(1, dot(unit(sub(pts[(i - 1 + n) % n], p)), unit(sub(pts[(i + 1) % n], p))))))
    return phi < 0.02 ? 0 : rad(i) / Math.tan(phi / 2)
  })
  const share = (i: number, j: number) => want[i] ? want[i] / (want[i] + want[j]) : 0
  for (let i = 0; i < n; i++) {
    const r = rad(i)
    if (r <= 0 || (!closed && (i === 0 || i === n - 1))) {
      out.push(pts[i])
      continue
    }
    const p = pts[i]
    const a = pts[(i - 1 + n) % n]
    const b = pts[(i + 1) % n]
    const [da, db] = [unit(sub(a, p)), unit(sub(b, p))]
    const phi = Math.acos(Math.max(-1, Math.min(1, dot(da, db))))
    if (phi > Math.PI - 0.01 || phi < 0.02) {
      out.push(p)
      continue
    }
    const room = Math.min(len(sub(a, p)) * share(i, (i - 1 + n) % n), len(sub(b, p)) * share(i, (i + 1) % n))
    const t = Math.min(r / Math.tan(phi / 2), room)
    const rr = t * Math.tan(phi / 2)
    const c = add(p, unit(add(da, db)), rr / Math.sin(phi / 2))
    out.push(...arcTo(c, add(p, da, t), add(p, db, t)))
  }
  return out
}

/** Whether a point is inside a closed shape. Runs many thousands of times per drawing, so it makes no arrays. */
export function inside(pts: P[], q: P): boolean {
  const x = q[0]
  const y = q[1]
  let hit = false
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i]
    const b = pts[j]
    if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0])
      hit = !hit
  }
  return hit
}
