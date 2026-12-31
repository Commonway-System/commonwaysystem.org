// A site worked out in its own feet, before anything is painted: where every
// row's places lie, what surface is at a point, and the mistakes in the data.
import type { Segment } from '../types'
import type { AreaType, Box, Facing, P, SiteArea, SiteConfig, SiteRow, SiteStreet, SiteThing } from './types'
import { isVehicle, VEHICLE_LENGTH, VEHICLE_WIDTH } from '../art'
import { isGrassed, levelOf } from '../geometry'
import { inside, roundCorners } from '../junction/geom'
import { axisOf, isLane, straight, type Strand } from '../junction/strand'

export const DIR: Record<Facing, P> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
export const boxPoints = ([x, y, w, h]: Box): P[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]
export const boundsOf = (pts: P[]): Box => {
  const [xs, ys] = [pts.map(p => p[0]), pts.map(p => p[1])]
  const [x, y] = [Math.min(...xs), Math.min(...ys)]
  return [x, y, Math.max(...xs) - x, Math.max(...ys) - y]
}
export const pointsOf = (t: SiteThing): P[] => Array.isArray(t.at[0]) ? t.at as P[] : [t.at as P]
/** An area's corners as drawn, clockwise on the page. */
export function shapeOf(a: SiteArea): P[] {
  const raw = a.points ?? (a.box ? boxPoints(a.box) : [])
  const sum = raw.reduce((t, p, i) => t + p[0] * raw[(i + 1) % raw.length][1] - raw[(i + 1) % raw.length][0] * p[1], 0)
  const pts = sum < 0 ? [...raw].reverse() : raw
  return a.radius ? roundCorners(pts, a.radius, true) : pts
}
/** The side of a clockwise shape an edge is on: which way it looks out. */
export const sideOf = (a: P, b: P): Facing => {
  const [x, y] = [b[1] - a[1], a[0] - b[0]]
  return Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : (y > 0 ? 'down' : 'up')
}
/** Distance from a point to a shape's edge. */
export function edgeDistance(pts: P[], p: P): number {
  return Math.min(...pts.map((a, i) => {
    const b = pts[(i + 1) % pts.length]
    const d: P = [b[0] - a[0], b[1] - a[1]]
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2 || 1)))
    return Math.hypot(a[0] + d[0] * t - p[0], a[1] + d[1] * t - p[1])
  }))
}

// ---------------------------------------------------------------------------
// Rows

const ROW: Record<SiteRow['type'], { pitch: number, depth: number, aisle: number, counts: string, one: string }> = {
  'parking': { pitch: 9, depth: 18, aisle: 0, counts: 'spaces', one: 'space' },
  'accessible': { pitch: 8, depth: 18, aisle: 5, counts: 'spaces', one: 'space' },
  'rack': { pitch: 4, depth: 6, aisle: 0, counts: 'bikes', one: 'bike' },
  'dock': { pitch: 2.5, depth: 6, aisle: 0, counts: 'bikes', one: 'bike' },
  'two-tier': { pitch: 1.5, depth: 6.5, aisle: 0, counts: 'bikes', one: 'bike' },
  'locker': { pitch: 3, depth: 6.5, aisle: 0, counts: 'lockers', one: 'locker' },
  'sawtooth': { pitch: 70, depth: 10, aisle: 0, counts: 'bays', one: 'bay' },
}
/** How far a sawtooth bay cuts into the platform at its front end. */
export const INDENT = 6

