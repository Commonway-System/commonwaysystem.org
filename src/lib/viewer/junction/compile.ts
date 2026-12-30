// A junction's data to a finished scene: picks the kind, adds the pieces the
// data brings itself (roads, islands, notes, people, numbered trips), and
// works out how much ground to show.
import type { StripUser } from '../types'
import type { Arm } from './arms'
import type { Island, IntersectionConfig, Move, Note, Point } from './types'
import type { Scene } from './scene'
import { userTop } from '../art'
import { laneMid } from './arms'
import { buildCircle } from './circle'
import { add, dirOf, type P, poly, roundCorners, turnOf } from './geom'
import { buildLayout } from './layout'
import { buildLegs } from './legs'
import { Draw, Z } from './scene'

export interface Compiled {
  scene: Scene
  /** Half the width and height to show, ft: on a wide screen and on a phone. */
  wide: Point
  narrow: Point
  /** As far as the drawing reaches, half width and height. */
  full: Point
  /** The middle of what is shown: off to one side of a T. */
  center: Point
}

const seen = new WeakMap<IntersectionConfig, Compiled>()
export function compile(cfg: IntersectionConfig): Compiled {
  let c = seen.get(cfg)
  if (!c)
    seen.set(cfg, c = build(cfg))
  return c
}

/** Where a named lane or a point lies. */
export function resolver(arms: Map<string, Arm>) {
  return (at: Point | [number, number, number] | string): { p: P, r?: number, d?: P, throat?: P } => {
    if (typeof at !== 'string')
      return { p: [at[0], at[1]], r: at[2] }
    const [ref, dist] = at.split('@')
    const parts = ref.split('.')
    // 'W.in.2': the second lane from the center.
    const nth = /\.(?:in|out)\.\d+$/.test(ref) ? Number(parts.pop()) : 1
    const way = parts.at(-1)
    if (way === 'ring') {
      const round = [...arms].find(([id, a]) => a.circle && id.startsWith(parts.slice(0, -1).map(q => `${q}.`).join('')))?.[1].circle
      if (!round)
        throw new Error(`Junction drawing: "${at}" needs a roundabout.`)
      const d = dirOf(Number(dist ?? 0))
      return { p: add(round.c, d, round.r), r: 34, d: [d[1], -d[0]] }
    }
    const dir = way === 'in' ? 'inbound' : 'outbound'
    const a = arms.get(way === 'in' || way === 'out' ? parts.slice(0, -1).join('.') : ref)
    if (!a)
      throw new Error(`Junction drawing: there is no leg "${ref}". Write the leg, then .in or .out ('W.in'), with the piece first in a layout ('west.N.out').`)
    const u = dist ? Number(dist) : a.stop + (dir === 'inbound' ? 14 : 26)
    // Where the lane meets the junction: a trip keeps to its lane as far as here.
    const near = Math.max(0, a.stop - 6)
    const lane = laneMid(a, dir, u, false, nth) ?? 0
    if (nth > 1 && laneMid(a, dir, u, false, nth) === undefined)
      throw new Error(`Junction drawing: "${at}" asks for lane ${nth}, but that leg has fewer ${dir} travel lanes.`)
    return { p: a.st.at(u, way === 'in' || way === 'out' ? lane : 0), throat: u > near + 4 ? a.st.at(near, lane) : undefined, d: dir === 'inbound' ? [-a.u[0], -a.u[1]] : a.u }
  }
}

export function addIslands(b: Draw, list: Island[] = []) {
  for (const s of list) {
    const pts = roundCorners(s.points.map((p): P => [p[0], p[1]]), s.radius ?? 2, true)
    const fill = s.fill ?? 'paved'
    b.fill(Z.island, fill === 'planted' ? 's-median' : fill === 'paved' ? 's-sidewalk' : fill === 'apron' ? 'apron' : 's-travel-lane', pts, fill === 'planted' ? 'grass' : undefined)
    if (fill !== 'asphalt')
      b.line(Z.islandEdge, 'curb', pts, 1.4, undefined, true)
    const c = s.points.reduce((t, p) => [t[0] + p[0] / s.points.length, t[1] + p[1] / s.points.length], [0, 0]) as P
    b.part({ id: s.id, label: s.label ?? 'Island', many: s.label ? undefined : 'Islands', facts: [], at: c, outline: poly(pts), rank: s.label ? 2 : 0 })
  }
}

