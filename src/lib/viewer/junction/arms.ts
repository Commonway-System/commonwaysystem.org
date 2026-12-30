// The legs of a junction, whatever happens in the middle: reading them from
// the data, and painting what lies along and across each one.
import type { Segment } from '../types'
import type { CircleJunction, Crosswalk, Leg, LegId, LegsJunction, Near } from './types'
import type { Draw, Fact } from './scene'
import type { Strand, Zone } from './strand'
import { cyclistTop, facing, pedestrianTop, vehicleTop } from '../art'
import type { PedestrianVariant, VehicleVariant } from '../art'
import { segmentLabel, surfaceOf } from '../geometry'
import { add, dirOf, meet, type P, poly, right, sub, turnOf, unit } from './geom'
import { signArt, signFor } from './glyphs'
import { bikeStencil, paintArrows, paintBars, paintBreak, paintItems, paintLines, paintMedian, paintParked, paintRamps, paintStrips, paintTeeth, paintWarning, patch } from './paint'
import { Z } from './scene'
import { curblessOf, dirOfLane, flip, isBike, isLane, laneSpan, roadSpan, segmentsOf, straight, zoneOf } from './strand'

export type Side = -1 | 1
export const BEARING: Record<LegId, number> = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 }
const FULL = ['N', 'E', 'S', 'W'] as const

export interface Ctx {
  o: P
  /** How far the drawing reaches from the junction's middle in a direction, ft. */
  reach: (dir: P) => number
}

/** A bike lane drawn as a track of its own: `v` its middle out along the street, `near` its middle at the crossing. */
export interface Track { i: number, s: Segment, w: number, v: number, near: number, outside: boolean }

export interface Arm {
  id: LegId
  street: 'main' | 'side' | 'own'
  spec: Leg
  name?: string
  bearing: number
  u: P
  segs: Segment[]
  st: Strand
  road: [number, number]
  lanes: [number, number]
  /** Curb on each side at u, rounded corner included. */
  curb: (side: Side, u: number) => number
  xw?: { u0: number, u1: number, marking: 'bars' | 'lines' | 'none', raised: boolean, warnings: boolean, beacon?: 'rrfb' | 'phb', setback: number }
  /** The bike crossing over this leg. */
  bx?: { u: number, w: number, line: P[], v0: number, v1: number, setback: number }
  /** Cars stop here. */
  stop: number
  hasLine: boolean
  tracks: { [k in Side]?: Track }
  /** Where the strips outside the curb begin, per side. */
  outer: { [k in Side]: number }
  /** Where the strips inside the curb, and the lane lines, begin. */
  inner: number
  /** A T's far side, where no street joins: the strips between the car lanes and the curb run on to the middle, up to this far out. */
  past?: { side: Side, to: number }
  /** Beside a driveway: trees and posts on that side start this far out. */
  clear?: { side: Side, trees: number, posts: number }
  control: 'stop' | 'yield' | 'signal' | 'none'
  median: number
  /** At a roundabout: the middle of the lane that goes round. */
  circle?: { c: P, r: number }
  /** How far the bike track (and the sidewalk outside it) swings outward at u, to cross the side street further back. */
  bend: (side: Side, u: number) => number
}

/** The legs a config has, each with its strips read looking out from the middle. */
export function readLegs(cfg: Pick<LegsJunction | CircleJunction, 'main' | 'side' | 'legs' | 'names'>) {
  const ids = [...new Set<LegId>([...FULL, ...Object.keys(cfg.legs ?? {}) as LegId[]])]
  return ids.flatMap((id) => {
    const spec = cfg.legs?.[id]
    if (spec === false)
      return []
    const street = spec?.segments ? 'own' as const : id === 'E' || id === 'W' ? 'main' as const : 'side' as const
    const src = segmentsOf(street === 'main' ? cfg.main : cfg.side)
    const segs = spec?.segments ?? (id === 'E' || id === 'N' ? src : flip(src))
    if (!segs.length)
      return []
    const bearing = spec?.bearing ?? BEARING[id]
    return [{ id, spec: spec ?? {}, street, segs, bearing, u: dirOf(bearing), name: spec?.name ?? (street === 'own' ? undefined : cfg.names?.[street]), curbless: curblessOf(street === 'main' ? cfg.main : cfg.side) }]
  }).sort((a, b) => a.bearing - b.bearing)
}
export type Read = ReturnType<typeof readLegs>[number]

