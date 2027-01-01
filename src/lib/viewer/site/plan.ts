// A site worked out in its own feet, before anything is painted: where every
// row's places lie, what surface is at a point, and the mistakes in the data.
import type { Segment } from '../types'
import type { AreaType, Box, Facing, P, SiteArea, SiteConfig, SiteFilter, SiteRow, SiteStreet, SiteThing } from './types'
import { isVehicle, VEHICLE_LENGTH, VEHICLE_WIDTH } from '../art'
import { isGrassed, levelOf } from '../geometry'
import { inside, roundCorners } from '../junction/geom'
import { type CornerPlan, planCorner, planIsland, planRamp, type RampPlan } from './corners'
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
  'scooter': { pitch: 2, depth: 4, aisle: 0, counts: 'scooters', one: 'scooter' },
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
export type Ground = 'walk' | 'soft' | 'road' | 'building' | 'water'
const KIND: Partial<Record<AreaType, Ground>> = { building: 'building', paving: 'road', walk: 'walk', plaza: 'walk', planting: 'soft', grass: 'soft', deck: 'walk', track: 'soft', room: 'walk', apron: 'road', island: 'walk', water: 'water', gangway: 'walk', stairs: 'walk', escalator: 'walk', elevator: 'walk', detour: 'walk', 'work-area': 'soft', overpass: 'soft' }
/** The order kinds of area lie in, lowest first. Grass and paving go under the streets, the rest on top. */
export const LAYERS: AreaType[] = ['grass', 'water', 'paving', 'room', 'track', 'planting', 'walk', 'plaza', 'deck', 'gangway', 'stairs', 'escalator', 'elevator', 'work-area', 'detour', 'apron', 'island', 'rumble', 'conflict', 'bike-box', 'turn-box', 'marked', 'building', 'overpass', 'canopy']
export const underStreets = (t: AreaType) => t === 'grass' || t === 'paving' || t === 'water'

/** What only a drawing kit (site/transit.ts) can draw. */
export const KIT_AREAS = new Set<AreaType>(['water', 'gangway', 'stairs', 'escalator', 'elevator', 'detour', 'work-area', 'overpass'])
export const KIT_THINGS = new Set<SiteThing['type']>(['train', 'ferry', 'car-ferry', 'barge', 'screen-doors', 'ev-charger', 'parcel-locker', 'cargo-bike', 'van', 'box-truck', 'cone', 'barricade', 'fence', 'deer'])
/** In percent, to one decimal, over the length it goes down. */
export const gangwaySlope = (a: SiteArea): number | undefined => {
  if (a.type !== 'gangway' || !a.drop || !a.box)
    return undefined
  return Math.round((a.drop / (a.facing === 'left' || a.facing === 'right' ? a.box[2] : a.box[3])) * 1000) / 10
}

/** Paint only: nobody has to keep off it but parked cars. */
export const isPaint = (t: AreaType) => t === 'conflict' || t === 'bike-box' || t === 'turn-box'

export const POST: Record<NonNullable<SiteFilter['type']>, number> = { 'bollard': 0.7, 'flex-post': 0.35, 'planter': 4 }
/** Where a filter's posts stand and the clear gap between them, ft. */
export function planFilter(f: SiteFilter): { spots: P[], gap: number, size: number, gaps: [P, P][] } {
  const long = Math.hypot(f.to[0] - f.from[0], f.to[1] - f.from[1])
  const size = f.size ?? POST[f.type ?? 'bollard']
  const gap = (long - f.count * size) / (f.count + 1)
  const at = (s: number): P => [f.from[0] + ((f.to[0] - f.from[0]) * s) / long, f.from[1] + ((f.to[1] - f.from[1]) * s) / long]
  const ks = Array.from({ length: f.count + 1 }, (_, k) => k)
  return { gap, size, spots: ks.slice(1).map(k => at(k * gap + (k - 0.5) * size)), gaps: ks.map(k => [at(k * (gap + size)), at(k * (gap + size) + gap)]) }
}

