// A strand is a stretch of street seen from above: a line to follow (straight
// for a leg, bending for a road) and the strips lying across it at every
// distance along it. Legs, roads and roundabout approaches are all painted
// from strands, so they look the same. `u` runs along it, `v` across it,
// positive to the right of someone looking along +u.
import type { Segment } from '../types'
import type { Near, Street } from './types'
import type { P } from './geom'
import { levelOf } from '../geometry'
import { add, dot, len, lerp, right, roundCorners, sub, unit } from './geom'

export interface Band { s: Segment, i: number, v0: number, v1: number }

export interface Strand {
  /** Prefix for part ids and seeds. */
  id: string
  segs: Segment[]
  /** The usable stretch. */
  lo: number
  hi: number
  at: (u: number, v: number) => P
  /** Direction of +u there. */
  head: (u: number) => P
  /** Every strip there, left to right; some may have no width. */
  bands: (u: number) => Band[]
  /** Distances to sample between a and b, both included, so that polylines follow every bend and taper. */
  stations: (a: number, b: number) => number[]
  curbless: boolean
}

export const segmentsOf = (s: Street | undefined): Segment[] => !s ? [] : Array.isArray(s) ? s : s.segments
export const curblessOf = (s: Street | undefined): boolean => !!s && !Array.isArray(s) && !!s.curbless

/** The same street looking the other way: order and directions reversed, ids kept. */
export const flip = (segs: Segment[]): Segment[] => [...segs].reverse().map(s => ({
  ...s,
  direction: s.direction === 'inbound' ? 'outbound' : s.direction === 'both' ? 'both' : s.direction === 'outbound' ? 'inbound' : (LANES.has(s.type) || isBike(s) ? 'inbound' : undefined),
}))

export const LANES = new Set<Segment['type']>(['travel-lane', 'turn-lane', 'transit-lane', 'shared-zone'])
export const isLane = (s: Segment) => LANES.has(s.type)
export const isBike = (s: Segment) => s.type === 'bike-lane' || s.type === 'protected-bike-lane'
export const isWalk = (s: Segment) => s.type === 'sidewalk' || s.type === 'frontage-zone' || s.variant === 'detectable-edge'
export const dirOfLane = (s: Segment) => s.direction ?? 'outbound'
const inRoad = (s: Segment) => s.width >= 0 && (isLane(s) || s.type === 'parking' || s.type === 'path' || (levelOf(s) === 'road' && s.type !== 'divider'))

export const widthAt = (zones: { from: number, to: number, taper: number, widths: Record<string, number> }[], s: Segment, u: number): number => {
  let w = s.width
  for (const z of zones) {
    const goal = z.widths[s.id]
    if (goal === undefined)
      continue
    const t = u >= z.from && u <= z.to ? 1 : u < z.from ? Math.max(0, 1 - (z.from - u) / Math.max(z.taper, 0.01)) : Math.max(0, 1 - (u - z.to) / Math.max(z.taper, 0.01))
    if (t > 0)
      w = lerp(w, goal, t)
  }
  return w
}
export type Zone = Parameters<typeof widthAt>[0][number]
export const zoneOf = (n: Near, until: number): Zone => ({ from: -1e4, to: n.until ?? until, taper: n.taper ?? 12, widths: n.widths })

/** Indexes of the outermost strips of the roadway (curb to curb). */
export function roadSpan(segs: Segment[]): [number, number] {
  const on = segs.flatMap((s, i) => inRoad(s) ? [i] : [])
  return on.length ? [on[0], on[on.length - 1]] : [0, segs.length - 1]
}
/** Indexes of the outermost lanes cars drive in. */
export function laneSpan(segs: Segment[]): [number, number] {
  const on = segs.flatMap((s, i) => isLane(s) ? [i] : [])
  return on.length ? [on[0], on[on.length - 1]] : roadSpan(segs)
}

/** Where the center line runs, from the left edge: the middle of whatever parts the two directions. */
export function axisOf(segs: Segment[], w: number[]): number {
  const edge = (i: number) => w.slice(0, i).reduce((a, b) => a + b, 0)
  const travel = segs.flatMap((s, i) => s.type === 'travel-lane' ? [i] : [])
  const both = travel.filter(i => segs[i].direction === 'both')
  if (both.length === 1 && travel.length === 1)
    return edge(both[0]) + w[both[0]] / 2
  const ins = travel.filter(i => dirOfLane(segs[i]) === 'inbound')
  const outs = travel.filter(i => dirOfLane(segs[i]) === 'outbound')
  if (ins.length && outs.length && Math.max(...ins) < Math.min(...outs))
    return (edge(Math.max(...ins) + 1) + edge(Math.min(...outs))) / 2
  const [a, b] = roadSpan(segs)
  return (edge(a) + edge(b + 1)) / 2
}