const list = <T>(x: T | T[] | undefined): T[] => !x ? [] : Array.isArray(x) ? x : [x]

/** The band indexes on one side of the center line, from the middle out. */
export const sideIdx = (st: Strand, u: number, side: Side) => {
  const bs = st.bands(u).filter(b => (b.v0 + b.v1) * side > 0 && b.v1 - b.v0 > 0.05)
  return (side > 0 ? bs : bs.reverse())
}

/** Strips and near-junction widths, before anything about crossings is known (`until` counts as endless). */
export function planLeg(r: Read, extra: { refuge?: number, taper?: number } = {}) {
  let segs = r.segs
  const nears: Near[] = list(r.spec.near)
  if (r.spec.curbExtension) {
    const widths: Record<string, number> = {}
    segs = segs.flatMap((s, i) => {
      if (s.type !== 'parking' || s.width < 1)
        return [s]
      const left = i < segs.length / 2
      widths[s.id] = 0
      widths[`ext-${s.id}`] = s.width
      const e: Segment = { id: `ext-${s.id}`, type: 'furnishing', width: 0, label: 'Curb extension' }
      return left ? [e, s] : [s, e]
    })
    nears.push({ widths, taper: 6 })
  }
  const refuge = extra.refuge ?? r.spec.refuge
  if (refuge) {
    const ins = segs.findLastIndex(s => s.type === 'travel-lane' && dirOfLane(s) === 'inbound')
    const cur = segs.findIndex(s => s.type === 'median')
    if (cur >= 0) {
      if (segs[cur].width < refuge)
        nears.push({ widths: { [segs[cur].id]: refuge } })
    }
    else if (ins >= 0 && segs.slice(ins + 1).some(s => s.type === 'travel-lane' && s.width > 0)) {
      segs = [...segs.slice(0, ins + 1), { id: 'refuge', type: 'median', width: 0, surface: 'concrete', label: 'Refuge island' }, ...segs.slice(ins + 1)]
      const widths: Record<string, number> = { refuge }
      if (extra.refuge === undefined) {
        // Take the room from parking first, then planting, on each side.
        for (const half of [segs.slice(0, ins + 1), segs.slice(ins + 2)]) {
          let need = refuge / 2
          for (const type of ['parking', 'furnishing'] as const) {
            for (const s of half.filter(q => q.type === type && widths[q.id] === undefined)) {
              const take = Math.min(need, s.width)
              if (take > 0)
                widths[s.id] = s.width - take
              need -= take
            }
          }
        }
      }
      nears.push({ widths, taper: extra.taper })
    }
  }
  return { ...r, segs, nears, endless: straight(r.id, [0, 0], r.u, segs, nears.map(n => zoneOf({ ...n, until: undefined }, 1e4)), 1e4, { shift: r.spec.shift }) }
}
export type Plan = ReturnType<typeof planLeg>

/** Edges near the junction: curb, outermost car lane, back of the sidewalk, middle of the sidewalk. `side` 1 is the right-hand side looking out. */
export function nearEdges(p: Plan, side: Side) {
  const bs = p.endless.bands(0)
  const pickV = (i: number) => side > 0 ? bs[i].v1 : bs[i].v0
  const [r0, r1] = roadSpan(p.segs)
  const [l0, l1] = laneSpan(p.segs)
  const walk = bs.filter(b => b.s.type === 'sidewalk' && (b.v0 + b.v1) * side > 0)
  const w = side > 0 ? walk.at(-1) : walk[0]
  return {
    curb: pickV(side > 0 ? r1 : r0),
    lane: pickV(side > 0 ? l1 : l0),
    row: side > 0 ? bs[bs.length - 1].v1 : bs[0].v0,
    walk: w ? (w.v0 + w.v1) / 2 : undefined,
    walkW: w ? w.v1 - w.v0 : 0,
  }
}

/** Distance along `b` where neighbor `a`'s line at va crosses b's line at vb; undefined for the leg straight across. */
export function crossAt(a: { u: P }, va: number, b: { u: P }, vb: number): number | undefined {
  const p = meet(add([0, 0], right(a.u), va), a.u, add([0, 0], right(b.u), vb), b.u)
  return p ? p[0] * b.u[0] + p[1] * b.u[1] : undefined
}

