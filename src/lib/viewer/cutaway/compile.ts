// The arithmetic behind a "Side view" of a place, in feet: where each ground
// piece starts, how high each floor sits, what stands where, and the list of
// mistakes. Pure, no pixels. z is up, 0 is the roadway.

import type { PedestrianVariant } from '../art/people'
import type { Units } from '../types'
import { formatLength } from '../state'
import type { CutawayConfig, CutawayPerson, CutawayThing, GroundPiece, Structure } from './types'

export interface Piece { g: GroundPiece, x0: number, x1: number, /** Height of the solid ground (a deck stands above it). */ base: number }
export type Floor = Structure['floors'][number]
export interface Level { f: Floor, i: number, /** Floor and ceiling at the structure's left side. */ z: number, top: number, /** ft up for each ft to the right. */ rise: number, /** Open to the sky (the last floor with roof 'none'). */ open: boolean }
export interface Building { s: Structure, x0: number, x1: number, z: number, top: number, levels: Level[] }
/** Left, right, bottom and top, ft. */
export interface Extent { x0: number, x1: number, z0: number, z1: number }
export interface Placed { t: CutawayThing, x: number, z: number, box: Extent, /** For a bus or train: which side its door is on. */ door?: 1 | -1, floor?: number }
export interface Stander { p: CutawayPerson, x: number, z: number, box: Extent, /** Seen from the side rather than from the front. */ side: boolean, n: number }

export interface CutawayGeometry {
  config: CutawayConfig
  width: number
  pieces: Piece[]
  buildings: Building[]
  things: Placed[]
  people: Stander[]
  /** The tallest thing drawn, ft. */
  tallest: number
  lowest: number
}

/** Thickness of a floor, roof or deck slab, and of a solid outer wall, ft. */
export const SLAB = 0.8
export const WALL = 0.7
/** Height of the wall round an open parking floor, ft. */
export const PARAPET = 3.5
/** Height kept over an open top floor, and of the edge round a roof, ft. */
export const HEADROOM = 6.5
export const ROOF_EDGE = 1.2
export const DEFAULT_FLOOR = { bus: 14 / 12, train: 3.25 }

export const isVehicle = (t: CutawayThing): boolean => t.type === 'bus' || t.type === 'train' || t.type === 'car' || t.type === 'truck'

/** Width and height of each kind of thing, ft. */
function sizeOf(t: CutawayThing): [number, number] {
  switch (t.type) {
    case 'bus': return [8.5, 10.5]
    case 'train': return [8.8, 12]
    case 'car': return [6, 4.8]
    case 'truck': return [8, 11]
    case 'tree': return [(t.size ?? 20) * 0.76, (t.size ?? 20) * 0.98]
    case 'planter': return [t.size ?? 3, 4]
    case 'barrier-block': return [t.size ?? 2, 2.7]
    case 'flex-post': return [0.6, 3]
    case 'bollard': return [0.8, 3.3]
    case 'wheel-stop': return [0.8, 0.5]
    case 'street-light': return [1, 17.7]
    case 'sign': return [2, 9.6]
    case 'bench': return [1.8, 2.9]
    case 'table': return [5.4, 4.8]
    case 'railing': return [0.6, t.size ?? 3]
    case 'kiosk': return [2.6, 7]
    case 'shelter': return [t.size ?? 5, 8.7]
    case 'canopy': return [t.size ?? 12, 11.6]
    case 'bike-rack': return [5.8, 3.6]
    case 'bike-dock': return [6.4, 3.8]
    case 'two-tier': return [6.8, 8]
    case 'locker': return [6.6, 4.4]
  }
}

function build(s: Structure): Building {
  let z = s.z ?? 0.5
  const levels = s.floors.map((f, i): Level => {
    const l = { f, i, z, top: z + f.height, rise: (f.slope ?? 0) / 100, open: s.roof === 'none' && i === s.floors.length - 1 }
    // A floor that rises to the left has its low end, at its own height, on the right.
    if (l.rise < 0)
      l.z -= l.rise * s.width
    z += f.height
    l.top = l.z + f.height
    return l
  })
  // Each ceiling is the underside of the floor above it.
  const last = levels.at(-1)
  const climb = last ? Math.abs(last.rise) * s.width : 0
  return { s, x0: s.x, x1: s.x + s.width, z: s.z ?? 0.5, top: z + climb + (last?.open ? HEADROOM - last.f.height : ROOF_EDGE), levels }
}

