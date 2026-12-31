// Paints one row of a corridor (the whole road, or one half of a folded one)
// as a junction scene in feet: draw.ts turns it into markup. Everything that
// stands or lies in the road comes from the junction painters, so the two
// kinds of drawing match. What is new here: strips that begin and end, the
// ways across for people biking and walking, and the land beside the road.

import { bollardTop, crosswalkRamp, mixOf, pedestrianTop, riderOf, shrubTop, treeTop, userTop } from '../art'
import { crossing, featureLabel, isRaisedBuffer, markingOf, segmentLabel, surfaceOf } from '../geometry'
import { paintTrack, putCar, putRider, putWalker } from '../junction/arms'
import { buildCircle } from '../junction/circle'
import { add, dot, type P, poly, right, turnOf } from '../junction/geom'
import { signArt } from '../junction/glyphs'
import { bikeStencil, coatOf, joints, paintArrows, paintBars, paintItems, paintLines, paintMedian, paintParked, paintRamps, paintWarning, patch, surfaceClass } from '../junction/paint'
import { Draw, type Scene, Z } from '../junction/scene'
import { type Band, dirOfLane, flip, isBike, isLane, isWalk } from '../junction/strand'
import type { CircleJunction } from '../junction/types'
import type { FrontageType, Segment, StripUser } from '../types'
import { inCarriage, isCrossing, ISLE, isSoft, lengthOf, placer, type Plan, strandOf } from './plan'
import type { RoadSign } from './types'

/** Something the drawing may name. `u` runs along the road, `v` across it. */
export interface Spot { id: string, text: string, u: number, v: number, rank: number, fact?: number }
/** `v` is the edge of the public way: the sign stands past it, clear of paths and sidewalks. `foot` is the roadside it belongs to, `at` its true place along the road (`u` may move to keep signs apart). */
export interface Post { sign: RoadSign, u: number, at: number, v: number, foot: number, side: -1 | 1 }
export interface Lit { ids: string[], d: string, u: number, v: number }
export interface Row {
  u0: number
  u1: number
  /** As far as the ground is drawn on each side of the center line, ft. */
  v0: number
  v1: number
  scene: Scene
  spots: Spot[]
  posts: Post[]
  /** Outlines for "What changed". */
  lit: Lit[]
}

type Side = -1 | 1
/** A pedestrian hybrid beacon: two red lamps side by side over one yellow, and never a green. */
const HYBRID = '<path d="M-3 -3.2H3Q3.6 -3.2 3.6 -2.6V-0.2Q3.6 0.4 3 0.4H1.7V2.5Q1.7 3.2 1 3.2H-1Q-1.7 3.2 -1.7 2.5V0.4H-3Q-3.6 0.4 -3.6 -0.2V-2.6Q-3.6 -3.2 -3 -3.2Z" style="fill:var(--pvj-signal);stroke:var(--pvj-sign-rim);stroke-width:0.4"/><circle cx="-1.75" cy="-1.4" r="1" style="fill:var(--pvj-lamp-r)"/><circle cx="1.75" cy="-1.4" r="1" style="fill:var(--pvj-lamp-r)"/><circle cy="1.6" r="1" style="fill:var(--pvj-lamp-a)"/>'
const SIDES = [-1, 1] as const
const wide = (b: Band) => b.v1 - b.v0 > 0.05
const middle = (b: Band) => (b.v0 + b.v1) / 2
/** Room the ground needs beyond a roundabout's edge, ft: its bike path, sidewalk and crosswalks. */
const ROUND = 36

/** Land shown on the near side of a driver going back, and of one going on, ft. */
export type Margin = [number, number]
/** How far the ground reaches on each side, ft; `margin` is the land shown beside the road. */
export function extent(p: Plan, u0: number, u1: number, [before, after]: Margin): [number, number] {
  let [a, b] = [0, 0]
  p.stretches.forEach((s, k) => {
    if (p.starts[k] >= u1 || p.starts[k + 1] <= u0)
      return
    const bs = p.own(k)
    a = Math.min(a, bs[0].v0 - before)
    b = Math.max(b, bs[bs.length - 1].v1 + after)
    if (s.circle) {
      const r = (s.circle.diameter ?? 120) / 2 + ROUND
      a = Math.min(a, -r)
      b = Math.max(b, r)
    }
  })
  return [a, b]
}