export const makeStrand = (p: Plan, o: P, hi: number, until: number, curbless: boolean): Strand =>
  straight(p.id, o, p.u, p.segs, p.nears.map((n): Zone => zoneOf(n, until)), hi, { shift: p.spec.shift, curbless })

export const crosswalkOf = (cfg: { crosswalk?: Crosswalk | false }, leg: Leg): Crosswalk | undefined => {
  if (leg.crosswalk === false || (cfg.crosswalk === false && !leg.crosswalk))
    return undefined
  return { ...(cfg.crosswalk || {}), ...(leg.crosswalk || {}) }
}

/** Bike lanes that run outside the curb, or every bike lane when the corners are protected. */
export function tracksOf(segs: Segment[], st: Strand, all: boolean): Arm['tracks'] {
  const [r0, r1] = roadSpan(segs)
  const out: Arm['tracks'] = {}
  for (const b of st.bands(st.hi)) {
    if (!isBike(b.s) || b.v1 - b.v0 < 1)
      continue
    const outside = b.i < r0 || b.i > r1
    if (!outside && !all)
      continue
    const v = (b.v0 + b.v1) / 2
    out[v < 0 ? -1 : 1] = { i: b.i, s: b.s, w: b.v1 - b.v0, v, near: v, outside }
  }
  return out
}

const trackClass = (s: Segment) => `st-${surfaceOf(s) === 'green' ? 'green' : surfaceOf(s) === 'red' ? 'red' : 'asphalt'}`
export function paintTrack(b: Draw, line: P[], s: Segment, w: number, z: number = Z.track) {
  b.band(z - 0.5, 'st-edge', line, w + 0.5)
  b.band(z, trackClass(s), line, w, undefined, surfaceOf(s) === 'red' ? 'red' : undefined)
  if (s.direction === 'both')
    b.line(Z.paint, 'yl', line, 1.5, [2, 4], false, surfaceOf(s) === 'green' ? 'onbike' : undefined)
}

/** The bike crossing over a leg. */
export function paintBikeCrossing(b: Draw, line: P[], w: number, style: 'green' | 'red' | 'dots' | 'none', raised: boolean) {
  if (!raised)
    b.band(Z.crossing, 'st-asphalt', line, w + 0.5)
  if (style === 'red')
    b.band(Z.crossing + 0.1, 'st-red', line, w, undefined, 'red')
  else if (style === 'green')
    b.band(Z.crossing + 0.1, 'st-green', line, w, raised ? undefined : [6, 3])
  if (style !== 'none') {
    for (const side of [-1, 1]) {
      const off = line.map((p, i): P => {
        const q = line[Math.min(i + 1, line.length - 1)]
        const o = line[Math.max(i - 1, 0)]
        const l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1
        return add(p, right([(q[0] - o[0]) / l, (q[1] - o[1]) / l]), side * (w / 2 + 0.2))
      })
      b.line(Z.paint, 'wh', off, 1.6, [2, 2])
    }
  }
}

/** The far end of a leg: to the edge of the drawing, or its own length. */
export const reachOf = (r: Read, ctx: Ctx) => r.spec.length ?? ctx.reach(r.u)

const word = (n: number) => Math.round(n * 10) / 10