/** A floor's height at x. */
export const floorAt = (b: Building, l: Level, x: number): number => l.z + l.rise * (x - b.x0)
/** The slab over a floor at x: the next floor, or the roof (which runs with the last floor). */
export const ceilingAt = (b: Building, l: Level, x: number): number => {
  const up = b.levels[l.i + 1]
  return up ? floorAt(b, up, x) : floorAt(b, l, x) + (l.open ? HEADROOM + SLAB : l.f.height)
}

/** The part of a floor a liner takes, ft. */
export function linerSpan(b: Building, l: NonNullable<Structure['liners']>[number]): [number, number] {
  return l.side === 'left' ? [b.x0, b.x0 + l.width] : [b.x1 - l.width, b.x1]
}

export function compileCutaway(config: CutawayConfig): CutawayGeometry {
  let x = 0
  const pieces = config.ground.map((g): Piece => {
    const x0 = x
    x += g.width
    return { g, x0, x1: x, base: g.z }
  })
  // A deck stands on whatever is beside it that is lower: the roadway.
  pieces.forEach((p, i) => {
    if (p.g.type === 'deck')
      p.base = Math.min(0, ...[pieces[i - 1], pieces[i + 1]].flatMap(q => q && q.g.type !== 'deck' && q.g.z < p.g.z ? [q.g.z] : []))
  })
  const buildings = (config.structures ?? []).map(build)
  /** Height of whatever `on` names, at x. */
  const standAt = (on: string, at: number): number => {
    const [id, floor] = on.split('/')
    if (floor === undefined)
      return pieces.find(p => p.g.id === id)?.g.z ?? 0
    const b = buildings.find(q => q.s.id === id)
    const l = b?.levels.find(q => q.f.id === floor) ?? b?.levels.find(q => q.f.id === b.s.liners?.find(n => n.id === floor)?.floor)
    return b && l ? floorAt(b, l, at) : 0
  }
  const groundAt = (at: number) => pieces.find(p => at >= p.x0 && at < p.x1)

  const things = (config.things ?? []).map((t): Placed => {
    const z = standAt(t.on, t.x)
    const [w, h] = sizeOf(t)
    const out: Placed = { t, x: t.x, z, box: { x0: t.x - w / 2, x1: t.x + w / 2, z0: z, z1: z + h } }
    if (t.type === 'bus' || t.type === 'train') {
      // The door is on the side of the higher ground, where people wait, unless `facing` says.
      const [l, r] = [groundAt(out.box.x0 - 2.5), groundAt(out.box.x1 + 2.5)]
      out.door = t.facing ? (t.facing === 'left' ? -1 : 1) : (l?.g.z ?? -9) > (r?.g.z ?? -9) ? -1 : 1
      out.floor = t.floor ?? DEFAULT_FLOOR[t.type]
    }
    return out
  })
  const people = (config.people ?? []).map((p, n): Stander => {
    const z = standAt(p.on, p.x)
    // On a lane the street runs into the page, so a rider is seen end on.
    const lane = pieces.some(q => q.g.id === p.on && ['road', 'parking', 'bike-lane'].includes(q.g.type))
    const side = p.who === 'seated' || (p.who === 'cyclist' ? !lane : p.facing !== undefined)
    const [w, h] = p.who === 'cyclist' ? [side ? 5.8 : 1.8, 6.6] : p.who === 'seated' ? [2, 4.8] : [2, 5.8]
    return { p, x: p.x, z, box: { x0: p.x - w / 2, x1: p.x + w / 2, z0: z, z1: z + h }, side, n }
  })
  const tallest = Math.max(7, ...things.map(t => t.box.z1), ...people.map(p => p.box.z1), ...buildings.map(b => b.top), ...(config.heights ?? []).map(h => Math.max(h.from, h.to)), ...(config.spans ?? []).map(s => s.z + 1))
  const lowest = Math.min(0, ...pieces.map(p => p.base))
  return { config, width: x, pieces, buildings, things, people, tallest, lowest }
}

// ---------------------------------------------------------------------------
// Figures

const trim = (n: number, d: number) => String(+n.toFixed(d))

