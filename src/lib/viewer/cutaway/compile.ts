// The arithmetic behind a "Side view" of a place, in feet: where each ground
// piece starts, how high each floor sits, what stands where, and the list of
// mistakes. Pure, no pixels. z is up, 0 is the roadway.

import type { PedestrianVariant } from '../art/people'
import type { Units } from '../types'
import { formatLength } from '../state'
import type { CutawayConfig, CutawayPerson, CutawayThing, CurbShape, CutCable, CutLevel, CutLink, GroundLayer, GroundPiece, Structure } from './types'

export interface Piece { g: GroundPiece, x0: number, x1: number, /** Height of the solid ground (a deck stands above it). */ base: number }
export type Floor = Structure['floors'][number]
export interface Level { f: Floor, i: number, /** Floor and ceiling at the structure's left side. */ z: number, top: number, /** ft up for each ft to the right. */ rise: number, /** Open to the sky (the last floor with roof 'none'). */ open: boolean }
export interface Building { s: Structure, x0: number, x1: number, z: number, top: number, levels: Level[] }
/** Left, right, bottom and top, ft. */
export interface Extent { x0: number, x1: number, z0: number, z1: number }
export interface Placed { t: CutawayThing, x: number, z: number, box: Extent, /** For a bus or train: which side its door is on. */ door?: 1 | -1, floor?: number, /** Seen from the side: degrees it tips, clockwise. */ tip?: number, /** What it stands on goes up this much for each ft to the right. */ rise?: number }
/** A floor under or over the street. Its pieces' ids are 'level/piece' and their heights count from the street. */
export interface Tier { l: CutLevel, x0: number, x1: number, z: number, /** Its ceiling, or the top of what is on a bridge. */ top: number, /** The underside of its floors, and of the structure under them. */ deck: number, bottom: number, pieces: Piece[] }
/** A link's two ends, left one first; an elevator's are the left and right of its shaft, with its stops from the bottom up. */
export interface LinkLine { l: CutLink, x0: number, z0: number, x1: number, z1: number, stops: number[] }
export interface Stander { p: CutawayPerson, x: number, z: number, box: Extent, /** Seen from the side rather than from the front. */ side: boolean, n: number }

export interface CutawayGeometry {
  config: CutawayConfig
  width: number
  pieces: Piece[]
  buildings: Building[]
  things: Placed[]
  people: Stander[]
  tiers: Tier[]
  links: LinkLine[]
  /** The tallest thing drawn, ft. */
  tallest: number
  lowest: number
  /** The bottom of the deepest layer, root or pipe: `lowest` where there are none. */
  deepest: number
}

/** A layer under a piece, in the drawing's feet. */
export interface Bed { id: string, l: GroundLayer, piece: string, x0: number, x1: number, top: number, bottom: number }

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

// ---------------------------------------------------------------------------
// Ground that isn't flat

// Kept here, not beside the art: "What changed" loads this file on pages with no side view.
/** What a side-on vehicle measures, ft: nose and tail to the axles, wheel radius, and the lowest part of the body over the road. */
export const SIDE_ON = {
  car: { length: 15, front: 3, rear: 3.3, wheel: 1.08, clear: 0.55, height: 4.8 },
  bus: { length: 40, front: 7.5, rear: 9.5, wheel: 1.6, clear: 0.95, height: 10.5 },
} as const

/** Where a side-on vehicle's axles are, ft along its own length from the middle, front one first. */
export function axles(t: CutawayThing): [number, number] {
  const s = SIDE_ON[t.type as 'car']
  const k = t.facing === 'left' ? -1 : 1
  return [k * (s.length / 2 - s.front), -k * (s.length / 2 - s.rear)]
}
export const isSideOn = (t: CutawayThing): boolean => !!t.side && (t.type === 'car' || t.type === 'bus')

/** Where a channel's flat bottom starts and ends, ft from the piece's left end. */
export const channelFloor = (g: GroundPiece): [number, number] => [(g.width - g.channel!.bottom) / 2, (g.width + g.channel!.bottom) / 2]
/** How high a signal hangs and how far out, with the defaults filled in. */
export function signalOf(t: CutawayThing): { kind: NonNullable<CutawayThing['head']>, arm: number, low: number, high: number } {
  const kind = t.head ?? 'cars'
  const arm = t.arm ?? 0
  const low = t.mount ?? (arm ? 17 : kind === 'people' ? 8 : 10)
  return { kind, arm, low, high: low + { cars: 3.6, bikes: 2.6, people: 1.5, hybrid: 2.5, flashing: 0.55 }[kind] }
}
export const spoutsOf = (t: CutawayThing): number[] => t.spouts ?? [2.75, 3.4]
/** A light drawn to a given height, rather than the plain one of the street drawings. */
export const armOf = (t: CutawayThing): number => t.arm ?? ((t.size ?? 0) > 20 ? 6 : 0)
export const isBarrier = (t: CutawayThing): boolean => t.type === 'guardrail' || t.type === 'concrete-barrier' || t.type === 'cable-barrier' || t.type === 'barrier-end'
export const lengthOf = (t: CutawayThing): number => t.length ?? ({ 'barrier-end': t.end === 'cushion' ? 20 : t.end === 'terminal' || t.end === 'buried' ? 25 : 12, 'wave-rack': 6, 'grasses': 3, 'island-end': 8 } as Record<string, number>)[t.type] ?? 25