/** Everything along and across one leg. The middle (corners, circle) is painted by the caller. */
export function paintArm(b: Draw, a: Arm, cfg: LegsJunction | CircleJunction, opts: { splitter?: P[], paved?: boolean, low?: boolean } = {}) {
  const { st, spec } = a
  const [r0, r1] = a.road
  const v = (i: number, side: 0 | 1, u: number) => {
    const x = st.bands(u)[i]
    return side ? x.v1 : x.v0
  }
  const sideOf = (i: number): Side => i > (r0 + r1) / 2 ? 1 : -1
  const uturn = spec.uturn
  const gap: [number, number][] = uturn ? [[uturn.at - (uturn.width ?? 30) / 2, uturn.at + (uturn.width ?? 30) / 2]] : []

  // Strips. Bike tracks are painted by the caller, as lines.
  const tracked = new Set(Object.values(a.tracks).map(t => t!.i))
  paintStrips(b, st, (i, s) => tracked.has(i) || i < r0 || i > r1
    ? (tracked.has(i) ? undefined : [a.outer[i < r0 ? -1 : 1], st.hi])
    : [s.type === 'parking' ? Math.max(a.inner, a.xw ? a.xw.u1 + 4 : 0) : a.inner, st.hi], (u, v) => (v < 0 ? -1 : 1) * a.bend(v < 0 ? -1 : 1, u))
  if (a.past) {
    const { side, to } = a.past
    const [from, last] = side > 0 ? [a.lanes[1], r1] : [r0, a.lanes[0]]
    paintStrips(b, st, i => i >= from && i <= last && i !== (side > 0 ? from : last) && !tracked.has(i) ? [0, a.xw ? to : a.inner] : undefined)
    paintLines(b, st, 0, to, from, last, [], (i, j) => tracked.has(i) || tracked.has(j))
  }
  paintItems(b, st, (i, s) => {
    const out = i < r0 || i > r1
    if (s.type === 'median')
      return [Math.max(a.median + 6, (a.xw?.u1 ?? 0) + 8), st.hi]
    const from = out ? Math.max(a.outer[sideOf(i)], (a.xw?.u1 ?? 0) + 2) : a.inner + (isBike(s) ? 0 : 4)
    const c = a.clear && a.clear.side === sideOf(i) ? a.clear : undefined
    // A strip's first tree or post stands a little way in from its start.
    return [c ? Math.max(from, s.items?.some(it => it.type === 'tree') ? c.trees - 14 + 7 : c.posts - 5) : from, st.hi]
  }, 1, u => !uturn || Math.abs(u - uturn.at) > (uturn.width ?? 30) / 2 + 8)

  // Medians, open at a U-turn, cut through at the crosswalk.
  st.segs.forEach((s, i) => {
    if (s.type !== 'median')
      return
    const from = a.median
    if (opts.splitter) {
      // A teardrop's tail tucks under its circle.
      const z = opts.low ? Z.island - 0.5 : Z.island
      b.fill(z, opts.paved ? 's-sidewalk' : 's-median', opts.splitter, opts.paved ? undefined : 'grass')
      b.line(opts.low ? z + 0.1 : Z.islandEdge, 'curb', opts.splitter, 1.4, undefined, true)
    }
    else {
      paintMedian(b, st, i, from, st.hi, gap, true)
    }
    for (const x of [a.xw && [a.xw.u0, a.xw.u1], a.bx && [a.bx.u - a.bx.w / 2, a.bx.u + a.bx.w / 2]]) {
      if (!x || x[0] < from)
        continue
      const m = (x[0] + x[1]) / 2
      const [v0, v1] = [v(i, 0, m), v(i, 1, m)]
      if (v1 - v0 < 1)
        continue
      const isX = a.xw && x[0] === a.xw.u0
      if (!isX) {
        // The bike crossing cuts through at street level.
        const mid = a.bx!.line.slice(1).flatMap((q, k): P[] => Array.from({ length: 6 }, (_, j) => add(a.bx!.line[k], sub(q, a.bx!.line[k]), j / 5))).filter((q) => {
          const d = sub(q, st.at(0, 0))
          const across = d[0] * right(a.u)[0] + d[1] * right(a.u)[1]
          return across > v0 - 3 && across < v1 + 3
        })
        b.band(Z.islandEdge + 0.4, cfg.bikeCrossing === 'red' ? 'st-red' : cfg.bikeCrossing === 'none' ? 'st-asphalt' : 'st-green', mid, a.bx!.w)
      }
      if (isX) {
        b.fill(Z.islandEdge + 0.5, 's-sidewalk', patch(st, x[0], x[1], u => v(i, 0, u), u => v(i, 1, u)))
        if (a.xw!.warnings && v1 - v0 >= 5) {
          paintWarning(b, st, x[0], x[1], v0, 1)
          paintWarning(b, st, x[0], x[1], v1, -1)
        }
      }
    }
  })
  if (uturn)
    paintUturn(b, a, uturn)

  // Lane lines, arrows, parked cars.
  // Past a driveway the center line runs on unbroken.
  const noX = a.clear ? 0 : a.stop
  paintLines(b, st, noX, st.hi, r0, r1, gap.map(g => [g[0], g[1]]), (i, j) => tracked.has(i) || tracked.has(j))
  paintArrows(b, st, a.stop + 17, a.stop + 32, spec.arrows)
  st.segs.forEach((s, i) => {
    if (s.type === 'parking')
      paintParked(b, st, i, (a.xw?.u1 ?? a.inner) + (spec.parkingClear ?? 20), st.hi)
    if (isBike(s) && !tracked.has(i))
      bikeStencil(b, st, a.stop + 16, (v(i, 0, a.stop + 16) + v(i, 1, a.stop + 16)) / 2, s.width, s, sideOf(i))
  })
  for (const t of Object.values(a.tracks)) {
    const side = t!.v < 0 ? -1 : 1
    // Between the first two street trees, where nothing hangs over it.
    const at = Math.max(a.outer[side] + 29, a.stop + 16)
    bikeStencil(b, st, at, t!.v + side * a.bend(side, at), t!.w, t!.s, side)
  }

  paintCrosswalk(b, a, cfg)
  paintControl(b, a)
  if (spec.break)
    paintBreak(b, st, spec.break.at, spec.break.text ?? `${spec.break.distance} ft`)

  // Parts: the leg's strips (for "What changed" only), its name, its turn-off details.
  for (const x of st.bands(st.hi)) {
    if (x.v1 - x.v0 < 0.05)
      continue
    const from = a.clear ? (sideOf(x.i) === a.clear.side && (x.i < r0 || x.i > r1 || x.s.type !== 'travel-lane') ? a.inner : 0) : tracked.has(x.i) ? a.stop + 6 : x.i < r0 || x.i > r1 ? Math.max(a.outer[sideOf(x.i)], a.xw?.u1 ?? 0) : a.stop
    const edge = Math.min(st.hi, from + 400)
    const facts: Fact[] = [{ name: '', ft: word(x.v1 - x.v0) }]
    b.part({ id: `strip:${a.id}:${x.s.id}`, label: segmentLabel(x.s), facts, at: st.at(Math.min(from + 18, edge), (x.v0 + x.v1) / 2), outline: poly(patch(st, from, edge, u => v(x.i, 0, u), u => v(x.i, 1, u))), rank: 0 })
  }
  for (const s of st.segs.filter(q => q.id.startsWith('ext-'))) {
    const i = st.segs.indexOf(s)
    const u = a.stop + 2
    b.part({ id: `extension:${a.id}:${s.id}`, label: 'Curb extension', many: 'Curb extensions', facts: [], at: st.at(u, (v(i, 0, u) + v(i, 1, u)) / 2), rank: 5 })
  }
}

