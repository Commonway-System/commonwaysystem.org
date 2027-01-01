// The drawing kit for stations, water, cables, curbside deliveries, work
// zones and land bridges seen from above. A config that draws any of them says
// `kit: transitTop`; what each one means is in types.ts.
import type { Coat } from '../junction/scene'
import type { SiteKit, SiteKitScene } from './kit'
import type { P, SiteArea, SiteCable, SiteThing } from './types'
import { rng, seedOf } from '../art'
import { carWide, VESSEL } from '../art/rolling'
import { barricadeTop, boxTruckTop, cabinTop, cargoBikeTop, chargerTop, coneTop, deerTop, fenceTop, parcelTop, rippleTop, scooterTop, screenDoorsTop, towerTop, trainLength, trainTop, vanTop, vesselTop } from '../art/transit-top'
import { inside, poly } from '../junction/geom'
import { Z } from '../junction/scene'
import { hatchLines } from './compile'
import { boundsOf, boxPoints, DIR, edgeDistance, gangwaySlope, KIT_AREAS, pointsOf, sideOf, within } from './plan'

/** Water and vessels lie under everything; a land bridge covers the cars below it. */
const K = { water: 1.5, ripple: 1.6, vessel: 5, deck: 61.65, step: 61.95, rail: 62.8, arrow: 62.9, overpass: 69.5, parapet: 69.8, rope: 73, tower: 73.2, cabin: 73.4 } as const

export const transitTop: SiteKit = { area, facts, row, thing, size, cables, check }

const isVessel = (t: SiteThing): t is SiteThing & { type: keyof typeof VESSEL } => t.type === 'ferry' || t.type === 'car-ferry' || t.type === 'barge'

function size(t: SiteThing): P {
  if (isVessel(t))
    return [t.depth ?? VESSEL[t.type].beam, t.size ?? VESSEL[t.type].length]
  switch (t.type) {
    case 'train': return [carWide(t.stock ?? 'metro'), trainLength(t.stock ?? 'metro', t.cars ?? 1)]
    case 'screen-doors': return [t.size ?? 75, 1.5]
    case 'parcel-locker': return [t.size ?? 8, 2.5]
    case 'barricade': return [t.size ?? 6, 2]
    case 'fence': return [1.6, t.size ?? 30]
    case 'van': return [7, 20]
    case 'box-truck': return [8, 24]
    case 'cargo-bike': return [2.6, 8.6]
    case 'deer': return [3, 5.6]
    default: return [2.6, 2.6]
  }
}

function thing(t: SiteThing): ReturnType<SiteKit['thing']> {
  const [w, l] = size(t)
  if (isVessel(t)) {
    const kind = t.type
    return { z: K.vessel, key: `${w}-${l}`, art: () => vesselTop(kind, l, w) }
  }
  // Just over the movers' own level, where the shared code outlines vehicles by name.
  const mover = Z.mover + 0.5
  switch (t.type) {
    case 'train': return { z: mover, key: `${t.stock}-${t.cars}`, art: () => trainTop(t.stock ?? 'metro', t.cars ?? 1) }
    case 'van': return { z: mover, key: '', art: vanTop }
    case 'box-truck': return { z: mover, key: '', art: boxTruckTop }
    case 'screen-doors': return { z: Z.thing, key: `${w}`, art: () => screenDoorsTop(w) }
    case 'ev-charger': return { z: Z.thing + 1, key: '', art: (_, px) => chargerTop(px) }
    case 'parcel-locker': return { z: Z.thing, key: `${w}`, art: () => parcelTop(w) }
    case 'cargo-bike': return { z: Z.thing, key: '', art: cargoBikeTop }
    case 'cone': return { z: Z.thing + 1, key: '', art: (_, px) => coneTop(px) }
    case 'barricade': return { z: Z.thing + 1, key: `${w}`, art: (_, px) => barricadeTop(w, px) }
    case 'fence': return { z: Z.thing, key: `${l}`, art: () => fenceTop(l) }
    case 'deer': return { z: Z.thing + 1, key: '', art: (_, px) => deerTop(px) }
  }
}

function row(c: SiteKitScene, r: Parameters<SiteKit['row']>[1]) {
  if (r.row.type !== 'scooter')
    return
  for (let k = 0; k < r.row.count; k++) {
    if (r.full(k))
      c.b.put(Z.thing + 0.1, c.T(r.at(k, 0, k % 3 ? 0 : 0.15)), c.way(r.nose), 'scooter', scooterTop)
  }
}

