// Fits a network into a drawing: streets at a readable width, the two routes
// side by side, a free place for every label, and buildings in what is left.
// Pixels. Things are placed most important first (places, trip distances,
// numbers, measured spans, names), and a name with no room is left out
// rather than laid over something else.

import type { Measure } from '../art/text'
import { rng, seedOf } from '../art/core'
import { add, dot, inside, len, mid, type P, right, sub, unit } from '../junction/geom'
import { formatDistance, formatLength } from '../state'
import type { Change, Units } from '../types'
import type { Network, Route } from './compile'
import { cut, drives, isLine, isRamp, isStacked, nearest, pointAt, smooth } from './compile'
import { AREA_WORDS, TRIP_WORDS, WAY_WORDS } from './diff'
import { type Box, corners, Ground, onShape, overlap, shifted, touches } from './plane'
import type { Area, Place, RampControl, Station, Stop, Way, WayKind } from './types'

export const FONT = 12
export const TRIP_FONT = 13
/** Under this width the trip distances go under the map, and names repeat less. */
const NARROW = 560
/** Street widths in px on a 720 px map: symbols, wider than true scale. */
const WIDTH: Record<WayKind, number> = { freeway: 21, arterial: 14, collector: 11, local: 7.5, living: 9, pedestrian: 9, path: 3, rail: 6, ramp: 6, distributor: 7.5, metro: 6.5, train: 6, highspeed: 7, ferry: 3.6, cable: 2.6, stream: 5, wildlife: 13 }
/** On an interchange map, real widths: feet, and the fewest px that still read. */
const REAL: Partial<Record<WayKind, [number, number]>> = { freeway: [150, 11], arterial: [92, 8.5], collector: [64, 7], local: [40, 5.5], living: [40, 6], pedestrian: [40, 6], ramp: [36, 4.4], distributor: [48, 5.4], stream: [44, 4.5], wildlife: [160, 12] }
/** The dark line along each side of a street. */
export const CASE = 1.2
/** What it costs a label to lie over each kind of way. */
const COVER: Record<WayKind, number> = { freeway: 14, arterial: 12, collector: 8, local: 4, living: 4, pedestrian: 4, path: 4, rail: 8, ramp: 6, distributor: 6, metro: 9, train: 9, highspeed: 9, ferry: 7, cable: 6, stream: 3, wildlife: 6 }
export const BADGE = 9.5
export const PIN = 10
/** Half the side of a station's square. */
export const STATION = 8.5
/** How far along the street from a station its signal crossing is drawn. */
export const SIGNAL_AT = STATION + 7

export interface Road { way: Way, pts: P[], s: number[], width: number, half: number, lit: boolean, /** Drawing order of its bridges. */ rank: number }
export interface Bridge { upper: Road, lower: Road, su: number, sl: number, at: P, lowerRouted: boolean, /** Sine of the angle between the two. */ slant: number, routes: { upper: TripKey[], lower: TripKey[] } }
export interface Label { key: string, text: string, at: P, turn: number, /** A second, lighter line. */ small?: boolean, /** Which side `at` is, if not the middle. */ anchor?: 'start' | 'end' }
/** A stretch of a route on one way, in px along it: bridges paint theirs again. */
export interface RoutePart { key: TripKey | 'drive', road: Road, s0: number, s1: number, off: number }
export const STOP_R = { stop: 5, transfer: 7.5, hub: 9 } as const
/** Half the height of a line's disc, and of a level tag. */
export const DISC = 9
export interface Plate { trip: TripKey, box: { x: number, y: number, w: number, h: number }, text: string, badge?: number, stub?: [P, P], boxed: boolean }
export type TripKey = 'car' | 'walk'
export interface LegendItem { key: string, text: string, x: number, y: number }

export interface NetworkLayout {
  w: number
  H: number
  map: { x: number, y: number, w: number, h: number }
  /** Size of symbols and lines against a 720 px map. */
  k: number
  roads: Road[]
  bridges: Bridge[]
  bulbs: { at: P, r: number, road: Road }[]
  filters: { at: P, dir: P, across: number, lit: boolean }[]
  areas: { area: Area, pts: P[], lit: boolean }[]
  arrows: { at: P, dir: P, /** On dark pavement. */ ramp?: boolean }[]
  fires: P[]
  pins: { place: Place, at: P }[]
  /** Stations on the line: `dir` is the street's direction, `across` the street's width with its sides. */
  stations: { station: Station, at: P, dir: P, across: number, lit: boolean }[]
  routes: Partial<Record<TripKey, P[]>>
  parts: RoutePart[]
  /** An interchange map: bridges are drawn level by level. */
  stacked: boolean
  /** The lit-up way through, and its arrowheads. */
  drive?: { pts: P[], heads: { at: P, dir: P }[] }
  drivePlate?: { box: { x: number, y: number, w: number, h: number }, text: string, badge?: number }
  tags: { text: string, at: P }[]
  weaves: { pts: P[], w: number, lit: boolean }[]
  controls: { control: RampControl, at: P, lit: boolean }[]
  stops: { stop: Stop, at: P, r: number, lit: boolean }[]
  circles: { at: P, r: number }[]
  discs: { text: string, at: P }[]
  buildings: P[][]
  /** Footprints in areas of more homes and jobs. */
  dense: P[][]
  trees: { at: P, r: number }[]
  spans: { a: P, b: P }[]
  spanLabels: { key: string, text: string, box: { x: number, y: number, w: number, h: number } }[]
  labels: Label[]
  plates: Plate[]
  badges: { n: number, at: P, to?: P }[]
  legend: LegendItem[]
  scale: { x: number, y: number, w: number, text: string }
}

interface Options {
  net: Network
  w: number
  /** Height to fit into, or null for the drawing's natural height. */
  availH: number | null
  units: Units
  labels: boolean
  dimensions: boolean
  changes: Change[]
  measure: Measure
}

const LABEL = { size: FONT, weight: 600 as const, tracking: 0.01 }
const TRIP = { size: TRIP_FONT, weight: 700 as const }
const SMALL = { size: FONT, weight: 600 as const }
const ROW = 21
/** Swatch width and gaps in the legend. */
export const SWATCH = 26
const flat = (c: P, w: number, h: number): Box => ({ c, w, h, dir: [1, 0] })
const lengths = (pts: P[]) => {
  const s = [0]
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + len(sub(pts[i], pts[i - 1])))
  return s
}