export interface RowPlan {
  row: SiteRow
  pitch: number
  depth: number
  aisle: number
  /** The whole run: for a sawtooth, its bays and the teeth beside them. */
  box: Box
  /** Along the run, and across it the way `facing` points. */
  run: P
  nose: P
  /** The middle of place k, `u` ft along and `v` ft toward the nose from it. */
  at: (k: number, u?: number, v?: number) => P
  full: (k: number) => boolean
  /** How many "What changed" counts, and of what. */
  n: number
  counts: string
}
export function planRow(row: SiteRow): RowPlan {
  const d = ROW[row.type]
  const lean = ((row.angle ?? 0) * Math.PI) / 180
  const long = Math.abs(lean) > 0.01 && (row.type === 'rack' || row.type === 'dock')
  const [pitch, aisle] = [row.pitch ?? d.pitch, row.aisle ?? d.aisle]
  const depth = row.depth ?? (long ? Math.round((d.depth * Math.cos(lean) + 1.4 * Math.abs(Math.sin(lean))) * 10) / 10 : d.depth)
  const nose = DIR[row.facing]
  const run: P = nose[0] ? [0, 1] : [1, 0]
  const across = depth + (row.type === 'sawtooth' ? INDENT : 0)
  const len = row.count * (pitch + aisle)
  const box: Box = [row.at[0], row.at[1], run[0] ? len : across, run[0] ? across : len]
  const at = (k: number, u = 0, v = 0): P => {
    const a = (k + 0.5) * (pitch + aisle) - aisle / 2 + u
    return [row.at[0] + (run[0] ? a : across / 2) + nose[0] * v, row.at[1] + (run[1] ? a : across / 2) + nose[1] * v]
  }
  const places = row.count * (row.type === 'rack' ? 2 : 1)
  const share = typeof row.full === 'number' ? row.full : row.type === 'accessible' ? 0.4 : row.type === 'sawtooth' ? 1 : 0.7
  // Spread evenly rather than by chance, with a little jitter: a row never shows a hole of six.
  const seed = [...row.id].reduce((t, c) => (t * 31 + c.charCodeAt(0)) % 997, 7)
  const taken = Array.isArray(row.full)
    ? new Set(row.full)
    : new Set(Array.from({ length: places }, (_, k) => k).sort((a, b) => order(a, seed) - order(b, seed)).slice(0, row.type === 'accessible' && share < 1 ? Math.min(places - 1, Math.round(places * share)) : Math.round(places * share)))
  const counts = row.counts ?? (places === 1 ? d.one : d.counts)
  return { row, pitch, depth, aisle, box, run, nose, at, full: k => taken.has(k), n: places, counts }
}
const order = (k: number, seed: number) => ((k + seed) * 0.6180339887) % 1

/** Which way buses run along a sawtooth: the platform is on their right, where the doors are. */
export const busWay = (facing: Facing): P => {
  const [x, y] = DIR[facing]
  return [y, -x]
}

/** The step back out to the roadway at a sawtooth bay's front, ft along the curb. */
const JOG = 6
export interface Bay {
  /** Platform between the bay's slanted curb and the straight line behind it. */
  tooth: P[]
  /** The curb, from where a bus noses in to the next bay. */
  curb: P[]
  bus: { at: P, way: P }
}
export function bayOf(r: RowPlan, k: number): Bay {
  const way = busWay(r.row.facing)
  const back = way[0] + way[1] < 0
  /** `s` ft along the way buses run, `v` ft from the roadway side. */
  const pt = (s: number, v: number) => r.at(k, back ? r.pitch / 2 - s : s - r.pitch / 2, v - (r.depth + INDENT) / 2)
  const run = r.pitch - JOG
  const curb: P[] = [pt(0, r.depth), pt(run, r.depth + INDENT), pt(r.pitch, r.depth)]
  const l = Math.hypot(run, INDENT)
  const [c, s] = [run / l, INDENT / l]
  const reach = run - 4 - VEHICLE_LENGTH.bus / 2
  const off = 1 + VEHICLE_WIDTH.bus / 2
  return {
    // The jog leaves a second, small corner of platform at the front.
    tooth: [...curb, pt(r.pitch, r.depth + INDENT), pt(0, r.depth + INDENT)],
    curb,
    bus: { at: pt(reach + s * off, r.depth + (INDENT * reach) / run - c * off), way: [way[0] * c + r.nose[0] * s, way[1] * c + r.nose[1] * s] },
  }
}

// ---------------------------------------------------------------------------
// Streets

export interface StreetPlan {
  s: SiteStreet
  st: Strand
  /** Distance along the strand of a feature's `at`. */
  u: (at: number) => number
  /** How far along and across the strand a point of the site is. */
  find: (p: P) => { u: number, v: number }
  /** The part inside the drawing. */
  from: number
  to: number
  box: Box
}

/**
 * A street page's own strips are written for a street that runs left to
 * right. For one that runs up and down, pass them through this first, so
 * people keep driving on the right.
 */
export const upDown = (segs: Segment[]): Segment[] => segs.map(s => s.direction === 'both' ? s : s.direction ? { ...s, direction: s.direction === 'inbound' ? 'outbound' : 'inbound' } : isLane(s) ? { ...s, direction: 'inbound' } : s)