/** Inches as people say them: 9.5 in, 14 in, and eighths under an inch (5/8 in). */
function inches(ft: number): string {
  const n = ft * 12
  if (n >= 3)
    return `${trim(Math.round(n * 2) / 2, 1)} in`
  const e = Math.round(n * 8)
  if (e > 0 && e < 8) {
    const k = e % 4 === 0 ? 4 : e % 2 === 0 ? 2 : 1
    return `${e / k}/${8 / k} in`
  }
  return `${trim(e / 8, 2)} in`
}
const cm = (ft: number): string => {
  const n = ft * 30.48
  return `${trim(n, n < 5 ? 1 : 0)} cm`
}

/** Feet to a tenth, but quarters in full: 3.25 ft. */
const length = (ft: number, u: Units): string => {
  const q = ft * 4
  return u === 'ft' && Math.abs(q - Math.round(q)) < 0.02 && Math.round(q) % 2 ? `${trim(Math.round(q) / 4, 2)} ft` : formatLength(Math.round(ft * 10) / 10, u)
}

/** A height: inches (or centimeters) under 2 ft, feet (or meters) above. */
export const formatHeight = (ft: number, u: Units): string => ft < 1.995 ? (u === 'm' ? cm(ft) : inches(ft)) : length(ft, u)
/** A length along the drawing: feet, except a gap of under a foot. */
export const formatSpan = (ft: number, u: Units): string => ft < 0.995 ? (u === 'm' ? cm(ft) : inches(ft)) : length(ft, u)

// ---------------------------------------------------------------------------
// Mistakes

const SIDE_VIEWS: PedestrianVariant[] = ['walker', 'walker-dress', 'cane', 'wheelchair']