export function layoutNetwork({ net, w, availH, units, labels: showLabels, dimensions, changes, measure }: Options): NetworkLayout {
  const { config } = net
  const [fw, fh] = config.size
  const narrow = w < NARROW
  const marks = new Map(changes.flatMap(c => c.marks.map(m => [m, c.n] as const)))

  // ---- Below the map: the trips (where they aren't on it), the scale, the legend.
  const tripOn = !!(net.from && net.to)
  const tripText = (key: TripKey) => {
    const route = key === 'car' ? net.car : net.walkBike
    return route ? `${TRIP_WORDS[key]} ${formatDistance(route.feet, units)}` : `${TRIP_WORDS[key]}: no way through`
  }
  const plateW = (key: TripKey) => 8 + SWATCH + 6 + measure(tripText(key), TRIP) + 8 + (marks.has(`trip:${key}`) ? 23 : 0)
  const items = legendItems(net, units)
  const stacked = isStacked(config)
  const driveText = config.route?.label
  const driveW = driveText ? 8 + SWATCH + 6 + measure(driveText, TRIP) + 8 + (marks.has('route') ? 23 : 0) : 0
  const below = (width: number, strip: TripKey[]) => {
    let [x, y] = [1, 8]
    const plates: Plate[] = []
    for (const key of strip) {
      const pw = plateW(key)
      if (x > 1 && x + pw > width - 1) {
        x = 1
        y += 28
      }
      plates.push({ trip: key, box: { x, y, w: pw, h: 24 }, text: tripText(key), badge: marks.get(`trip:${key}`), boxed: false })
      x += pw + 6
    }
    let drivePlate: NetworkLayout['drivePlate']
    if (driveText) {
      if (x > 1 && x + driveW > width - 1) {
        x = 1
        y += 28
      }
      drivePlate = { box: { x, y, w: driveW, h: 24 }, text: driveText, badge: marks.get('route') }
    }
    if (strip.length || driveText) {
      x = 1
      y += 30
    }
    const bar = scaleBar(width)
    const scale = { x: 1, y, w: bar.w, text: bar.text }
    x = bar.w + 6 + measure(bar.text, LABEL) + 18
    const legend = items.map(({ key, text }): LegendItem => {
      const iw = SWATCH + 6 + measure(text, LABEL)
      if (x + iw > width) {
        x = 1
        y += ROW
      }
      const item = { key, text, x, y }
      x += iw + 16
      return item
    })
    return { plates, drivePlate, scale, legend, h: y + ROW - 2 }
  }
  let S = w / fw
  const scaleBar = (width: number) => {
    const list: [number, string][] = units === 'm'
      ? [[50, '50 m'], [100, '100 m'], [200, '200 m'], [500, '500 m'], [1000, '1 km'], [2000, '2 km'], [5000, '5 km'], [10000, '10 km'], [25000, '25 km'], [50000, '50 km'], [100000, '100 km'], [200000, '200 km']].map(([m, t]) => [(m as number) / 0.3048, t as string])
      : [[100, '100 ft'], [200, '200 ft'], [500, '500 ft'], [1000, '1,000 ft'], [2640, '1/2 mi'], [5280, '1 mi'], [10560, '2 mi'], [26400, '5 mi'], [52800, '10 mi'], [132000, '25 mi'], [264000, '50 mi'], [528000, '100 mi'], [1056000, '200 mi']]
    const fit = list.filter(([ft]) => ft * S <= Math.min(120, width * 0.24))
    const [ft, text] = fit[fit.length - 1] ?? list[0]
    return { w: ft * S, text }
  }

  // Before anything is placed, both trips might need the strip; allow for it in full view.
  const strips: TripKey[] = !tripOn ? [] : config.trip?.walkOnly ? ['walk'] : ['car', 'walk']
  if (availH !== null) {
    const room = availH - below(w, narrow ? strips : []).h - 4
    S = Math.max(0.001, Math.min(S, room / fh))
  }
  const mw = fw * S
  const mh = fh * S
  const map = { x: (w - mw) / 2, y: 0, w: mw, h: mh }
  const k = Math.max(0.74, Math.min(1.4, Math.sqrt(mw / 720))) * (config.buildings === 'none' ? 0.85 : 1)
  const fine = (n: number) => Math.round(n * 1000) / 1000
  const px = (p: P): P => [fine(map.x + p[0] * S), fine(map.y + p[1] * S)]
  const frame = { x0: map.x + 4, y0: map.y + 4, x1: map.x + mw - 4, y1: map.y + mh - 4 }
  const inFrame = (q: P[]) => q.every(p => p[0] >= frame.x0 && p[0] <= frame.x1 && p[1] >= frame.y0 && p[1] <= frame.y1)
  const seen = (p: P, by = 0) => p[0] >= map.x - by && p[0] <= map.x + mw + by && p[1] >= map.y - by && p[1] <= map.y + mh + by

  // ---- Streets and the ground they take.
  const ground = new Ground()
  const taken: P[][] = []
  const roads = net.lines.map((l, i): Road => {
    const pts = l.pts.map(px)
    const real = stacked ? REAL[l.way.kind] : undefined
    const width = real ? Math.max(real[1], real[0] * S) : WIDTH[l.way.kind] * k
    const beside = (l.way.transit ? 5 : 0) + (l.way.fireRoute ? 3 : 0)
    return { way: l.way, pts, s: lengths(pts), width, half: width / 2 + (l.way.kind === 'path' ? 2 : CASE) + beside, lit: marks.has(`way:${l.way.id}`), rank: net.ranks[i] }
  })
  for (const r of roads) {
    for (let i = 1; i < r.pts.length; i++) ground.add({ a: r.pts[i - 1], b: r.pts[i], half: r.half + (r.lit ? 2.5 : 0), weight: COVER[r.way.kind], key: r.way.id })
  }
  const bulbs = roads.flatMap((road) => {
    const at = road.way.deadEnd
    const r = Math.max(road.width * 1.05, 6)
    return [...(at === 'start' || at === 'both' ? [road.pts[0]] : []), ...(at === 'end' || at === 'both' ? [road.pts[road.pts.length - 1]] : [])].map(p => ({ at: p, r, road }))
  })
  for (const b of bulbs) ground.add({ a: b.at, b: b.at, half: b.r + CASE, weight: 6, key: b.road.way.id })

  // ---- Areas. A cell's outline is pulled in from the streets around it, so it can be seen.
  const areas = (config.areas ?? []).map((area) => {
    let pts = (area.curve ? smooth(area.points, true) : area.points).map(px)
    if (area.kind === 'cell')
      pts = pullIn(pts, roads)
    return { area, pts, lit: marks.has(`area:${area.id}`) }
  })
  for (const a of areas) {
    if (a.area.kind === 'cell')
      a.pts.forEach((p, i) => ground.add({ a: p, b: a.pts[(i + 1) % a.pts.length], half: 2, weight: 2, key: `edge:${a.area.id}` }))
  }

  // ---- The two routes. Where they share a street they run side by side.
  const routeParts: RoutePart[] = []
  const gap = 3.1 * Math.max(0.95, k)
  const line = (key: TripKey, route: Route | undefined, other: Route | undefined): P[] | undefined => {
    if (!route || !net.from || !net.to)
      return undefined
    const parts: { a: P, b: P, off: number }[] = []
    const run = (pts: P[], off: number) => {
      for (let i = 1; i < pts.length; i++) parts.push({ a: pts[i - 1], b: pts[i], off })
    }
    run([px(net.from.at), px(route.from)], 0)
    const placed: RoutePart[] = []
    for (const { edge, forward } of route.steps) {
      const twin = other?.steps.find(s => s.edge === edge)
      // Cars keep to their right; people take the other side, whichever way they go.
      const off = !twin ? 0 : key === 'car' ? gap : twin.forward === forward ? -gap : gap
      const l = net.lines[edge.line]
      placed.push({ key, road: roads[edge.line], s0: (forward ? edge.s0 : edge.s1) * S, s1: (forward ? edge.s1 : edge.s0) * S, off })
      run(cut(l, forward ? edge.s0 : edge.s1, forward ? edge.s1 : edge.s0).map(px), off)
    }
    run([px(route.to), px(net.to.at)], 0)
    routeParts.push(...placed)
    return shifted(parts)
  }
  const routes: NetworkLayout['routes'] = { car: line('car', net.car, net.walkBike), walk: line('walk', net.walkBike, net.car) }
  for (const key of ['car', 'walk'] as const) {
    const r = routes[key]
    for (let i = 1; i < (r?.length ?? 0); i++) ground.add({ a: r![i - 1], b: r![i], half: 4.5, weight: Infinity, key: `route:${key}` })
  }

  // The lit-up way through an interchange: on a two-way road, in the lanes on its own side.
  let drive: NetworkLayout['drive']
  if (net.drive) {
    const list: { a: P, b: P, off: number }[] = []
    for (const g of net.drive) {
      const road = roads[g.line]
      const off = isRamp(road.way.kind) || road.way.oneWay ? 0 : road.width * 0.25
      routeParts.push({ key: 'drive', road, s0: g.from * S, s1: g.to * S, off })
      const pts = cut(road, g.from * S, g.to * S)
      for (let i = 1; i < pts.length; i++) list.push({ a: pts[i - 1], b: pts[i], off })
    }
    const pts = shifted(list)
    const l = { pts, s: lengths(pts) }
    // Arrowheads about every 110 px of what is on the map.
    const on = Array.from({ length: Math.floor(l.s[l.s.length - 1] / 10) }, (_, i) => i * 10 + 5).filter(s => seen(pointAt(l, s), -8))
    const n = Math.max(2, Math.round(on.length / 11))
    const heads = on.length ? Array.from({ length: n }, (_, i) => on[Math.min(on.length - 1, Math.round(((i + 0.7) * on.length) / n))]).map(s => ({ at: pointAt(l, s), dir: unit(sub(pointAt(l, s + 2), pointAt(l, s - 2))) })) : []
    drive = { pts, heads }
    for (let i = 1; i < pts.length; i++) ground.add({ a: pts[i - 1], b: pts[i], half: 4.5, weight: 30, key: 'route:drive' })
  }

  // ---- Bridges and tunnels.
  const bridges = net.crossings.map((c): Bridge => {
    const using = (line: number, s: number) => (['car', 'walk'] as const).filter(key => (key === 'car' ? net.car : net.walkBike)?.steps.some(({ edge: e }) => e.line === line && e.s0 <= s && e.s1 >= s))
    const on = { upper: using(c.upper, c.su), lower: using(c.lower, c.sl) }
    const way = (r: Road, s: number) => unit(sub(pointAt(r, s + 2), pointAt(r, s - 2)))
    const [u, l] = [way(roads[c.upper], c.su * S), way(roads[c.lower], c.sl * S)]
    return { upper: roads[c.upper], lower: roads[c.lower], slant: Math.abs(u[0] * l[1] - u[1] * l[0]), su: c.su * S, sl: c.sl * S, at: px(c.at), lowerRouted: on.lower.length > 0, routes: on }
  })
  for (const b of bridges) {
    // A short line under a wide road only takes its own share of it.
    const side = stacked ? Math.min(b.lower.width, b.upper.width) + 10 : b.lower.width + 14
    taken.push(corners(flat(b.at, side, side)))
  }

  // ---- Fixed marks: places, filters.
  const pins = (config.places ?? []).map(place => ({ place, at: px(place.at) }))
  for (const p of pins) taken.push(corners(flat(p.at, 2 * PIN + 2, 2 * PIN + 2)))
  const filters = net.filters.map((f) => {
    const road = roads[f.line]
    const [a, b] = [pointAt(road, Math.max(0, f.s * S - 2)), pointAt(road, f.s * S + 2)]
    return { at: px(f.at), dir: unit(sub(b, a)), across: road.width + 9, lit: marks.has(`filter:${f.filter.id}`), id: f.filter.id, label: f.filter.label }
  })
  for (const f of filters) taken.push(corners({ c: f.at, w: 11, h: f.across + 3, dir: f.dir }))

  const stations = (config.stations ?? []).map((station) => {
    const at = px(station.at)
    const road = roads.filter(r => drives(r.way.kind)).map(r => ({ r, n: nearest(r, at) })).sort((a, b) => a.n.d - b.n.d)[0]
    const dir = road ? unit(sub(pointAt(road.r, road.n.s + 3), pointAt(road.r, road.n.s - 3))) : [1, 0] as P
    return { station, at, dir, across: (road?.r.width ?? 12) + 2 * CASE, lit: marks.has(`station:${station.id}`) }
  })
  for (const s of stations) {
    taken.push(corners(flat(s.at, 2 * STATION + 2, 2 * STATION + 2)))
    if (s.station.signal)
      taken.push(corners({ c: add(add(s.at, s.dir, SIGNAL_AT), right(s.dir), -4), w: 11, h: s.across + 14, dir: s.dir }))
  }

  // ---- Transit stops, travel circles, ramp signals, weaving stretches.
  const stops = (config.stops ?? []).map((stop) => {
    const kind = stop.kind ?? 'stop'
    return { stop, at: px(stop.at), r: STOP_R[kind] * Math.min(1.1, Math.max(0.85, k)), lit: marks.has(`stop:${stop.id}`) }
  })
  for (const s of stops) taken.push(corners(flat(s.at, 2 * s.r + 2, 2 * s.r + 2)))
  const circles = stops.flatMap(s => s.stop.walk ? [{ at: s.at, r: s.stop.walk * S }] : [])
  const controls = (config.controls ?? []).map(control => ({ control, at: px(control.at), lit: marks.has(`control:${control.id}`) }))
  for (const c of controls) taken.push(corners(flat(c.at, 20, 20)))
  const weaves = (config.weaves ?? []).flatMap((weave) => {
    const road = roads.find(r => r.way.id === weave.on)
    if (!road)
      return []
    const [s0, s1] = [nearest(road, px(weave.from)).s, nearest(road, px(weave.to)).s]
    const bw = Math.max(4.5, Math.min(8, 5.5 * k))
    const run = cut(road, s0, s1)
    const pts = shifted(run.slice(1).map((b, i) => ({ a: run[i], b, off: road.half + bw / 2 - 0.4 })))
    for (let i = 1; i < pts.length; i++) ground.add({ a: pts[i - 1], b: pts[i], half: bw / 2, weight: 12, key: `weave:${weave.id}` })
    return [{ weave, pts, w: bw, feet: Math.abs(s1 - s0) / S, lit: marks.has(`weave:${weave.id}`) }]
  })

  const free = (q: P[]) => inFrame(q) && !taken.some(t => overlap(t, q))
  const cost = (q: P[]) => free(q) ? ground.cost(q) : Infinity
  /** The cheapest spot, or none under the limit. */
  const best = <T extends { box: Box, extra?: number }>(list: T[], limit: number): T | undefined => {
    let [win, low] = [undefined as T | undefined, limit]
    for (const t of list) {
      if ((t.extra ?? 0) >= low)
        continue
      const c = cost(corners(t.box)) + (t.extra ?? 0)
      // By a clear margin: a tie goes to the first, at build time and in the browser alike.
      if (c < low - 1e-6)
        [win, low] = [t, c]
    }
    if (win)
      taken.push(corners(win.box, 2))
    return win
  }
  const labels: Label[] = []
  const around = (at: P, tw: number, th: number, off: number) => {
    const spots = [0, 7].flatMap(more => ring(at, tw, th, off + more).map(s => ({ ...s, extra: s.extra + more })))
    return spots
  }
  const ring = (at: P, tw: number, th: number, off: number) => {
    const [x, y] = [off + tw / 2, off + th / 2 - 2]
    return ([[x, 0], [-x, 0], [0, -y], [0, y], [x * 0.85, -y], [x * 0.85, y], [-x * 0.85, -y], [-x * 0.85, y]] as P[]).map((d, i) => ({ box: flat(add(at, d), tw, th), extra: i * 0.4 }))
  }

  // ---- Names of the places.
  if (showLabels) {
    for (const p of pins) {
      const tw = measure(p.place.label, LABEL) + 4
      const spot = best(around(p.at, tw, 15, PIN + 3), 60)
      if (spot)
        labels.push({ key: `place:${p.place.id}`, text: p.place.label, at: spot.box.c, turn: 0 })
    }
  }
  // ---- Letters of the transit lines, near their ends; then the stops' names.
  const named = taken.length
  const discs: NetworkLayout['discs'] = []
  for (const road of roads) {
    if (!road.way.line)
      continue
    const total = road.s[road.s.length - 1]
    const on = Array.from({ length: Math.floor(total / 6) + 1 }, (_, i) => i * 6).filter(s => seen(pointAt(road, s), -DISC - 3))
    const dw = Math.max(2 * DISC, measure(road.way.line, TRIP) + 8)
    for (const list of [on.slice(0, 30), [...on].reverse().slice(0, 30)]) {
      // Past the end if there's room, or else on the line itself.
      const end = pointAt(road, list[0] ?? 0)
      const tail = list === undefined || !list.length ? undefined : unit(sub(end, pointAt(road, list[Math.min(2, list.length - 1)])))
      const tries = [
        ...(tail && (list[0] === 0 || total - list[0] < 7) ? [{ box: flat(add(end, tail, DISC + 9), dw, 2 * DISC), extra: 0 }] : []),
        ...list.map((s, i) => ({ box: flat(pointAt(road, s), dw, 2 * DISC), extra: -COVER[road.way.kind] + 1 + i * 0.4 })),
      ]
      const spot = best(tries, 30)
      if (spot)
        discs.push({ text: road.way.line, at: spot.box.c })
    }
  }
  if (showLabels) {
    const order = { hub: 0, transfer: 1, stop: 2 }
    for (const s of [...stops].sort((a, b) => order[a.stop.kind ?? 'stop'] - order[b.stop.kind ?? 'stop'])) {
      const note = s.stop.note && !narrow ? s.stop.note : undefined
      const tw = Math.max(measure(s.stop.label, LABEL), note ? measure(note, SMALL) : 0) + 4
      const th = note ? 30 : 15
      const spot = best(around(s.at, tw, th, s.r + 3), 42) ?? (note ? best(around(s.at, measure(s.stop.label, LABEL) + 4, 15, s.r + 3), 42) : undefined)
      if (!spot)
        continue
      const two = note && spot.box.h > 20
      // Two lines start, or end, on the side nearest the stop.
      const side = two ? Math.sign(Math.round(spot.box.c[0] - s.at[0])) : 0
      const [x, anchor] = [-side * (tw / 2 - 2), side > 0 ? 'start' as const : side < 0 ? 'end' as const : undefined]
      labels.push({ key: `stop:${s.stop.id}`, text: s.stop.label, at: two ? add(spot.box.c, [x, -7.5]) : spot.box.c, turn: 0, anchor })
      if (two)
        labels.push({ key: `note:${s.stop.id}`, text: note, at: add(spot.box.c, [x, 7.5]), turn: 0, small: true, anchor })
    }
  }
  // Measured spans keep their line clear.
  const spans = dimensions ? (config.spans ?? []).map(s => ({ span: s, a: px(s.from), b: px(s.to) })) : []
  for (const s of spans) ground.add({ a: s.a, b: s.b, half: 5, weight: 16, key: `span:${s.span.id}` })

  // ---- The trip distances, beside their own line.
  const plates: Plate[] = []
  const strip: TripKey[] = []
  for (const key of strips) {
    const r = routes[key]
    const other = routes[key === 'car' ? 'walk' : 'car'] ?? []
    const [pw, ph] = [plateW(key), 24]
    let spot: { box: Box, extra: number, from: P } | undefined
    if (r && mw >= NARROW) {
      const l = { pts: r, s: lengths(r) }
      const total = l.s[l.s.length - 1]
      const tries: { box: Box, extra: number, from: P }[] = []
      for (let s = 24; s < total - 24; s += 9) {
        const p = pointAt(l, s)
        const n = right(unit(sub(pointAt(l, s + 2), pointAt(l, s - 2))))
        const shared = other.some((q, i) => i > 0 && len(sub(q, p)) < 200 && segNear(p, other[i - 1], q) < 16)
        for (const side of [1, -1]) {
          const reach = Math.abs(n[0]) * pw / 2 + Math.abs(n[1]) * ph / 2 + 11
          tries.push({ box: flat(add(p, n, side * reach), pw, ph), extra: (shared ? 14 : 0) + Math.abs(s / total - 0.5) * 5, from: p })
        }
      }
      spot = best(tries, 45)
    }
    if (spot) {
      const { c } = spot.box
      const to: P = [Math.max(c[0] - pw / 2, Math.min(c[0] + pw / 2, spot.from[0])), Math.max(c[1] - ph / 2, Math.min(c[1] + ph / 2, spot.from[1]))]
      plates.push({ trip: key, box: { x: c[0] - pw / 2, y: c[1] - ph / 2, w: pw, h: ph }, text: tripText(key), badge: marks.get(`trip:${key}`), stub: [spot.from, to], boxed: true })
    }
    else {
      strip.push(key)
    }
  }

  // ---- Numbers. A change that touches many streets shows its number on a few of them.
  const badges: NetworkLayout['badges'] = []
  for (const c of changes) {
    const at: { spots: P[], near: P, own?: string }[] = []
    for (const m of c.marks) {
      const [type, id] = [m.slice(0, m.indexOf(':')), m.slice(m.indexOf(':') + 1)]
      const road = type === 'way' ? roads.find(r => r.way.id === id) : undefined
      const filter = type === 'filter' ? filters.find(f => f.id === id) : undefined
      const area = type === 'area' ? areas.find(a => a.area.id === id) : undefined
      const stop = type === 'station' || type === 'signal' ? stations.find(s => s.station.id === id) : undefined
      if (road) {
        const total = road.s[road.s.length - 1]
        const on = [0.5, 0.42, 0.58, 0.34, 0.66, 0.25, 0.75, 0.16, 0.84].map(t => t * total).filter(s => seen(pointAt(road, s), -12))
        const beside = on.flatMap((s) => {
          const n = right(unit(sub(pointAt(road, s + 2), pointAt(road, s - 2))))
          return [1, -1].map(d => add(pointAt(road, s), n, d * (road.half + BADGE + 3)))
        })
        if (on.length)
          at.push({ spots: [...on.map(s => pointAt(road, s)), ...beside], near: pointAt(road, on[0]), own: id })
      }
      else if (filter && seen(filter.at)) {
        const d = filter.across / 2 + BADGE + 2
        const n = right(filter.dir)
        at.push({ spots: [add(filter.at, n, d), add(filter.at, n, -d), add(add(filter.at, n, 8), filter.dir, 16), add(add(filter.at, n, -8), filter.dir, -16), add(filter.at, filter.dir, 19), add(filter.at, filter.dir, -19)], near: filter.at })
      }
      else if (stop && seen(stop.at)) {
        const mark = type === 'signal' ? add(stop.at, stop.dir, SIGNAL_AT) : stop.at
        const n = right(stop.dir)
        const d = stop.across / 2 + BADGE + (type === 'signal' ? 12 : 4)
        at.push({ spots: [add(mark, n, d), add(mark, n, -d), add(add(mark, n, d), stop.dir, 14), add(add(mark, n, -d), stop.dir, -14)], near: mark })
      }
      else if (['control', 'weave', 'time'].includes(type) || (type === 'stop' && stops.some(s => s.stop.id === id))) {
        const spot = type === 'stop' ? stops.find(s => s.stop.id === id)?.at : type === 'control' ? controls.find(c => c.control.id === id)?.at : type === 'time' ? px(net.times.find(t => t.time.id === id)?.at ?? [-1e6, 0]) : centerOfLine(weaves.find(w => w.weave.id === id)?.pts)
        const off = type === 'stop' ? 20 : 24
        if (spot && seen(spot))
          at.push({ spots: ([[0, -off], [0, off], [off, 0], [-off, 0], [off, -off], [-off, off]] as P[]).map(d => add(spot, d)), near: spot })
      }
      else if (area) {
        const c0 = centerOf(area.pts)
        at.push({ spots: [...area.pts.map(p => add(p, unit(sub(c0, p)), 20)), c0], near: c0 })
      }
    }
    // A corridor map changes many things at once, so each shows its number only once.
    const most = config.stations ? 1 : narrow ? 2 : 4
    // Spread them out: each next one is the farthest from those already numbered.
    const chosen: typeof at = []
    while (at.length && chosen.length < most) {
      // On a corridor map, each number goes to a station no other number is near.
      if (config.stations && badges.length) {
        const off = (a: typeof at[number]) => Math.min(...badges.map(b => len(sub(b.at, a.near))))
        at.sort((a, b) => off(b) - off(a))
        at.splice(1)
      }
      const far = (a: typeof at[number]) => chosen.length ? Math.min(...chosen.map(b => len(sub(a.near, b.near)))) : -len(sub(a.near, [map.x + mw / 2, map.y + mh / 2]))
      const next = at.reduce((a, b) => far(b) > far(a) + 1e-6 ? b : a)
      at.splice(at.indexOf(next), 1)
      if (chosen.length && far(next) < 40)
        continue
      chosen.push(next)
      const size = 2 * BADGE + 2
      // On or right beside the thing itself, clear of junctions; failing that, a little way off with a line to it.
      const off = [22, 30, 38, 48, ...(stops.length ? [60, 74] : [])].flatMap(r => Array.from({ length: 12 }, (_, i): P => [next.near[0] + Math.cos(i * Math.PI / 6) * r, next.near[1] + Math.sin(i * Math.PI / 6) * r]))
      const tries = [...next.spots.map((p, i) => ({ p, away: false, extra: i * 0.3 })), ...off.map((p, i) => ({ p, away: true, extra: 14 + i * 0.3 }))]
      let win: { p: P, away: boolean, c: number } | undefined
      for (const t of tries) {
        const q = corners(flat(t.p, size, size))
        // A number inside a park or square would seem to be about that.
        const astray = next.own && areas.some(a => a.area.kind !== 'cell' && inside(a.pts, t.p)) ? 12 : 0
        // A line to a number never runs through a stop's name.
        const across = t.away && stops.length && taken.some((b, i) => i >= named && touches(b, next.near, t.p, 1)) ? 45 : 0
        const v = free(q) ? ground.cost(q, t.away ? undefined : next.own) + t.extra + astray + across : Infinity
        if (v < (win?.c ?? 80) - 1e-6)
          win = { ...t, c: v }
      }
      if (win) {
        badges.push({ n: c.n, at: win.p, to: win.away ? add(next.near, unit(sub(win.p, next.near)), next.own ? 0 : 9 * k) : undefined })
        taken.push(corners(flat(win.p, size, size)))
      }
    }
  }

  // ---- Levels, written on the roads; travel times, beside the lines.
  const tags: NetworkLayout['tags'] = []
  if (stacked && new Set(config.ways.map(w => w.level ?? 0).filter(Boolean)).size > 2) {
    const met = new Set(bridges.flatMap(b => [b.upper, b.lower]))
    for (const road of [...met].filter(r => r.way.level && (r.way.kind === 'freeway' || isRamp(r.way.kind) || drives(r.way.kind))).sort((a, b) => b.rank - a.rank)) {
      const own = bridges.flatMap(b => b.upper === road ? [b.su] : b.lower === road ? [b.sl] : [])
      const middle = own.reduce((a, b) => a + b, 0) / own.length
      const text = `L${road.way.level}`
      const tries: { box: Box, extra: number }[] = []
      for (let s = 4; s < road.s[road.s.length - 1]; s += 6) {
        const p = pointAt(road, s)
        if (seen(p, -12))
          tries.push({ box: flat(p, measure(text, LABEL) + 7, 15), extra: -COVER[road.way.kind] + Math.abs(s - middle) / 30 })
      }
      const spot = best(tries, 40)
      if (spot)
        tags.push({ text, at: spot.box.c })
    }
  }
  const spanLabels: NetworkLayout['spanLabels'] = []
  for (const t of net.times) {
    const road = roads[t.line]
    const [p, n] = [px(t.at), right(unit(sub(pointAt(road, t.s * S + 3), pointAt(road, t.s * S - 3))))]
    const [tw, th] = [measure(t.time.text, LABEL) + 8, 17]
    const clear = Math.abs(n[0]) * tw / 2 + Math.abs(n[1]) * th / 2 + road.half + 3
    const on = [0, -24, 24, -48, 48, -72, 72].flatMap((ds, i) => [1, -1].map((side, j) => ({ box: flat(add(add(p, [n[1], -n[0]], ds), n, side * clear), tw, th), extra: i * 2 + j * 0.2 })))
    const spot = best(on, 45)
    if (spot)
      spanLabels.push({ key: t.time.id, text: t.time.text, box: { x: spot.box.c[0] - tw / 2, y: spot.box.c[1] - th / 2, w: tw, h: th } })
  }
  if (showLabels) {
    // One weaving stretch gets its name and length; the others look the same.
    for (const w of weaves) {
      const text = `Weaving, ${w.feet >= 1000 ? formatDistance(w.feet, units) : formatLength(Math.round(w.feet), units)}`
      const c = centerOfLine(w.pts)
      const spot = c && best(around(c, measure(text, LABEL) + 4, 15, 9), 36)
      if (spot) {
        labels.push({ key: `weave:${w.weave.id}`, text, at: spot.box.c, turn: 0 })
        break
      }
    }
  }

  // ---- Measured spans.
  for (const { span, a, b } of spans) {
    const ft = len(sub(span.to, span.from))
    const text = [span.label, ft >= 1000 ? formatDistance(ft, units) : formatLength(Math.round(ft), units)].filter(Boolean).join(' ')
    const [tw, th] = [measure(text, LABEL) + 8, 17]
    const d = unit(sub(b, a))
    const n = right(d)
    const reach = Math.abs(n[0]) * tw / 2 + Math.abs(n[1]) * th / 2 + 7
    const long = len(sub(b, a))
    const tries = [0, 1, -1].flatMap(side => (side ? [0.5, 0.3, 0.7, 0, 1] : [0.5]).map((t, i) => ({ box: flat(add(add(a, d, t * long), n, side * reach), tw, th), extra: (side ? 0 : long > (Math.abs(d[0]) * tw + Math.abs(d[1]) * th) + 14 ? -16 : 40) + i * 2 })))
    const spot = best(tries, 60)
    if (spot)
      spanLabels.push({ key: span.id, text, box: { x: spot.box.c[0] - tw / 2, y: spot.box.c[1] - th / 2, w: tw, h: th } })
  }

  if (showLabels) {
    // ---- Areas, inside their own shape.
    for (const { area, pts } of areas) {
      if (!area.label)
        continue
      const tw = measure(area.label, LABEL) + 4
      const c0 = centerOf(pts)
      const [xs, ys] = [pts.map(p => p[0]), pts.map(p => p[1])]
      const tries = [{ box: flat(c0, tw, 15), extra: 0 }]
      for (let i = 1; i < 10; i++) {
        for (let j = 1; j < 10; j++) {
          const p: P = [Math.min(...xs) + (Math.max(...xs) - Math.min(...xs)) * i / 10, Math.min(...ys) + (Math.max(...ys) - Math.min(...ys)) * j / 10]
          tries.push({ box: flat(p, tw, 15), extra: 0.1 + len(sub(p, c0)) / 60 })
        }
      }
      const spot = best(tries.filter(t => inside(pts, t.box.c)), 11)
      if (spot)
        labels.push({ key: `area:${area.id}`, text: area.label, at: spot.box.c, turn: 0 })
    }
    // ---- Streets, beside the line and turned with it; the biggest first.
    const said = new Map<string, number>()
    const order: WayKind[] = ['freeway', 'highspeed', 'train', 'metro', 'ferry', 'cable', 'rail', 'arterial', 'collector', 'distributor', 'ramp', 'wildlife', 'stream', 'pedestrian', 'living', 'path', 'local']
    for (const road of [...roads].sort((a, b) => order.indexOf(a.way.kind) - order.indexOf(b.way.kind))) {
      const text = road.way.label
      if (!text || (said.get(text) ?? 0) >= (narrow ? 1 : 2))
        continue
      const tw = measure(text, LABEL) + 4
      const total = road.s[road.s.length - 1]
      const tries: { box: Box, extra: number, turn: number }[] = []
      for (let s = tw / 2 + 2; s < total - tw / 2; s += 11) {
        const [a, m, b] = [pointAt(road, s - tw / 2), pointAt(road, s), pointAt(road, s + tw / 2)]
        if (!seen(a) || !seen(b))
          continue
        const c = mid(a, b)
        const bow = len(sub(m, c))
        if (bow > 5)
          continue
        let d = unit(sub(b, a))
        // Never upside down; straight up and down reads upward.
        if (d[0] < -0.05 || (Math.abs(d[0]) <= 0.05 && d[1] > 0))
          d = [-d[0], -d[1]]
        for (const side of [-1, 1]) {
          tries.push({ box: { c: add(c, right(d), side * (road.half + 8.5 + bow)), w: tw, h: 14, dir: d }, turn: (Math.atan2(d[1], d[0]) * 180) / Math.PI, extra: Math.abs(s / total - 0.5) * 2 + (side > 0 ? 0.5 : 0) + Math.abs(d[1]) })
        }
      }
      const spot = best(tries, road.way.kind === 'local' ? 8 : 13)
      if (spot) {
        labels.push({ key: `way:${road.way.id}`, text, at: spot.box.c, turn: spot.turn })
        said.set(text, (said.get(text) ?? 0) + 1)
      }
    }
    for (const f of filters) {
      const spot = f.label && best(around(f.at, measure(f.label, LABEL) + 4, 15, f.across / 2 + 4), 9)
      if (spot)
        labels.push({ key: `filter:${f.id}`, text: f.label!, at: spot.box.c, turn: 0 })
    }
  }

  // ---- Small marks along streets, where nothing covers them.
  const arrows: NetworkLayout['arrows'] = []
  const fires: P[] = []
  for (const road of roads) {
    const total = road.s[road.s.length - 1]
    if ((road.way.oneWay && drives(road.way.kind)) || isRamp(road.way.kind)) {
      const n = Math.max(1, Math.round(total / (isRamp(road.way.kind) ? 38 : 48)))
      for (let i = 0; i < n; i++) {
        const s = ((i + 0.5) * total) / n
        const at = pointAt(road, s)
        const q = corners(flat(at, 9, 9))
        if (isRamp(road.way.kind)) {
          // On a ramp, clear of everything but the ground.
          if (seen(at, -4) && !taken.some(t => overlap(t, q)) && ![...ground.near(q)].some(g => g.key !== road.way.id && (!g.key.startsWith('route') || routeParts.some(p => p.key === 'drive' && p.road === road)) && segNear(at, g.a, g.b) < g.half + 2))
            arrows.push({ at, dir: unit(sub(pointAt(road, s + 1), pointAt(road, s - 1))), ramp: true })
          continue
        }
        if (seen(at, -6) && free(q) && ![...ground.near(q)].some(g => g.key !== road.way.id && Math.min(segNear(at, g.a, g.b)) < g.half + 4))
          arrows.push({ at, dir: unit(sub(pointAt(road, s + 1), pointAt(road, s - 1))) })
      }
    }
    if (road.way.fireRoute) {
      const spots = [0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9].map(t => t * total)
      const spot = [...spots.map(s => pointAt(road, s)), ...spots.flatMap(s => [1, -1].map(j => add(pointAt(road, s), right(unit(sub(pointAt(road, s + 1), pointAt(road, s - 1)))), j * (road.half + 11))))].find(p => free(corners(flat(p, 18, 18))) && ground.cost(corners(flat(p, 16, 16))) < Infinity)
      if (spot) {
        fires.push(spot)
        taken.push(corners(flat(spot, 17, 17)))
      }
    }
  }

  // ---- Buildings along the streets, and trees in the parks, in what's left.
  const solid = areas.filter(a => a.area.kind !== 'cell' && a.area.kind !== 'dense' && a.area.kind !== 'town' && a.area.kind !== 'land').map(a => a.pts)
  const crowded = areas.filter(a => a.area.kind === 'dense').map(a => a.pts)
  const open = (q: P[]) => seen(q[0], 12) && seen(q[2], 12) && !taken.some(t => overlap(t, q)) && ground.cost(q) === 0 && !solid.some(s => onShape(q, s))
  const buildings = config.buildings === 'none' ? [] : fill(roads, config.buildings === 'rows', S, k, q => open(q) && !crowded.some(s => onShape(q, s)))
  // Inside a dense area, footprints stand in rows, close together.
  const dense: P[][] = []
  if (config.buildings !== 'none') {
    // Packed footprints over the whole area, wherever nothing else is.
    const [fw, fh, step] = [5.2 * k, 4.4 * k, 1.8 * k]
    for (const shape of crowded) {
      const [xs, ys] = [shape.map(p => p[0]), shape.map(p => p[1])]
      for (let x = Math.min(...xs) + step + fw / 2; x < Math.max(...xs) - fw / 2; x += fw + step) {
        for (let y = Math.min(...ys) + step + fh / 2; y < Math.max(...ys) - fh / 2; y += fh + step) {
          const q = corners(flat([x, y], fw, fh))
          if (open(corners(flat([x, y], fw, fh), 0.8)))
            dense.push(q)
        }
      }
    }
  }
  const trees: NetworkLayout['trees'] = []
  for (const { area, pts } of areas) {
    if (area.kind !== 'park' && area.kind !== 'cap')
      continue
    // Trees on a cap stand over the freeway.
    const below = area.kind === 'cap' ? roads.find(r => r.way.kind === 'freeway')?.way.id : undefined
    const rand = rng(seedOf(area.id, 'trees'))
    const [xs, ys] = [pts.map(p => p[0]), pts.map(p => p[1])]
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    const step = Math.max((area.kind === 'cap' ? 8 : 12) * k, Math.sqrt(((x1 - x0) * (y1 - y0)) / 60))
    for (let x = x0 + step / 2; x < x1; x += step) {
      for (let y = y0 + step / 2; y < y1; y += step) {
        const at: P = [x + (rand() - 0.5) * step * 0.7, y + (rand() - 0.5) * step * 0.7]
        const r = (area.kind === 'cap' ? 2.4 + rand() : 3 + rand() * 1.8) * k
        const q = corners(flat(at, 2 * r, 2 * r), 1)
        if (rand() < 0.8 && q.every(p => inside(pts, p)) && seen(at) && !taken.some(t => overlap(t, q)) && ground.cost(q, below) === 0)
          trees.push({ at, r })
      }
    }
  }

  const under = below(w, strip)
  const H = mh + under.h
  // In full view the drawing sits in the middle of the spare height.
  if (availH !== null)
    map.y = 0
  const down = <T extends { y: number }>(o: T): T => ({ ...o, y: o.y + mh })
  return {
    w,
    H: availH === null ? H : Math.max(H, availH),
    map,
    k,
    roads,
    bridges,
    bulbs,
    filters,
    areas,
    arrows,
    fires,
    pins,
    stations,
    routes,
    parts: routeParts,
    stacked,
    drive,
    drivePlate: under.drivePlate && { ...under.drivePlate, box: down(under.drivePlate.box) },
    tags,
    weaves,
    controls,
    stops,
    circles,
    discs,
    buildings,
    dense,
    trees,
    // On a corridor map, a measured line whose number found no room is left out too.
    spans: config.stations ? spans.filter(s => spanLabels.some(l => l.key === s.span.id)) : spans,
    spanLabels,
    labels,
    plates: [...plates, ...under.plates.map(p => ({ ...p, box: down(p.box) }))],
    badges,
    legend: under.legend.map(down),
    scale: down(under.scale),
  }
}