function facts(a: SiteArea) {
  const s = gangwaySlope(a)
  return s === undefined ? [] : [{ name: '', text: `${s}% slope`, show: true }]
}

// ---------------------------------------------------------------------------
// Areas

function area(c: SiteKitScene, a: SiteArea, pts: P[]) {
  const { b, all } = c
  const out = all(pts)
  const [x, y, w, h] = boundsOf(pts)
  const edges = pts.map((q, i): [P, P] => [q, pts[(i + 1) % pts.length]])
  const long = w >= h
  /** Steps, treads or planks `step` ft apart, across the way `along` x or y. */
  const across = (z: number, cls: string, alongX: boolean, step: number, px: number, pad = 0) => {
    const [from, run, o, wide] = alongX ? [x, w, y, h] : [y, h, x, w]
    const n = Math.max(1, Math.round(run / step))
    for (let i = 1; i < n; i++) {
      const s = from + (run * i) / n
      b.line(z, cls, all(alongX ? [[s, o + pad], [s, o + wide - pad]] : [[o + pad, s], [o + wide - pad, s]]), px)
    }
  }
  const sides = (alongX: boolean, pad = 0): [P, P][] => alongX
    ? [[[x, y + pad], [x + w, y + pad]], [[x, y + h - pad], [x + w, y + h - pad]]]
    : [[[x + pad, y], [x + pad, y + h]], [[x + w - pad, y], [x + w - pad, y + h]]]
  const alongX = a.facing ? a.facing === 'left' || a.facing === 'right' : long
  /** Up the middle, with a pale edge so it reads over the treads. */
  const arrow = () => {
    if (!a.facing)
      return
    const d = DIR[a.facing]
    const m: P = [x + w / 2, y + h / 2]
    const run = Math.min(Math.abs(d[0]) ? w : h, 26) * 0.34
    const k = Math.min(3, (alongX ? h : w) * 0.3, run)
    const at = (s: number, o: number): P => [m[0] + d[0] * s - d[1] * o, m[1] + d[1] * s + d[0] * o]
    for (const [cls, px, dz] of [['u-go-c', 5, 0], ['u-go', 2.2, 0.01]] as const) {
      b.line(K.arrow + dz, cls, all([at(-run, 0), at(run, 0)]), px)
      b.line(K.arrow + dz, cls, all([at(run - k, k * 0.8), at(run, 0), at(run - k, -k * 0.8)]), px)
    }
  }
  switch (a.type) {
    case 'water': {
      b.fill(K.water, 'u-water', out)
      const step = Math.max(22, Math.max(c.p.w, c.p.h) / 13)
      const r = rng(seedOf(a.id))
      for (let j = 0, v = y + step / 3; v < y + h; j++, v += step * 0.55) {
        for (let u = x + (j % 2 ? 0.25 : 0.75) * step; u < x + w; u += step) {
          const q: P = [u + (r() - 0.5) * 8, v + (r() - 0.5) * 4]
          if (inside(pts, q) && edgeDistance(pts, q) > 6)
            b.put(K.ripple, c.T(q), 0, 'ripple', rippleTop)
        }
      }
      // Its bank, where it ends inside the drawing.
      for (const [p, q] of edges) {
        const m: P = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
        if (m[0] > 1 && m[1] > 1 && m[0] < c.p.w - 1 && m[1] < c.p.h - 1)
          b.line(K.ripple + 0.1, 'u-bank', all([p, q]), 2.4)
      }
      break
    }
    case 'overpass': {
      b.fill(K.overpass, 'shade', out.map(([i, j]): P => [i + 3, j + 3]))
      const coat: Coat | undefined = !a.surface || a.surface === 'grass' ? 'grass' : a.surface === 'gravel' ? 'gravel' : a.surface === 'brick' ? 'brick' : undefined
      b.fill(K.overpass + 0.1, coat === 'grass' ? 's-furnishing' : `s-sidewalk sf-${a.surface}`, out, coat)
      for (const [p, q] of edges) {
        if (!a.open?.includes(sideOf(p, q))) {
          b.line(K.parapet, 'u-rail-c', all([p, q]), 6)
          b.line(K.parapet + 0.01, 'u-wall', all([p, q]), 3.2)
        }
      }
      break
    }
    case 'gangway':
      b.fill(K.deck, 'shade', out.map(([i, j]): P => [i + 0.8, j + 0.8]))
      b.fill(K.deck + 0.01, 'u-gang', out)
      across(K.step, 'u-tread', alongX, 2.5, 0.8)
      for (const s of sides(alongX)) b.line(K.rail, 'u-wall', all(s), 2.4)
      arrow()
      break
    case 'stairs':
    case 'escalator': {
      const moving = a.type === 'escalator'
      b.fill(K.deck, moving ? 'u-esc' : 'u-floor', out)
      across(K.step, moving ? 'u-comb' : 'u-tread', alongX, Math.max(1, (alongX ? w : h) / 22), 1, moving ? Math.min(0.8, Math.min(w, h) * 0.16) : 0)
      for (const s of sides(alongX, moving ? Math.min(0.4, Math.min(w, h) * 0.08) : 0)) b.line(K.rail, 'u-wall', all(s), moving ? 4.4 : 2)
      arrow()
      break
    }
    case 'elevator': {
      b.fill(K.deck, 'u-ramp-l', out)
      const i = Math.min(w, h) * 0.16
      const inner = boxPoints([x + i, y + i, w - 2 * i, h - 2 * i])
      b.fill(K.deck + 0.01, 'u-esc', all(inner))
      b.line(K.step, 'u-wall', all([inner[0], inner[2]]), 1.2)
      b.line(K.step, 'u-wall', all([inner[1], inner[3]]), 1.2)
      for (const [p, q] of edges) {
        const door = sideOf(p, q) === a.facing
        const at = (k: number): P => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]
        for (const [s, e] of door ? [[0, 0.22], [0.78, 1]] : [[0, 1]]) b.line(K.rail, 'u-wall', all([at(s), at(e)]), 3)
        if (door)
          b.line(K.rail, 'u-door', all([at(0.24), at(0.76)]), 2)
      }
      break
    }
    case 'work-area':
      b.fill(K.deck, 'u-detour', out)
      hatchLines(pts, 45, 5).forEach(l => b.line(K.step, 'u-cone', all(l), 1.4))
      b.line(K.rail - 0.1, 'u-rail-c', out, 4.4, undefined, true)
      b.line(K.rail, 'u-cone', out, 2.4, undefined, true)
      break
    case 'detour':
      b.fill(K.deck, 'u-detour', out)
      for (const s of sides(alongX)) {
        b.line(K.rail - 0.1, 'u-rail-c', all(s), 4.6)
        b.line(K.rail, 'u-cone', all(s), 2.6, [3, 1.6])
      }
      break
  }
}