function addMoves(b: Draw, moves: Move[] = [], find: ReturnType<typeof resolver>) {
  moves.forEach((m, i) => {
    const at = m.points.flatMap((q, k) => {
      const f = find(q)
      if (!f.throat)
        return [f]
      const throat = { p: f.throat, r: 30 }
      return String(q).includes('.in') ? k < m.points.length - 1 ? [f, throat] : [f] : k > 0 ? [throat, f] : [f]
    })
    b.scene.trips.push({ id: m.id, n: m.n ?? i + 1, label: m.label, line: roundCorners(at.map(a => a.p), at.map(a => a.r ?? 14)) })
  })
}

function build(cfg: IntersectionConfig): Compiled {
  // First a guess at the size, then the drawing: legs run past the frame.
  const guess: P = cfg.form === 'layout' ? [Math.max(cfg.view[0], cfg.phoneView?.[0] ?? 0), Math.max(cfg.view[1], cfg.phoneView?.[1] ?? 0, (cfg.phoneView ?? cfg.view)[0] * 0.85)] : [Math.max(240, (cfg.view?.[0] ?? 0) * 1.4), Math.max(240, (cfg.view?.[1] ?? 0) * 1.4, (cfg.phoneView?.[0] ?? 0) * 0.85)]
  const box: P = [guess[0] + 30, guess[1] + 30]
  const reach = (d: P) => Math.min(Math.abs(d[0]) > 0.01 ? box[0] / Math.abs(d[0]) : 1e9, Math.abs(d[1]) > 0.01 ? box[1] / Math.abs(d[1]) : 1e9)
  const ctx = { o: [0, 0] as P, reach }
  const { draw: b, arms } = cfg.form === 'legs' ? buildLegs(cfg, ctx) : cfg.form === 'circle' ? buildCircle(cfg, ctx) : buildLayout(cfg, box)
  const byId = new Map(arms.map(a => [('piece' in a ? `${(a as { piece: string }).piece}.` : '') + a.id, a] as const))
  const find = resolver(byId)
  if (cfg.form !== 'layout') {
    addIslands(b, cfg.islands)
    for (const a of arms) {
      b.part({ id: `leg:${a.id}`, label: 'Street', facts: [], at: a.st.at(a.stop + 20, 0), rank: 0 })
      if (a.name && !(a.street !== 'own' && arms.some(q => q !== a && q.street === a.street && (q.id === 'E' || q.id === 'N'))))
        b.scene.names.push({ text: a.name, at: a.st.at(a.stop + 30, 0), u: a.u })
    }
  }
  addMoves(b, cfg.moves, find)
  for (const n of cfg.notes ?? [] as Note[])
    b.part({ id: n.id, label: n.text, facts: [], at: n.at, rank: 1 })
  for (const [i, a] of (cfg.add ?? []).entries()) {
    const { p, d } = find(a.at)
    const h = a.heading !== undefined ? dirOf(a.heading) : d ?? [0, 1]
    b.put(Z.mover + 1, p, turnOf(h), `add-${a.who}-${i % 3}`, () => userTop(a.who as StripUser, i, true))
  }
  // Labels the data renames or drops.
  const parts = b.scene.parts.flatMap((p) => {
    const t = cfg.labels?.[p.id] ?? cfg.labels?.[p.id.replace(/:.*/, '')]
    return t === false ? [{ ...p, rank: 0 }] : t ? [{ ...p, label: t, many: t }] : [p]
  })
  const scene: Scene = { ...b.scene, parts, shapes: [...b.scene.shapes].sort((p, q) => p.z - q.z), placed: [...b.scene.placed].sort((p, q) => p.z - q.z) }

  const far = (ids: Arm[]) => Math.max(30, ...ids.map(a => a.stop + Math.abs(a.u[0] * a.u[1]) * 10))
  const flat = arms.filter(a => Math.abs(a.u[0]) > 0.7)
  const tall = arms.filter(a => Math.abs(a.u[1]) >= 0.7)
  const wide: Point = cfg.view ?? [Math.max(far(flat) + 62, (far(tall) + 36) * 1.45), far(tall) + 36]
  const most = Math.max(far(flat), far(tall))
  const phone: Point = cfg.phoneView ?? (cfg.form === 'layout' ? cfg.view : cfg.view ? [Math.min(wide[0], wide[1] * 1.1), wide[1]] : [most + 22, Math.min(most + 52, (most + 22) * 1.2)])
  // Never a thin strip on a phone: labels need the room above and below.
  const narrow: Point = [phone[0], Math.max(phone[1], phone[0] * 0.85)]
  const lean = (k: 0 | 1, half: number) => cfg.form === 'layout' || arms.some(a => a.u[k] > 0.3) === arms.some(a => a.u[k] < -0.3) ? 0 : half * 0.3 * (arms.some(a => a.u[k] > 0.3) ? 1 : -1)
  return { scene, wide, narrow, full: guess, center: [lean(0, narrow[0]), lean(1, narrow[1])] }
}

