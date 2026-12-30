// Railroad tracks crossing a street, from above, for the Top down view: the
// street runs left to right, the tracks up and down the page. Pixels, since
// the strips it crosses are already laid out; signs, gates and paint are
// sized in feet at `scale`. Distances are ordinary drawing values: stop
// lines 20 ft and warning strips 12 ft from the nearest rail.

import type { CrossStreet, Direction } from '../types'
import { facing, place, r2 } from './core'
import { vehicleTop } from './vehicles'

/** Rail to track center: standard gauge is 4 ft 8.5 in. */
const RAIL = 2.35
/** From the nearest rail: detectable warnings (their near edge), gates, stop lines. */
const WARNING_AT = 12
const GATE_AT = 15
const STOP_AT = 20
/** The smooth panel each side of a track's center. */
const PANEL = 5
/** Length of the X-and-two-R's marking, end line to end line. */
export const RXR_LENGTH = 26

/** A strip the tracks cross. `bed` is anything nobody travels on: the ballast and ties show there. */
export interface RailBand { kind: 'lane' | 'road' | 'bike' | 'walk' | 'bed', direction: Direction, top: number, bottom: number }

export interface RailCrossingInput {
  cs: CrossStreet
  /** Middle of the crossing, ft along the street, and the street's drawn length. */
  at: number
  length: number
  /** Where the strip labels end, ft: the pavement marking stays clear of them. */
  labelEnd: number
  X: (ft: number) => number
  scale: number
  bands: RailBand[]
  /** Overlay fills that stand in for the gravel's hue in Drafting ink and Two-ink print. */
  stipple: string
  dots: string
}

const box = (cls: string, x: number, y: number, w: number, h: number, extra = '') => `<rect class="${cls}" x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(0, w))}" height="${r2(Math.max(0, h))}"${extra}/>`

/** Track centers, ft along the street. */
export const trackCenters = (cs: CrossStreet, at: number): number[] => {
  const n = cs.tracks ?? 1
  const gap = cs.spacing ?? 14
  return Array.from({ length: n }, (_, i) => at + (i - (n - 1) / 2) * gap)
}

/** The railroad pavement marking (MUTCD): an X with an R each side, between two bars. Drawn for travel up the page. */
export function railMarking(towardReader: boolean, lane: number): string {
  const st = 'fill:none;stroke:var(--pvx-p-white);stroke-linejoin:round'
  const r = (x: number) => `<path transform="translate(${x} 0)" d="M-0.8 2.4 V-2.4 H0 A1.15 1.15 0 0 1 0 0.1 H-0.8 M0 0.1 L0.9 2.4" style="${st};stroke-width:0.5"/>`
  const half = Math.min(lane / 2 - 0.6, 5)
  const bar = (y: number) => `<path d="M${r2(-half)} ${y} H${r2(half)}" style="${st};stroke-width:1.4"/>`
  return facing(!towardReader, `<path d="M-3.6 -9 L3.6 9 M3.6 -9 L-3.6 9" style="${st};stroke-width:1.1"/>${r(-3.3)}${r(3.3)}${bar(-12)}${bar(12)}`)
}

/** Bare track (ballast, ties, rails) between two heights on the page. */
export function bareTrack(o: Pick<RailCrossingInput, 'cs' | 'at' | 'X' | 'scale' | 'stipple' | 'dots'>, top: number, bottom: number): string {
  const { X, scale: S } = o
  const tracks = trackCenters(o.cs, o.at)
  const [x0, x1] = [X(tracks[0] - 6), X(tracks.at(-1)! + 6)]
  let s = box('sf-gravel', x0, top, x1 - x0, bottom - top)
  s += box('only-ink', x0, top, x1 - x0, bottom - top, ` style="fill:${o.stipple}"`) + box('only-print', x0, top, x1 - x0, bottom - top, ` style="fill:${o.dots}"`)
  for (const t of tracks)
    s += `<path class="mk-tie" d="M${r2(X(t))} ${r2(top)} V${r2(bottom)}" stroke-width="${r2(8.4 * S)}" stroke-dasharray="${r2(0.8 * S)} ${r2(1.4 * S)}"/>`
  return s
}