/** A piece's height `u` ft from its left end, without its grooves or curb faces. */
export function heightAt(g: GroundPiece, u: number): number {
  const w = g.width || 1
  let k = Math.max(0, Math.min(1, u / w))
  if (g.type === 'stairs') {
    // Each tread is flat; the top one is level with what the flight leads to.
    const n = stepsOf(g)
    const up = (g.zEnd ?? g.z) > g.z
    k = (up ? Math.min(n, Math.floor(k * n + 1e-6) + 1) : Math.max(0, Math.ceil(k * n - 1e-6) - 1)) / n
  }
  let z = g.zEnd === undefined ? g.z : g.z + (g.zEnd - g.z) * k
  if (g.channel) {
    const [a] = channelFloor(g)
    z -= a > 0 ? g.channel.depth * Math.min(1, Math.min(u, w - u) / a) : g.channel.depth
  }
  if (g.hump) {
    const { shape, height } = g.hump
    const ramp = g.hump.ramp ?? 6
    z += shape === 'smooth' ? height * (1 - Math.cos(2 * Math.PI * k)) / 2 : shape === 'round' ? height * (1 - (2 * k - 1) ** 2) : height * Math.min(1, (k * w) / ramp, ((1 - k) * w) / ramp)
  }
  return z
}
/** How many risers a flight has: about 6 in each. */
export const stepsOf = (g: GroundPiece): number => Math.max(1, Math.round(Math.abs((g.zEnd ?? g.z) - g.z) * 2))
/** How far below the surface a groove reaches `u` ft from the piece's left end. */
export function grooveAt(g: GroundPiece, u: number): number {
  const r = g.rumble
  if (!r || u <= r.from || u >= r.to)
    return 0
  const wavy = r.kind === 'wavy'
  const depth = r.depth ?? (wavy ? 3 / 8 : 1 / 2) / 12
  if (r.cut !== 'along') {
    // Milled by a drum lying across the road: a flat bottom with short ends.
    return depth * Math.min(1, (u - r.from) / 0.06, (r.to - u) / 0.06)
  }
  const pitch = r.pitch ?? (wavy ? 14 / 12 : 1)
  const s = (u - r.from) % pitch
  if (wavy)
    return depth * (1 - Math.cos((2 * Math.PI * s) / pitch)) / 2
  const long = r.length ?? 7 / 12
  const k = (s - (pitch - long) / 2) / long
  return k > 0 && k < 1 && Math.floor((u - r.from) / pitch) * pitch + pitch <= r.to - r.from + 0.001 ? depth * (1 - (2 * k - 1) ** 2) : 0
}
export const isBent = (g: GroundPiece): boolean => g.zEnd !== undefined || !!g.hump || !!g.rumble || !!g.channel
/** Distances to draw a piece's top through, ft from its left end. */
export function stations(g: GroundPiece): number[] {
  const out = new Set([0, g.width])
  const over = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n).forEach(u => u >= 0 && u <= g.width && out.add(u))
  if (g.channel)
    channelFloor(g).forEach(u => out.add(u))
  if (g.type === 'stairs') {
    for (let i = 1; i < stepsOf(g); i++)
      [-0.002, 0.002].forEach(d => out.add((i * g.width) / stepsOf(g) + d))
  }
  if (g.hump?.shape === 'table')
    [g.hump.ramp ?? 6, g.width - (g.hump.ramp ?? 6)].forEach(u => out.add(u))
  else if (g.hump)
    over(0, g.width, 40)
  if (g.rumble) {
    const r = g.rumble
    over(r.from, r.to, r.cut === 'along' ? Math.min(1200, Math.ceil((r.to - r.from) * 24)) : 1)
    if (r.cut !== 'along')
      over(r.from + 0.06, r.to - 0.06, 1)
  }
  return [...out].sort((a, b) => a - b)
}
/** How steep it is, percent: a ramp, or a table's ramps. */
export function slopeOf(g: GroundPiece): number | undefined {
  if (g.zEnd !== undefined && g.zEnd !== g.z)
    return (Math.abs(g.zEnd - g.z) / g.width) * 100
  if (g.channel && g.channel.bottom < g.width)
    return (g.channel.depth / channelFloor(g)[0]) * 100
  return g.hump?.shape === 'table' ? (g.hump.height / (g.hump.ramp ?? 6)) * 100 : undefined
}
export const formatSlope = (percent: number): string => `${trim(percent, 1)}%`
/** As it is said of each: a channel's side as 4:1 (4 ft across for 1 ft down), anything else in percent. */
export function slopeText(g: GroundPiece): string | undefined {
  const s = slopeOf(g)
  return s === undefined ? undefined : g.channel ? `${trim(100 / s, 1)}:1` : formatSlope(s)
}
/** How wide the face of a curb `rise` ft high is. */
export const faceWidth = (shape: CurbShape | undefined, rise: number): number => shape === 'sloped' ? rise : shape === 'low' ? rise * 3 : 0

