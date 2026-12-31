// Corners, curb ramps and islands worked out in feet, for plan.ts (what is
// where, and the mistakes) and compile.ts (the painting).
import type { P, SiteArea, SiteCorner, SiteRamp } from './types'
import { add, arcTo, len, right, sub, unit } from '../junction/geom'

const DIRS: Record<SiteRamp['up'], P> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }

// ---------------------------------------------------------------------------
// Corners

export interface CornerPlan {
  c: SiteCorner
  /** Laid down as ordinary areas, so curbs, joints and labels come with them. */
  areas: SiteArea[]
  /** The curve a car follows, along the curb or the apron's low edge. */
  curve: P[]
  center: P
  apron?: P[]
}

/** The arc of radius r that rounds a corner whose sides run along +a and +b from `o`, from the b side to the a side. */
const rounded = (o: P, r: number): P[] => r < 0.05 ? [o] : arcTo([o[0] + r, o[1] + r], [o[0], o[1] + r], [o[0] + r, o[1]])

export function planCorner(c: SiteCorner, size: P): CornerPlan {
  const [sx, sy] = [c.land.endsWith('right') ? 1 : -1, c.land.startsWith('down') ? 1 : -1]
  // a runs along the x street away from the corner, b along the y street; the land is where both are positive.
  const T = ([a, b]: P): P => [c.at[0] + sx * a, c.at[1] + sy * b]
  const far: P = [sx > 0 ? size[0] - c.at[0] : c.at[0], sy > 0 ? size[1] - c.at[1] : c.at[1]]
  const [wx, wy] = c.walk ?? [6, 6]
  const [px, py] = c.strip ?? [0, 0]
  const [ex, ey] = [c.extension?.x, c.extension?.y]
  const o: P = [-(ey?.depth ?? 0), -(ex?.depth ?? 0)]
  const [tx, ty] = [ex ? ex.length + (ex.taper ?? 5) : 0, ey ? ey.length + (ey.taper ?? 5) : 0]
  const curbR = Math.max(c.apron?.radius ?? 0, c.radius)
  // The paved tip of the corner, then the strips and sidewalks beyond it.
  const A = Math.min(far[0], Math.max(curbR, tx, c.paved?.[0] ?? 0, py + wy + (c.cutBack ?? 0)))
  const B = Math.min(far[1], Math.max(curbR, ty, c.paved?.[1] ?? 0, px + wx + (c.cutBack ?? 0)))
  const cut = c.cutBack ?? 0
  const tip: P[] = [
    ...(ex ? [[ex.length, o[1]], [tx, 0]] as P[] : []),
    [A, 0], [A, px + wx], ...(cut ? [[py + wy + cut, px + wx], [py + wy, px + wx + cut]] as P[] : [[py + wy, px + wx]] as P[]), [py + wy, B], [0, B],
    ...(ey ? [[0, ty], [o[0], ey.length]] as P[] : []),
  ]
  const box = (a0: number, b0: number, a1: number, b1: number): P[] => [[a0, b0], [a1, b0], [a1, b1], [a0, b1]]
  const areas: SiteArea[] = [
    { id: `${c.id}.land`, type: 'grass', points: box(Math.min(A, py + wy), Math.min(B, px + wx), far[0], far[1]).map(T) },
    { id: `${c.id}.tip`, type: 'walk', points: [...rounded(o, curbR), ...tip].map(T) },
  ]
  const put = (id: string, type: SiteArea['type'], pts: P[]) => {
    const [p, , q] = pts
    if (q[0] - p[0] > 0.05 && q[1] - p[1] > 0.05)
      areas.push({ id: `${c.id}.${id}`, type, points: pts.map(T) })
  }
  put('strip-x', 'planting', box(A, 0, far[0], px))
  put('walk-x', 'walk', box(A, px, far[0], px + wx))
  put('strip-y', 'planting', box(0, B, py, far[1]))
  put('walk-y', 'walk', box(py, B, py + wy, far[1]))
  const curve = rounded(o, c.radius).map(T)
  const apron = c.apron && c.apron.radius > c.radius ? [...rounded(o, c.radius), ...rounded(o, c.apron.radius).reverse()].map(T) : undefined
  return { c, areas, curve, center: T([o[0] + c.radius, o[1] + c.radius]), apron }
}