export function buildRow(p: Plan, vertical: boolean, u0: number, u1: number, margin: Margin): Row {
  const b = new Draw()
  const { d, n, at } = placer(vertical)
  const [v0, v1] = extent(p, u0, u1, margin)
  const [lo, hi] = [u0 - 14, u1 + 14]
  const spots: Spot[] = []
  const posts: Post[] = []
  const lit: Lit[] = []
  const count = p.stretches.length
  const shown = (k: number) => p.starts[k] < u1 && p.starts[k + 1] > u0
  const first = (k: number) => k === 0 ? -1e4 : p.starts[k]
  const last = (k: number) => k === count - 1 ? 1e4 : p.starts[k + 1]
  const round = (k: number) => !!p.stretches[k]?.circle
  const clip = (a: number, z: number): [number, number][] => a < z ? [[Math.max(lo, a), Math.min(hi, z)] as [number, number]].filter(r => r[1] - r[0] > 0.1) : []
  /** The road without its roundabouts. */
  const open: [number, number][] = []
  p.stretches.forEach((_, k) => {
    if (round(k))
      return
    const q = open.at(-1)
    if (q && k && !round(k - 1))
      q[1] = last(k)
    else
      open.push([first(k), last(k)])
  })
  const runs = open.flatMap(r => clip(...r))
  const all = strandOf(p, vertical, lo, hi, s => s, false)
  const base = (k: number, i: number) => {
    const x = p.own(k)[i]
    return x ? x.v1 - x.v0 : 0
  }

  // ---- The roadway's own edges at u, and the whole road's.
  const span = (u: number, keep: (s: Segment) => boolean): [number, number] => {
    const on = p.bands(u).filter(x => wide(x) && keep(x.s))
    return on.length ? [on[0].v0, on[on.length - 1].v1] : [0, 0]
  }
  const road = (u: number) => span(u, s => inCarriage(s) || s.type === 'median')
  const row = (u: number) => span(u, () => true)

  for (const [a, z] of runs) {
    b.fill(Z.walk, 's-verge', patch(all, a, z, u => row(u)[0], u => row(u)[1]), 'grass')
    b.fill(Z.road, 's-travel-lane', patch(all, a, z, u => road(u)[0], u => road(u)[1]))
  }
  const cores = p.stretches.flatMap((s, k) => shown(k) && !s.circle ? clip(k ? p.change(k)[1] : -1e4, k < count - 1 ? p.change(k + 1)[0] : 1e4).map(r => ({ k, r })) : [])
  const tapers = p.stretches.flatMap((_, k) => k ? clip(...p.change(k)).map(r => ({ k, r })) : [])
  p.stretches.forEach((s, k) => {
    if (round(k))
      return
    if (p.own(k).some(x => x.s.type === 'sidewalk' && wide(x))) {
      for (const [a, z] of clip(k ? p.change(k)[1] : -1e4, k < count - 1 ? p.change(k + 1)[0] : 1e4))
        b.fill(Z.walk + 1, 's-sidewalk', patch(all, a, z, u => row(u)[0], u => row(u)[1]))
    }
    for (const [a, z] of clip(first(k), last(k))) {
      for (const e of [0, 1] as const)
        b.line(Z.curb, s.curbless ? 'ed' : 'curb', all.stations(a, z).map(u => at(u, road(u)[e])), s.curbless ? 1.6 : 3.4)
    }
  })

  // ---- Strips. Soft ground tapers; a sidewalk, path or raised lane ends squarely where the change begins.
  p.segs.forEach((s, i) => {
    if (s.type === 'median' || (inCarriage(s) && surfaceOf(s) === 'asphalt'))
      return
    const on: [number, number][] = []
    p.stretches.forEach((_, k) => {
      if (base(k, i) < 0.05 && !(isSoft(s) && ((k && base(k - 1, i) > 0.05) || (k < count - 1 && base(k + 1, i) > 0.05))))
        return
      const fromHere = !isSoft(s) && k > 0 && !p.goesOn(k - 1, i)
      const toHere = !isSoft(s) && k < count - 1 && !p.goesOn(k + 1, i)
      on.push(...(round(k) ? [] : clip(fromHere ? p.change(k)[1] : first(k), toHere ? p.change(k + 1)[0] : last(k))))
    })
    // Neighboring pieces join, so no seam shows between them.
    const joined = on.reduce<[number, number][]>((t, r) => {
      const q = t.at(-1)
      if (q && r[0] - q[1] < 0.1)
        q[1] = r[1]
      else
        t.push([...r])
      return t
    }, [])
    for (const [a, z] of joined) {
      const [l, r] = [(u: number) => p.bands(u)[i].v0, (u: number) => p.bands(u)[i].v1]
      b.fill(inCarriage(s) ? Z.strip : isSoft(s) ? Z.planting : Z.paving, surfaceClass(s), patch(all, a, z, l, r), coatOf(s))
      if (s.type === 'sidewalk')
        joints(b, all, a, z, u => middle(p.bands(u)[i]), Math.max(...p.stretches.map((_, k) => base(k, i))))
      // A ditch's bottom and a path's center line follow the strip through every change.
      if (s.type === 'ditch')
        b.fill(Z.paving + 0.5, 'dit-f', patch(all, a, z, u => middle(p.bands(u)[i]) - (r(u) - l(u)) * 0.12, u => middle(p.bands(u)[i]) + (r(u) - l(u)) * 0.12))
      if (s.type === 'path' && markingOf(s) !== 'none')
        b.line(Z.paint, markingOf(s) === 'path-center-white' ? 'wh' : 'yl', all.stations(a, z).map(u => at(u, middle(p.bands(u)[i]))), 1.5, [3, 9])
    }
  })

  // ---- People biking and walking who change strips.
  const bikeSpace = (k: number, side: Side) => {
    const on = p.own(k).filter(x => wide(x) && middle(x) * side > 0)
    return on.find(x => x.s.type === 'path' && mixOf(x.s).some(riderOf)) ?? on.find(x => isBike(x.s)) ?? on.find(x => x.s.type === 'shoulder' && x.v1 - x.v0 >= 4 && x.s.mix?.length !== 0)
  }
  const walkSpace = (k: number, side: Side) => {
    const on = p.own(k).filter(x => wide(x) && middle(x) * side > 0)
    return on.find(x => x.s.type === 'sidewalk') ?? on.find(x => x.s.type === 'path' && mixOf(x.s).some(q => !riderOf(q)))
  }
  /** On a slow street with no bike lane, people biking join the cars: the edge of the outer lane. */
  const joins = (space: typeof bikeSpace, k: number, other: number, side: Side) => {
    if (space !== bikeSpace || (p.stretches[k].speed ?? 99) > 20 || bikeSpace(other, side)?.s.type !== 'path')
      return undefined
    const lanes = p.own(k).filter(x => wide(x) && isLane(x.s) && middle(x) * side > 0)
    return side > 0 ? lanes.at(-1) : lanes[0]
  }
  const aim = (x: Band, side: Side) => isLane(x.s) ? (side > 0 ? x.v1 - 1 : x.v0 + 1) : middle(x)
  const linked: { side: Side, a: number, z: number }[] = []
  for (const { k, r } of tapers) {
    for (const side of SIDES) {
      const go = (space: typeof bikeSpace, paint: (from: Band, to: Band, mid: (u: number) => number, a: number, z: number) => void) => {
        const [from, to] = [space(k - 1, side) ?? joins(space, k - 1, k, side), space(k, side) ?? joins(space, k, k - 1, side)]
        if (!from || !to || from.i === to.i)
          return
        const [a, z] = [round(k - 1) ? r[0] : r[0] - 7, round(k) ? r[1] : r[1] + 7]
        const mid = (u: number) => {
          const t = Math.max(0, Math.min(1, (u - a - 5) / (z - a - 10)))
          return aim(from, side) + (aim(to, side) - aim(from, side)) * t * t * (3 - 2 * t)
        }
        paint(from, to, mid, a, z)
        linked.push({ side, a, z })
      }
      const line = (a: number, z: number) => Array.from({ length: 17 }, (_, j) => a + ((z - a) * j) / 16)
      go(walkSpace, (from, to, mid, a, z) => {
        const w = Math.min(from.v1 - from.v0, to.v1 - to.v0, 8) / 2
        const us = line(a, z)
        b.fill(Z.paving + 0.5, 's-sidewalk', [...us.map(u => at(u, mid(u) - w)), ...us.map(u => at(u, mid(u) + w)).reverse()])
      })
      go(bikeSpace, (from, to, mid, a, z) => {
        const lane = isBike(to.s) || isLane(from.s) ? to.s : from.s
        paintTrack(b, line(a, z).map(u => at(u, mid(u))), { ...lane, direction: undefined }, Math.min(from.v1 - from.v0, to.v1 - to.v0, 8), Z.track)
      })
    }
  }

  // ---- Paint on the road.
  const near = (u: number, f: (typeof p.features)[number], more: number) => Math.abs(u - f.u) < lengthOf(f.f) / 2 + more
  const flatGaps = p.features.filter(q => isCrossing(q.f) || q.f.type.startsWith('speed-')).map((q): [number, number] => {
    const more = q.f.type === 'raised-crosswalk' || q.f.type === 'speed-table' ? 6 : 0.5
    return [q.u - lengthOf(q.f) / 2 - more, q.u + lengthOf(q.f) / 2 + more]
  })
  const cutGaps = p.cuts.map((c): [number, number] => [c.u - 9, c.u + 9])
  const sign = (u: number, side: Side, more: number) => posts.some(q => q.side === side && Math.abs(q.u - u) < more)

  for (const s of p.cfg.signs ?? []) {
    const k = p.stretches.findIndex(q => q.id === s.in)
    if (k < 0 || !shown(k))
      continue
    const u = p.starts[k] + s.at
    const side: Side = s.facing === 'back' ? -1 : 1
    const e = side > 0 ? 1 : 0
    // The widest the road gets beside the sign, since it may stand where the strips change.
    const edge = Math.max(...[-12, -6, 0, 6, 12].map(du => side * row(u + du)[e]))
    posts.push({ sign: s, u, at: u, v: side * edge, foot: road(u)[e], side })
  }

  for (const { k, r } of cores) {
    const s = p.stretches[k]
    const st = strandOf(p, vertical, r[0], r[1], (q, i) => {
      const w = base(k, i)
      const isle = q.type === 'median' && p.isles.some(x => x.u + x.half + x.taper > r[0] && x.u - x.half - x.taper < r[1])
      return w > 0.05 || isle ? { ...q, width: w, items: s.bare?.includes(q.id) ? undefined : q.items } : undefined
    }, !!s.curbless)
    // Two halves of one painted buffer have no line between them.
    paintLines(b, st, r[0], r[1], 0, st.segs.length - 1, flatGaps, (i, j) => st.segs[i].type === 'buffer' && st.segs[j].type === 'buffer', false)
    const free = (u: number, more = 14) => u - more > Math.max(r[0], u0) && u + more < Math.min(r[1], u1) && !p.features.some(q => near(u, q, more)) && !p.cuts.some(c => Math.abs(c.u - u) < more + 5) && !p.isles.some(x => Math.abs(x.u - u) < x.half + x.taper)
    const seek = (from: number, more = 14) => Array.from({ length: 60 }, (_, j) => from + (j % 2 ? 1 : -1) * j * 2).find(u => free(u, more))
    const m = seek((Math.max(r[0], u0) + Math.min(r[1], u1)) / 2 + 18)
    if (m !== undefined) {
      paintArrows(b, st, m, m)
      st.segs.forEach((q, i) => {
        const x = st.bands(m)[i]
        if (isBike(q) && x.v1 - x.v0 > 3)
          bikeStencil(b, st, m + 10, middle(x), x.v1 - x.v0, q, middle(x) < 0 ? -1 : 1)
      })
    }
    paintItems(b, st, () => [r[0], r[1] - 3], 1, (u, q) => {
      const x = st.bands(u).find(z => z.s === q)
      const side: Side = x && middle(x) < 0 ? -1 : 1
      return u > lo && !p.features.some(f => near(u, f, f.f.type === 'driveway' ? (f.f.clearView ?? 12) : 9) && (f.f.type !== 'driveway' || !f.f.side || (f.f.side === 'left' ? -1 : 1) === side))
        && !p.cuts.some(c => Math.abs(c.u - u) < 11) && !(q.type !== 'median' && sign(u, side, 15)) && !linked.some(q2 => q2.side === side && u > q2.a - 7 && u < q2.z + 7)
        && !(k && Math.abs(u - p.starts[k]) < 3)
    })
    st.segs.forEach((q, i) => {
      if (q.type !== 'parking')
        return
      // Parked cars keep clear of crossings, driveways and the zigzag.
      const stops = [r[0], ...[...flatGaps.map((g): [number, number] => [g[0] - 20, g[1] + 20]), ...cutGaps, ...p.features.filter(f => f.f.type === 'driveway').map((f): [number, number] => [f.u - 14, f.u + 14])].sort((x, y) => x[0] - y[0]).flat(), r[1]]
      for (let j = 0; j < stops.length; j += 2) {
        const [x, y] = [Math.max(r[0], stops[j]), Math.min(r[1], stops[j + 1])]
        if (y - x > 20)
          paintParked(b, st, i, x, y - 14)
      }
    })
  }
  for (const { k, r } of tapers) {
    const st = strandOf(p, vertical, r[0], r[1], q => q, true)
    const skip = (i: number, j: number) => {
      const [x, y] = [st.segs[i], st.segs[j]]
      // A strip that is just ending or beginning takes its lines with it.
      const stays = (q: Segment) => {
        const at = p.segs.findIndex(z => z.id === q.id)
        return base(k, at) > 0.05 && base(k - 1, at) > 0.05
      }
      // An edge line belongs to the shoulder or buffer beside the lanes, whichever lane is next to it.
      if (isLane(x) !== isLane(y)) {
        const beside = isLane(x) ? y : x
        if (beside.type === 'shoulder' || (beside.type === 'buffer' && inCarriage(beside)))
          return !stays(beside)
      }
      if (!stays(x) || !stays(y))
        return true
      if (x.type === 'median' || y.type === 'median')
        return !inCarriage(x) && !inCarriage(y)
      if (inCarriage(x) && inCarriage(y))
        return !(isLane(x) && isLane(y) && dirOfLane(x) !== dirOfLane(y))
      return !p.stretches[k].curbless || !p.stretches[k - 1].curbless
    }
    if (k)
      paintLines(b, st, r[0], r[1], 0, st.segs.length - 1, flatGaps, skip, false)
  }
  p.segs.forEach((s, i) => {
    if (s.type !== 'median')
      return
    const st = strandOf(p, vertical, lo, hi, q => q === s ? { ...s, surface: s.id === ISLE ? 'concrete' : s.surface } : undefined, false)
    for (const [a, z] of runs) {
      let from: number | undefined
      const step = 1.5
      for (let u = a; u <= z + step; u += step) {
        const on = u <= z && p.bands(u)[i].v1 - p.bands(u)[i].v0 > 0.3
        if (on && from === undefined)
          from = u
        if (!on && from !== undefined) {
          // Where another form of the same median takes over (one with trees, say), the two meet with no gap.
          const meets = (at: number, before: boolean) => p.starts.find((x, k) => k > 0 && k < count && Math.abs(x - at) < 2 * step && p.goesOn(before ? k - 1 : k, i) && base(before ? k - 1 : k, i) < 0.05)
          const [x, y] = [meets(from, true), meets(u, false)]
          paintMedian(b, st, 0, x ?? from, y === undefined ? Math.min(u - step, z) : y - 0.02, [], u > hi || y !== undefined, from <= lo + 0.1 || x !== undefined)
          from = undefined
        }
      }
    }
  })

  // ---- Things across the road.
  const tabled = (q: (typeof p.features)[number]) => isCrossing(q.f) && p.features.some(t => t.f.type === 'speed-table' && Math.abs(t.u - q.u) + lengthOf(q.f) / 2 <= lengthOf(t.f) / 2)
  for (const q of p.features) {
    const { f, u } = q
    if (u < u0 - 1 || u > u1 + 1)
      continue
    const len = lengthOf(f)
    const [a, z] = [u - len / 2, u + len / 2]
    const [c0, c1] = road(u)
    const bs = p.bands(u).filter(wide)
    const meds = bs.filter(x => x.s.type === 'median' && x.v1 - x.v0 >= 3)
    /** The roadway from curb to curb, less any island. */
    const pieces: [number, number][] = []
    let from = c0
    for (const m of meds) {
      pieces.push([from, m.v0])
      from = m.v1
    }
    pieces.push([from, c1])
    const table = () => pieces.forEach(([x, y]) => b.fill(Z.table, 'tb', patch(all, a, z, x, y)))
    const outline = poly(patch(all, a, z, c0, c1))
    let spot: [number, number] = [u, c1 * 0.5]
    let glow = outline
    if (isCrossing(f)) {
      const { crossed, warnings } = crossing(f, bs.map(x => ({ i: x.i, s: x.s })))
      const own = p.own(q.k)
      const inner = (x: Band) => x.v0 >= c0 - 0.1 && x.v1 <= c1 + 0.1
      // Paved from the roadway to the sidewalk or path on each side.
      for (const side of f.across ? [] : SIDES) {
        const out = bs.filter(x => !inner(x) && middle(x) * side > 0)
        const goal = side > 0 ? out.find(x => x.s.type === 'sidewalk' || x.s.type === 'path') : out.findLast(x => x.s.type === 'sidewalk' || x.s.type === 'path')
        if (goal)
          b.fill(Z.paving + 0.6, 's-sidewalk', patch(all, a - 0.5, z + 0.5, side > 0 ? c1 : middle(goal), side > 0 ? middle(goal) : c0))
      }
      for (const m of meds) {
        b.fill(Z.islandEdge + 0.5, 's-sidewalk', patch(all, a, z, m.v0, m.v1))
        if (m.v1 - m.v0 >= 5) {
          paintWarning(b, all, a, z, m.v0, 1)
          paintWarning(b, all, a, z, m.v1, -1)
        }
      }
      const raised = f.type === 'raised-crosswalk' && !tabled(q)
      if (raised) {
        table()
        pieces.forEach(([x, y]) => paintRamps(b, all, a, z, x, y))
      }
      const bars = f.marking === 'lines' ? 'lines' as const : 'bars' as const
      const on = bs.filter(x => crossed.includes(x.i) && x.s.type !== 'median')
      const groups: [number, number][] = []
      for (const x of on) {
        const g = groups.at(-1)
        if (g && Math.abs(g[1] - x.v0) < 0.1)
          g[1] = x.v1
        else
          groups.push([x.v0, x.v1])
      }
      for (const [x, y] of groups) paintBars(b, all, a, z, x, y, bars)
      if (f.detectableWarnings !== false && !p.stretches[q.k].curbless) {
        for (const w of warnings) {
          const x = p.bands(u)[w.i]
          if (x && x.s.type !== 'median')
            paintWarning(b, all, a, z, w.edge === 'start' ? x.v0 : x.v1, w.edge === 'start' ? 1 : -1)
        }
      }
      if (p.cfg.cast !== 'none' && !f.across && c1 - c0 > 14 && own.length)
        putWalker(b, at(u - 1.5, c0 + (c1 - c0) * 0.24), n, q.k + 1, (['walker', 'adult-child', 'cane', 'walker-dress'] as const)[q.k % 4])
      spot = [u, c0 + (c1 - c0) * 0.7]
    }
    else if (f.type === 'speed-table') {
      table()
      pieces.forEach(([x, y]) => paintRamps(b, all, a, z, x, y))
      spot = [z - 3, c0 + (c1 - c0) * 0.72]
    }
    else if (f.type === 'speed-hump') {
      pieces.forEach(([x, y]) => {
        b.fill(Z.table, 'tb', patch(all, a, z, x, y))
        const w = Math.round(y - x)
        b.put(Z.table + 0.1, at(z - 3, (x + y) / 2), turnOf([-d[0], -d[1]]), `ramp-${w}`, () => crosswalkRamp(w))
        b.put(Z.table + 0.1, at(a + 3, (x + y) / 2), turnOf(d), `ramp-${w}`, () => crosswalkRamp(w))
      })
    }
    else if (f.type === 'speed-cushion') {
      for (const x of bs.filter(t => isLane(t.s))) {
        const c = middle(x)
        b.fill(Z.table, 'tb', patch(all, a, z, c - 3, c + 3))
        b.put(Z.table + 0.1, at(z - 3, c), turnOf([-d[0], -d[1]]), 'ramp-6', () => crosswalkRamp(6))
        b.put(Z.table + 0.1, at(a + 3, c), turnOf(d), 'ramp-6', () => crosswalkRamp(6))
      }
    }
    else if (f.type === 'refuge-island') {
      const m = meds[0]
      if (m) {
        spot = [z - 4, middle(m)]
        glow = poly(patch(all, a, z, m.v0, m.v1))
      }
    }
    else if (f.type === 'phb' || f.type === 'rrfb') {
      for (const side of SIDES)
        b.put(Z.sign, at(u + side * 9, side > 0 ? c1 + 4 : c0 - 4), 0, `beacon-${f.type}`, () => f.type === 'phb' ? HYBRID : signArt.beacon, 2.4)
      spot = [u + 9, c1 + 4]
      glow = ''
    }
    else if (f.type === 'driveway') {
      for (const side of f.side === 'left' ? [-1] as const : f.side === 'right' ? [1] as const : SIDES) {
        const [c, far] = side > 0 ? [c1, v1 + 5] : [c0, v0 - 5]
        // Under the sidewalk and bike lane, which run straight across it.
        b.fill(Z.planting + 0.5, 'c-drive', patch(all, a, z, Math.min(c, far), Math.max(c, far)))
        spot = [u, c + side * 3]
      }
      glow = ''
    }
    lit.push({ ids: [`feature:${f.id}`], d: glow, u: spot[0], v: spot[1] })
    const text = f.label ?? (tabled(q) ? 'Raised crosswalk' : featureLabel(f))
    if (text)
      spots.push({ id: `feature:${f.id}`, text, u: spot[0], v: spot[1], rank: 2 })
  }
  p.stretches.forEach((s, k) => {
    if (!s.island || !shown(k))
      return
    const u = (p.starts[k] + p.starts[k + 1]) / 2
    const x = p.bands(u).find(q => q.s.type === 'median')
    if (!x)
      return
    lit.push({ ids: [`island:${s.id}`], d: poly(patch(all, u - s.island.length / 2, u + s.island.length / 2, x.v0, x.v1)), u, v: middle(x) })
    spots.push({ id: `island:${s.id}`, text: s.island.label ?? 'Island that shifts drivers', u, v: middle(x) + 1, rank: 1, fact: s.island.width })
  })

  // ---- Roundabouts: the road is their W and E legs.
  p.stretches.forEach((s, k) => {
    if (!s.circle || !shown(k))
      return
    const c = s.circle
    const half = (p.starts[k + 1] - p.starts[k]) / 2
    const o = at(p.starts[k] + half, 0)
    const segs = p.own(k).filter(x => wide(x) && x.s.id !== ISLE).map(x => ({ ...x.s, width: x.v1 - x.v0 }))
    const turn = vertical ? 90 : 0
    const reach = Math.max(-v0, v1) + 20
    const across = (id: 'N' | 'S', bearing: number) => c.legs?.[id] === false || !c.side ? false as const : { ...c.legs?.[id], bearing: (bearing + turn) % 360, length: reach }
    const cfg: CircleJunction = {
      ...c,
      kind: 'intersection',
      form: 'circle',
      main: { kind: 'street', segments: segs, curbless: s.curbless },
      legs: {
        ...c.legs,
        W: { ...c.legs?.W, segments: flip(segs), bearing: (270 + turn) % 360, length: half + 0.4 },
        E: { ...c.legs?.E, segments: segs, bearing: 90 + turn, length: half + 0.4 },
        N: across('N', 0),
        S: across('S', 180),
      },
      cast: p.cfg.cast ?? c.cast,
    }
    const made = buildCircle(cfg, { o, reach: () => reach }, `${s.id}.`)
    b.take(made.draw.scene)
    const named = new Set<string>()
    const pick = (test: RegExp, rank: number, far = false) => {
      const found = made.draw.scene.parts.filter(q => test.test(q.id.slice(s.id.length + 1)))
      // The one nearest the labels, unless it would hide the circle itself.
      const q = found.sort((x, y) => (dot(y.at, n) - dot(x.at, n)) * (far ? -1 : 1))[0]
      if (q && !named.has(q.label)) {
        named.add(q.label)
        spots.push({ id: `circle:${s.id}`, text: q.label, u: dot(q.at, d), v: dot(q.at, n), rank })
      }
    }
    lit.push({ ids: [`circle:${s.id}`], d: circleAt(o, (c.diameter ?? 120) / 2), u: dot(o, d), v: 0 })
    pick(/^truckapron/, 4)
    pick(/^crosswalk:E/, 3)
    pick(/^bikepath/, 3)
    const south = made.arms.find(q => q.id === 'S')
    if (south && c.names?.side)
      spots.push({ id: `cross:${s.id}`, text: c.names.side, u: dot(o, d) + 4, v: Math.min(v1 - 6, (c.diameter ?? 120) / 2 + ROUND - 8), rank: 2 })
  })

  land(b, p, { vertical, lo, hi, u0, u1, v0, v1, row, shown })
  if (p.cfg.cast !== 'none')
    cast()

  // ---- Zigzags, across the road and the land beside it.
  for (const c of p.cuts) {
    if (c.u < u0 || c.u > u1)
      continue
    const [x, y] = [v0 - 4, v1 + 4]
    const teeth = Math.max(4, Math.round((y - x) / 11))
    const zig = (du: number) => Array.from({ length: teeth + 1 }, (_, j): P => at(c.u + du + (j % 2 ? 2.2 : -2.2), x + ((y - x) * j) / teeth))
    b.fill(Z.cover, 'c-gap', [...zig(-3), ...zig(3).reverse()])
    for (const du of [-3, 3])
      b.line(Z.cover + 1, 'zig', zig(du), 1.3)
  }

  const { scene } = b
  scene.shapes.sort((x, y) => x.z - y.z)
  scene.placed.sort((x, y) => x.z - y.z)
  return { u0, u1, v0, v1, scene, spots, posts, lit }

  /** A sparse, lawful scene: a car now and then in each lane, riders and walkers where they belong. */
  function cast() {
    const clear = (u: number, more: number) => u > u0 + 10 && u < u1 - 10 && !p.features.some(q => near(u, q, more)) && !p.cuts.some(c => Math.abs(c.u - u) < more + 4) && !linked.some(q => u > q.a - 4 && u < q.z + 4)
    p.stretches.forEach((s, k) => {
      if (!shown(k) || s.circle)
        return
      const [a, z] = [Math.max(u0, p.starts[k]), Math.min(u1, p.starts[k + 1])]
      const put = (from: number, step: number, more: number, go: (u: number, j: number) => void) => {
        for (let u = a + from, j = 0; u < z - 8; u += step, j++) {
          const spot = [0, 6, -6, 12, -12, 18].map(q => u + q).find(q => q > a + 6 && q < z - 6 && clear(q, more))
          if (spot !== undefined)
            go(spot, j)
        }
      }
      for (const x of p.own(k)) {
        if (!wide(x))
          continue
        const w = x.v1 - x.v0
        const v = (u: number) => middle(p.bands(u)[x.i])
        const back = dirOfLane(x.s) === 'inbound'
        const h: P = back ? [-d[0], -d[1]] : d
        if (x.s.type === 'travel-lane' && w > 7)
          put(back ? 24 + (x.i * 13) % 20 : 48 + (x.i * 13) % 20, 104, 11, (u, j) => putCar(b, at(u, v(u)), h, x.i + j * 3 + k))
        if (isBike(x.s))
          put(back ? 62 : 28, 150, 7, (u, j) => putRider(b, at(u, v(u)), h, k + j))
        const on: StripUser[] = x.s.type === 'path' || x.s.type === 'shoulder' ? (x.s.type === 'path' ? mixOf(x.s) : x.s.mix ?? []) : []
        on.forEach((who, j) => put(22 + j * 34, 130, 7, (u) => {
          const out = middle(x) < 0
          const mine = x.s.type === 'path' ? j % 2 === 0 : !out
          const dv = x.s.type === 'path' ? (mine ? w / 4 : -w / 4) : 0
          b.put(Z.mover + 1, at(u, v(u) + dv), turnOf(mine ? d : [-d[0], -d[1]]), `user-${who}-${j % 3}`, () => userTop(who, j, true))
        }))
        if (x.s.type === 'sidewalk' && w > 3.5)
          put(middle(x) < 0 ? 40 : 18, 72, 4, (u, j) => b.put(Z.mover + 1, at(u, v(u) + (j % 2 ? 1.4 : -1.2)), turnOf(j % 2 ? d : [-d[0], -d[1]]), `walk-${(k + j) % 4}`, () => pedestrianTop((['walker', 'stroller', 'walker-dress', 'wheelchair'] as const)[(k + j) % 4], (k + j) % 3, true)))
      }
    })
  }
}

