// What a junction compiles to: shapes in feet, art placed on them, named
// parts, and a few dimension lines. The component turns it into SVG.
import type { Ids } from '../art'
import { disc, poly, type P } from './geom'

/** Drawing order. A level of its own (an underpass, a bridge) is added on top of these. */
export const Z = {
  ground: 0,
  lot: 4,
  walk: 10,
  planting: 14,
  paving: 16,
  joint: 17,
  curb: 28,
  road: 30,
  strip: 32,
  track: 34,
  apron: 35,
  crossing: 36,
  table: 35.5,
  island: 40,
  islandEdge: 41,
  paint: 50,
  bars: 52,
  edge: 56,
  stencil: 60,
  thing: 64,
  mover: 68,
  tree: 72,
  sign: 76,
  cover: 84,
  move: 90,
} as const
export const LEVEL = 100

/** Second coat for the drawing styles that don't use color: planting, red, gravel and brick each get their own hatch. */
export type Coat = 'grass' | 'red' | 'gravel' | 'brick'
  /** Site plans only (site/): a building's roof, and open paved public space. */
  | 'roof' | 'plaza'

export interface Shape {
  z: number
  cls: string
  d: string
  /** Stroke width in feet, or in screen pixels. */
  ft?: number
  px?: number
  dash?: number[]
  coat?: Coat
  style?: string
}

export interface Placed {
  z: number
  at: P
  turn: number
  /** Same key, same drawing: drawn once and reused. */
  key: string
  art: (ids: Ids, px: number) => string
  /** Keeps its size on screen: never under this many px per ft. */
  min?: number
}

export interface Fact {
  /** What it measures, in words: 'width', 'distance from the corner'. */
  name: string
  ft?: number
  text?: string
  /** Shown after the label when dimensions are on. */
  show?: boolean
}

export interface Part {
  id: string
  label: string
  /** The plural, when several share one label. */
  many?: string
  facts: Fact[]
  at: P
  /** Other spots its label may point at instead. */
  or?: P[]
  /** For the change highlight; a ring round `at` without one. */
  outline?: string
  /** 1 is kept longest where space is short; 0 is never written in the drawing (it only counts for "What changed"). */
  rank: number
}

/** `label` is written before the length, and `inches` writes it in inches (site plans). */
export interface Dim { a: P, b: P, ft: number, rank: number, label?: string, inches?: boolean, /** Written past `b` if there is room: a corner's radius. */ past?: boolean }
export interface Trip { id: string, n: number, label: string, line: P[] }

export interface Scene {
  shapes: Shape[]
  placed: Placed[]
  parts: Part[]
  dims: Dim[]
  trips: Trip[]
  /** Streets and paths: labels look for a place outside these. */
  busy: P[][]
  /** Never under a label: opposite corners of a box. */
  keep: [P, P][]
  /** Names written along the legs at the edge of the drawing. */
  names: { text: string, at: P, u: P }[]
  /** Text written on a break across a road. */
  breaks: { text: string, at: P }[]
}

const area = (p: P[]) => p.reduce((t, a, i) => {
  const b = p[(i + 1) % p.length]
  return t + a[0] * b[1] - b[0] * a[1]
}, 0)

export class Draw {
  scene: Scene = { shapes: [], placed: [], parts: [], dims: [], trips: [], busy: [], keep: [], names: [], breaks: [] }
  constructor(public lift = 0, public prefix = '') {}

  shape(s: Shape) {
    if (s.d)
      this.scene.shapes.push({ ...s, z: s.z + this.lift })
  }

  /** A filled shape. Always wound the same way, so shapes that share a path never cancel out. */
  fill(z: number, cls: string, pts: P[], coat?: Coat) {
    if (pts.length > 2)
      this.shape({ z, cls, d: poly(area(pts) < 0 ? [...pts].reverse() : pts), coat })
  }

  disc(z: number, cls: string, c: P, r: number, coat?: Coat) {
    if (r > 0)
      this.shape({ z, cls, d: disc(c, r), coat })
  }

  /** A line `px` screen pixels wide. */
  line(z: number, cls: string, pts: P[], px: number, dash?: number[], closed = false, style?: string) {
    if (pts.length > 1)
      this.shape({ z, cls, d: poly(pts, closed), px, dash, style })
  }

  /** A band `ft` feet wide along a line. */
  band(z: number, cls: string, pts: P[], ft: number, dash?: number[], coat?: Coat, style?: string) {
    if (pts.length > 1)
      this.shape({ z, cls, d: poly(pts, false), ft, dash, coat, style })
  }

  put(z: number, at: P, turn: number, key: string, art: (ids: Ids, px: number) => string, min?: number) {
    this.scene.placed.push({ z: z + this.lift, at, turn, key, art, min })
  }

  part(p: Part) {
    this.scene.parts.push({ ...p, id: this.prefix + p.id })
  }

  take(s: Scene) {
    for (const k of Object.keys(s) as (keyof Scene)[])
      (this.scene[k] as unknown[]).push(...(s[k] as unknown[]))
  }
}