function paintUturn(b: Draw, a: Arm, t: NonNullable<Leg['uturn']>) {
  const { st } = a
  const w = t.width ?? 30
  const [l0] = a.lanes
  const x = st.bands(t.at)
  if (t.loon) {
    // The bulb on the far side of the lanes the driver turns into (the inbound side).
    const curb = st.bands(t.at)[a.road[0]].v0
    const n = 16
    const pts = Array.from({ length: n + 1 }, (_, i): P => {
      const q = i / n
      return st.at(t.at - w * 1.1 + w * 2.2 * q, curb - t.loon! * Math.sin(Math.PI * q) ** 1.4)
    })
    b.line(Z.curb, 'curb', pts, 4)
    b.fill(Z.road, 's-travel-lane', [...pts, st.at(t.at + w * 1.1, x[l0].v1), st.at(t.at - w * 1.1, x[l0].v1)])
    b.part({ id: `loon:${a.id}`, label: 'Bulb for long vehicles', many: 'Bulbs for long vehicles', facts: [{ name: 'depth', ft: t.loon, show: true }], at: st.at(t.at, curb - t.loon * 0.5), rank: 6 })
  }
  const med = x.find(q => q.s.type === 'median')
  if (med) {
    const c = (med.v0 + med.v1) / 2
    const r = Math.max(3, (med.v1 - med.v0) / 2 + 3)
    const p = Array.from({ length: 15 }, (_, i): P => {
      const g = Math.PI / 2 - (Math.PI * i) / 14
      return st.at(t.at + Math.cos(g) * w * 0.28, c + Math.sin(g) * Math.min(r, 24))
    })
    b.band(Z.stencil, 'st-white', p, 0.75)
    const [q, o] = [p[p.length - 1], p[p.length - 2]]
    const d: P = [q[0] - o[0], q[1] - o[1]]
    b.put(Z.stencil, q, turnOf(d), 'uhead', () => '<path d="M-1.5 -0.5H1.5L0 2.6Z" style="fill:var(--pvx-p-white)"/>')
    if (t.control === 'signal' || t.control === 'stop' || t.control === 'yield')
      b.put(Z.sign, st.at(t.at - w / 2 - 6, c), 0, `sign-${t.control}`, (_, px) => signFor(t.control as string, px), 2.4)
  }
  b.part({ id: `uturn:${a.id}`, label: 'U-turn opening', many: 'U-turn openings', facts: [{ name: 'width', ft: w, show: true }, ...(a.spec.break ? [{ name: 'distance from the middle', ft: a.spec.break.distance }] : [])], at: st.at(t.at, 0), rank: 2 })
}