/** A sign with a panel, rather than the plain one of the street drawings. */
export const isPanel = (t: CutawayThing): boolean => t.mount !== undefined || t.panel !== undefined || t.size !== undefined

/** Every layer under the ground, top to bottom, piece by piece. */
export function bedsOf(pieces: Piece[]): Bed[] {
  return pieces.flatMap((p) => {
    const [a, b] = p.g.channel ? channelFloor(p.g) : [0, p.g.width]
    let z = p.base
    return (p.g.layers ?? []).map((l) => {
      z -= l.depth
      return { id: `${p.g.id}/${l.id}`, l, piece: p.g.id, x0: p.x0 + a, x1: p.x0 + b, top: z + l.depth, bottom: z }
    })
  })
}
/** Cubic feet of soil for each tree. */
export function volumeOf(beds: Bed[], v: NonNullable<CutawayConfig['volumes']>[number]): number {
  return (v.of.reduce((t, id) => t + beds.filter(b => b.id === id).reduce((n, b) => n + (b.x1 - b.x0) * b.l.depth, 0), 0) * v.along) / (v.trees ?? 1)
}
/** Rounded as such figures are: to the nearest 10 once past 100. */
export function formatVolume(cuft: number, u: Units): string {
  const n = u === 'm' ? cuft * 0.0283168 : cuft
  return `${(u === 'm' ? +n.toFixed(1) : n >= 100 ? Math.round(n / 10) * 10 : Math.round(n)).toLocaleString('en-US')} ${u === 'm' ? 'm³' : 'cu ft'}`
}