const segNear = (p: P, a: P, b: P) => {
  const v = sub(b, a)
  const t = Math.max(0, Math.min(1, dot(sub(p, a), v) / (dot(v, v) || 1)))
  return len(sub(p, add(a, v, t)))
}

const centerOfLine = (pts: P[] | undefined): P | undefined => pts?.length ? pointAt({ pts, s: lengths(pts) }, lengths(pts)[pts.length - 1] / 2) : undefined

/** The middle of a shape, by area. */
function centerOf(pts: P[]): P {
  let [a, x, y] = [0, 0, 0]
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length]
    const k = p[0] * q[1] - q[0] * p[1]
    a += k
    x += (p[0] + q[0]) * k
    y += (p[1] + q[1]) * k
  })
  return Math.abs(a) < 1e-6 ? pts[0] : [x / (3 * a), y / (3 * a)]
}

/** Moves each side of a shape that runs along a street in to the street's inner edge. */
function pullIn(pts: P[], roads: Road[]): P[] {
  const n = pts.length
  const c = centerOf(pts)
  const sides = pts.map((p, i) => {
    const q = pts[(i + 1) % n]
    const d = unit(sub(q, p))
    const m = mid(p, q)
    const inward = dot(right(d), sub(c, m)) > 0 ? right(d) : right([-d[0], -d[1]])
    let by = 0
    for (const r of roads) {
      if (r.way.kind === 'path')
        continue
      for (let j = 1; j < r.pts.length; j++) {
        const e = unit(sub(r.pts[j], r.pts[j - 1]))
        const off = segNear(m, r.pts[j - 1], r.pts[j])
        if (Math.abs(dot(d, e)) > 0.96 && off < r.half + 4)
          by = Math.max(by, r.half + 4 - off)
      }
    }
    return { p: add(p, inward, by), d }
  })
  return sides.map((s, i) => {
    const t = sides[(i + n - 1) % n]
    const k = t.d[0] * s.d[1] - t.d[1] * s.d[0]
    if (Math.abs(k) < 0.05)
      return s.p
    const v = sub(s.p, t.p)
    return add(t.p, t.d, (v[0] * s.d[1] - v[1] * s.d[0]) / k)
  })
}