export function rails(o: Pick<RailCrossingInput, 'cs' | 'at' | 'X' | 'scale'>, top: number, bottom: number): string {
  return trackCenters(o.cs, o.at).flatMap(t => [-RAIL, RAIL].map(d => `<path class="mk-rail" stroke-width="${r2(Math.max(1.2, 0.25 * o.scale))}" d="M${r2(o.X(t + d))} ${r2(top)} V${r2(bottom)}"/>`)).join('')
}

/** A gate arm from its post to `to`, striped; raised ones are only a dashed line showing where they come down. */
function gate(x: number, from: number, to: number, S: number, down: boolean): string {
  const y = Math.min(from, to)
  const w = Math.max(0.7 * S, 2)
  if (!down)
    return `<path class="pvx-gate-up" d="M${r2(x)} ${r2(from)} V${r2(to)}"/>`
  return box('pvx-gate', x - w / 2, y, w, Math.abs(to - from)) + `<path class="pvx-gate-stripe" stroke-width="${r2(w)}" stroke-dasharray="${r2(1.6 * S)} ${r2(1.6 * S)}" d="M${r2(x)} ${r2(from)} V${r2(to)}"/>`
}

/** `ground` goes under everything on the street; `over` (posts, gates, vehicles) on top of it. */
export function railCrossing(o: RailCrossingInput, id: string): { ground: string, over: string } {
  const { cs, X, scale: S, bands } = o
  const tracks = trackCenters(cs, o.at)
  const top = bands[0].top
  const bottom = bands.at(-1)!.bottom
  const gates = cs.gates ?? 'drivers'
  const nearest = { left: tracks[0] - RAIL, right: tracks.at(-1)! + RAIL }
  let s = ''

  // Ballast where nobody travels; smooth panels wherever people walk, bike or drive.
  for (const b of bands.filter(b => b.kind === 'bed'))
    s += bareTrack(o, b.top, b.bottom)
  const runs: [number, number][] = []
  for (const b of bands.filter(b => b.kind !== 'bed')) {
    const last = runs.at(-1)
    if (last && Math.abs(last[1] - b.top) < 0.1)
      last[1] = b.bottom
    else
      runs.push([b.top, b.bottom])
  }
  for (const [a, b] of runs) {
    for (const t of tracks) {
      s += box('s-sidewalk', X(t - PANEL), a, 2 * PANEL * S, b - a) + box('edge', X(t - PANEL), a, 2 * PANEL * S, b - a)
      for (let y = a + 8 * S; y < b - 2 * S; y += 8 * S)
        s += `<path class="s-joint" d="M${r2(X(t - PANEL))} ${r2(y)} H${r2(X(t + PANEL))}"/>`
    }
  }
  s += rails(o, top, bottom)

  // Each way in: warnings for people walking, stop lines, the marking, posts and gates.
  const mid = (top + bottom) / 2
  let over = ''
  for (const side of ['left', 'right'] as const) {
    const out = side === 'left' ? -1 : 1
    const spot = (ft: number) => X(nearest[side] + out * ft)
    const going: Direction = side === 'left' ? 'outbound' : 'inbound'
    /** The part of a strip used by people going this way; those heading right keep to the lower half. */
    const mine = (b: RailBand): [number, number] | undefined => b.direction === going ? [b.top, b.bottom] : b.direction === 'both' ? (going === 'outbound' ? [(b.top + b.bottom) / 2, b.bottom] : [b.top, (b.top + b.bottom) / 2]) : undefined

    for (const b of bands.filter(b => b.kind === 'walk')) {
      const x = spot(WARNING_AT)
      s += box('s-dw', out < 0 ? x - 2 * S : x, b.top, 2 * S, b.bottom - b.top)
      if (gates === 'everyone') {
        const [from, to] = (b.top + b.bottom) / 2 < mid ? [b.top + 0.5 * S, b.bottom - 0.5 * S] : [b.bottom - 0.5 * S, b.top + 0.5 * S]
        over += gate(spot(GATE_AT + 1), from, to, S, !!cs.train) + post(spot(GATE_AT + 1), from, S)
      }
    }
    const lanes = bands.filter(b => b.kind === 'lane').flatMap(b => mine(b) ? [mine(b)!] : [])
    const bikes = bands.filter(b => b.kind === 'bike').flatMap(b => mine(b) ? [mine(b)!] : [])
    for (const [a, b] of [...lanes, ...bikes])
      s += box('mk-fill-white', spot(STOP_AT) - S, a + 0.4 * S, 2 * S, b - a - 0.8 * S)
    if (!lanes.length)
      continue
    // The marking goes 100 ft before the stop line, or as far as the drawing allows.
    const room = (side === 'left' ? nearest.left - o.labelEnd : o.length - nearest.right) - STOP_AT - RXR_LENGTH / 2 - 2
    const marked = room > RXR_LENGTH / 2 + 2
    if (marked) {
      const x = nearest[side] + out * (STOP_AT + Math.min(room, 100))
      for (const [a, b] of lanes)
        s += `<g transform="translate(${r2(X(x))} ${r2((a + b) / 2)}) rotate(90) scale(${r2(S)})">${railMarking(going === 'inbound', (b - a) / S)}</g>`
    }
    // The post stands past the curb on the drivers' right, and the arm covers any bike lane on the way.
    const [la, lb] = [Math.min(...lanes.map(l => l[0])), Math.max(...lanes.map(l => l[1]))]
    const middle = (la + lb) / 2
    const down = Math.abs(middle - mid) < 0.5 ? going === 'outbound' : middle > mid
    const beyond = down ? bands.find(b => b.top >= lb - 0.1 && (b.kind === 'bed' || b.kind === 'walk')) : bands.findLast(b => b.bottom <= la + 0.1 && (b.kind === 'bed' || b.kind === 'walk'))
    const inset = beyond ? Math.min((beyond.bottom - beyond.top) / 2, (beyond.kind === 'bed' ? 2.5 : 1) * S) : 0
    const y = beyond ? (down ? beyond.top + inset : beyond.bottom - inset) : down ? lb : la
    const x = spot(GATE_AT)
    if (gates !== 'none')
      over += gate(x, y, down ? la + 0.8 * S : lb - 0.8 * S, S, !!cs.train)
    if (gates !== 'none') {
      for (const [a, b] of bikes) {
        const end = down ? b - 0.4 * S : a + 0.4 * S
        // A bike lane behind the post gets a short arm of its own, off the back of the same post.
        if (down ? a >= y - 0.1 : b <= y + 0.1) {
          over += gate(x, y, end, S, !!cs.train)
        }
        // One on the far side of the road (a two-way lane) gets its own post, at its outer edge.
        else if (down ? b <= la + 0.1 : a >= lb - 0.1) {
          const [from, to] = down ? [a, b - 0.4 * S] : [b, a + 0.4 * S]
          over += gate(x, from, to, S, !!cs.train) + post(x, from, S)
        }
      }
    }
    over += lights(x, y, S)
    if (cs.train && (!marked || room > 23 + RXR_LENGTH / 2)) {
      for (const [a, b] of lanes)
        over += `<g transform="translate(${r2(spot(STOP_AT + 13))} ${r2((a + b) / 2)}) rotate(90) scale(${r2(S)})">${vehicleTop('sedan', side === 'left' ? 3 : 8, going === 'inbound')}</g>`
    }
  }
  // The train on the first track, longer than most streets are wide: cut at the property lines like everything else.
  if (cs.train)
    over += `<clipPath id="${id}"><rect x="${r2(X(tracks[0] - 7))}" y="${r2(top)}" width="${r2(14 * S)}" height="${r2(bottom - top)}"/></clipPath><g clip-path="url(#${id})">${place(X(tracks[0]), mid + 0.12 * (bottom - top), S, vehicleTop('train', 1, true))}</g>`
  return { ground: s, over }
}

const post = (x: number, y: number, S: number) => `<circle class="g-solid" cx="${r2(x)}" cy="${r2(y)}" r="${r2(Math.max(1.8, 0.6 * S))}"/>`

/** A post with two red flashing lights either side of it. */
function lights(x: number, y: number, S: number): string {
  const d = Math.max(1.7 * S, 4)
  const lamp = (cy: number) => `<circle class="pvx-lamp" cx="${r2(x)}" cy="${r2(cy)}" r="${r2(Math.max(0.75 * S, 2.2))}"/>`
  return `<path class="g-line" d="M${r2(x)} ${r2(y - d)} V${r2(y + d)}"/>${lamp(y - d)}${lamp(y + d)}${post(x, y, S)}`
}