/** Pavement to cross at a crosswalk, curb to curb, less any refuge: [v0, v1] pieces, and the refuge's width. */
export function crossingPieces(a: Arm): { pieces: [number, number][], refuge: number } {
  const m = a.xw ? (a.xw.u0 + a.xw.u1) / 2 : a.stop
  const [c0, c1] = [a.curb(-1, m), a.curb(1, m)]
  const med = a.xw && a.xw.u0 >= a.median ? a.st.bands(m).filter(x => x.s.type === 'median' && x.v1 - x.v0 >= 1) : []
  const pieces: [number, number][] = []
  let from = c0
  for (const x of med) {
    pieces.push([from, x.v0])
    from = x.v1
  }
  pieces.push([from, c1])
  return { pieces, refuge: med[0] ? med[0].v1 - med[0].v0 : 0 }
}

function paintCrosswalk(b: Draw, a: Arm, cfg: LegsJunction | CircleJunction) {
  const { xw, st } = a
  if (!xw)
    return
  const { u0, u1 } = xw
  const m = (u0 + u1) / 2
  const { pieces, refuge } = crossingPieces(a)
  // A paved way over any planting, from the curb to the sidewalk.
  for (const side of [-1, 1] as const) {
    const c = a.curb(side, m)
    const walk = st.bands(m).find(x => x.s.type === 'sidewalk' && (x.v0 + x.v1) * side > 0)
    if (walk && Math.abs(walk.v0 + walk.v1) / 2 > Math.abs(c))
      b.fill(Z.paving, 's-sidewalk', patch(st, u0 - 0.5, u1 + 0.5, Math.min(c, (walk.v0 + walk.v1) / 2), Math.max(c, (walk.v0 + walk.v1) / 2)))
    if (xw.warnings && !st.curbless)
      paintWarning(b, st, u0, u1, c, side)
  }
  const raisedAlready = cfg.form === 'legs' && !!cfg.raised
  for (const [p0, p1] of pieces) {
    if (xw.raised && !raisedAlready) {
      b.fill(Z.table, 'tb', patch(st, a.bx ? a.bx.u - a.bx.w / 2 - 0.6 : u0 - 0.6, u1 + 0.6, p0, p1))
      paintRamps(b, st, a.bx ? a.bx.u - a.bx.w / 2 - 0.6 : u0, u1, p0, p1)
    }
    paintBars(b, st, u0, u1, p0, p1, xw.marking)
  }
  // Over the bike tracks beside the road.
  for (const t of Object.values(a.tracks)) {
    const c = Math.abs(a.curb(t!.near < 0 ? -1 : 1, m))
    if (Math.abs(t!.near) - t!.w / 2 > c - 1.5 || !t!.outside)
      paintBars(b, st, u0, u1, t!.near - t!.w / 2, t!.near + t!.w / 2, xw.marking === 'none' ? 'none' : 'bars')
  }
  if (xw.beacon) {
    for (const side of [-1, 1] as const)
      b.put(Z.sign, st.at(side < 0 ? u1 + 2 : u0 - 2, a.curb(side, m) + side * 4), 0, `beacon-${xw.beacon}`, () => signArt[xw.beacon === 'phb' ? 'signal' : 'beacon'], 2.2)
    b.part({ id: `beacon:${a.id}`, label: xw.beacon === 'phb' ? 'Hybrid beacon' : 'Flashing beacon', many: xw.beacon === 'phb' ? 'Hybrid beacons' : 'Flashing beacons', facts: [], at: st.at(u1 + 2, a.curb(-1, m) - 4), rank: 3 })
  }
  const lineAt = Math.max(u0 - 2, 0)
  const cross = pieces.reduce((t, p) => t + p[1] - p[0], 0)
  for (const [p0, p1] of pieces)
    b.scene.dims.push({ a: st.at(lineAt, p0), b: st.at(lineAt, p1), ft: Math.round(p1 - p0), rank: a.id === 'E' || a.id === 'N' ? 1 : 2 })
  const facts: Fact[] = [
    { name: 'width', ft: word(u1 - u0), show: true },
    { name: 'back from the curb', ft: Math.round(xw.setback) },
    { name: 'marking', text: xw.marking === 'bars' ? 'high-visibility bars' : xw.marking === 'lines' ? 'two lines' : 'unmarked' },
    { name: 'pavement to cross', ft: Math.round(cross) },
  ]
  const label = xw.marking === 'none' ? 'Unmarked crossing' : xw.raised && !raisedAlready ? 'Raised crosswalk' : 'Crosswalk'
  const [p0, p1] = [a.curb(-1, m), a.curb(1, m)]
  b.part({ id: `crosswalk:${a.id}`, label, many: `${label}s`, facts, at: st.at(m, p0 * 0.62 + p1 * 0.38), outline: poly(patch(st, u0, u1, p0, p1)), rank: 2 })
  // At a roundabout the refuge is the splitter island, which has its own name.
  if (refuge >= 3 && cfg.form === 'legs')
    b.part({ id: `refuge:${a.id}`, label: 'Refuge island', many: 'Refuge islands', facts: [{ name: 'width', ft: word(refuge), show: true }], at: st.at(m, 0), rank: 3 })
}

