// Painting a strand: its strips, lane lines, arrows and street items, and the
// things laid across it (crosswalks, stop lines, yield teeth, breaks).
import type { Segment } from '../types'
import type { LaneArrow } from './types'
import type { Coat, Draw } from './scene'
import type { Strand } from './strand'
import { barrierTop, bikeLaneSymbol, bollardTop, crosswalkRamp, laneArrow, onBikePaint, runTop, seedOf, sharrow, streetItemTop, vehicleTop } from '../art'
import { isGrassed, isRail, isRaisedBuffer, levelOf, markingOf, RUN_ITEMS, surfaceOf } from '../geometry'
import { add, type P, right, turnOf } from './geom'
import { arrowArt } from './glyphs'
import { LEVEL, Z } from './scene'
import { dirOfLane, isBike, isLane, isWalk, outline, roadSpan } from './strand'

export const coatOf = (s: Segment): Coat | undefined => {
  if (isGrassed(s))
    return 'grass'
  const f = surfaceOf(s)
  return f === 'red' || f === 'brick-red' ? 'red' : f === 'gravel' ? 'gravel' : f === 'brick' ? 'brick' : undefined
}
export const surfaceClass = (s: Segment) => `s-${s.type}${s.surface && !isGrassed(s) ? ` sf-${s.surface}` : ''}`

const edgeOf = (st: Strand, i: number, side: 0 | 1) => (u: number) => {
  const b = st.bands(u)[i]
  return side ? b.v1 : b.v0
}

/** A quarter of a strand: u0 to u1 along, v0 to v1 across (either end may be a function of u). */
export function patch(st: Strand, u0: number, u1: number, v0: number | ((u: number) => number), v1: number | ((u: number) => number)): P[] {
  const f = (v: typeof v0) => typeof v === 'number' ? () => v : v
  return outline(st, u0, u1, f(v0), f(v1))
}

export interface StripRange {
  /** Where a strip starts and ends along the strand; undefined leaves it out. */
  (i: number, s: Segment): [number, number] | undefined
}

/** Fills every strip over its range. Travel lanes on plain asphalt are left to the roadway under them. */
export function paintStrips(b: Draw, st: Strand, range: StripRange, bend: (u: number, v: number) => number = () => 0) {
  const [r0, r1] = roadSpan(st.segs)
  st.segs.forEach((s, i) => {
    const r = range(i, s)
    if (!r || r[1] - r[0] < 0.5)
      return
    const inner = i >= r0 && i <= r1
    const pts = patch(st, r[0], r[1], edgeOf(st, i, 0), edgeOf(st, i, 1))
    if (inner && surfaceOf(s) === 'asphalt' && !isGrassed(s) && s.type !== 'median')
      return
    if (s.type === 'median')
      return
    b.fill(inner ? Z.strip : isGrassed(s) ? Z.planting : Z.paving, surfaceClass(s), pts, coatOf(s))
    if (isWalk(s) && s.type === 'sidewalk')
      joints(b, st, r[0], r[1], (u) => {
        const v = (edgeOf(st, i, 0)(u) + edgeOf(st, i, 1)(u)) / 2
        return v + bend(u, v)
      }, s.width)
  })
}

/** Sidewalk score joints every 5 ft: one dashed band as wide as the walk. */
export function joints(b: Draw, st: Strand, u0: number, u1: number, v: (u: number) => number, w: number) {
  if (w > 1.5 && u1 - u0 > 5)
    b.band(Z.joint, 'jt', st.stations(u0, u1).map(u => st.at(u, v(u))), w - 0.4, [0.28, 4.72])
}

