// The arithmetic behind a side view, in feet: how high the path goes, how
// long its ramps are, and where everything sits along it. Pure, no pixels.
// x runs along the path with 0 at the middle of what's crossed; heights are
// measured from the original ground, up positive.

import type { Segment } from '../types'
import type { ProfileConfig } from './types'

/** Slope of a raised road's banks, and of a cutting's sides, ft along for each ft up. */
const BANK = 2
const CUTTING = 1.5
/** Rise between landings, and a landing's length, on ramps steeper than 5%. */
const LANDING_RISE = 2.5
const LANDING_LENGTH = 5
/** Level path kept past each edge of what's crossed. */
const APRON = 4

export interface Point { x: number, z: number }

export interface ProfileGeometry {
  config: ProfileConfig
  under: boolean
  crosses: 'road' | 'rail' | 'water'
  segments: Segment[]
  /** Width of the road, trackbed or water. */
  width: number
  /** Surface of what's crossed. */
  level: number
  depth: number
  /** The path's height at the crossing. */
  pathZ: number
  /** Clear height as built: at least what was asked for. */
  headroom: number
  grade: number
  /** Half the level stretch at the crossing (the tunnel and its aprons, or the bridge's span). */
  half: number
  /** Length of one ramp along the path, landings included; 0 when the path stays level. */
  ramp: number
  landings: number
  /** Total height a person climbs going from one end to the other. */
  climb: number
  sides: 'wall' | 'slope'
  /** The path's line from the foot of the left ramp to the foot of the right one. */
  line: Point[]
}

const round1 = (n: number) => Math.round(n * 10) / 10

/** Tracks as street strips, so they are drawn like any other transit track. */
function trackStrips(tracks: number, spacing: number): Segment[] {
  const edge: Segment = { id: 'bed-l', type: 'verge', surface: 'gravel', width: 4 }
  return [edge, ...Array.from({ length: tracks }, (_, i): Segment => ({ id: `track-${i + 1}`, type: 'transit-lane', variant: 'rail', surface: 'gravel', vehicle: 'train', width: spacing, direction: i < tracks / 2 ? 'inbound' : 'outbound' })), { ...edge, id: 'bed-r' }]
}

export function measureProfile(config: ProfileConfig): ProfileGeometry {
  const under = config.path === 'under'
  const crosses = config.crosses ?? 'road'
  const segments = crosses === 'water' ? [] : config.segments?.length ? config.segments : crosses === 'rail' ? trackStrips(config.tracks ?? 1, config.spacing ?? 14) : []
  const width = segments.length ? segments.reduce((a, s) => a + s.width, 0) : config.width ?? 40
  const level = config.level ?? (crosses === 'water' ? -6 : 0)
  const depth = config.depth ?? (under ? 2.5 : 2)
  const want = config.headroom ?? (under ? 10 : crosses === 'rail' ? 23.5 : crosses === 'water' ? 8 : 17.5)
  // Where the clearance doesn't call for a change, the path stays at ground level.
  const pathZ = round1(under ? Math.min(0, level - depth - want) : Math.max(0, level + want + depth))
  const headroom = round1(under ? level - depth - pathZ : pathZ - depth - level)
  const sides = config.sides ?? (under ? 'wall' : 'slope')
  const run = !under && level < 0 && sides === 'slope' ? -level * CUTTING : 0
  const half = width / 2 + run + APRON
  const grade = config.grade ?? 5
  const climb = Math.abs(pathZ)
  const landings = grade > 5.01 ? Math.max(0, Math.ceil(climb / LANDING_RISE - 0.001) - 1) : 0
  const ramp = climb < 0.05 ? 0 : climb / (grade / 100) + landings * LANDING_LENGTH

  // One ramp from its foot (at the ground) to the crossing, landings and all.
  const up: Point[] = [{ x: 0, z: 0 }]
  const sign = Math.sign(pathZ)
  for (let i = 0; i <= landings && ramp; i++) {
    const last = up.at(-1)!
    const rise = Math.min(LANDING_RISE, climb - Math.abs(last.z))
    const step = landings ? rise : climb
    up.push({ x: last.x + step / (grade / 100), z: last.z + sign * step })
    if (i < landings)
      up.push({ x: up.at(-1)!.x + LANDING_LENGTH, z: up.at(-1)!.z })
  }
  const left = up.map(p => ({ x: p.x - half - ramp, z: p.z }))
  const right = up.map(p => ({ x: half + ramp - p.x, z: p.z })).reverse()
  const line = ramp ? [...left, ...right] : [{ x: -half, z: 0 }, { x: half, z: 0 }]
  return { config, under, crosses, segments, width, level, depth, pathZ, headroom, grade, half, ramp, landings, climb, sides, line }
}

/** The path's height at x. */
export function pathAt(g: ProfileGeometry, x: number): number {
  const p = g.line
  if (x <= p[0].x || x >= p.at(-1)!.x)
    return 0
  const i = p.findIndex(q => q.x >= x)
  const [a, b] = [p[i - 1], p[i]]
  return b.x - a.x < 1e-6 ? b.z : a.z + ((b.z - a.z) * (x - a.x)) / (b.x - a.x)
}

/**
 * The ground's height at x, seen past the path: the original ground, a
 * raised road's banks beside an underpass, or a cutting under a bridge.
 */
export function groundAt(g: ProfileGeometry, x: number): number {
  const past = Math.max(0, Math.abs(x) - g.width / 2 - (g.under ? 2 : 0))
  if (past === 0)
    return g.level
  if (g.level > 0)
    return Math.max(0, g.level - past / BANK)
  if (g.level < 0 && g.sides === 'slope' && !g.under)
    return Math.min(0, g.level + past / CUTTING)
  return 0
}

/** What the crossed thing is called. */
export const crossedName = (g: ProfileGeometry): string => g.config.label ?? { road: 'Road', rail: 'Railroad', water: 'Water' }[g.crosses]