// ---------------------------------------------------------------------------
// Cables

const GAUGE = { gondola: 20, tram: 32 } as const
/** The line moved sideways, its corners kept in line with both of their sides. */
function beside(line: P[], d: number): P[] {
  const dirs = line.slice(1).map((q, i): P => {
    const l = Math.hypot(q[0] - line[i][0], q[1] - line[i][1]) || 1
    return [(q[0] - line[i][0]) / l, (q[1] - line[i][1]) / l]
  })
  return line.map((q, i) => {
    const [a, b] = [dirs[Math.max(0, i - 1)], dirs[Math.min(dirs.length - 1, i)]]
    const n: P = [-(a[1] + b[1]) / 2, (a[0] + b[0]) / 2]
    const k = d / Math.max(0.3, n[0] ** 2 + n[1] ** 2)
    return [q[0] + n[0] * k, q[1] + n[1] * k]
  })
}
/** The spot `s` ft along a line, and the way it heads there. */
function along(line: P[], s: number): { at: P, dir: P } {
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]]
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (s <= l || i === line.length - 1)
      return { at: [p[0] + ((q[0] - p[0]) * s) / l, p[1] + ((q[1] - p[1]) * s) / l], dir: [(q[0] - p[0]) / l, (q[1] - p[1]) / l] }
    s -= l
  }
  return { at: line[0], dir: [0, 1] }
}
const lengthOf = (line: P[]) => line.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - line[i][0], q[1] - line[i][1]), 0)
/** Where a point falls on a line, and how far off it is. */
function nearest(line: P[], p: P) {
  const n = Math.max(2, Math.round(lengthOf(line)))
  return Array.from({ length: n + 1 }, (_, i) => along(line, (lengthOf(line) * i) / n)).map(q => ({ ...q, off: Math.hypot(q.at[0] - p[0], q.at[1] - p[1]) })).sort((a, b) => a.off - b.off)[0]
}