/** The strips across, as a function of distance. */
export function bandsFrom(segs: Segment[], zones: Zone[], shift = 0): (u: number) => Band[] {
  const memo = new Map<number, Band[]>()
  return (u) => {
    let out = memo.get(u)
    if (!out) {
      const w = segs.map(s => widthAt(zones, s, u))
      let v = shift - axisOf(segs, w)
      out = segs.map((s, i) => {
        const v0 = v
        v += w[i]
        return { s, i, v0, v1: v }
      })
      memo.set(u, out)
    }
    return out
  }
}
export const zoneStops = (zones: Zone[]): number[] => zones.flatMap(z => [z.from - z.taper, z.from, z.to, z.to + z.taper]).filter(u => u > -1e3)

export const between = (stops: number[], a: number, b: number): number[] =>
  [a, ...[...new Set(stops)].filter(u => u > a + 0.01 && u < b - 0.01).sort((p, q) => p - q), b]

export function straight(id: string, o: P, u: P, segs: Segment[], zones: Zone[], hi: number, opts: { shift?: number, curbless?: boolean } = {}): Strand {
  const n = right(u)
  const stops = zoneStops(zones)
  return {
    id,
    segs,
    lo: 0,
    hi,
    at: (a, v) => [o[0] + u[0] * a + n[0] * v, o[1] + u[1] * a + n[1] * v],
    head: () => u,
    bands: bandsFrom(segs, zones, opts.shift),
    stations: (a, b) => between(stops, a, b),
    curbless: !!opts.curbless,
  }
}

/** A strand along a line of points with rounded bends. */
export function bent(id: string, pts: (P | [number, number, number])[], segs: Segment[], zones: Zone[], curbless: boolean): Strand {
  // A bend that uses up the whole road to its end puts two points in one spot, and rounding
  // error then decides the road's direction there, differently in the build and the browser.
  const line = roundCorners(pts.map((p): P => [p[0], p[1]]), pts.map(p => p[2] ?? 0)).filter((p, i, all) => !i || len(sub(p, all[i - 1])) > 1e-6)
  const s: number[] = [0]
  for (let i = 1; i < line.length; i++) s.push(s[i - 1] + len(sub(line[i], line[i - 1])))
  // The direction at each point: halfway between the pieces that meet there.
  const dirs = line.map((p, i) => {
    const a = i ? unit(sub(p, line[i - 1])) : undefined
    const b = i < line.length - 1 ? unit(sub(line[i + 1], p)) : undefined
    return a && b ? unit(add(a, b)) : (a ?? b)!
  })
  const find = (u: number) => {
    let i = 1
    while (i < s.length - 1 && s[i] < u) i++
    return { i, t: (u - s[i - 1]) / Math.max(s[i] - s[i - 1], 1e-6) }
  }
  const head = (u: number): P => {
    const { i, t } = find(u)
    const k = Math.max(0, Math.min(1, t))
    return unit([lerp(dirs[i - 1][0], dirs[i][0], k), lerp(dirs[i - 1][1], dirs[i][1], k)])
  }
  const stops = [...s, ...zoneStops(zones)]
  return {
    id,
    segs,
    lo: 0,
    hi: s[s.length - 1],
    at: (u, v) => {
      const { i, t } = find(u)
      const p: P = [lerp(line[i - 1][0], line[i][0], t), lerp(line[i - 1][1], line[i][1], t)]
      const h = head(u)
      // Miter: keeps the full width where two pieces meet.
      const k = 1 / Math.max(0.5, dot(h, unit(sub(line[i], line[i - 1]))))
      return add(p, right(h), v * Math.min(k, 1.2))
    },
    head,
    bands: bandsFrom(segs, zones),
    stations: (a, b) => between(stops, a, b),
    curbless,
  }
}

/** The outline between two edges of a strand from a to b. */
export function outline(st: Strand, a: number, b: number, left: (u: number) => number, rightEdge: (u: number) => number): P[] {
  const us = st.stations(a, b)
  return [...us.map(u => st.at(u, left(u))), ...us.map(u => st.at(u, rightEdge(u))).reverse()]
}

/** The edges of the strips from index a to index b, at u. */
export function edges(st: Strand, u: number, a: number, b: number): [number, number] {
  const bs = st.bands(u).filter(x => x.i >= a && x.i <= b)
  return bs.length ? [bs[0].v0, bs[bs.length - 1].v1] : [0, 0]
}