const circleAt = ([x, y]: P, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`

interface Land { vertical: boolean, lo: number, hi: number, u0: number, u1: number, v0: number, v1: number, row: (u: number) => [number, number], shown: (k: number) => boolean }

/** A small repeatable number from 0 to 1. */
const chance = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return x - Math.floor(x)
}

/** What lies beside the road: crops, trees, lawns with houses, or a wall of buildings. */
function land(b: Draw, p: Plan, o: Land) {
  const { at } = placer(o.vertical)
  p.stretches.forEach((s, k) => {
    if (!o.shown(k) || s.circle)
      return
    const [a, z] = [k ? p.starts[k] : o.lo, k < p.stretches.length - 1 ? p.starts[k + 1] : o.hi]
    if (a >= o.hi || z <= o.lo)
      return
    for (const side of SIDES) {
      const kind: FrontageType = s.frontage?.[side < 0 ? 'left' : 'right'] ?? 'lawn'
      const own = p.own(k)
      const inner = side < 0 ? own[0].v0 : own[own.length - 1].v1
      const outer = (side < 0 ? o.v0 : o.v1) + side * 6
      const edge = (u: number) => o.row(u)[side < 0 ? 0 : 1]
      const box = (u0: number, u1: number, v0: number, v1: number): P[] => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)]
      const drives = p.features.filter(q => q.f.type === 'driveway' && (!q.f.side || (q.f.side === 'left') === (side < 0)))
      const blocked = (x: number, y: number) => drives.some(q => q.u + lengthOf(q.f) / 2 + 2 > x && q.u - lengthOf(q.f) / 2 - 2 < y)
      const zone = () => patch(strandOf(p, o.vertical, o.lo, o.hi, q => q, false), Math.max(a, o.lo), Math.min(z, o.hi), edge, outer)
      if (kind === 'field') {
        b.fill(Z.lot, 'field', zone())
        for (let v = Math.abs(inner) + 5; v < Math.abs(outer); v += 4.5)
          b.line(Z.lot + 1, 'crop', [at(a + 1, side * v), at(z - 1, side * v)], 1.5, [7, 1.6])
      }
      else if (kind === 'woods') {
        b.fill(Z.lot, 'woods', zone())
        for (let v = Math.abs(inner) + 9, r = 0; v < Math.abs(outer) + 6; v += 11, r++) {
          for (let u = a + 5 + (r % 2) * 6; u < z - 3; u += 12) {
            const [x, y] = [u + chance(u, v) * 5 - 2.5, v + chance(v, u) * 5 - 2.5]
            const h = 20 + Math.floor(chance(x, y) * 3) * 6
            if (y - h * 0.34 > Math.abs(inner) - 3)
              b.put(Z.tree, at(x, side * y), 0, `wood-${h}-${Math.floor(chance(y, x) * 3)}`, ids => treeTop(ids, h, h + Math.floor(chance(y, x) * 3)))
          }
        }
      }
      else if (kind === 'buildings') {
        for (let u = a + (k ? 5 : 0), j = 0; u < z - 12; j++) {
          const w = Math.min(z - u - 1, 26 + Math.floor(chance(k * 7 + j, side + 3) * 4) * 7)
          const v = inner + side * 0.6
          if (!blocked(u, u + w)) {
            const roof = box(u, u + w, v, outer)
            b.fill(Z.lot + 1, `roof c-roof-${(j + k + (side > 0 ? 1 : 0)) % 3}`, roof)
            b.line(Z.lot + 2, 'roof-e', roof, 1.4, undefined, true)
            b.line(Z.lot + 2, 'roof-e', box(u + 2, u + w - 2, v + side * 2, outer + side * 9), 0.9, undefined, true)
            if (Math.abs(outer - v) > 18 && w > 26)
              b.fill(Z.lot + 3, 'c-vent', box(u + w * 0.35, u + w * 0.35 + 5, v + side * 9, v + side * 14))
          }
          else {
            // Step past the driveway instead of building over it.
            const q = drives.find(x => x.u + lengthOf(x.f) / 2 + 2 > u && x.u - lengthOf(x.f) / 2 - 2 < u + w)!
            const room = q.u - lengthOf(q.f) / 2 - 3 - u
            if (room > 14) {
              const roof = box(u, u + room, v, outer)
              b.fill(Z.lot + 1, `roof c-roof-${j % 3}`, roof)
              b.line(Z.lot + 2, 'roof-e', roof, 1.4, undefined, true)
            }
            u = q.u + lengthOf(q.f) / 2 + 3
            continue
          }
          u += w + (j % 4 === 3 ? 9 : 0.8)
        }
      }
      else if (kind === 'parking-lot') {
        b.fill(Z.lot, 'lot', zone())
        for (let u = a + 6; u < z - 4; u += 9)
          b.line(Z.lot + 1, 'wh', [at(u, inner + side * 5), at(u, inner + side * 23)], 1.2)
      }
      else {
        // Houses set back behind a lawn, with a shrub or a tree between them.
        for (let u = a + 14, j = 0; u < z - 26; u += 52, j++) {
          const set = 9 + (j % 2) * 3
          const [x, y] = [inner + side * set, inner + side * (set + 24)]
          if (Math.abs(outer - inner) > set + 4 && !blocked(u, u + 30)) {
            const roof = box(u, u + 30, x, y)
            b.fill(Z.lot + 1, 'roof c-roof-1', roof)
            b.line(Z.lot + 2, 'roof-e', roof, 1.4, undefined, true)
            b.line(Z.lot + 2, 'roof-e', [at(u, (x + y) / 2), at(u + 30, (x + y) / 2)], 1.1)
          }
          if (!blocked(u + 34, u + 46))
            b.put(Z.tree, at(u + 41, inner + side * 8), 0, `yard-${j % 2}`, ids => j % 2 ? treeTop(ids, 20, 5) : shrubTop(ids, 6, 2))
        }
      }
    }
  })
}