function cables(c: SiteKitScene) {
  const { b, all, T, way } = c
  for (const q of c.p.cfg.cables ?? []) {
    const kind = q.cabin ?? 'gondola'
    const gauge = q.gauge ?? GAUGE[kind]
    const ropes = [beside(q.line, -gauge / 2), beside(q.line, gauge / 2)]
    for (const r of ropes) {
      // A tram's cabin hangs from two track ropes.
      for (const o of kind === 'tram' ? [-1.2, 1.2] : [0]) {
        b.line(K.rope, 'u-rope-c', all(beside(r, o)), 4)
        b.line(K.rope + 0.01, 'u-rope', all(beside(r, o)), 1.7)
      }
    }
    // A gondola's rope goes round a wheel at each end and comes back.
    if (kind === 'gondola') {
      for (const [end, back] of [[0, 1], [q.line.length - 1, -1]]) {
        const near = q.line[end + back]
        const l = Math.hypot(q.line[end][0] - near[0], q.line[end][1] - near[1])
        const d: P = [(q.line[end][0] - near[0]) / l, (q.line[end][1] - near[1]) / l]
        const arc = Array.from({ length: 13 }, (_, i): P => {
          const t = (Math.PI * i) / 12
          const [s, o] = [Math.sin(t) * gauge / 2, Math.cos(t) * gauge / 2]
          return [q.line[end][0] + d[0] * s - d[1] * o, q.line[end][1] + d[1] * s + d[0] * o]
        })
        b.line(K.rope, 'u-rope-c', all(arc), 4)
        b.line(K.rope + 0.01, 'u-rope', all(arc), 1.7)
      }
    }
    for (const t of q.towers ?? []) {
      const m = nearest(q.line, t)
      b.put(K.tower, T(m.at), way(m.dir), `tower-${gauge}`, () => towerTop(gauge))
    }
    const long = lengthOf(q.line)
    const cabins = kind === 'tram' ? [0.3, 0.7] : []
    cabins.forEach((k, i) => hang(ropes[i], long * k, i))
    if (kind === 'gondola') {
      const every = q.every ?? 120
      ropes.forEach((r, i) => {
        for (let s = every * (i ? 0.75 : 0.25); s < lengthOf(r); s += every) hang(r, s, i)
      })
    }
    if (q.label) {
      const spots = [0.5, 0.35, 0.65, 0.2, 0.8].flatMap(k => ropes.map(r => along(r, lengthOf(r) * k).at))
      b.part({ id: `cable:${q.id}`, label: q.label, facts: [], at: T(spots[0]), or: all(spots.slice(1)), outline: poly(all([...ropes[0], ...[...ropes[1]].reverse()])), rank: q.rank ?? 2 })
    }
    function hang(r: P[], s: number, i: number) {
      const m = along(r, s)
      b.put(K.cabin, T(m.at), way(i ? m.dir : [-m.dir[0], -m.dir[1]]), `cabin-${kind}`, (_, px) => cabinTop(kind, px))
    }
  }
}

// ---------------------------------------------------------------------------
// Mistakes