const SIGN = { stop: ['Stop sign', 'Stop signs'], yield: ['Yield sign', 'Yield signs'], signal: ['Traffic signal', 'Traffic signals'] } as const

function paintControl(b: Draw, a: Arm) {
  const { st } = a
  const inbound = st.bands(a.stop + 1).filter(x => isLane(x.s) && x.v1 - x.v0 > 1 && dirOfLane(x.s) !== 'outbound').map(x => dirOfLane(x.s) === 'both' ? { ...x, v1: (x.v0 + x.v1) / 2 } : x)
  if (!inbound.length)
    return
  const runs: [number, number][] = []
  for (const x of inbound) {
    const last = runs.at(-1)
    if (last && x.v0 - last[1] < 0.6)
      last[1] = x.v1
    else runs.push([x.v0, x.v1])
  }
  if (a.hasLine && (a.control === 'stop' || a.control === 'signal')) {
    for (const [p, q] of runs)
      b.fill(Z.bars, 'bar', patch(st, a.stop, a.stop + 1.7, p + 0.4, q - 0.4))
    b.part({ id: `stopline:${a.id}`, label: 'Stop line', many: 'Stop lines', facts: [{ name: 'from the crosswalk', ft: a.xw ? word(a.stop - a.xw.u1) : undefined }], at: st.at(a.stop + 1, (runs[0][0] + runs[0][1]) / 2), rank: 8 })
  }
  if (a.hasLine && a.control === 'yield') {
    for (const [p, q] of runs)
      paintTeeth(b, st, a.stop, p + 0.4, q - 0.4)
  }
  if (a.spec.bikeBox && a.xw) {
    const box = [a.xw.u1 + 3, a.stop - 0.4] as const
    for (const [p, q] of runs)
      b.fill(Z.strip + 0.5, 's-bike-lane', patch(st, box[0], box[1], p + 0.3, q - 0.3))
    b.part({ id: `bikebox:${a.id}`, label: 'Bike box', many: 'Bike boxes', facts: [{ name: 'depth', ft: a.spec.bikeBox, show: true }], at: st.at((box[0] + box[1]) / 2, (runs[0][0] + runs[0][1]) / 2), rank: 3 })
  }
  if (a.control !== 'none') {
    const t = a.tracks[-1]
    const c = a.curb(-1, a.stop)
    // On the driver's right, in the planting or at the back of the curb.
    const at = st.at(a.stop + (a.xw?.beacon ? 9 : 2), t && !t.outside ? c - 4 : c - 3.6)
    b.put(Z.sign, at, 0, `sign-${a.control}`, (_, px) => signFor(a.control as string, px), a.control === 'stop' ? 3.6 : 2.6)
    const [one, many] = SIGN[a.control]
    // The label points at a stop sign's edge, not its word.
    b.part({ id: `control:${a.id}`, label: one, many, facts: [], at: a.control === 'stop' ? add(at, right(a.u), -3.8) : at, rank: 3 })
  }
}