/** Width and height of each kind of thing, ft. */
function sizeOf(t: CutawayThing): [number, number] {
  // The kit's own things say what room they take (kit.box).

  if (isSideOn(t))
    return [SIDE_ON[t.type as 'car'].length, SIDE_ON[t.type as 'car'].height]
  switch (t.type) {
    case 'signal': return [{ cars: 1.4, bikes: 1, people: 1.5, hybrid: 2.6, flashing: 2.4 }[t.head ?? 'cars'], signalOf(t).high + (t.arm ? 0.9 : 0.2)]
    case 'guardrail':
    case 'concrete-barrier':
    case 'cable-barrier':
    case 'barrier-end': return [t.type === 'barrier-end' || t.side ? lengthOf(t) : t.type === 'cable-barrier' ? 0.6 : 2, (t.size ?? (t.type === 'concrete-barrier' ? 32 / 12 : t.type === 'cable-barrier' ? 2.9 : 31 / 12)) + (t.end === 'buried' ? 0.8 : t.end === 'terminal' ? 0.25 : 0)]
    case 'bin': return [2.1, t.size ?? 3.4]
    case 'fountain': return [spoutsOf(t).length > 1 ? 3.4 : 1.6, Math.max(...spoutsOf(t)) + (t.bottle ? 1.4 : 0.4)]
    case 'wave-rack': return [lengthOf(t) + 1, 3.5]
    case 'grasses': return [lengthOf(t), t.size ?? 2.5]
    case 'island-end': return [lengthOf(t), Math.max(0.1, (t.size ?? 0.5) + (t.planted ? 0.6 : 0))]
    case 'bus': return [8.5, 10.5]
    case 'train': return [8.8, 12]
    case 'car': return [6, 4.8]
    case 'truck': return [8, 11]
    case 'tree': return [(t.size ?? 20) * 0.76, (t.size ?? 20) * 0.98]
    case 'planter': return [t.size ?? 3, 4]
    case 'barrier-block': return [t.size ?? 2, 2.7]
    case 'flex-post': return [0.6, 3]
    case 'bollard': return [0.8, 3.3]
    case 'wheel-stop': return [0.8, t.size ?? 0.5]
    case 'street-light': return t.size ? [2, t.size + 0.8] : [1, 17.7]
    case 'sign': return isPanel(t) ? [t.facing ? 0.4 : (t.size ?? 2.5) * (t.panel === 'wide' ? 1.6 : t.panel === 'tall' || !t.panel ? 0.8 : t.panel === 'triangle' ? 1.12 : 1), (t.mount ?? 7) + (t.size ?? 2.5)] : [2, 9.6]
    case 'bench': return [1.8, 2.9]
    case 'table': return [5.4, 4.8]
    case 'railing': return [0.6, t.size ?? 3]
    case 'kiosk': return [2.6, 7]
    case 'shelter': return [t.size ?? 5, 8.7]
    case 'canopy': return [t.size ?? 12, 11.6]
    case 'bike-rack': return t.bike === 'cargo' ? [8.3, 3.6] : t.bike === 'none' ? [2.4, 3] : [5.8, 3.6]
    case 'bike-dock': return [6.4, 3.8]
    case 'two-tier': return [6.8, 8]
    case 'locker': return [6.6, 4.4]
    default: return [2, 3]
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

/** Ground pieces side by side from `x`. */
function row(ground: GroundPiece[], x: number): Piece[] {
  return ground.map((g): Piece => {
    const x0 = x
    x += g.width
    return { g, x0, x1: x, base: Math.min(g.z, g.zEnd ?? g.z) - (g.channel?.depth ?? 0) }
  })
}

/** How far the middle of a bored tunnel is over its rails, in diameters. */
export const BORE = 0.31

function tier(l: CutLevel): Tier {
  const pieces = row(l.ground.map(p => ({ ...p, id: `${l.id}/${p.id}`, z: p.z + l.z, zEnd: p.zEnd === undefined ? undefined : p.zEnd + l.z })), l.x)
  const wide = l.ground.reduce((t, p) => t + p.width, 0)
  const thick = l.thick ?? { box: 2, bored: 1, bridge: 4, float: 4 }[l.kind]
  const deck = Math.min(l.z, ...pieces.map(p => p.base - (p.g.type === 'track' ? 1.2 : 0)), ...bedsOf(pieces).map(b => b.bottom))
  const up = Math.max(...pieces.map(p => Math.max(p.g.z, p.g.zEnd ?? p.g.z)))
  const mid = l.z + BORE * wide
  return { l, x0: l.x, x1: l.x + wide, z: l.z, pieces, deck, top: l.kind === 'box' ? l.z + (l.height ?? 12) : l.kind === 'bored' ? mid + wide / 2 : up + (l.parapet ?? 0), bottom: (l.kind === 'bored' ? mid - wide / 2 : deck) - thick }
}

/** How high a cable is at x; undefined past its ends. */
export function cableAt(c: CutCable, x: number): number | undefined {
  for (const [i, [xb, zb]] of c.line.entries()) {
    const [xa, za] = c.line[i - 1] ?? [xb, zb]
    if (!i || x < Math.min(xa, xb) - 0.01 || x > Math.max(xa, xb) + 0.01)
      continue
    const k = (x - xa) / (xb - xa || 1)
    return za + (zb - za) * k - (c.sag ?? (c.kind === 'wire' ? 0 : Math.abs(xb - xa) * 0.02)) * 4 * k * (1 - k)
  }
}
/** How far a vessel's deck is over the water, unless `floor` says. */
export const DECK: Partial<Record<CutawayThing['type'], number>> = { 'ferry': 4, 'car-ferry': 8, 'barge': 6 }

export function compileCutaway(config: CutawayConfig): CutawayGeometry {
  const pieces = row(config.ground, 0)
  const x = pieces.at(-1)?.x1 ?? 0
  // A deck stands on whatever is beside it that is lower: the roadway.
  pieces.forEach((p, i) => {
    if (p.g.type === 'deck')
      p.base = Math.min(0, ...[pieces[i - 1], pieces[i + 1]].flatMap(q => q && q.g.type !== 'deck' && q.g.z < p.g.z ? [q.g.z] : []))
  })
  const buildings = (config.structures ?? []).map(build)
  const tiers = (config.levels ?? []).map(tier)
  const all = [...pieces, ...tiers.flatMap(t => t.pieces)]
  /** Height of whatever `on` names, at x. */
  const standAt = (on: string, at: number): number => {
    const p = all.find(p => p.g.id === on)
    if (p)
      return heightAt(p.g, at - p.x0)
    const [id, floor] = on.split('/')
    if (floor === undefined) {
      const c = config.cables?.find(c => c.id === id)
      const t = config.things?.find(t => t.id === id && DECK[t.type])
      return c ? cableAt(c, at) ?? 0 : t ? standAt(t.on, t.x) + (t.floor ?? DECK[t.type]!) : 0
    }
    const b = buildings.find(q => q.s.id === id)
    const l = b?.levels.find(q => q.f.id === floor) ?? b?.levels.find(q => q.f.id === b.s.liners?.find(n => n.id === floor)?.floor)
    return b && l ? floorAt(b, l, at) : 0
  }
  const groundAt = (at: number) => pieces.find(p => at >= p.x0 && at < p.x1)

  const surfaceAt = (at: number) => {
    const p = groundAt(at)
    return p && heightAt(p.g, at - p.x0)
  }

  const things = (config.things ?? []).map((t): Placed => {
    const z = standAt(t.on, t.x)
    const [w, h] = sizeOf(t)
    if (isSideOn(t)) {
      // Each axle stands on what is under it, so the car tips on a hump.
      const [a, b] = axles(t).map(u => [t.x + u, surfaceAt(t.x + u) ?? z] as const).sort((p, q) => p[0] - q[0])
      const lean = (b[1] - a[1]) / (b[0] - a[0])
      const mid = a[1] + lean * (t.x - a[0])
      return { t, x: t.x, z: mid, tip: -Math.atan(lean) * (180 / Math.PI), box: { x0: t.x - w / 2, x1: t.x + w / 2, z0: Math.min(a[1], b[1]), z1: mid + h + Math.abs(lean) * w / 2 } }
    }
    const row = tiers.find(q => q.pieces.some(p => p.g.id === t.on))?.pieces ?? pieces
    const rise = config.kit ? (standAt(t.on, t.x + 2) - standAt(t.on, t.x - 2)) / 4 : 0
    const own = config.kit?.box(t, z, rise)
    if (own)
      return { t, x: t.x, z, rise, box: own }
    const out: Placed = { t, x: t.x, z, box: { x0: t.x - w / 2, x1: t.x + w / 2, z0: z, z1: z + h } }
    if (t.type === 'signal' || (t.type === 'street-light' && t.size)) {
      const arm = t.type === 'signal' ? signalOf(t).arm : armOf(t)
      if (t.facing === 'left')
        out.box.x0 -= arm
      else
        out.box.x1 += arm
    }
    // Measured from the road, whatever height the path runs at.
    if (t.type === 'island-end')
      out.box.z1 = Math.max(z, t.size ?? 0.5) + (t.planted ? 0.6 : 0.02)
    if (t.type === 'bus' || t.type === 'train') {
      // The door is on the side of the higher ground, where people wait, unless `facing` says.
      const beside = (at: number) => row.find(p => at >= p.x0 && at < p.x1)
      const [l, r] = [beside(out.box.x0 - 2.5), beside(out.box.x1 + 2.5)]
      out.door = t.facing ? (t.facing === 'left' ? -1 : 1) : (l?.g.z ?? -9) > (r?.g.z ?? -9) ? -1 : 1
      out.floor = t.floor ?? DEFAULT_FLOOR[t.type]
    }
    return out
  })
  const people = (config.people ?? []).map((p, n): Stander => {
    const z = standAt(p.on, p.x)
    // On a lane the street runs into the page, so a rider is seen end on.
    const lane = all.some(q => q.g.id === p.on && ['road', 'parking', 'bike-lane'].includes(q.g.type))
    const side = p.who === 'seated' || (p.who === 'cyclist' ? !lane : p.facing !== undefined)
    const [w, h] = p.who === 'cyclist' ? [side ? 5.8 : 1.8, 6.6] : p.who === 'seated' ? [2, 4.8] : [2, 5.8]
    return { p, x: p.x, z, box: { x0: p.x - w / 2, x1: p.x + w / 2, z0: z, z1: z + h }, side, n }
  })
  const links = (config.links ?? []).map((l): LinkLine => {
    if (l.kind === 'elevator') {
      const [at, half] = [l.x ?? 0, (l.width ?? 7) / 2]
      const stops = (l.stops ?? []).map(on => standAt(on, at)).sort((a, b) => a - b)
      return { l, x0: at - half, x1: at + half, z0: stops[0] ?? 0, z1: stops.at(-1) ?? 0, stops }
    }
    const [a, b] = [l.from, l.to].map(e => ({ x: e?.x ?? 0, z: e ? standAt(e.on, e.x) : 0 })).sort((p, q) => p.x - q.x)
    return { l, x0: a.x, z0: a.z, x1: b.x, z1: b.z, stops: [] }
  })
  const tallest = Math.max(7, ...tiers.map(t => t.top), ...links.map(l => Math.max(l.z0, l.z1) + (l.l.kind === 'elevator' ? 10 : 3.5)), ...(config.cables ?? []).flatMap(c => c.line.map(p => p[1] + 1)), ...pieces.map(p => Math.max(p.g.z, p.g.zEnd ?? p.g.z) + 1), ...things.map(t => t.box.z1), ...people.map(p => p.box.z1), ...buildings.map(b => b.top), ...(config.heights ?? []).map(h => Math.max(h.from, h.to)), ...(config.spans ?? []).map(s => s.z + 1))
  const lowest = Math.min(0, ...pieces.map(p => p.base))
  const deepest = Math.min(lowest, ...tiers.map(t => t.bottom), ...links.map(l => Math.min(l.z0, l.z1) - (l.l.kind === 'elevator' ? 4 : 1)), ...pieces.map(p => p.g.type === 'water' ? p.g.z - (p.g.deep ?? 12) : 0), ...bedsOf(pieces).map(b => b.bottom), ...things.map(t => t.t.roots ? t.z - t.t.roots.depth : 0))
  return { config, width: x, pieces, buildings, things, people, tiers, links, tallest, lowest, deepest }
}

// ---------------------------------------------------------------------------
// Figures

const trim = (n: number, d: number) => String(+n.toFixed(d))

/** Inches as people say them: 9.5 in, 14 in, and eighths under an inch (5/8 in). */
function inches(ft: number): string {
  const n = ft * 12
  if (n >= 3)
    return `${trim(Math.round(n * 2) / 2, 1)} in`
  // 2.4 in and 0.2 in are nobody's eighths.
  if (Math.abs(n * 8 - Math.round(n * 8)) > 0.08 && Math.abs(n * 10 - Math.round(n * 10)) < 0.02)
    return `${trim(n, 1)} in`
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

/** A height: inches (or centimeters) under 2 ft or when `small`, feet (or meters) above. */
export const formatHeight = (ft: number, u: Units, small = false): string => small || ft < 1.995 ? (u === 'm' ? cm(ft) : inches(ft)) : length(ft, u)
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
  const kit = !!config.kit
  if (!kit && (config.levels || config.links || config.cables || config.ground.some(p => p.type === 'water' || p.type === 'stairs')))
    out.push("levels, links, cables, water and stairs need `kit: transitSide` (from '$lib/viewer/cutaway/transit')")
  for (const p of [...config.ground, ...g.tiers.flatMap(t => t.pieces.map(q => q.g))]) {
    unique('ground', p.id)
    if (p.width <= 0)
      out.push(`ground "${p.id}" has no width`)
    if (p.zEnd !== undefined && p.hump)
      out.push(`ground "${p.id}" has both zEnd and a hump: make them two pieces`)
    if ((p.hump || (p.zEnd !== undefined && !(kit && p.type !== 'deck'))) && ['planting', 'track', 'deck', 'grass'].includes(p.type))
      out.push(`ground "${p.id}" is ${p.type}, which can't slope: only paved pieces do${p.type === 'planting' || p.type === 'grass' ? ', or use a channel' : ''}`)
    const ls = p.layers ?? []
    ls.forEach(l => unique(`layer in "${p.id}"`, l.id))
    if (ls.some(l => l.depth <= 0))
      out.push(`a layer under "${p.id}" has no depth`)
    if (ls.length && (p.zEnd !== undefined || p.hump || p.rumble || p.type === 'deck' || p.type === 'track' || p.type === 'floor'))
      out.push(`ground "${p.id}" has layers, but only flat ground and channels can`)
    if (!ls.length && (p.liner || p.pipe || p.soaks))
      out.push(`ground "${p.id}" has a liner, a pipe or \`soaks\`, but no layers to put it in`)
    if (p.liner === 'all' && p.soaks)
      out.push(`water can't soak through the liner under "${p.id}": use liner 'sides', or drop \`soaks\``)
    if (p.pipe && ls.length) {
      const [up, deep] = [p.pipe.up ?? 0.15, ls.reduce((t, l) => t + l.depth, 0)]
      const x = p.pipe.x ?? p.width / 2
      if (up < 0 || up + p.pipe.size > deep || x - p.pipe.size / 2 < 0 || x + p.pipe.size / 2 > p.width)
        out.push(`the pipe under "${p.id}" doesn't fit in its layers (${trim(deep, 2)} ft deep)`)
    }
    if (p.channel) {
      if (p.type !== 'planting' && p.type !== 'grass')
        out.push(`ground "${p.id}" is ${p.type}: only planting or grass can be a channel`)
      if (p.channel.bottom > p.width - 0.2)
        out.push(`the channel in "${p.id}" has no room for its sides: a bottom of ${p.channel.bottom} ft in ${p.width} ft`)
    }
    if (p.hump && p.hump.shape === 'table' && 2 * (p.hump.ramp ?? 6) > p.width)
      out.push(`the ramps of "${p.id}" (${p.hump.ramp ?? 6} ft each) don't fit in its ${p.width} ft`)
    if (p.rumble && (p.rumble.from < 0 || p.rumble.to > p.width || p.rumble.to <= p.rumble.from))
      out.push(`the rumble strip on "${p.id}" runs from ${p.rumble.from} to ${p.rumble.to} ft, but the piece is ${p.width} ft wide`)
    if (p.rumble && (p.type !== 'road' || p.hump || p.zEnd !== undefined))
      out.push(`the rumble strip on "${p.id}" needs a flat road piece`)
    const strips = (p.warningDepth ?? 2) * (p.warning === 'both' ? 2 : 1)
    if (p.warning && p.warningDepth !== undefined && p.warningDepth > p.width)
      out.push(`the warning strip on "${p.id}" (${p.warningDepth} ft) is deeper than the piece`)
    else if (p.warning === 'both' && strips > p.width + 0.01)
      out.push(`the two warning strips on "${p.id}" run into each other`)
    if (p.drain && (p.type !== 'deck' || p.drain.size > p.z))
      out.push(p.type === 'deck' ? `the drain under "${p.id}" is taller than the deck is high` : `"${p.id}" has a drain, but only a deck can`)
  }
  const beds = bedsOf(g.pieces)
  g.pieces.forEach((p, i) => {
    if (!p.g.water)
      return
    // Water as deep as this would run over the lower side.
    const rim = p.g.channel ? p.g.channel.depth : Math.min(...[g.pieces[i - 1], g.pieces[i + 1]].map((q, k) => q ? heightAt(q.g, k ? 0 : q.g.width) - p.g.z : 9))
    if (p.g.water.depth <= 0 || p.g.water.depth > rim + 0.001)
      out.push(`the water on "${p.g.id}" (${formatHeight(p.g.water.depth, 'ft')} deep) runs over its edge, ${formatHeight(Math.max(0, rim), 'ft')} high`)
  })
  for (const v of config.volumes ?? []) {
    unique('volume', v.id)
    for (const id of v.of) {
      if (!beds.some(b => b.id === id))
        out.push(`volume "${v.id}" counts "${id}", which isn't a layer: write 'piece/layer'`)
    }
    if (!(v.along > 0))
      out.push(`volume "${v.id}" needs \`along\`: how far the soil runs along the street`)
  }
  g.pieces.forEach((p, i) => {
    for (const [side, n] of [['left', i - 1], ['right', i + 1]] as const) {
      const q = g.pieces[n]
      const shape = p.g.curb?.[side]
      if (!shape)
        continue
      const rise = q ? heightAt(p.g, side === 'left' ? 0 : p.g.width) - heightAt(q.g, side === 'left' ? q.g.width : 0) : 0
      if (rise < 0.02)
        out.push(`ground "${p.g.id}" has a ${shape} curb on its ${side}, but isn't higher than what is there`)
      else if (faceWidth(shape, rise) > p.g.width * 0.6)
        out.push(`the ${shape} curb on the ${side} of "${p.g.id}" takes most of its width`)
    }
  })
  for (const s of config.slopes ?? []) {
    unique('slope', s.id)
    const link = g.links.find(q => q.l.id === s.on)
    if (link) {
      if (link.l.kind !== 'ramp' && link.l.kind !== 'gangway')
        out.push(`slope "${s.id}" is on a ${link.l.kind}: only a ramp's or a gangway's slope is written`)
      continue
    }
    const p = config.ground.find(q => q.id === s.on)
    if (!p)
      out.push(`slope "${s.id}" is on "${s.on}", which isn't a ground piece`)
    else if (slopeOf(p) === undefined)
      out.push(`slope "${s.id}" is on "${s.on}", which has no even slope to measure`)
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
    const cable = config.cables?.find(c => c.id === on)
    if (cable) {
      if (cableAt(cable, x) === undefined)
        out.push(`${what} is at ${x} ft, past the end of cable "${on}"`)
      return
    }
    const vessel = g.things.find(t => t.t.id === on && DECK[t.t.type])
    if (vessel) {
      if (x < vessel.box.x0 || x > vessel.box.x1)
        out.push(`${what} is at ${x} ft, but "${on}" runs from ${vessel.box.x0} to ${vessel.box.x1}`)
      return
    }
    if (floor === undefined || g.tiers.some(t => t.l.id === id)) {
      const p = [...g.pieces, ...g.tiers.flatMap(t => t.pieces)].find(q => q.g.id === on)
      if (!p)
        out.push(`${what} stands on "${on}", which isn't a ground piece${g.buildings.some(b => b.s.id === id) ? `: name the floor, "${id}/floor"` : ''}`)
      else if (x < p.x0 - 0.01 || x > p.x1 + 0.01)
        out.push(`${what} is at ${x} ft, but "${on}" runs from ${p.x0} to ${p.x1}`)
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
    if (t.t.side && !isSideOn(t.t) && !isBarrier(t.t) && !(kit && ['train', 'screen-doors', 'barricade', 'covered-walkway'].includes(t.t.type)))
      out.push(`"${t.t.id}": only a car, a bus or a barrier can be seen from the side`)
    checkRoadside(t)
    if (isSideOn(t.t)) {
      const { wheel, clear } = SIDE_ON[t.t.type as 'car']
      const lean = Math.tan(-(t.tip ?? 0) * (Math.PI / 180))
      const top = (x: number) => {
        const p = g.pieces.find(q => x >= q.x0 && x < q.x1)
        return p ? heightAt(p.g, x - p.x0) : -9
      }
      for (const u of axles(t.t)) {
        // A step up closer than the tire is wide would be inside it.
        const at = t.x + u
        const under = top(at)
        if ([-0.8, 0.8].some(k => top(at + k * wheel) - under > 0.3))
          out.push(`a wheel of "${t.t.id}" is inside a curb at ${at.toFixed(1)} ft`)
        for (const s of g.things.filter(q => q.t.type === 'wheel-stop')) {
          const h = s.t.size ?? 0.5
          if (Math.abs(s.x - at) < 0.2 + Math.sqrt(Math.max(0, wheel ** 2 - (wheel - h) ** 2)) - 0.05)
            out.push(`a wheel of "${t.t.id}" (at ${at.toFixed(1)} ft) is on top of wheel stop "${s.t.id}"`)
        }
      }
      for (let x = Math.max(0, t.box.x0) + 0.05; x < Math.min(W, t.box.x1); x += 0.25) {
        if (top(x) > t.z + lean * (x - t.x) + clear - 0.02) {
          out.push(`the underside of "${t.t.id}" scrapes the ground at ${x.toFixed(1)} ft`)
          break
        }
      }
    }
    if (t.t.type !== 'tree' && !(t.t.type === 'train' && t.t.side) && t.x >= 0 && t.x <= W && (t.box.x0 < -0.3 || t.box.x1 > W + 0.3))
      out.push(`${t.t.type} "${t.t.id}" reaches past the drawing's edge (${t.box.x0.toFixed(1)} to ${t.box.x1.toFixed(1)} ft of ${W})`)
  }
  function checkRoadside({ t, x, z }: Placed) {
    const what = `${t.type} "${t.id}"`
    const under = (at: number) => g.pieces.find(q => at >= q.x0 && at < q.x1)
    const walked = (at: number) => ['walk', 'platform', 'floor'].includes(under(at)?.g.type ?? '')
    const [left, right] = [t.facing === 'left' ? -1 : 0, t.facing === 'left' ? 0 : 1]
    if (t.type === 'sign' && t.mount !== undefined && t.mount < 7 - 0.01 && walked(x))
      out.push(`the bottom of ${what} is ${formatHeight(t.mount, 'ft')} up, and people walk there: 7 ft at least`)
    if (t.type === 'signal') {
      const { arm, low, kind } = signalOf(t)
      const at = x + (left + right) * arm
      if (under(at)?.g.type === 'road' && low + z - (under(at)?.g.z ?? 0) < 15)
        out.push(`${what} hangs ${formatHeight(low, 'ft')} over the roadway: 15 ft at least`)
      else if (walked(at) && low < 7 && kind !== 'bikes')
        out.push(`${what} hangs under 7 ft over a walkway`)
    }
    if (t.type === 'street-light' && t.size && t.cone) {
      const at = x + (left + right) * armOf(t)
      if (t.cone[0] < 0 || t.cone[1] < 0)
        out.push(`the light of ${what} ends on the wrong side of its lamp`)
      else if (at - t.cone[0] < -0.01 || at + t.cone[1] > W + 0.01)
        out.push(`the light of ${what} runs past the drawing's edge`)
    }
    else if (t.cone) {
      out.push(`${what} has a cone of light, but only a street-light with a \`size\` can`)
    }
    if ((t.panel || (t.mount !== undefined && t.type !== 'signal' && t.type !== 'wire-mast')) && t.type !== 'sign')
      out.push(`${what} has a sign's \`panel\` or \`mount\``)
    if (t.type === 'barrier-end' && !t.end)
      out.push(`${what} doesn't say how it ends: \`end\``)
    if (t.type === 'fountain' && spoutsOf(t).length > 1 && spoutsOf(t)[0] > 3.001)
      out.push(`the low spout of ${what} is ${formatHeight(spoutsOf(t)[0], 'ft')} up: 36 in at most for someone in a wheelchair`)
    if (t.type === 'island-end') {
      const p = under(x)
      if (p && (Math.abs(p.x1 - p.x0 - lengthOf(t)) > 0.3 || Math.abs((p.x0 + p.x1) / 2 - x) > 0.2))
        out.push(`${what} is ${lengthOf(t)} ft wide in the middle of "${p.g.id}" (${p.g.width} ft): an island and its path are the same width`)
    }
    if (t.roots) {
      if (t.type !== 'tree')
        out.push(`${what} has roots, but isn't a tree`)
      for (const at of [x - t.roots.left, x, x + t.roots.right]) {
        const soil = beds.filter(b => at >= b.x0 - 0.01 && at <= b.x1 + 0.01)
        if (beds.length && !soil.some(b => b.l.what === 'soil' || b.l.what === 'soil-paved')) {
          out.push(`the roots of ${what} reach ${at.toFixed(1)} ft, where there is no soil layer`)
          break
        }
        if (at === x && soil.length && z - t.roots.depth < Math.min(...soil.filter(b => b.l.what.startsWith('soil')).map(b => b.bottom)) - 0.01)
          out.push(`the roots of ${what} go deeper than its soil`)
      }
    }
  }
  const vehicles = g.things.filter(t => isVehicle(t.t))
  vehicles.forEach((a, i) => {
    for (const b of vehicles.slice(i + 1)) {
      if (a.box.x0 < b.box.x1 && a.box.x1 > b.box.x0 && a.box.z0 < b.box.z1 && a.box.z1 > b.box.z0)
        out.push(`"${a.t.id}" and "${b.t.id}" overlap`)
    }
    for (const p of g.pieces) {
      const over = Math.min(a.box.x1, p.x1) - Math.max(a.box.x0, p.x0)
      if (!isSideOn(a.t) && p.g.z > a.z + 0.05 && over > 0.02 && !a.t.on.includes('/'))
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
  for (const q of g.links) {
    unique('link', q.l.id)
    if (q.l.kind === 'elevator') {
      if (q.stops.length < 2 || q.l.x === undefined)
        out.push(`elevator "${q.l.id}" needs \`x\` and two \`stops\` or more`)
      q.l.stops?.forEach(on => footing(`elevator "${q.l.id}"`, on, q.l.x ?? 0))
      continue
    }
    if (!q.l.from || !q.l.to)
      out.push(`${q.l.kind} "${q.l.id}" needs \`from\` and \`to\``)
    for (const e of [q.l.from, q.l.to])
      e && footing(`${q.l.kind} "${q.l.id}"`, e.on, e.x)
  }
  out.push(...config.kit?.check(g) ?? [])
  const d = config.detail
  if (d) {
    if (d.x < 0 || d.x > W)
      out.push('the detail is outside the drawing')
    if (d.radius > 2.5)
      out.push(`a detail with a radius of ${d.radius} ft is hardly magnified: 1 to 2 ft works best`)
    // In a cut of its own, the circle's middle counts there.
    const c = d.cut ?? d
    if (d.cut) {
      out.push(...checkCutaway({ kind: 'cutaway', ground: d.cut.ground }).map(m => `in the detail's own cut: ${m}`))
      const wide = d.cut.ground.reduce((t, p) => t + p.width, 0)
      if (c.x - d.radius < 0 || c.x + d.radius > wide)
        out.push(`the detail's own cut is ${wide} ft long, too short to fill its circle`)
    }
    for (const h of d.heights ?? []) {
      if ([h.from, h.to].some(z => Math.hypot(h.x - c.x, z - c.z) > d.radius))
        out.push(`the height "${h.label ?? h.x}" in the detail runs out of its circle: move the middle, or widen the radius`)
    }
    for (const s of d.spans ?? []) {
      if ([s.from, s.to].some(x => Math.hypot(x - c.x, s.z - c.z) > d.radius))
        out.push(`the length "${s.label ?? s.z}" in the detail runs out of its circle`)
    }
  }
  return out
}