const RUN_OFF = 14
export function planStreet(s: SiteStreet, size: P): StreetPlan {
  const x = s.along === 'x'
  const whole = x ? size[0] : size[1]
  // Streets that reach the edge run on past it.
  const [a, z] = [s.from ?? 0, s.to ?? whole]
  const [lo, hi] = [a <= 0 ? -RUN_OFF : a, z >= whole ? whole + RUN_OFF : z]
  // The painters put strips left to right of the way they look: along y that is up the page, so the two directions trade names.
  const segs = x ? s.segments : upDown(s.segments)
  const shift = axisOf(segs, segs.map(q => q.width))
  const width = segs.reduce((t, q) => t + q.width, 0)
  const st = straight(s.id, x ? [lo, s.at] : [s.at, hi], x ? [1, 0] : [0, -1], segs, [], hi - lo, { shift, curbless: s.curbless })
  return {
    s,
    st,
    u: at => x ? at - lo : hi - at,
    find: p => x ? { u: p[0] - lo, v: p[1] - s.at } : { u: hi - p[1], v: p[0] - s.at },
    from: x ? a - lo : hi - z,
    to: x ? z - lo : hi - a,
    box: x ? [lo, s.at, hi - lo, width] : [s.at, lo, width, hi - lo],
  }
}

// ---------------------------------------------------------------------------
// What is where

/** What someone would stand on: raised paving, planting, asphalt, a building, or open ground. */
export type Ground = 'walk' | 'soft' | 'road' | 'building'
const KIND: Partial<Record<AreaType, Ground>> = { building: 'building', paving: 'road', walk: 'walk', plaza: 'walk', planting: 'soft', grass: 'soft', deck: 'walk', track: 'soft', room: 'walk' }
/** The order kinds of area lie in, lowest first. Grass and paving go under the streets, the rest on top. */
export const LAYERS: AreaType[] = ['grass', 'paving', 'room', 'track', 'planting', 'walk', 'plaza', 'deck', 'marked', 'building', 'canopy']
export const underStreets = (t: AreaType) => t === 'grass' || t === 'paving'

export interface SitePlan {
  cfg: SiteConfig
  w: number
  h: number
  streets: StreetPlan[]
  rows: RowPlan[]
  areas: { a: SiteArea, pts: P[] }[]
  /** The surface at a point, leaving out one area. */
  ground: (p: P, but?: SiteArea) => { kind: Ground, area?: SiteArea, strip?: Segment, street?: StreetPlan }
  /** Boxes nobody walks, drives or plants a street tree through. */
  blocks: Box[]
}

const plans = new WeakMap<SiteConfig, SitePlan>()
export function planSite(cfg: SiteConfig): SitePlan {
  const done = plans.get(cfg)
  if (done)
    return done
  const streets = (cfg.streets ?? []).map(s => planStreet(s, cfg.size))
  const rows = (cfg.rows ?? []).map(planRow)
  const areas = (cfg.areas ?? []).map(a => ({ a, pts: shapeOf(a) })).filter(x => x.pts.length > 2).sort((p, q) => LAYERS.indexOf(p.a.type) - LAYERS.indexOf(q.a.type))
  const top = [...areas].reverse().filter(x => KIND[x.a.type])
  const teeth = rows.filter(r => r.row.type === 'sawtooth').map(r => ({ r, teeth: Array.from({ length: r.row.count }, (_, k) => bayOf(r, k).tooth) }))
  const ground: SitePlan['ground'] = (p, but) => {
    const bays = teeth.find(t => within(t.r.box, p, 0))
    if (bays)
      return { kind: bays.teeth.some(t => inside(t, p)) ? 'walk' : 'road' }
    const hit = (under: boolean) => top.find(x => x.a !== but && underStreets(x.a.type) === under && inside(x.pts, p))
    const over = hit(false)
    if (over)
      return { kind: KIND[over.a.type]!, area: over.a }
    for (const t of streets) {
      const { u, v } = t.find(p)
      if (u < 0 || u > t.st.hi || v < 0 || v > t.box[t.s.along === 'x' ? 3 : 2])
        continue
      const strip = t.st.bands(0).find(b => v >= b.v0 && v <= b.v1)?.s
      if (strip)
        return { kind: isGrassed(strip) || strip.type === 'median' ? 'soft' : levelOf(strip) === 'road' ? 'road' : 'walk', strip, street: t }
    }
    const row = rows.find(r => (r.row.type === 'parking' || r.row.type === 'accessible') && within(r.box, p, 0))
    if (row)
      return { kind: 'road' }
    const low = hit(true)
    if (low)
      return { kind: KIND[low.a.type]!, area: low.a }
    return { kind: cfg.ground === 'paving' ? 'road' : cfg.ground === 'walk' ? 'walk' : 'soft' }
  }
  const blocks: Box[] = [
    ...areas.filter(x => !underStreets(x.a.type) && x.a.type !== 'canopy' && x.a.type !== 'walk' && x.a.type !== 'plaza').map(x => boundsOf(x.pts)),
    // Raised paving laid over a street (a curb extension) stops cars there, not people.
    ...rows.map(r => r.box),
    ...(cfg.things ?? []).filter(t => t.type !== 'arrow' && t.type !== 'tree').flatMap(t => pointsOf(t).map((p): Box => {
      const r = t.type === 'shelter' ? (t.size ?? 11) / 2 : t.type === 'speed-hump' ? (t.size ?? 24) / 2 : t.type === 'barrier-block' || t.type === 'wheel-stop' ? (t.size ?? 6) / 2 : 2
      return [p[0] - r, p[1] - r, 2 * r, 2 * r]
    })),
    ...(cfg.figures ?? []).map((f): Box => {
      const r = isVehicle(f.who) ? VEHICLE_LENGTH[f.who] / 2 : 3
      const wide = isVehicle(f.who) ? VEHICLE_WIDTH[f.who] / 2 : 3
      const flat = Math.abs(Math.sin(((f.turn ?? 0) * Math.PI) / 180)) > 0.5
      const [a, b] = flat ? [r, wide] : [wide, r]
      return [f.at[0] - a, f.at[1] - b, 2 * a, 2 * b]
    }),
  ]
  const plan = { cfg, w: cfg.size[0], h: cfg.size[1], streets, rows, areas, ground, blocks }
  plans.set(cfg, plan)
  return plan
}
export const within = (b: Box, p: P, pad: number) => p[0] > b[0] - pad && p[0] < b[0] + b[2] + pad && p[1] > b[1] - pad && p[1] < b[1] + b[3] + pad
export const overlap = (a: Box, b: Box, by = 0) => a[0] < b[0] + b[2] - by && b[0] < a[0] + a[2] - by && a[1] < b[1] + b[3] - by && b[1] < a[1] + a[3] - by