// ---------------------------------------------------------------------------
// Who's there

const CARS: VehicleVariant[] = ['sedan', 'sedan', 'suv', 'sedan', 'suv']

export function putCar(b: Draw, at: P, d: P, seed: number, kind?: VehicleVariant) {
  const k = kind ?? CARS[seed % CARS.length]
  const c = seed % 5
  b.put(Z.mover, at, turnOf(d), `car-${k}-${c}`, () => vehicleTop(k, c, true))
}
export function putRider(b: Draw, at: P, d: P, seed: number) {
  b.put(Z.mover + 1, at, turnOf(d), `rider-${seed % 3}`, () => cyclistTop(seed % 3, true))
}
export function putWalker(b: Draw, at: P, d: P, seed: number, who: PedestrianVariant) {
  b.put(Z.mover + 1, at, turnOf(d), `walker-${who}-${seed % 3}`, () => facing(true, pedestrianTop(who, seed % 3, true)))
}
const WALKERS: PedestrianVariant[] = ['walker', 'wheelchair', 'adult-child', 'walker-dress', 'cane', 'stroller']

/** The middle of the lane cars use in one direction, nearest the curb for `last`. */
export function laneMid(a: Arm, dir: 'inbound' | 'outbound', u: number, last = false, nth = 1): number | undefined {
  const bs = a.st.bands(u).filter(x => (x.s.type === 'travel-lane' || x.s.type === 'shared-zone') && (dirOfLane(x.s) === dir || dirOfLane(x.s) === 'both'))
  const x = dir === 'inbound' ? bs[last ? 0 : bs.length - nth] : bs[last ? bs.length - 1 : nth - 1]
  if (!x)
    return undefined
  return dirOfLane(x.s) === 'both' ? (dir === 'inbound' ? (3 * x.v0 + x.v1) / 4 : (x.v0 + 3 * x.v1) / 4) : (x.v0 + x.v1) / 2
}

export type Role = 'waits' | 'moves' | 'empty'
/** A sparse scene: `role` says what drivers on each leg are doing. People cross in front of whoever waits. */
export function castArm(b: Draw, a: Arm, role: Role, n: number, seed: number) {
  const { st } = a
  const back: P = [-a.u[0], -a.u[1]]
  const vIn = laneMid(a, 'inbound', a.stop + 10)
  const vOut = laneMid(a, 'outbound', a.stop + 30)
  if (role === 'waits') {
    if (vIn !== undefined && a.stop + 11 < st.hi)
      putCar(b, st.at(a.stop + 11.5, vIn), back, seed + n)
    if (a.xw) {
      const m = (a.xw.u0 + a.xw.u1) / 2
      const [c0, c1] = [a.curb(-1, m), a.curb(1, m)]
      const n1 = right(a.u)
      // Two people crossing: one each way, never on top of a refuge's edge.
      putWalker(b, st.at(m - 2, c0 + (c1 - c0) * 0.3), n1, seed + n, WALKERS[n % WALKERS.length])
      if (c1 - c0 > 22)
        putWalker(b, st.at(m + 2, c0 + (c1 - c0) * 0.84), [-n1[0], -n1[1]], seed + n + 1, WALKERS[(n + 2) % WALKERS.length])
    }
    if (a.bx ) {
      // The way that side's traffic goes: right to left, looking out along this leg.
      const [p, q] = a.bx.line
      putRider(b, [q[0] + (p[0] - q[0]) * 0.4, q[1] + (p[1] - q[1]) * 0.4], unit(sub(p, q)), seed + n)
    }
  }
  if (role === 'moves') {
    if (vIn !== undefined && st.hi - a.stop > 60)
      putCar(b, st.at(a.stop + 44, vIn), back, seed + n)
    if (vOut !== undefined && st.hi - a.stop > 34)
      putCar(b, st.at(a.stop + 24, vOut), a.u, seed + n + 2)
  }
}
