// The arithmetic behind a neighborhood map, in feet: what joins what, the two
// sample routes and how long they are. Pure, no pixels. The drawing, "What
// changed" and the descriptions all read their distances from here.
//
//   const { car, walkBike } = measureNetwork(config)
//   `By car the trip is ${formatDistance(car!, 'ft')} ...`   // state.ts
//
// To check a map: measureNetwork(config).unreachable lists the streets cars
// can't both reach from the map's edge and leave by again (a one-way trap, a
// street between two filters), and .problems the mistakes in the data. The
// problems are also printed to the console under `pnpm run dev`.

import type { P } from '../junction/geom'
import { angle, dot, len, sub, unit } from '../junction/geom'
import type { Filter, NetworkConfig, Place, Stop, Time, Way, WayKind } from './types'

/** An end this close to another way joins it, ft: enough for a street that stops on a curve. */
const TOUCH = 15
/** This close to its end a ramp joins what it meets instead of crossing it, ft. */
const JOIN = 60
/** An end this close that doesn't join is probably meant to, ft. */
const NEAR_MISS = 40
/** Slack at the map's edge, ft. */
const EDGE = 1
/** Joins this close together are one junction, ft. */
const SAME = 1.5
/** The farthest a filter may sit from its street, ft. */
const FILTER_REACH = 25
/** A place farther than this from any way is probably a mistake, ft. */
const PLACE_REACH = 600

/** A way's line, with its curve worked out and the distance along it at each point. */
export interface Line { way: Way, pts: P[], s: number[], length: number }
/** A stretch between two junctions. */
export interface Edge { id: number, line: number, a: number, b: number, s0: number, s1: number }
/** One way passing over another. `su` and `sl` are how far along each it happens. */
export interface Crossing { upper: number, lower: number, at: P, su: number, sl: number }
export interface Route {
  feet: number
  /** From the first place to the last: the stretches used, and whether each is walked forward along its way. */
  steps: { edge: Edge, forward: boolean }[]
  /** Where the route leaves and joins the streets, a short way from the places themselves. */
  from: P
  to: P
}

/** One stretch of the lit-up way through an interchange: `from` to `to` ft along a line, and the side it keeps to. */
export interface Leg { line: number, from: number, to: number }

export interface Network {
  config: NetworkConfig
  /** How high each way is drawn: 0 passes over nothing, and so on up. */
  ranks: number[]
  drive?: Leg[]
  /** Travel times, each with its spot on the line. */
  times: { time: Time, line: number, s: number, at: P }[]
  lines: Line[]
  edges: Edge[]
  crossings: Crossing[]
  /** Where each filter really sits: on its way, `s` feet along it. */
  filters: { filter: Filter, line: number, s: number, at: P }[]
  from?: Place
  to?: Place
  car?: Route
  walkBike?: Route
  /** Straight from one place to the other, ft. */
  straight?: number
  unreachable: string[]
  problems: string[]
}

export const drives = (k: WayKind): boolean => k === 'arterial' || k === 'collector' || k === 'local' || k === 'living'
/** Transit lines lie on a layer of their own: they join nothing and cross anything. */
export const isLine = (k: WayKind): boolean => k === 'metro' || k === 'train' || k === 'highspeed' || k === 'ferry' || k === 'cable'
export const isRamp = (k: WayKind): boolean => k === 'ramp' || k === 'distributor'
export const walks = (k: WayKind): boolean => k !== 'freeway' && k !== 'rail' && k !== 'stream' && k !== 'wildlife' && !isRamp(k) && !isLine(k)
/** A map with ramps or levels: roads at their real widths, drawn level by level. */
export const isStacked = (c: NetworkConfig): boolean => c.ways.some(w => isRamp(w.kind) || w.level !== undefined)

// ---------------------------------------------------------------------------
// Lines