/** Raised medians: a rounded planted (or, when narrow, paved) island from u0 to u1, with gaps left open. */
export function paintMedian(b: Draw, st: Strand, i: number, u0: number, u1: number, gaps: [number, number][] = [], open = false, flat = u0 <= st.lo + 0.01) {
  const s = st.segs[i]
  // Only where the island has any width: a refuge that widens out of a center line starts where it is 1.5 ft wide.
  // At the very start (two legs' medians meeting, a road's joint) it runs on instead of ending in a nose.
  const wideAt = (u: number) => st.bands(u)[i].v1 - st.bands(u)[i].v0 >= 1.5
  while (u0 < u1 && !wideAt(u0)) u0 += 1
  if (!wideAt(u1))
    open = false
  while (u1 > u0 && !wideAt(u1)) u1 -= u1 - u0 > 300 ? 20 : 1
  const cuts = [u0, ...gaps.filter(g => g[1] > u0 && g[0] < u1).sort((p, q) => p[0] - q[0]).flat(), u1]
  for (let k = 0; k < cuts.length; k += 2) {
    const [a, z] = [cuts[k], cuts[k + 1]]
    if (z - a < 1)
      continue
    const us = st.stations(a, z)
    const L: P[] = []
    const R: P[] = []
    for (const u of us) {
      const { v0, v1 } = st.bands(u)[i]
      if (v1 - v0 < 0.3)
        continue
      // Rounded ends where the island stops; the far end runs off the drawing.
      const w = (v1 - v0) / 2
      const near = Math.min(u - a, open && k === cuts.length - 2 ? 1e3 : z - u)
      if (near > w || w > 14) {
        L.push(st.at(u, v0))
        R.push(st.at(u, v1))
      }
    }
    const nose = (u: number, out: 1 | -1): P[] => {
      const inU = u + out * 0
      const m = st.bands(inU)[i]
      const w = Math.min((m.v1 - m.v0) / 2, 12)
      if (w < 0.15)
        return [st.at(u, (m.v0 + m.v1) / 2)]
      const wide = (m.v1 - m.v0) / 2 - w
      const c = (m.v0 + m.v1) / 2
      const n = 8
      // Half an ellipse: flatter than a half circle on wide islands.
      const depth = Math.min(w, (z - a) / 2)
      return Array.from({ length: n + 1 }, (_, j): P => {
        const t = -Math.PI / 2 + (Math.PI * j) / n
        return st.at(u + out * depth * (1 - Math.cos(t)), c + Math.sin(t) * w + Math.sign(Math.round(Math.sin(t) * 10)) * wide)
      })
    }
    const start = flat && k === 0 ? [st.at(a, st.bands(a)[i].v0), st.at(a, st.bands(a)[i].v1)] : nose(a, 1)
    const end = open && k === cuts.length - 2 ? [st.at(z, st.bands(z)[i].v1), st.at(z, st.bands(z)[i].v0)] : nose(z, -1).reverse()
    const pts = [...start, ...R, ...end, ...L.reverse()]
    const paved = s.type === 'median' && (s.surface === 'concrete' || Math.max(...us.map(u => st.bands(u)[i].v1 - st.bands(u)[i].v0)) < 4)
    b.fill(Z.island, paved ? 's-sidewalk' : 's-median', pts, paved ? undefined : 'grass')
    if (flat && k === 0)
      b.line(Z.islandEdge, 'curb', [...pts.slice(1), pts[0]], 1.4)
    else
      b.line(Z.islandEdge, 'curb', pts, 1.4, undefined, true)
  }
}

interface Line { dv: number, cls: string, dash?: number[], bike?: boolean }
const STRIPE = 0.55