// ---------------------------------------------------------------------------
// Curb ramps

export interface RampPlan {
  r: SiteRamp
  /** Percent. */
  slope: number
  /** Sloped surfaces, sloped sides and level landings. */
  slopes: P[][]
  sides: P[][]
  landings: P[][]
  /** Low curbs beside the slope. */
  curbs: P[][]
  /** Downhill, tail to head. */
  arrows: [P, P][]
  warning?: P[]
  /** A point t ft along the curb and d ft up from it. */
  at: (t: number, d: number) => P
  outline: P[]
  /** Where its label may point. */
  spots: P[]
}

/** `curves`: the drawing's corners. A ramp turned to sit on one has its lower edge on the curve. */
export function planRamp(r: SiteRamp, curves: { center: P, r: number }[] = []): RampPlan {
  const cars = r.by === 'cars'
  const spin = ((r.turn ?? 0) * Math.PI) / 180
  const [ux, uy] = DIRS[r.up]
  const n: P = [ux * Math.cos(spin) - uy * Math.sin(spin), ux * Math.sin(spin) + uy * Math.cos(spin)]
  const t = right(n)
  const on = r.turn ? curves.find(c => Math.abs(len(sub(r.at, c.center)) - c.r) < 0.5) : undefined
  /** How far up from its straight lower edge the curb is, `s` ft along it. */
  const curb = (s: number) => on && Math.abs(s) < on.r ? on.r - Math.sqrt(on.r ** 2 - s ** 2) : 0
  const at = (s: number, d: number): P => add(add(r.at, t, s), n, d)
  const w = (r.width ?? (cars ? 12 : 4)) / 2
  const L = r.length ?? 6
  const D = r.landing ?? (cars && r.shape === 'straight' ? 0 : 4)
  const rise = r.rise ?? 0.5
  const arm = r.arm ?? 4
  const low = (s0: number, s1: number, d: number): P[] => on && d === 0 ? Array.from({ length: 7 }, (_, i) => s0 + ((s1 - s0) * i) / 6).map(s => at(s, curb(s))) : [at(s0, d), at(s1, d)]
  const box = (s0: number, d0: number, s1: number, d1: number): P[] => [...low(s0, s1, d0), at(s1, d1), at(s0, d1)]
  const p: RampPlan = { r, slope: 0, slopes: [], sides: [], landings: [], curbs: [], arrows: [], at, outline: [], spots: [] }
  const depth = r.warning ?? (cars ? 0 : 2)
  if (depth)
    p.warning = box(-w, 0, w, depth)
  if (r.shape === 'along') {
    p.slope = (rise / L) * 100
    p.landings.push(box(-w, 0, w, D))
    for (const k of [-1, 1]) {
      p.slopes.push(box(k * w, 0, k * (w + L), D))
      p.arrows.push([at(k * (w + L * 0.85), D / 2), at(k * (w + L * 0.2), D / 2)])
      p.spots.push(at(k * (w + L * 0.5), D * 0.8))
    }
    p.outline = box(-w - L, 0, w + L, D)
    return p
  }
  const both = r.shape === 'both'
  p.slope = (rise / (both ? L + arm : L)) * 100
  p.slopes.push(box(-w, 0, w, L))
  const clear = depth ? depth + 0.4 : L * 0.15
  if (L - clear > 1.4)
    p.arrows.push([at(0, L * 0.92), at(0, clear)])
  p.spots.push(at(w * 0.7, L * 0.8), at(-w * 0.7, L * 0.8))
  const flare = (r.sides ?? (both ? 'curb' : 'flared')) === 'flared' ? rise * 10 : 0
  for (const k of [-1, 1]) {
    if (flare)
      p.sides.push([...low(k * w, k * (w + flare), 0), at(k * w, L)])
    else
      p.curbs.push([at(k * w, 0.2), at(k * w, L)])
  }
  if (D)
    p.landings.push(box(-w, L, w, L + D))
  if (both) {
    for (const k of [-1, 1]) {
      p.slopes.push(box(k * w, L, k * (w + arm), L + D))
      p.arrows.push([at(k * (w + arm * 0.88), L + D / 2), at(k * (w + arm * 0.16), L + D / 2)])
    }
  }
  const s = both ? w + arm : w
  p.outline = flare ? [...low(-w - flare, w + flare, 0), at(w, L), at(w, L + D), at(-w, L + D), at(-w, L)] : [at(-w, 0), at(w, 0), at(w, L), at(s, L), at(s, L + D), at(-s, L + D), at(-s, L), at(-w, L)]
  return p
}