/** Smooth curve through the points (centripetal Catmull-Rom, which never loops or overshoots much). */
export function smooth(pts: P[], closed: boolean): P[] {
  if (pts.length < 3)
    return pts
  const n = pts.length
  const at = (i: number): P => closed ? pts[(i + n) % n] : i < 0 ? mirror(pts[1], pts[0]) : i >= n ? mirror(pts[n - 2], pts[n - 1]) : pts[i]
  const out: P[] = []
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const t = [0]
    for (let k = 1; k < 4; k++) t.push(t[k - 1] + Math.max(1e-3, Math.sqrt(len(sub(p[k], p[k - 1])))))
    const mix = (a: P, b: P, ta: number, tb: number, x: number): P => [0, 1].map(c => (a[c] * (tb - x) + b[c] * (x - ta)) / (tb - ta)) as P
    const turn = Math.abs(bend(p[0], p[1], p[2])) + Math.abs(bend(p[1], p[2], p[3]))
    const steps = Math.max(3, Math.min(18, Math.ceil(turn / 0.07)))
    for (let k = 0; k < steps; k++) {
      const x = t[1] + ((t[2] - t[1]) * k) / steps
      const [a, b, c] = [mix(p[0], p[1], t[0], t[1], x), mix(p[1], p[2], t[1], t[2], x), mix(p[2], p[3], t[2], t[3], x)]
      out.push(mix(mix(a, b, t[0], t[2], x), mix(b, c, t[1], t[3], x), t[1], t[2], x))
    }
  }
  if (!closed)
    out.push(pts[n - 1])
  return out
}
const mirror = (p: P, c: P): P => [2 * c[0] - p[0], 2 * c[1] - p[1]]
const bend = (a: P, b: P, c: P) => {
  const d = angle(b, c) - angle(a, b)
  return Math.atan2(Math.sin(d), Math.cos(d))
}

function lineOf(way: Way): Line {
  // To a thousandth of a foot, so points worked out with a sine in a data file are the same at build time and in the browser.
  const raw = (way.curve ? smooth(way.points, !!way.closed) : way.points).map(([x, y]): P => [Math.round(x * 1000) / 1000, Math.round(y * 1000) / 1000])
  if (way.closed)
    raw.push(raw[0])
  const pts = raw.filter((p, i) => i === 0 || len(sub(p, raw[i - 1])) > 1e-6)
  const s = [0]
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + len(sub(pts[i], pts[i - 1])))
  return { way, pts, s, length: s[s.length - 1] }
}