/** The paint between two neighboring strips (the Top down street view's rules). */
function lineBetween(s: Segment, n: Segment, curbless: boolean): Line[] {
  const some = (f: (q: Segment) => boolean) => f(s) || f(n)
  if (s.type === 'median' || n.type === 'median') {
    if (!some(q => isLane(q) || q.type === 'shoulder'))
      return []
    // Yellow on a driver's left, white on the right: an island beside a right-turn lane has white edges.
    const onRight = (isLane(s) && dirOfLane(s) === 'outbound') || (isLane(n) && dirOfLane(n) === 'inbound')
    return [{ dv: s.type === 'median' ? 0.8 : -0.8, cls: onRight ? 'wh' : 'yl' }]
  }
  if (isRaisedBuffer(s) || isRaisedBuffer(n))
    return [{ dv: 0, cls: 'ed' }]
  if (some(q => q.type === 'divider'))
    return [{ dv: 0, cls: 'ed' }]
  if (some(q => q.type === 'buffer'))
    return [{ dv: s.type === 'buffer' ? -0.4 : 0.4, cls: 'wh' }]
  if (some(q => q.type === 'platform') && some(isLane))
    return [{ dv: 0, cls: 'cb' }]
  if (some(q => q.type === 'shoulder') && some(isLane))
    return [{ dv: 0, cls: some(q => q.variant === 'inside') ? 'yl' : 'wh' }]
  if (some(q => q.line === 'dashed') && some(isLane))
    return [{ dv: 0, cls: 'wh', dash: [3, 3] }]
  if (isLane(s) && isLane(n)) {
    if ((s.marking === 'none' && n.marking === 'none') || (isRail(s) && isRail(n)))
      return []
    if (dirOfLane(s) !== dirOfLane(n))
      return [{ dv: -STRIPE, cls: 'yl' }, { dv: STRIPE, cls: 'yl' }]
    return [{ dv: 0, cls: 'wh', dash: s.type === 'turn-lane' || n.type === 'turn-lane' ? undefined : [10, 30] }]
  }
  if (some(q => q.type === 'parking' && q.marking === 'none'))
    return []
  if (some(isLane) && some(q => isBike(q) || q.type === 'parking'))
    return [{ dv: 0, cls: 'wh' }]
  if (some(isBike) && some(q => q.type === 'parking'))
    return [{ dv: 0, cls: 'wh' }]
  return curbless || levelOf(s) !== levelOf(n) || some(q => isWalk(q)) ? [{ dv: 0, cls: 'ed' }] : []
}

/** Lane lines from u0 to u1 between the strips inside [i0, i1]. `along: false` leaves out what runs along a ditch or a path. */
export function paintLines(b: Draw, st: Strand, u0: number, u1: number, i0: number, i1: number, gaps: [number, number][] = [], skip: (i: number, j: number) => boolean = () => false, along = true) {
  const us = st.stations(u0, u1)
  const runs: { i: number, j: number, k0: number, k1: number }[] = []
  for (let k = 0; k < us.length - 1; k++) {
    const m = (us[k] + us[k + 1]) / 2
    if (gaps.some(g => m > g[0] && m < g[1]))
      continue
    const shown = st.bands(m).filter(x => x.v1 - x.v0 > 0.05 && x.i >= i0 && x.i <= i1)
    for (let n = 0; n < shown.length - 1; n++) {
      const [i, j] = [shown[n].i, shown[n + 1].i]
      const last = runs.findLast(r => r.i === i && r.j === j)
      if (last && last.k1 === k)
        last.k1++
      else
        runs.push({ i, j, k0: k, k1: k + 1 })
    }
  }
  for (const r of runs) {
    if (skip(r.i, r.j))
      continue
    for (const l of lineBetween(st.segs[r.i], st.segs[r.j], st.curbless))
      b.line(l.cls === 'ed' ? Z.joint : Z.paint, l.cls, us.slice(r.k0, r.k1 + 1).map(u => st.at(u, st.bands(u)[r.j].v0 + l.dv)), 1.5, l.dash)
  }
  // Buffers: white diagonals, every 8 ft.
  st.segs.forEach((s, i) => {
    if (s.type !== 'buffer' || s.marking === 'none' || isRaisedBuffer(s) || (s.items ?? []).some(it => RUN_ITEMS.has(it.type)) || i < i0 || i > i1)
      return
    for (let u = u0 + 4; u < u1 - 4; u += 8) {
      const x = st.bands(u)[i]
      if (x.v1 - x.v0 > 1.2 && !gaps.some(g => u > g[0] - 3 && u < g[1] + 3))
        b.line(Z.paint, 'wh', [st.at(u, x.v0 + 0.4), st.at(u + (x.v1 - x.v0) - 0.8, x.v1 - 0.4)], 1.2)
    }
  })
  // Rails, a ditch's bottom, a path's or two-way bike lane's center line.
  st.segs.forEach((s, i) => {
    const line = (dv: number) => us.map((u) => {
      const x = st.bands(u)[i]
      return st.at(u, (x.v0 + x.v1) / 2 + dv)
    })
    if (isRail(s)) {
      if (surfaceOf(s) === 'gravel')
        b.band(Z.paint - 1, 'tie', line(0), 8.4, [0.8, 1.4])
      b.band(Z.paint, 'rail', line(-2.35), 0.45)
      b.band(Z.paint, 'rail', line(2.35), 0.45)
    }
    if (!along)
      return
    if (s.type === 'ditch')
      b.band(Z.paving + 0.5, 'dit', line(0), s.width * 0.24)
    if (s.type === 'path' && markingOf(s) !== 'none')
      b.line(Z.paint, markingOf(s) === 'path-center-white' ? 'wh' : 'yl', line(0), 1.5, [3, 9])
  })
}