/** An arrow as two lines: the shaft and its head. */
export function arrowLines([a, b]: [P, P]): P[][] {
  const u = unit(sub(b, a))
  const k = Math.min(0.9, len(sub(b, a)) * 0.35)
  const back = add(b, u, -k)
  return [[a, b], [add(back, right(u), k * 0.75), b, add(back, right(u), -k * 0.75)]]
}

// ---------------------------------------------------------------------------
// Islands

export interface IslandPlan {
  /** Along x, or y? */
  long: boolean
  /** The raised pieces: one, or two either side of the path. */
  parts: P[][]
  path?: P[]
  warnings: P[][]
}
export function planIsland(a: SiteArea): IslandPlan {
  const [x, y, w, h] = a.box ?? [0, 0, 0, 0]
  const long = w >= h
  const [l0, l1, c0, c1] = long ? [x, x + w, y, y + h] : [y, y + h, x, x + w]
  const pt = (l: number, c: number): P => long ? [l, c] : [c, l]
  const cuts = a.cut ? [l0, a.cut[0], a.cut[1], l1] : [l0, l1]
  const parts: P[][] = []
  for (let k = 0; k < cuts.length; k += 2) {
    const [p, q] = [cuts[k], cuts[k + 1]]
    if (q - p < 0.1)
      continue
    // Outer ends are round noses; the ends along the path are nearly square.
    const nose = (at: number, out: 1 | -1, round: boolean): P[] => {
      const r = Math.min(round ? (c1 - c0) / 2 : 0.8, (q - p) / 2, (c1 - c0) / 2)
      const n = 8
      const turn = (c: number, from: number) => Array.from({ length: n + 1 }, (_, i) => {
        const g = from + ((Math.PI / 2) * i) / n
        return pt(at - out * r + out * Math.cos(g) * r, c + Math.sin(g) * r)
      })
      return [...turn(c0 + r, -Math.PI / 2), ...turn(c1 - r, 0)]
    }
    parts.push([...nose(q, 1, k === cuts.length - 2), ...nose(p, -1, k === 0).reverse()])
  }
  const depth = a.warningDepth ?? 2
  const strip = (from: number, to: number): P[] => [pt(a.cut![0], from), pt(a.cut![1], from), pt(a.cut![1], to), pt(a.cut![0], to)]
  return {
    long,
    parts,
    path: a.cut && strip(c0, c1),
    warnings: a.cut && depth ? [strip(c0, c0 + depth), strip(c1 - depth, c1)] : [],
  }
}

/** The stretches of a rumble strip, along its box's long side. */
export function rumbleRuns(a: SiteArea): { long: boolean, runs: [number, number][] } {
  const [x, y, w, h] = a.box ?? [0, 0, 0, 0]
  const long = w >= h
  const [from, to] = long ? [x, x + w] : [y, y + h]
  const [on, off] = a.gaps ?? [to - from, 0]
  const runs: [number, number][] = []
  // The first gap is well inside the drawing, however long the strip is.
  const first = off ? Math.min(on, Math.max(on * 0.4, 6)) : on
  for (let s = from, k = 0; s < to - 0.5 && k < 400; k++) {
    const e = Math.min(to, s + (k ? on : first))
    runs.push([s, e])
    s = e + off
  }
  return { long, runs }
}