/** What can't be right about a side view, in words, for the person writing the data. */
export function checkCutaway(config: CutawayConfig): string[] {
  const g = compileCutaway(config)
  const out: string[] = []
  const W = g.width
  const seen = new Set<string>()
  const unique = (kind: string, id: string) => {
    if (seen.has(`${kind}:${id}`))
      out.push(`the ${kind} id "${id}" is used twice`)
    seen.add(`${kind}:${id}`)
  }
  for (const p of config.ground) {
    unique('ground', p.id)
    if (p.width <= 0)
      out.push(`ground "${p.id}" has no width`)
    if (p.drain && (p.type !== 'deck' || p.drain.size > p.z))
      out.push(p.type === 'deck' ? `the drain under "${p.id}" is taller than the deck is high` : `"${p.id}" has a drain, but only a deck can`)
  }
  for (const b of g.buildings) {
    const s = b.s
    unique('structure', s.id)
    if (b.x0 < -0.01 || b.x1 > W + 0.01)
      out.push(`structure "${s.id}" runs from ${b.x0} to ${b.x1} ft, outside the drawing (0 to ${W})`)
    const taken: [string, string, number, number][] = []
    for (const f of s.floors)
      unique(`floor in "${s.id}"`, f.id)
    for (const l of b.levels) {
      const clear = Math.min(...[b.x0, b.x1].map(x => ceilingAt(b, l, x) - floorAt(b, l, x))) - SLAB
      if (!l.open && clear < 7)
        out.push(`floor "${s.id}/${l.f.id}" has only ${clear.toFixed(1)} ft under the slab at its lowest end`)
    }
    for (const l of s.liners ?? []) {
      unique(`liner in "${s.id}"`, l.id)
      if (!s.floors.some(f => f.id === l.floor))
        out.push(`liner "${l.id}" names a floor "${l.floor}" that "${s.id}" doesn't have`)
      if (l.width >= s.width)
        out.push(`liner "${l.id}" (${l.width} ft) is as wide as its building "${s.id}" (${s.width} ft)`)
      const [x0, x1] = linerSpan(b, l)
      for (const [id, floor, a, c] of taken) {
        if (floor === l.floor && x0 < c - 0.01 && x1 > a + 0.01)
          out.push(`liners "${id}" and "${l.id}" overlap`)
      }
      taken.push([l.id, l.floor, x0, x1])
    }
  }
  /** Why `on` can't be stood on at x, if it can't. */
  const footing = (what: string, on: string, x: number) => {
    if (x < 0 || x > W) {
      out.push(`${what} is at ${x} ft, outside the drawing (0 to ${W})`)
      return
    }
    const [id, floor] = on.split('/')
    if (floor === undefined) {
      const p = g.pieces.find(q => q.g.id === id)
      if (!p)
        out.push(`${what} stands on "${on}", which isn't a ground piece${g.buildings.some(b => b.s.id === id) ? `: name the floor, "${id}/floor"` : ''}`)
      else if (x < p.x0 - 0.01 || x > p.x1 + 0.01)
        out.push(`${what} is at ${x} ft, but "${id}" runs from ${p.x0} to ${p.x1}`)
      return
    }
    const b = g.buildings.find(q => q.s.id === id)
    const liner = b?.s.liners?.find(l => l.id === floor)
    if (!b || !(liner || b.levels.some(l => l.f.id === floor)))
      out.push(`${what} stands on "${on}", which isn't a floor`)
    else if (x < b.x0 || x > b.x1)
      out.push(`${what} is at ${x} ft, but "${id}" runs from ${b.x0} to ${b.x1}`)
  }
  for (const t of g.things) {
    unique('thing', t.t.id)
    footing(`${t.t.type} "${t.t.id}"`, t.t.on, t.x)
    if (t.t.type !== 'tree' && t.x >= 0 && t.x <= W && (t.box.x0 < -0.3 || t.box.x1 > W + 0.3))
      out.push(`${t.t.type} "${t.t.id}" reaches past the drawing's edge (${t.box.x0.toFixed(1)} to ${t.box.x1.toFixed(1)} ft of ${W})`)
  }
  const vehicles = g.things.filter(t => isVehicle(t.t))
  vehicles.forEach((a, i) => {
    for (const b of vehicles.slice(i + 1)) {
      if (a.box.x0 < b.box.x1 && a.box.x1 > b.box.x0 && a.box.z0 < b.box.z1 && a.box.z1 > b.box.z0)
        out.push(`"${a.t.id}" and "${b.t.id}" overlap`)
    }
    for (const p of g.pieces) {
      const over = Math.min(a.box.x1, p.x1) - Math.max(a.box.x0, p.x0)
      if (p.g.z > a.z + 0.05 && over > 0.02 && !a.t.on.includes('/'))
        out.push(`"${a.t.id}" runs ${over.toFixed(1)} ft into "${p.g.id}", which is higher than the ground it stands on`)
      // The platform it stops at: beside the door, within reach.
      const gap = a.door === 1 ? p.x0 - a.box.x1 : a.box.x0 - p.x1
      if (a.floor !== undefined && a.door && gap > -0.05 && gap < 2 && p.g.z > a.z + a.floor + 0.004)
        out.push(`the floor of "${a.t.id}" (${formatHeight(a.floor, 'ft')} up) is below "${p.g.id}" (${formatHeight(p.g.z - a.z, 'ft')} up)`)
    }
  })
  for (const [i, p] of (config.people ?? []).entries()) {
    footing(`person ${i + 1} (${p.who})`, p.on, p.x)
    if (p.facing && p.who !== 'seated' && p.who !== 'cyclist' && !SIDE_VIEWS.includes(p.who))
      out.push(`person ${i + 1}: "${p.who}" has no view from the side; leave out \`facing\``)
  }
  for (const h of config.heights ?? []) {
    unique('height', h.id)
    if (h.x < 0 || h.x > W)
      out.push(`height "${h.id}" is at ${h.x} ft, outside the drawing`)
    if (Math.abs(h.to - h.from) < 0.001)
      out.push(`height "${h.id}" measures nothing`)
  }
  for (const s of config.spans ?? []) {
    unique('span', s.id)
    if (Math.min(s.from, s.to) < 0 || Math.max(s.from, s.to) > W)
      out.push(`span "${s.id}" runs outside the drawing`)
  }
  const d = config.detail
  if (d) {
    if (d.x < 0 || d.x > W)
      out.push('the detail is outside the drawing')
    if (d.radius > 2.5)
      out.push(`a detail with a radius of ${d.radius} ft is hardly magnified: 1 to 2 ft works best`)
    for (const h of d.heights ?? []) {
      if ([h.from, h.to].some(z => Math.hypot(h.x - d.x, z - d.z) > d.radius))
        out.push(`the height "${h.label ?? h.x}" in the detail runs out of its circle: move the middle, or widen the radius`)
    }
    for (const s of d.spans ?? []) {
      if ([s.from, s.to].some(x => Math.hypot(x - d.x, s.z - d.z) > d.radius))
        out.push(`the length "${s.label ?? s.z}" in the detail runs out of its circle`)
    }
  }
  return out
}