/** Turn, straight and bike arrows near u; `arrows` overrides what a lane shows. */
export function paintArrows(b: Draw, st: Strand, u: number, uOut: number, arrows: Record<string, LaneArrow> = {}, only?: (s: Segment, i: number) => boolean) {
  const [r0, r1] = roadSpan(st.segs)
  const lanes = st.segs.map((s, i) => ({ s, i })).filter(x => isLane(x.s) && !isRail(x.s))
  for (const { s, i } of lanes) {
    if ((only && !only(s, i)) || (s.marking === 'none' && !arrows[s.id]))
      continue
    const dirs = dirOfLane(s) === 'both' ? (s.marking === 'sharrow' ? ['inbound', 'outbound'] as const : []) : [dirOfLane(s) as 'inbound' | 'outbound']
    for (const d of dirs) {
      const at = d === 'inbound' ? u : uOut
      if (at < st.lo + 5 || at > st.hi - 5)
        continue
      const x = st.bands(at)[i]
      if (x.v1 - x.v0 < 6)
        continue
      const v = dirOfLane(s) === 'both' ? (d === 'inbound' ? (3 * x.v0 + x.v1) / 4 : (x.v0 + 3 * x.v1) / 4) : (x.v0 + x.v1) / 2
      const h = st.head(at)
      const turn = turnOf(d === 'inbound' ? [-h[0], -h[1]] : h)
      if (s.marking === 'sharrow') {
        b.put(Z.stencil, st.at(at, v), turn, 'sharrow', () => sharrow(true))
        continue
      }
      const byCurb = i === lanes[0].i || i === lanes[lanes.length - 1].i || i === r0 || i === r1
      const kind = arrows[s.id] ?? (s.type === 'turn-lane' ? (byCurb && lanes.length > 2 && !st.segs.slice(Math.max(0, i - 1), i + 2).some(q => q.type === 'median') ? 'right' : 'left') : 'through')
      if (kind !== 'none')
        b.put(Z.stencil, st.at(at, v), turn, `arrow-${kind}`, () => arrowArt(kind))
    }
  }
}

/** Bike symbols with their arrow on a band running along a strand; `v` is its middle. */
export function bikeStencil(b: Draw, st: Strand, u: number, v: number, w: number, s: Segment, side: 1 | -1) {
  if (markingOf(s) !== 'bike-symbol' || u > st.hi - 6)
    return
  const green = surfaceOf(s) === 'green'
  const h = st.head(u)
  const one = (dv: number, inward: boolean) => {
    const d: P = inward ? [-h[0], -h[1]] : h
    b.put(Z.stencil, st.at(u, v + dv), turnOf(d), `bike-${green}`, () => onBikePaint(green, `<g transform="translate(0 -2.6)">${bikeLaneSymbol(true)}</g><g transform="translate(0 3.2)">${laneArrow(4.2, true)}</g>`))
  }
  const d = s.direction ?? (side < 0 ? 'inbound' : 'outbound')
  if (d === 'both') {
    one(-w / 4, true)
    one(w / 4, false)
  }
  else {
    one(0, d === 'inbound')
  }
}