export interface SitePlan {
  cfg: SiteConfig
  w: number
  h: number
  streets: StreetPlan[]
  rows: RowPlan[]
  /** The data's own, and the ones its corners are made of. */
  areas: { a: SiteArea, pts: P[] }[]
  corners: CornerPlan[]
  ramps: RampPlan[]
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
  const corners = (cfg.corners ?? []).map(c => planCorner(c, cfg.size))
  const ramps = (cfg.ramps ?? []).map(r => planRamp(r, corners.map(c => ({ center: c.center, r: Math.max(c.c.radius, c.c.apron?.radius ?? 0) }))))
  const areas = [...cfg.areas ?? [], ...corners.flatMap(c => c.areas)].map(a => ({ a, pts: shapeOf(a) })).filter(x => x.pts.length > 2).sort((p, q) => LAYERS.indexOf(p.a.type) - LAYERS.indexOf(q.a.type))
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
    ...areas.filter(x => !underStreets(x.a.type) && x.a.type !== 'canopy' && x.a.type !== 'walk' && x.a.type !== 'plaza' && x.a.type !== 'rumble' && x.a.type !== 'conflict').map(x => boundsOf(x.pts)),
    // Raised paving laid over a street (a curb extension) stops cars there, not people.
    ...rows.map(r => r.box),
    ...(cfg.filters ?? []).flatMap(f => planFilter(f).spots.map(([x, y]): Box => [x - 4, y - 4, 8, 8])),
    ...(cfg.things ?? []).filter(t => t.type !== 'arrow' && t.type !== 'tree').flatMap(t => pointsOf(t).map((p): Box => {
      if (KIT_THINGS.has(t.type)) {
        const [a, l] = cfg.kit?.size(t) ?? [4, 4]
        const [bw, bh] = t.facing === 'left' || t.facing === 'right' ? [l, a] : [a, l]
        return [p[0] - bw / 2 - 0.5, p[1] - bh / 2 - 0.5, bw + 1, bh + 1]
      }
      const r = t.type === 'shelter' ? (t.size ?? 11) / 2 : t.type === 'speed-hump' || t.type === 'speed-table' ? (t.size ?? 24) / 2 : t.type === 'speed-cushion' ? (t.size ?? 7) / 2 : t.type === 'barrier-block' || t.type === 'wheel-stop' ? (t.size ?? 6) / 2 : 2
      if (t.type === 'guardrail' || t.type === 'cushion' || t.type === 'sharrow' || t.type === 'bike-symbol') {
        // Paint keeps a car's length clear, so the street's own cars don't stop on it.
        const l = t.type === 'sharrow' || t.type === 'bike-symbol' ? 14 : (t.size ?? (t.type === 'cushion' ? 20 : 30)) / 2
        return t.facing === 'left' || t.facing === 'right' ? [p[0] - l, p[1] - 2, 2 * l, 4] : [p[0] - 2, p[1] - l, 4, 2 * l]
      }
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
  const plan = { cfg, w: cfg.size[0], h: cfg.size[1], streets, rows, areas, corners, ramps, ground, blocks }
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

  const ids = [...cfg.streets ?? [], ...cfg.areas ?? [], ...cfg.rows ?? [], ...cfg.things ?? [], ...cfg.filters ?? [], ...cfg.cables ?? [], ...cfg.corners ?? [], ...cfg.ramps ?? [], ...cfg.routes ?? [], ...cfg.spans ?? []].map(x => x.id)
    .concat((cfg.streets ?? []).flatMap(s => (s.features ?? []).map(f => `${s.id}.${f.id}`)))
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) out.push(`Two things have the id "${id}".`)

  const kitted = [...(cfg.areas ?? []).filter(a => KIT_AREAS.has(a.type)), ...(cfg.things ?? []).filter(t => KIT_THINGS.has(t.type)), ...(cfg.rows ?? []).filter(r => r.type === 'scooter'), ...cfg.cables ?? []]
  if (kitted.length && !cfg.kit)
    out.push(`Nothing draws ${kitted.slice(0, 4).map(x => `"${x.id}"`).join(', ')}: add \`kit: transitTop\` (site/transit.ts) to the config.`)
  for (const a of cfg.areas ?? []) {
    if (a.drop !== undefined && a.type !== 'gangway')
      out.push(`"${a.id}" has a \`drop\`, but only a gangway can.`)
  }
  out.push(...cfg.kit?.check(p) ?? [])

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
    if (!underStreets(a.type) && offBox(boundsOf(pts)))
      out.push(`Area "${a.id}" reaches outside the drawing.`)
    for (const d of a.doors ?? []) {
      if (edgeDistance(pts, d.at) > 1)
        out.push(`A door of "${a.id}" at ${near(d.at)} is not on its edge.`)
    }
    if (underStreets(a.type) && a.type !== 'water') {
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
  checkSmall()
  checkPaint()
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

  /** Bike boxes, turn boxes, conflict markings, sharrows, rows of posts and pools of light. */
  function checkPaint() {
    for (const { a, pts } of p.areas) {
      if (!isPaint(a.type)) {
        if ((a.facing && !KIT_AREAS.has(a.type)) || a.turn || a.color)
          out.push(`"${a.id}" has \`facing\`, \`turn\` or \`color\`, but only bike paint can.`)
        continue
      }
      if (!a.box) {
        out.push(`"${a.id}" (${a.type}) needs a box.`)
        continue
      }
      const [x, y, bw, bh] = a.box
      const mid: P = [x + bw / 2, y + bh / 2]
      if (a.type !== 'conflict' && !a.facing)
        out.push(`"${a.id}" (${a.type}) needs \`facing\`: the way riders head.`)
      if (a.type === 'conflict' && a.facing && (bw >= bh) !== (a.facing === 'left' || a.facing === 'right'))
        out.push(`Conflict marking "${a.id}" runs one way and its riders face another.`)
      if (a.turn && a.type !== 'turn-box')
        out.push(`"${a.id}" has a \`turn\`, but only a turn box can.`)
      if (a.color && a.type !== 'conflict')
        out.push(`"${a.id}" has a \`color\`, but only a conflict marking can.`)
      if (a.type === 'conflict')
        continue
      if (p.ground(mid).kind !== 'road')
        out.push(`"${a.id}" (${a.type}) is not on a roadway.`)
      if (Math.min(bw, bh) < 5)
        out.push(`"${a.id}" (${a.type}) is under 5 ft deep: a bike doesn't fit.`)
      for (const s of p.streets) {
        for (const f of s.s.features ?? []) {
          const l = f.length ?? 10
          const walk: Box = s.s.along === 'x' ? [f.at - l / 2, s.box[1], l, s.box[3]] : [s.box[0], f.at - l / 2, s.box[2], l]
          if (f.type !== 'driveway' && crossing(pts, boxPoints(walk)))
            out.push(`"${a.id}" (${a.type}) lies in crosswalk "${f.id}": riders would wait where people walk.`)
        }
      }
    }
    for (const f of cfg.filters ?? []) {
      const q = planFilter(f)
      if (off(f.from) || off(f.to))
        out.push(`Row of posts "${f.id}" leaves the drawing.`)
      if (!(f.count >= 1) || !Number.isInteger(f.count))
        out.push(`Row of posts "${f.id}" needs a whole \`count\` of 1 or more.`)
      else if (!(q.gap > 0))
        out.push(`The posts of "${f.id}" don't fit between its ends.`)
      if (f.removable !== undefined && !(f.removable >= 0 && f.removable < f.count))
        out.push(`"${f.id}" has no post number ${f.removable} (they count from 0).`)
      if (q.spots.some(s => p.ground(s).kind === 'building'))
        out.push(`Row of posts "${f.id}" runs into a building.`)
    }
    for (const t of cfg.things ?? []) {
      if (t.pool !== undefined && t.type !== 'street-light')
        out.push(`"${t.id}" has a \`pool\`, but only a street light can.`)
      if (t.type === 'sharrow' || t.type === 'bike-symbol') {
        for (const q of pointsOf(t)) {
          if (!off(q) && p.ground(q).kind !== 'road' && !(t.type === 'bike-symbol' && isBikeStrip(p.ground(q).strip)))
            out.push(`"${t.id}" at ${near(q)} is not painted on a roadway.`)
        }
      }
    }
  }

  /** Corners, ramps, islands, crosswalk paint, humps and rumble strips. */
  function checkSmall() {
    const n1 = (n: number) => Math.round(n * 10) / 10
    /** Every crosswalk, as a box. */
    const walks = p.streets.flatMap(s => (s.s.features ?? []).filter(f => f.type !== 'driveway').map((f): { id: string, x: boolean, box: Box } => {
      const l = f.length ?? 10
      return { id: f.id, x: s.s.along === 'x', box: s.s.along === 'x' ? [f.at - l / 2, s.box[1], l, s.box[3]] : [s.box[0], f.at - l / 2, s.box[2], l] }
    }))
    for (const s of p.streets) {
      for (const f of s.s.features ?? []) {
        const m = f.marking
        if (m && f.type === 'driveway')
          out.push(`Driveway "${f.id}" has crosswalk markings.`)
        if (m?.style === 'lines' && (m.gap !== undefined || m.clear))
          out.push(`Crosswalk "${f.id}" is two lines, so \`gap\` and \`clear\` do nothing.`)
        if (m?.clear && m.gap !== undefined)
          out.push(`Crosswalk "${f.id}" sets both \`clear\` and \`gap\`: \`clear\` finds its own gaps.`)
      }
    }
    for (const c of p.corners) {
      const { radius, apron, extension: e } = c.c
      if (off(c.c.at))
        out.push(`Corner "${c.c.id}" is outside the drawing.`)
      if (apron && apron.radius <= radius)
        out.push(`The apron of corner "${c.c.id}" (${apron.radius} ft) has to be larger than its curb radius (${radius} ft).`)
      if (apron && e)
        out.push(`Corner "${c.c.id}" has both an apron and a curb extension: draw one.`)
      for (const [k, x] of [['x', e?.x], ['y', e?.y]] as const) {
        const other = k === 'x' ? e?.y : e?.x
        if (x && x.length + (other?.depth ?? 0) < radius)
          out.push(`The curb extension along ${k} of corner "${c.c.id}" is shorter than its curve: make it at least ${n1(radius - (other?.depth ?? 0))} ft.`)
      }
      if (c.apron) {
        for (const w of walks) {
          // Reaching 3 ft past both curbs, where people wait.
          const [x, y, bw, bh] = w.box
          const wait: Box = w.x ? [x + 0.3, y - 3, bw - 0.6, bh + 6] : [x - 3, y + 0.3, bw + 6, bh - 0.6]
          if (c.apron.some(q => within(wait, q, 0)))
            out.push(`The truck apron of corner "${c.c.id}" lies in crosswalk "${w.id}": people would wait on it.`)
        }
        for (const q of p.ramps) {
          if (crossing(c.apron, q.outline) || c.apron.some(m => inside(q.outline, m)))
            out.push(`The truck apron of corner "${c.c.id}" lies in ramp "${q.r.id}".`)
        }
      }
    }
    for (const q of p.ramps) {
      const { r } = q
      const what = `Ramp "${r.id}"`
      if (off(r.at)) {
        out.push(`${what} is outside the drawing.`)
        continue
      }
      const [street, land] = [p.ground(q.at(0, r.turn ? -2 : -0.6)), p.ground(q.at(0, r.turn ? 2 : 0.6))]
      if (street.kind !== 'road')
        out.push(`${what} does not start at a curb: there is no roadway below ${near(r.at)}. Check \`at\` and \`up\`.`)
      else if (land.kind === 'road')
        out.push(`${what} at ${near(r.at)} climbs onto the roadway, not a sidewalk.`)
      if (r.by !== 'cars') {
        if (q.slope > 8.4)
          out.push(`${what} is too steep: ${n1(q.slope)}%, and 8.3% (1 in 12) is the most. Make it longer.`)
        if ((r.width ?? 4) < 4)
          out.push(`${what} is under 4 ft wide.`)
        if ((r.landing ?? 4) < 4)
          out.push(`The landing of ${what.toLowerCase()} is under 4 ft deep.`)
        const top = r.shape === 'straight' ? q.at(0, (r.length ?? 6) + (r.landing ?? 4) - 0.3) : undefined
        if (top && !off(top) && p.ground(top).kind !== 'walk')
          out.push(`The landing of ${what.toLowerCase()} runs off the sidewalk at ${near(top)}.`)
      }
    }
    for (const { a, pts } of p.areas) {
      if (a.type === 'island') {
        if (!a.box) {
          out.push(`Island "${a.id}" needs a box.`)
          continue
        }
        const [x, y, iw, ih] = a.box
        const [from, to] = iw >= ih ? [x, x + iw] : [y, y + ih]
        if (a.cut && (a.cut[0] < from + 1 || a.cut[1] > to - 1 || a.cut[1] <= a.cut[0]))
          out.push(`The path through island "${a.id}" (${a.cut.join(' to ')}) has to lie inside it (${from} to ${to}), with some island left at each end.`)
        if (a.cut && 2 * (a.warningDepth ?? 2) > Math.min(iw, ih) - 0.01)
          out.push(`The warning strips on island "${a.id}" run into each other.`)
        if (planIsland(a).parts.some(q => p.ground([(q[0][0] + q[Math.floor(q.length / 2)][0]) / 2, (q[0][1] + q[Math.floor(q.length / 2)][1]) / 2], a).kind !== 'road'))
          out.push(`Island "${a.id}" is not in a roadway.`)
        if (!a.cut) {
          for (const w of walks) {
            if (crossing(pts, boxPoints(w.box)))
              out.push(`Crosswalk "${w.id}" runs into island "${a.id}", which has no path through it (\`cut\`).`)
          }
        }
      }
      else if (a.cut) {
        out.push(`"${a.id}" has a \`cut\`, but only an island can.`)
      }
      if (a.type === 'rumble' && !a.box)
        out.push(`Rumble strip "${a.id}" needs a box.`)
      if (a.type !== 'rumble' && (a.kind || a.gaps))
        out.push(`"${a.id}" has \`kind\` or \`gaps\`, but only a rumble strip can.`)
    }
    for (const t of cfg.things ?? []) {
      if (t.type !== 'speed-table' && t.ramp !== undefined)
        out.push(`"${t.id}" has a \`ramp\`, but only a speed table can.`)
      if (t.type === 'speed-table' && 2 * (t.ramp ?? 6) >= (t.depth ?? 22))
        out.push(`The ramps of speed table "${t.id}" leave no flat top.`)
      if (t.type === 'speed-table' || t.type === 'speed-cushion') {
        for (const q of pointsOf(t)) {
          if (!off(q) && p.ground(q).kind !== 'road')
            out.push(`"${t.id}" at ${near(q)} is not on a roadway.`)
        }
      }
    }
  }
}
const isBikeStrip = (s?: Segment) => s?.type === 'bike-lane' || s?.type === 'protected-bike-lane'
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