/** Footprints both sides of every street that has an address, spaced by a seed from the street's id. */
function fill(roads: Road[], rows: boolean, S: number, k: number, ok: (q: P[]) => boolean): P[][] {
  const out: P[][] = []
  const cells = new Map<string, P[][]>()
  const CELL = 40
  const cellOf = (p: P) => [Math.floor(p[0] / CELL), Math.floor(p[1] / CELL)]
  const clear = (q: P[], c: P) => {
    const [x, y] = cellOf(c)
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        if (cells.get(`${x + i},${y + j}`)?.some(b => overlap(b, q)))
          return false
      }
    }
    return true
  }
  const order: WayKind[] = ['arterial', 'collector', 'pedestrian', 'living', 'local']
  for (const kind of order) {
    for (const road of roads) {
      if (road.way.kind !== kind)
        continue
      const total = road.s[road.s.length - 1]
      for (const side of [1, -1]) {
        const r = rng(seedOf(road.way.id, side))
        let s = 2 + r() * 4
        while (s < total) {
          const front = rows ? Math.max(5, (26 + r() * 30) * S) : Math.max(4.5 * k, (30 + r() * 12) * S)
          const depth = rows ? Math.max(6, (38 + r() * 16) * S) : Math.max(4 * k, (26 + r() * 12) * S)
          const step = rows ? front + 0.7 : front + Math.max(3.5, (24 + r() * 14) * S)
          const back = rows ? 1.6 : Math.max(2.6, 16 * S)
          const m = s + front / 2
          s += step
          if (m > total)
            break
          const at = pointAt(road, m)
          const d = unit(sub(pointAt(road, Math.min(total, m + front / 2)), pointAt(road, Math.max(0, m - front / 2))))
          for (const set of [back, back + 5]) {
            const c = add(at, right(d), side * (road.half + set + depth / 2))
            const q = corners({ c, w: front, h: depth, dir: d })
            const wide = corners({ c, w: front, h: depth, dir: d }, rows ? 0.2 : 1)
            if (clear(wide, c) && ok(wide)) {
              out.push(q)
              const key = cellOf(c).join()
              cells.set(key, [...(cells.get(key) ?? []), wide])
              break
            }
          }
        }
      }
    }
  }
  return out
}