/** Trees, lights, posts and barriers standing in the strips. */
export function paintItems(b: Draw, st: Strand, range: StripRange, step = 1, clear: (u: number, s: Segment) => boolean = () => true) {
  st.segs.forEach((s, i) => {
    const r = range(i, s)
    if (!r || !s.items?.length)
      return
    const kinds = [...new Set(s.items.map(it => it.type))]
    for (const it of s.items) {
      const run = !it.spacing && RUN_ITEMS.has(it.type)
      const place = (u: number) => {
        const x = st.bands(u)[i]
        const w = x.v1 - x.v0
        const k = kinds.indexOf(it.type)
        const v = x.v0 + (it.offset ?? (kinds.length > 1 && it.type !== 'tree' && w < 5 ? w / 2 : kinds.length > 1 && it.type !== 'tree' ? ((k + 1) * w) / (kinds.length + 1) : w / 2))
        const toward = ((x.v0 + x.v1) / 2 < 0 ? 1 : -1) as 1 | -1
        return { v, toward, w }
      }
      // Art runs along +y with its open side at +x; heading out along the strand, +x is to the left.
      if (run) {
        for (let u = r[0] + 5; u < r[1]; u += 10) {
          const { v, toward } = place(u)
          b.put(Z.thing, st.at(u, v), turnOf(st.head(u)), `run-${it.type}-${toward}`, () => it.type === 'barrier' ? barrierTop(10) : runTop(it.type, 10, (-toward) as 1 | -1))
        }
        continue
      }
      const posts = it.type === 'bollard' && !it.spacing
      if (!posts && !it.spacing)
        continue
      const gap = (posts ? 10 : it.spacing!) * step
      const phase = posts ? 5 : it.type === 'tree' ? 14 : gap >= 60 ? 29 : gap / 2 + 14
      for (let u = r[0] + phase; u < r[1] + 6; u += gap) {
        const { v, toward, w } = place(Math.min(u, r[1]))
        if (w < s.width * 0.6 || !clear(u, s))
          continue
        const sd = seedOf(s.id, it.type)
        b.put(it.type === 'tree' ? Z.tree : it.type === 'street-light' ? Z.tree + 1 : Z.thing, st.at(u, v), turnOf(st.head(u)), `${it.type}-${sd % 3}-${toward}`, ids => posts ? bollardTop() : streetItemTop(ids, it.type, sd, (-toward) as 1 | -1))
      }
    }
  })
}

/** Parked cars along a parking strip, with a few gaps. */
export function paintParked(b: Draw, st: Strand, i: number, u0: number, u1: number) {
  const s = st.segs[i]
  for (let u = u0 + 11, n = 0; u < u1 + 8; u += 22, n++) {
    const x = st.bands(Math.min(u, st.hi))[i]
    const sd = seedOf(st.id, s.id, n)
    if (x.v1 - x.v0 < 6.2 || sd % 10 < 3)
      continue
    const h = st.head(u)
    const v = (x.v0 + x.v1) / 2
    b.put(Z.mover, st.at(u, v), turnOf(v > 0 ? h : [-h[0], -h[1]]), `parked-${sd % 4}`, () => vehicleTop(sd % 4 ? 'sedan' : 'suv', sd % 4, true))
  }
}