function check(p: Parameters<SiteKit['check']>[0]): string[] {
  const out: string[] = []
  const { cfg } = p
  const spot = (q: P) => `[${q.map(n => Math.round(n)).join(', ')}]`
  const on = (q: P) => q[0] >= 0 && q[1] >= 0 && q[0] <= p.w && q[1] <= p.h
  /** A point of a thing: `u` across and `v` along the way it faces, each from -1 to 1. */
  const point = (t: SiteThing, at: P, u: number, v: number, more = 0): P => {
    const d = DIR[t.facing ?? 'down']
    const [w, l] = size(t)
    const [a, b] = [(u * w) / 2, (v * l) / 2 + more]
    return [at[0] + d[0] * b + d[1] * a, at[1] + d[1] * b - d[0] * a]
  }
  const range = [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9]
  const vessels = (cfg.things ?? []).filter(isVessel).flatMap(t => pointsOf(t).map(q => boundsOf([point(t, q, -1, -1), point(t, q, 1, 1)])))
  const afloat = (q: P) => p.ground(q).kind !== 'water' || vessels.some(b => within(b, q, 0))

  for (const { a, pts } of p.areas) {
    if (!KIT_AREAS.has(a.type))
      continue
    if (a.type !== 'water' && a.type !== 'overpass' && a.type !== 'work-area' && !a.box)
      out.push(`"${a.id}" (${a.type}) needs a box.`)
    if ((a.type === 'stairs' || a.type === 'escalator' || a.type === 'elevator' || a.type === 'gangway') && !a.facing)
      out.push(`"${a.id}" (${a.type}) needs \`facing\`.`)
    if (a.type === 'gangway') {
      const [x, y, w, h] = boundsOf(pts)
      const s = gangwaySlope(a)
      const long = a.facing === 'left' || a.facing === 'right' ? w : h
      if (long < Math.min(w, h) + 0.01 && w !== h)
        out.push(`Gangway "${a.id}" faces across its short side: \`facing\` is the way it goes down.`)
      if (s !== undefined && s > 8.4 && long < 80)
        out.push(`Gangway "${a.id}" slopes ${s}% and is under 80 ft long: 8.3% (1 in 12) is the most for a gangway that short.`)
      const d = DIR[a.facing ?? 'down']
      const m: P = [x + w / 2, y + h / 2]
      for (const k of [-1, 1]) {
        const e: P = [m[0] + d[0] * k * (w / 2 + 1.5), m[1] + d[1] * k * (h / 2 + 1.5)]
        if (on(e) && !afloat(e))
          out.push(`Gangway "${a.id}" ends over open water at ${spot(e)}.`)
      }
    }
  }
  for (const t of cfg.things ?? []) {
    for (const q of pointsOf(t)) {
      if (!on(q))
        continue
      if (isVessel(t)) {
        const hit = [-0.75, 0, 0.75].flatMap(u => range.map(v => point(t, q, u, v))).filter(on).map(s => p.ground(s)).find(g => g.kind !== 'water' && g.area?.type !== 'gangway')
        if (hit)
          out.push(`"${t.id}" (${t.type}) at ${spot(q)} is not on water everywhere${hit.area ? `: it runs under "${hit.area.id}"` : ''}.`)
      }
      else if (t.type === 'train') {
        const g = p.ground(q)
        if (g.area?.type !== 'track' && !g.street)
          out.push(`Train "${t.id}" at ${spot(q)} is not on a track.`)
        const hit = [-0.96, 0.96].flatMap(u => range.map(v => point(t, q, u, v))).filter(on).map(s => p.ground(s)).find(s => s.kind === 'walk')
        if (hit)
          out.push(`Train "${t.id}" stands on "${hit.area?.id ?? hit.strip?.id}": leave the platform's edge about 0.3 ft clear of it.`)
      }
      else if (t.type === 'screen-doors') {
        const s = point(t, q, 0, 1, 3)
        if (on(s) && p.ground(s).area?.type !== 'track')
          out.push(`Screen doors "${t.id}" don't face a track: \`facing\` is the track's side, and they stand on the platform's edge.`)
      }
      else if (t.type === 'van' || t.type === 'box-truck') {
        if (p.ground(q).kind !== 'road')
          out.push(`"${t.id}" (${t.type}) at ${spot(q)} is not on a roadway or paving.`)
      }
      else if (t.type !== 'bollard' && !afloat(q)) {
        out.push(`"${t.id}" at ${spot(q)} stands in the water.`)
      }
    }
    if ((t.stock || t.cars !== undefined) && t.type !== 'train')
      out.push(`"${t.id}" has \`stock\` or \`cars\`, but only a train can.`)
  }
  for (const f of cfg.figures ?? []) {
    if (on(f.at) && !afloat(f.at))
      out.push(`A ${f.who} at ${spot(f.at)} is in the water.`)
  }
  for (const q of (cfg.cables ?? []) as SiteCable[]) {
    if (q.line.length < 2)
      out.push(`Cable "${q.id}" needs at least two points.`)
    else for (const t of q.towers ?? []) {
      if (nearest(q.line, t).off > 3)
        out.push(`A tower of "${q.id}" at ${spot(t)} is not on its line.`)
    }
  }
  return out
}