/** "1/4 mi" and "1/2 mi" as people say them; otherwise as everywhere else. */
const walkText = (feet: number, units: Units) => units !== 'm' && feet === 1320 ? '1/4 mi' : units !== 'm' && feet === 2640 ? '1/2 mi' : feet >= 1000 ? formatDistance(feet, units) : formatLength(feet, units)

/** Whether a crossing is drawn as a tunnel's two mouths rather than a bridge. */
export const tunnels = (upper: Way, lower: Way): boolean =>
  !!lower.under?.includes(upper.id) && !isRamp(lower.kind) && lower.kind !== 'freeway' && lower.kind !== 'stream'
  // By level alone: a small way through under a big road.
  || (!upper.over?.includes(lower.id) && (upper.level ?? 0) > (lower.level ?? 0) && ['path', 'wildlife', 'pedestrian'].includes(lower.kind))

/** What the legend explains: only what this map has. */
function legendItems(net: Network, units: Units): { key: string, text: string }[] {
  const { config } = net
  const has = (f: (w: Way) => unknown) => config.ways.some(f)
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
  const out: { key: string, text: string }[] = []
  for (const kind of ['freeway', 'distributor', 'ramp', 'arterial', 'collector', 'local', 'living', 'pedestrian', 'path', 'wildlife', 'stream', 'rail'] as const) {
    if (has(w => w.kind === kind))
      out.push({ key: kind, text: kind === 'ramp' ? 'One-way ramp' : cap(WAY_WORDS[kind][0]) })
  }
  // Transit lines: one entry for each letter, or for each kind without letters.
  const told = new Set<string>()
  for (const kind of ['highspeed', 'train', 'metro', 'ferry', 'cable'] as const) {
    for (const w of config.ways.filter(x => x.kind === kind)) {
      const key = `${kind}${w.alt ? '+' : ''}|${w.line ?? ''}`
      if (!told.has(key))
        out.push({ key: `line:${key}`, text: w.line ? w.label ?? `${cap(WAY_WORDS[kind][0])} ${w.line}` : cap(WAY_WORDS[kind][0]) })
      told.add(key)
    }
  }
  for (const [kind, text] of [['stop', 'Stop'], ['transfer', 'Change lines here'], ['hub', 'Timed-transfer hub']] as const) {
    if (config.stops?.some(s => (s.kind ?? 'stop') === kind))
      out.push({ key: `halt:${kind}`, text })
  }
  for (const feet of new Set(config.stops?.flatMap(s => s.walk ?? []))) out.push({ key: 'walk', text: `${walkText(feet, units)} in a straight line` })
  if (new Set(config.ways.map(w => w.level ?? 0).filter(Boolean)).size > 2)
    out.push({ key: 'level', text: 'Level, L1 the lowest' })
  if (config.weaves?.length)
    out.push({ key: 'weave', text: 'Weaving: drivers joining and leaving cross' })
  for (const [kind, text] of [['signal', 'Traffic signal'], ['roundabout', 'Roundabout']] as const) {
    if (config.controls?.some(c => c.kind === kind))
      out.push({ key: `control:${kind}`, text })
  }
  if (net.filters.length)
    out.push({ key: 'filter', text: 'Closed to cars' })
  if (has(w => w.oneWay && drives(w.kind)))
    out.push({ key: 'one-way', text: 'One-way for cars' })
  if (has(w => w.deadEnd))
    out.push({ key: 'dead-end', text: 'Dead end' })
  if (net.crossings.some(c => tunnels(net.lines[c.upper].way, net.lines[c.lower].way)))
    out.push({ key: 'under', text: 'Underpass' })
  if (net.crossings.some(c => net.lines[c.upper].way.over?.includes(net.lines[c.lower].way.id)) || (isStacked(config) && net.crossings.some(c => !tunnels(net.lines[c.upper].way, net.lines[c.lower].way))))
    out.push({ key: 'over', text: 'Bridge' })
  if (has(w => w.transit))
    out.push({ key: 'transit', text: 'Bus or train line' })
  for (const mode of ['bus', 'train'] as const) {
    if (has(w => w.inStreet === mode))
      out.push({ key: `in-${mode}`, text: mode === 'bus' ? 'Bus lanes' : 'Train tracks' })
    if (has(w => w.inStreet === `${mode}-shared`))
      out.push({ key: `in-${mode}-shared`, text: mode === 'bus' ? 'Buses share with cars' : 'Trains share with cars' })
  }
  if (config.stations?.length)
    out.push({ key: 'station', text: 'Station' })
  if (config.stations?.some(s => s.signal))
    out.push({ key: 'signal', text: 'Crossing with a signal' })
  if (has(w => w.fireRoute))
    out.push({ key: 'fire', text: 'Fire route' })
  for (const kind of ['dense', 'town', 'cell', 'square', 'park', 'cap', 'freed', 'hill', 'water'] as const) {
    if (config.areas?.some(a => a.kind === kind))
      out.push({ key: kind, text: kind === 'cell' ? 'No through cars' : kind === 'dense' ? 'More homes and jobs' : cap(AREA_WORDS[kind][0]) })
  }
  const own = config.legend as Record<string, string> | undefined
  return own ? out.map(i => ({ ...i, text: own[i.key] ?? i.text })) : out
}