/** Crosswalk paint over one stretch of pavement, v0 to v1. */
export function paintBars(b: Draw, st: Strand, u0: number, u1: number, v0: number, v1: number, marking: 'bars' | 'lines' | 'none') {
  if (v1 - v0 < 1.5 || marking === 'none')
    return
  if (marking === 'lines') {
    for (const u of [u0 + 0.5, u1 - 0.5])
      b.fill(Z.bars, 'bar', patch(st, u - 0.5, u + 0.5, v0 + 0.3, v1 - 0.3))
    return
  }
  const n = Math.max(1, Math.round((v1 - v0) / 4))
  const gap = (v1 - v0) / n
  for (let k = 0; k < n; k++) {
    const c = v0 + gap * (k + 0.5)
    b.fill(Z.bars, 'bar', patch(st, u0, u1, c - gap / 4, c + gap / 4))
  }
}

/** The ramps drivers climb on both sides of a raised crossing (or only its outer side). */
export function paintRamps(b: Draw, st: Strand, u0: number, u1: number, v0: number, v1: number, sides: 'both' | 'outer' = 'both') {
  const w = Math.round(v1 - v0)
  if (w < 3)
    return
  const v = (v0 + v1) / 2
  const h = st.head(u1)
  b.put(Z.table, st.at(u1 + 3, v), turnOf([-h[0], -h[1]]), `ramp-${w}`, () => crosswalkRamp(w))
  if (sides === 'both')
    b.put(Z.table, st.at(u0 - 3, v), turnOf(h), `ramp-${w}`, () => crosswalkRamp(w))
}

export const paintWarning = (b: Draw, st: Strand, u0: number, u1: number, edge: number, out: 1 | -1) =>
  b.fill(Z.bars, 'dw', patch(st, u0, u1, edge, edge + out * 2))

/** Yield teeth across v0 to v1 at u, their points toward whoever comes along `toward` (1: from further out). */
export function paintTeeth(b: Draw, st: Strand, u: number, v0: number, v1: number, toward: 1 | -1 = 1) {
  const n = Math.max(1, Math.floor((v1 - v0) / 2.4))
  const gap = (v1 - v0) / n
  for (let k = 0; k < n; k++) {
    const c = v0 + gap * (k + 0.5)
    b.fill(Z.bars, 'bar', [st.at(u, c - 0.8), st.at(u, c + 0.8), st.at(u + toward * 2.2, c)])
  }
}
/** The same along a line of points; the points of the teeth lie to its right. */
export function teethAlong(b: Draw, line: P[], w = 1.6, gapFt = 2.6, depth = 2.2) {
  let left = gapFt / 2
  for (let i = 1; i < line.length; i++) {
    const d: P = [line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]]
    const l = Math.hypot(...d)
    const u: P = [d[0] / l, d[1] / l]
    while (left < l) {
      const c = add(line[i - 1], u, left)
      b.fill(Z.bars, 'bar', [add(c, u, -w / 2), add(c, u, w / 2), add(c, right(u), depth)])
      left += gapFt
    }
    left -= l
  }
}

/** A zigzag across a strand where a stretch is left out, with the real distance on it. */
export function paintBreak(b: Draw, st: Strand, at: number, text: string) {
  const bs = st.bands(at)
  const [v0, v1] = [bs[0].v0 - 6, bs[bs.length - 1].v1 + 6]
  const n = Math.max(4, Math.round((v1 - v0) / 12))
  const zig = (du: number) => Array.from({ length: n + 1 }, (_, k): P => st.at(at + du + (k % 2 ? 2.5 : -2.5), v0 + ((v1 - v0) * k) / n))
  const [a, z] = [zig(-7), zig(7)]
  b.scene.shapes.push({ z: Z.cover + LEVEL * 2, cls: 'gap', d: `M${[...a, ...z.reverse()].map(p => p.map(q => Math.round(q * 10) / 10).join(' ')).join('L')}Z` })
  b.scene.shapes.push(...[zig(-7), zig(7)].map(l => ({ z: Z.cover + LEVEL * 2 + 1, cls: 'zig', px: 1.3, d: `M${l.map(p => p.map(q => Math.round(q * 10) / 10).join(' ')).join('L')}` })))
  b.scene.breaks.push({ text, at: st.at(at, (v0 + v1) / 2) })
}