// ---------------------------------------------------------------------------
// Mistakes

/** What is wrong with a site, in plain words; empty when nothing is. */
export function checkSite(cfg: SiteConfig): string[] {
  const out: string[] = []
  const p = planSite(cfg)
  const [w, h] = cfg.size
  const near = (q: P) => `[${q.map(n => Math.round(n)).join(', ')}]`
  const off = (q: P, pad = 0.5) => q[0] < -pad || q[1] < -pad || q[0] > w + pad || q[1] > h + pad
  const offBox = (b: Box) => off([b[0], b[1]]) || off([b[0] + b[2], b[1] + b[3]])

  const ids = [...cfg.streets ?? [], ...cfg.areas ?? [], ...cfg.rows ?? [], ...cfg.things ?? [], ...cfg.routes ?? [], ...cfg.spans ?? []].map(x => x.id)
    .concat((cfg.streets ?? []).flatMap(s => (s.features ?? []).map(f => `${s.id}.${f.id}`)))
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) out.push(`Two things have the id "${id}".`)

  for (const s of p.streets) {
    const across = s.box[s.s.along === 'x' ? 3 : 2]
    if (s.s.at < -0.5 || s.s.at + across > (s.s.along === 'x' ? h : w) + 0.5)
      out.push(`Street "${s.s.id}" is ${across} ft wide and runs outside the drawing.`)
    // Someone looking along the street should find oncoming cars on their left.
    const lanes = s.st.segs.filter(q => q.type === 'travel-lane' && q.direction !== 'both')
    const first = lanes.findIndex(q => (q.direction ?? 'outbound') === 'outbound')
    const last = lanes.findLastIndex(q => q.direction === 'inbound')
    if (first >= 0 && last > first)
      out.push(`Street "${s.s.id}" drives on the left.${s.s.along === 'y' ? ' Pass a street page\'s strips through upDown() (site/plan.ts) for a street along y.' : ''}`)
    for (const f of s.s.features ?? []) {
      if (s.u(f.at) < s.from || s.u(f.at) > s.to)
        out.push(`"${f.id}" is past the end of street "${s.s.id}".`)
      if (f.type === 'driveway' && !f.side)
        out.push(`Driveway "${f.id}" needs a side.`)
    }
  }
  for (const a of cfg.areas ?? []) {
    if (!a.box && !a.points)
      out.push(`Area "${a.id}" has neither box nor points.`)
  }
  for (const { a, pts } of p.areas) {
    if (a.type !== 'grass' && a.type !== 'paving' && offBox(boundsOf(pts)))
      out.push(`Area "${a.id}" reaches outside the drawing.`)
    for (const d of a.doors ?? []) {
      if (edgeDistance(pts, d.at) > 1)
        out.push(`A door of "${a.id}" at ${near(d.at)} is not on its edge.`)
    }
    if (underStreets(a.type)) {
      const [x, y, aw, ah] = boundsOf(pts)
      const hidden = p.streets.find(s => overlap([x, y, aw, ah], s.box, 1))
      if (hidden)
        out.push(`"${a.id}" (${a.type}) runs under street "${hidden.s.id}", which hides it there: stop it at the street's edge.`)
    }
  }
  const solid = p.areas.filter(x => x.a.type === 'building')
  solid.forEach((x, i) => solid.slice(i + 1).forEach((y) => {
    if (overlap(boundsOf(x.pts), boundsOf(y.pts), 0.5) && crossing(x.pts, y.pts))
      out.push(`Buildings "${x.a.id}" and "${y.a.id}" overlap.`)
  }))
  p.rows.forEach((r, i) => {
    if (offBox(r.box))
      out.push(`Row "${r.row.id}" reaches outside the drawing (${r.box.map(n => Math.round(n)).join(', ')}).`)
    for (const x of solid) {
      if (crossing(boxPoints(r.box), x.pts))
        out.push(`Row "${r.row.id}" stands on building "${x.a.id}".`)
    }
    for (const q of p.rows.slice(i + 1)) {
      if (overlap(r.box, q.box, 0.3))
        out.push(`Rows "${r.row.id}" and "${q.row.id}" overlap.`)
    }
    if (r.row.type === 'parking' || r.row.type === 'accessible') {
      for (const x of p.areas) {
        if ((x.a.type === 'planting' || x.a.type === 'walk' || x.a.type === 'plaza') && crossing(boxPoints(r.box), x.pts))
          out.push(`Parking row "${r.row.id}" lies over "${x.a.id}".`)
      }
      // Someone has to be able to back out.
      const mouth = r.at(Math.floor(r.row.count / 2), 0, -(r.depth / 2 + 6))
      if (!off(mouth) && p.ground(mouth).kind !== 'road')
        out.push(`Cars in "${r.row.id}" can't get in or out: there is no paving behind the spaces at ${near(mouth)}.`)
    }
  })
  for (const t of cfg.things ?? []) {
    for (const q of pointsOf(t)) {
      if (off(q)) {
        out.push(`"${t.id}" at ${near(q)} is outside the drawing.`)
        continue
      }
      const g = p.ground(q)
      if (g.kind === 'building')
        out.push(`"${t.id}" at ${near(q)} stands on building "${g.area?.id}".`)
      if (t.type === 'tree' && g.kind === 'road')
        out.push(`Tree "${t.id}" at ${near(q)} stands on a roadway, driving aisle or parking space.`)
    }
  }
  for (const f of cfg.figures ?? []) {
    if (off(f.at, 20))
      out.push(`A ${f.who} at ${near(f.at)} is outside the drawing.`)
    else if (isVehicle(f.who) && f.who !== 'train' && p.ground(f.at).kind !== 'road')
      out.push(`A ${f.who} at ${near(f.at)} is not on a roadway or paving.`)
    else if (p.ground(f.at).kind === 'building')
      out.push(`A ${f.who} at ${near(f.at)} stands on a building.`)
  }
  if ((cfg.routes ?? []).length > 3)
    out.push('More than three routes: they get hard to follow.')
  for (const r of cfg.routes ?? []) {
    if (r.line.length < 2)
      out.push(`Route "${r.id}" needs at least two points.`)
    for (const q of r.line) {
      if (off(q))
        out.push(`Route "${r.id}" leaves the drawing at ${near(q)}.`)
    }
    const through = solid.find(x => r.line.slice(1).some((b, i) => Array.from({ length: 20 }, (_, k): P => [r.line[i][0] + ((b[0] - r.line[i][0]) * k) / 20, r.line[i][1] + ((b[1] - r.line[i][1]) * k) / 20]).some(q => inside(x.pts, q) && edgeDistance(x.pts, q) > 4)))
    if (through)
      out.push(`Route "${r.id}" goes through building "${through.a.id}".`)
  }
  for (const s of cfg.spans ?? []) {
    if (off(s.from) || off(s.to))
      out.push(`Measured line "${s.id}" leaves the drawing.`)
  }
  return out
}
/** Whether two shapes share ground (not only an edge). */
function crossing(a: P[], b: P[]): boolean {
  const [x, y, w, h] = boundsOf(a)
  const n = 12
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const q: P = [x + ((i + 0.5) * w) / n, y + ((j + 0.5) * h) / n]
      if (inside(a, q) && inside(b, q) && edgeDistance(b, q) > 0.3)
        return true
    }
  }
  return false
}