/** The point `s` feet along a line. */
export function pointAt(l: { pts: P[], s: number[] }, s: number): P {
  let i = 1
  while (i < l.s.length - 1 && l.s[i] < s) i++
  const [a, b] = [l.pts[i - 1], l.pts[i]]
  const t = (s - l.s[i - 1]) / (l.s[i] - l.s[i - 1] || 1)
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
/** The stretch of a line between two distances, turned round when s1 is the smaller. */
export function cut(l: { pts: P[], s: number[] }, s0: number, s1: number): P[] {
  const [lo, hi] = [Math.min(s0, s1), Math.max(s0, s1)]
  const out = [pointAt(l, lo), ...l.pts.filter((_, i) => l.s[i] > lo + 1e-6 && l.s[i] < hi - 1e-6), pointAt(l, hi)]
  return s0 <= s1 ? out : out.reverse()
}
/** The nearest spot on a line: how far along, and how far off. */
export function nearest(l: { pts: P[], s: number[] }, p: P): { s: number, d: number, at: P } {
  let best = { s: 0, d: Infinity, at: l.pts[0] }
  for (let i = 1; i < l.pts.length; i++) {
    const [a, b] = [l.pts[i - 1], l.pts[i]]
    const v = sub(b, a)
    const t = Math.max(0, Math.min(1, dot(sub(p, a), v) / (dot(v, v) || 1)))
    const at: P = [a[0] + v[0] * t, a[1] + v[1] * t]
    const d = len(sub(p, at))
    if (d < best.d - 1e-9)
      best = { s: l.s[i - 1] + t * (l.s[i] - l.s[i - 1]), d, at }
  }
  return best
}

/** Every spot where two lines cross or an end touches, as distances along each. */
function meetings(a: Line, b: Line): { sa: number, sb: number, at: P }[] {
  const out: { sa: number, sb: number, at: P }[] = []
  const put = (sa: number, sb: number, at: P) => {
    if (!out.some(o => Math.abs(o.sa - sa) < TOUCH * 1.5 && Math.abs(o.sb - sb) < TOUCH * 1.5))
      out.push({ sa, sb, at })
  }
  // Ends first, so a street that stops at another joins it at the exact spot.
  if (!a.way.closed) {
    for (const s of [0, a.length]) {
      const n = nearest(b, pointAt(a, s))
      if (n.d <= TOUCH)
        put(s, n.s, n.at)
    }
  }
  if (!b.way.closed) {
    for (const s of [0, b.length]) {
      const n = nearest(a, pointAt(b, s))
      if (n.d <= TOUCH)
        put(n.s, s, n.at)
    }
  }
  for (let i = 1; i < a.pts.length; i++) {
    const [p, p2] = [a.pts[i - 1], a.pts[i]]
    for (let j = 1; j < b.pts.length; j++) {
      const [q, q2] = [b.pts[j - 1], b.pts[j]]
      if (Math.max(p[0], p2[0]) < Math.min(q[0], q2[0]) || Math.max(q[0], q2[0]) < Math.min(p[0], p2[0]) || Math.max(p[1], p2[1]) < Math.min(q[1], q2[1]) || Math.max(q[1], q2[1]) < Math.min(p[1], p2[1]))
        continue
      const [u, v, w] = [sub(p2, p), sub(q2, q), sub(q, p)]
      const k = u[0] * v[1] - u[1] * v[0]
      if (Math.abs(k) < 1e-9)
        continue
      const t = (w[0] * v[1] - w[1] * v[0]) / k
      const r = (w[0] * u[1] - w[1] * u[0]) / k
      if (t >= 0 && t <= 1 && r >= 0 && r <= 1)
        put(a.s[i - 1] + t * len(u), b.s[j - 1] + r * len(v), [p[0] + u[0] * t, p[1] + u[1] * t])
    }
  }
  return out
}

// ---------------------------------------------------------------------------
// The network

const cache = new WeakMap<NetworkConfig, Network>()

export function compileNetwork(config: NetworkConfig): Network {
  let n = cache.get(config)
  if (!n) {
    n = build(config)
    cache.set(config, n)
    if (import.meta.env?.DEV) {
      for (const p of n.problems) console.warn(`[network map] ${p}`)
    }
  }
  return n
}

/** Both distances of the sample trip in feet (undefined: no way through, or no trip), and the checks. */
export function measureNetwork(config: NetworkConfig): { car?: number, walkBike?: number, straight?: number, routes: { car?: Route, walkBike?: Route }, unreachable: string[], problems: string[] } {
  const n = compileNetwork(config)
  return { car: n.car?.feet, walkBike: n.walkBike?.feet, straight: n.straight, routes: { car: n.car, walkBike: n.walkBike }, unreachable: n.unreachable, problems: n.problems }
}

function build(config: NetworkConfig): Network {
  const [W, H] = config.size
  const problems: string[] = []
  const lines = config.ways.map(lineOf)
  const index = new Map(config.ways.map((w, i) => [w.id, i] as const))
  const all = [...config.ways, ...(config.filters ?? []), ...(config.places ?? []), ...(config.areas ?? []), ...(config.spans ?? []), ...(config.stations ?? []), ...(config.stops ?? []), ...(config.times ?? []), ...(config.weaves ?? []), ...(config.controls ?? [])].map(x => x.id)
  for (const id of new Set(all.filter((id, i) => all.indexOf(id) !== i))) problems.push(`the id "${id}" is used twice`)
  for (const w of config.ways) {
    for (const id of [...(w.under ?? []), ...(w.over ?? [])]) {
      if (!index.has(id))
        problems.push(`way "${w.id}" goes under or over "${id}", which doesn't exist`)
    }
    if (w.points.length < 2)
      problems.push(`way "${w.id}" needs at least two points`)
  }

  // ---- Junctions. `cars: false` stops cars (a filter); `nobody` stops
  // everyone (a street drawn across a freeway with no bridge or tunnel).
  const nodes: { at: P, cars: boolean, nobody: boolean }[] = []
  const nodeAt = (at: P) => {
    const i = nodes.findIndex(n => Math.abs(n.at[0] - at[0]) <= SAME && Math.abs(n.at[1] - at[1]) <= SAME)
    return i < 0 ? nodes.push({ at, cars: true, nobody: false }) - 1 : i
  }
  const stops: { s: number, node: number }[][] = lines.map(() => [])
  const stop = (line: number, s: number, node: number) => {
    if (!stops[line].some(x => Math.abs(x.s - s) < 0.01))
      stops[line].push({ s, node })
  }
  const onMap = ([x, y]: P) => x >= -EDGE && y >= -EDGE && x <= W + EDGE && y <= H + EDGE

  const crossings: Crossing[] = []
  for (let i = 0; i < lines.length; i++) {
    for (let j = i + 1; j < lines.length; j++) {
      const [a, b] = [lines[i].way, lines[j].way]
      if (isLine(a.kind) || isLine(b.kind))
        continue
      const below = a.under?.includes(b.id) || b.over?.includes(a.id)
      const above = a.over?.includes(b.id) || b.under?.includes(a.id)
      const water = (a.kind === 'stream') !== (b.kind === 'stream')
      const [ha, hb] = [a.level ?? 0, b.level ?? 0]
      const sealed = !walks(a.kind) || !walks(b.kind)
      let met = 0
      for (const m of meetings(lines[i], lines[j])) {
        // Off the map nothing joins, so no route ever leaves the drawing.
        if (!onMap(m.at))
          continue
        met++
        // Where a ramp ends it joins, whatever its level.
        const joins = ([[a, m.sa, lines[i].length], [b, m.sb, lines[j].length]] as const).some(([w, s, l]) => isRamp(w.kind) && (s < JOIN || s > l - JOIN))
        if (joins)
          continue
        if (below || above) {
          crossings.push(above ? { upper: i, lower: j, at: m.at, su: m.sa, sl: m.sb } : { upper: j, lower: i, at: m.at, su: m.sb, sl: m.sa })
        }
        else if (water || ha !== hb) {
          crossings.push((water ? b.kind === 'stream' : ha > hb) ? { upper: i, lower: j, at: m.at, su: m.sa, sl: m.sb } : { upper: j, lower: i, at: m.at, su: m.sb, sl: m.sa })
        }
        else if (sealed) {
          const [street, l, s] = walks(a.kind) ? [a, i, m.sa] : [b, j, m.sb]
          if (walks(street.kind) && s > EDGE && s < lines[l].length - EDGE) {
            const n = nodes.push({ at: m.at, cars: false, nobody: true }) - 1
            stop(l, s, n)
            problems.push(`way "${street.id}" crosses "${street === a ? b.id : a.id}" without naming it in \`under\` or \`over\`, so nobody gets across there`)
          }
        }
        else {
          const n = nodeAt(m.at)
          stop(i, m.sa, n)
          stop(j, m.sb, n)
        }
      }
      if ((below || above) && !met)
        problems.push(`ways "${a.id}" and "${b.id}" are named as passing under or over each other, but never cross on the map`)
    }
  }
  lines.forEach((l, i) => {
    for (const [end, s] of [['start', 0], ['end', l.length]] as const) {
      const p = pointAt(l, s)
      if (l.way.closed || !walks(l.way.kind) || !onMap(p) || l.way.deadEnd === end || l.way.deadEnd === 'both' || stops[i].some(x => Math.abs(x.s - s) < TOUCH * 1.5))
        continue
      const near = lines.map((o, j) => ({ id: o.way.id, d: j === i || !walks(o.way.kind) ? Infinity : nearest(o, p).d })).reduce((a, b) => b.d < a.d ? b : a)
      if (near.d < NEAR_MISS)
        problems.push(`way "${l.way.id}" stops ${Math.round(near.d)} ft short of "${near.id}" at its ${end}, so they don't join (set deadEnd if that is meant)`)
    }
    // A street whose end comes back to its own line (a loop) joins itself.
    if (!l.way.closed && l.pts.length > 3) {
      for (const [s, rest] of [[0, l.pts.slice(2)], [l.length, l.pts.slice(0, -2)]] as const) {
        const off = s ? 0 : l.s[2]
        const n = nearest({ pts: rest, s: (s ? l.s.slice(0, -2) : l.s.slice(2)).map(x => x - off) }, pointAt(l, s))
        if (n.d <= TOUCH) {
          const node = nodeAt(n.at)
          stop(i, s, node)
          stop(i, n.s + off, node)
        }
      }
    }
    const start = nodeAt(l.pts[0])
    stop(i, 0, start)
    stop(i, l.length, l.way.closed ? start : nodeAt(l.pts[l.pts.length - 1]))
  })

  // ---- How high each way is drawn: above everything it passes over.
  const ranks = lines.map(() => 0)
  for (let round = 0, moved = true; moved; round++) {
    moved = false
    for (const c of crossings) {
      if (ranks[c.upper] <= ranks[c.lower]) {
        ranks[c.upper] = ranks[c.lower] + 1
        moved = true
      }
    }
    if (round > lines.length) {
      if (isStacked(config))
        problems.push('some ways pass over each other in a circle, so no drawing order is right; give them levels')
      break
    }
  }

  const closest = (p: P, ok: (k: WayKind) => boolean) => {
    let best: { line: number, s: number, d: number, at: P } | undefined
    lines.forEach((l, line) => {
      if (!ok(l.way.kind))
        return
      const n = nearest(l, p)
      if (!best || n.d < best.d - 1e-6)
        best = { line, ...n }
    })
    return best
  }

  // ---- Filters.
  const filters: Network['filters'] = []
  for (const filter of config.filters ?? []) {
    const on = closest(filter.at, drives)
    if (!on || on.d > FILTER_REACH) {
      problems.push(`filter "${filter.id}" isn't on a street cars use`)
      continue
    }
    if (stops[on.line].some(x => Math.abs(x.s - on.s) < 12 && onMap(pointAt(lines[on.line], x.s)) && nodes[x.node].cars && stops.some((o, i) => i !== on.line && o.some(y => y.node === x.node))))
      problems.push(`filter "${filter.id}" sits on a junction, which closes every street there to cars; move it a little along one street`)
    const n = nodeAt(on.at)
    nodes[n].cars = false
    stop(on.line, on.s, n)
    filters.push({ filter, line: on.line, s: on.s, at: on.at })
  }

  // ---- Stations sit on a street.
  for (const st of config.stations ?? []) {
    const on = closest(st.at, drives)
    if (!on || on.d > FILTER_REACH)
      problems.push(`station "${st.id}" isn't on a street`)
  }

  // ---- The trip's two ends: on the nearest street cars use and the nearest
  // way of any kind. The short stretch from the place itself counts too.
  type Gate = { node: number, d: number, at: P }
  const ends = [config.trip?.from, config.trip?.to].map((id) => {
    const stop_ = config.stations?.find(s => s.id === id)
    const halt = config.stops?.find(s => s.id === id)
    const place: Place | undefined = config.places?.find(p => p.id === id) ?? (halt && { id: halt.id, at: halt.at, kind: 'station', label: halt.label }) ?? (stop_ && { id: stop_.id, at: stop_.at, kind: 'station', label: `Station ${stop_.name}` })
    if (id && !place)
      problems.push(`the trip names place "${id}", which doesn't exist`)
    if (!place)
      return undefined
    const gate = (ok: (k: WayKind) => boolean): Gate[] => {
      const on = closest(place.at, ok)
      if (!on)
        return []
      const node = nodeAt(on.at)
      stop(on.line, on.s, node)
      return [{ node, d: on.d, at: nodes[node].at }]
    }
    const car = gate(drives)
    return { place, car, walk: [...car, ...gate(walks)] }
  })
  for (const p of config.places ?? []) {
    const near = closest(p.at, walks)
    if (!near && lines.some(l => isLine(l.way.kind)))
      continue
    if (!near || near.d > Math.min(PLACE_REACH, Math.hypot(W, H) / 8))
      problems.push(`place "${p.id}" is far from any street or path`)
    if (!onMap(p.at))
      problems.push(`place "${p.id}" is off the map`)
  }

  // ---- Transit: every stop on a line, every time between two stops of one.
  const reach = Math.max(200, Math.hypot(W, H) / 60)
  const stopAt = (id: string): Stop | undefined => config.stops?.find(s => s.id === id)
  for (const st of config.stops ?? []) {
    const on = closest(st.at, isLine)
    if (!on || on.d > reach)
      problems.push(`stop "${st.id}" isn't on a transit line`)
  }
  const times = (config.times ?? []).flatMap((time) => {
    const [p, q] = [stopAt(time.from), stopAt(time.to)]
    const on = p && q && lines.map((l, line) => ({ line, a: nearest(l, p.at), b: nearest(l, q.at), ok: isLine(l.way.kind) && (!time.on || time.on === l.way.id) })).filter(x => x.ok && x.a.d <= reach && x.b.d <= reach).sort((x, y) => Math.abs(x.a.s - x.b.s) - Math.abs(y.a.s - y.b.s))[0]
    if (!on) {
      problems.push(`time "${time.id}": no transit line joins "${time.from}" and "${time.to}"`)
      return []
    }
    const s = (on.a.s + on.b.s) / 2
    return [{ time, line: on.line, s, at: pointAt(lines[on.line], s) }]
  })

  // ---- Interchanges: weaving stretches, and the lit-up way through.
  for (const w of config.weaves ?? []) {
    const l = lines[index.get(w.on) ?? -1]
    if (!l || nearest(l, w.from).d > 250 || nearest(l, w.to).d > 250)
      problems.push(`weave "${w.id}" doesn't lie along way "${w.on}"`)
  }
  const drive = driveOf(config, lines, index, problems)

  // ---- Stretches between junctions.
  const edges: Edge[] = []
  stops.forEach((list, line) => {
    list.sort((a, b) => a.s - b.s)
    for (let i = 1; i < list.length; i++) {
      if (list[i].node !== list[i - 1].node || list[i].s - list[i - 1].s > SAME * 3)
        edges.push({ id: edges.length, line, a: list[i - 1].node, b: list[i].node, s0: list[i - 1].s, s1: list[i].s })
    }
  })
  const out: { edge: Edge, forward: boolean }[][] = nodes.map(() => [])
  for (const e of edges) {
    out[e.a].push({ edge: e, forward: true })
    out[e.b].push({ edge: e, forward: false })
  }

  /** The shortest way; between equals, fewer turns, then bigger streets for cars and quieter ones for people. */
  const route = (cars: boolean, from: Gate[], to: Gate[]): Route | undefined => {
    const may = (o: { edge: Edge, forward: boolean }) => {
      const w = lines[o.edge.line].way
      return cars ? drives(w.kind) && (o.forward || !w.oneWay) : walks(w.kind)
    }
    const plain = (k: WayKind) => cars ? k === 'local' || k === 'living' : k === 'arterial' || k === 'collector'
    const dirs = edges.map((e) => {
      const p = cut(lines[e.line], e.s0, e.s1)
      return [unit(sub(p[1], p[0])), unit(sub(p[p.length - 1], p[p.length - 2]))] as const
    })
    const heading = (o: { edge: Edge, forward: boolean }, end: boolean): P => {
      const d = dirs[o.edge.id][o.forward === end ? 1 : 0]
      return o.forward ? d : [-d[0], -d[1]]
    }
    interface State { step: { edge: Edge, forward: boolean }, cost: number, back?: State, gate: Gate, done?: boolean }
    const seen = new Map<string, State>()
    const open: State[] = []
    const visit = (s: State) => {
      const key = `${s.step.edge.id}${s.step.forward}`
      const old = seen.get(key)
      if (old && old.cost <= s.cost + 1e-6)
        return
      if (old)
        old.done = true
      seen.set(key, s)
      open.push(s)
    }
    const grow = (step: State['step']) => (step.edge.s1 - step.edge.s0) * (plain(lines[step.edge.line].way.kind) ? 1.0005 : 1)
    for (const g of from) {
      for (const step of out[g.node]) {
        if (may(step))
          visit({ step, cost: g.d + grow(step), gate: g })
      }
    }
    let best: { cost: number, state?: State, from: Gate, to: Gate } | undefined
    for (const g of from) {
      const t = to.find(x => x.node === g.node)
      if (t)
        best = { cost: g.d + t.d, from: g, to: t }
    }
    while (open.length) {
      let i = 0
      for (let k = 1; k < open.length; k++) {
        if (open[k].cost < open[i].cost - 1e-6)
          i = k
      }
      const s = open.splice(i, 1)[0]
      if (s.done)
        continue
      if (best && s.cost >= best.cost - 1e-6)
        break
      const node = s.step.forward ? s.step.edge.b : s.step.edge.a
      for (const t of to) {
        if (t.node === node && (!best || s.cost + t.d < best.cost - 1e-6))
          best = { cost: s.cost + t.d, state: s, from: s.gate, to: t }
      }
      if (nodes[node].nobody || (cars && !nodes[node].cars))
        continue
      for (const step of out[node]) {
        if (step.edge === s.step.edge || !may(step))
          continue
        const turn = dot(heading(s.step, true), heading(step, false)) < 0.87 ? 1 : 0
        visit({ step, cost: s.cost + turn + grow(step), back: s, gate: s.gate })
      }
    }
    if (!best)
      return undefined
    const steps: Route['steps'] = []
    for (let s = best.state; s; s = s.back) steps.unshift(s.step)
    return { feet: best.from.d + best.to.d + steps.reduce((a, s) => a + s.edge.s1 - s.edge.s0, 0), steps, from: best.from.at, to: best.to.at }
  }
  const [a, b] = ends
  const car = a && b && !config.trip?.walkOnly ? route(true, a.car, b.car) : undefined
  const walkBike = a && b && route(false, a.walk, b.walk)

  // ---- Streets a car can't drive to from the map's edge, or can't leave by again.
  const sweep = (inbound: boolean) => {
    const used = new Set<number>()
    const reached = new Set<number>()
    const edge = nodes.flatMap((n, i) => n.at[0] <= EDGE || n.at[1] <= EDGE || n.at[0] >= W - EDGE || n.at[1] >= H - EDGE ? [i] : [])
    const list = edge.filter(i => out[i].some(o => drives(lines[o.edge.line].way.kind)))
    // A map no street runs out of: start from its biggest street.
    if (!list.length) {
      const top = (['arterial', 'collector', 'local', 'living'] as const).map(k => edges.find(e => lines[e.line].way.kind === k)).find(Boolean)
      if (top)
        list.push(top.a)
    }
    while (list.length) {
      const n = list.pop()!
      if (reached.has(n))
        continue
      reached.add(n)
      if (!nodes[n].cars)
        continue
      for (const o of out[n]) {
        const w = lines[o.edge.line].way
        if (!drives(w.kind) || (w.oneWay && o.forward !== inbound))
          continue
        used.add(o.edge.id)
        list.push(o.forward ? o.edge.b : o.edge.a)
      }
    }
    return used
  }
  const [into, back] = [sweep(true), sweep(false)]
  const lost = edges.filter(e => drives(lines[e.line].way.kind) && !(into.has(e.id) && back.has(e.id)) && onMap(pointAt(lines[e.line], (e.s0 + e.s1) / 2)))
  const unreachable = [...new Set(lost.map(e => lines[e.line].way.id))]
  if (unreachable.length)
    problems.push(`cars can't reach, or can't leave, part of: ${unreachable.join(', ')}`)

  return { config, ranks, drive, times, lines, edges, crossings, filters, from: a?.place, to: b?.place, car, walkBike, straight: a && b && len(sub(a.place.at, b.place.at)), unreachable, problems }
}


/** The stretches the lit-up route follows, each from where it joins a way to where it leaves it. */
function driveOf(config: NetworkConfig, lines: Line[], index: Map<string, number>, problems: string[]): Leg[] | undefined {
  const along = config.route?.along
  if (!along)
    return undefined
  const on = along.map(x => ({ line: index.get(x.replace(/^-/, '')) ?? -1, back: x.startsWith('-') }))
  const lost = along.filter((_, i) => on[i].line < 0)
  if (lost.length || on.length < 2) {
    problems.push(lost.length ? `the route names ${lost.map(x => `"${x}"`).join(', ')}, which doesn't exist` : 'the route needs at least two ways')
    return undefined
  }
  const heading = (l: Line, s: number) => unit(sub(pointAt(l, Math.min(l.length, s + 20)), pointAt(l, Math.max(0, s - 20))))
  // Where each way hands over to the next: at the end of whichever one stops there.
  const joints = on.slice(1).map((next, i) => {
    const [a, b] = [lines[on[i].line], lines[next.line]]
    const [end, start] = [nearest(b, pointAt(a, a.length)), nearest(a, pointAt(b, 0))]
    const d = Math.min(end.d, start.d)
    if (d > 120)
      problems.push(`the route can't get from "${along[i]}" to "${along[i + 1]}": they end ${Math.round(d)} ft apart`)
    return start.d <= end.d ? { out: start.s, into: 0 } : { out: a.length, into: end.s }
  })
  const oneWay = (w: Way) => isRamp(w.kind) || !!w.oneWay
  return on.map(({ line, back }, i) => {
    const l = lines[line]
    const [from, to] = [joints[i - 1]?.into, joints[i]?.out]
    if (from !== undefined && to !== undefined)
      return { line, from, to }
    if (back)
      return { line, from: from ?? l.length, to: to ?? 0 }
    if (oneWay(l.way))
      return { line, from: from ?? 0, to: to ?? l.length }
    // A two-way road is travelled the way the ramp points there.
    const next = lines[on[from === undefined ? i + 1 : i - 1].line]
    const forward = dot(heading(l, (from ?? to)!), heading(next, from === undefined ? joints[i].into : joints[i - 1].out)) >= 0
    return { line, from: from ?? (forward ? 0 : l.length), to: to ?? (forward ? l.length : 0) }
  })
}

/**
 * Lengths for the descriptions of a transit map or an interchange, in feet:
 * each transit line with its stops in order and the distance between them
 * (along the line), each weaving stretch, and the ramps the route uses.
 * Write them with formatDistance() (state.ts).
 */
export function measureLines(config: NetworkConfig): { lines: Record<string, { feet: number, stops: string[], gaps: number[] }>, weaves: Record<string, number>, ramps?: number } {
  const n = compileNetwork(config)
  const reach = Math.max(200, Math.hypot(...config.size) / 60)
  const lines = Object.fromEntries(n.lines.filter(l => isLine(l.way.kind)).map((l) => {
    const on = (config.stops ?? []).map(s => ({ id: s.id, ...nearest(l, s.at) })).filter(x => x.d <= reach).sort((a, b) => a.s - b.s)
    return [l.way.id, { feet: l.length, stops: on.map(x => x.id), gaps: on.slice(1).map((x, i) => x.s - on[i].s) }]
  }))
  const weaves = Object.fromEntries((config.weaves ?? []).flatMap((w) => {
    const l = n.lines.find(x => x.way.id === w.on)
    return l ? [[w.id, Math.abs(nearest(l, w.to).s - nearest(l, w.from).s)]] : []
  }))
  return { lines, weaves, ramps: n.drive?.reduce((t, g) => t + (isRamp(n.lines[g.line].way.kind) ? Math.abs(g.to - g.from) : 0), 0) }
}
