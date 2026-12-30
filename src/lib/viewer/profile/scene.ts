// Draws a side view from its layout, as markup: ground, water, walls, the
// bridge, and everyone on it. One markup for all three drawing styles and
// for Simplified view, like the cross-section (see art/scene.ts): what is
// cut through is solid (soil, slabs), what is seen beyond it is paler.

import type { CyclistVariant, Ids, PedestrianVariant, SceneColumn } from '../art'
import { artScale, CROSSING_POOL, cyclist, cyclistSide, fillOf, groundCut, isRaisedSegment, isVehicle, laneVehicle, layoutMix, patternDefs, pedestrian, PEDESTRIAN_POOL, PEDESTRIAN_WIDTH, pedestrianSide, place, plainCyclist, plainCyclistSide, plainItem, plainPedestrian, plainPedestrianSide, plainVehicle, r2, rect, riderOf, rng, seedOf, sky, streetItem, tree, vehicle } from '../art'
import { isGrassed, isRail, levelOf, surfaceOf } from '../geometry'
import type { Segment, StripUser } from '../types'
import { groundAt, pathAt } from './compile'
import type { ProfileGeometry } from './compile'
import { treeHeight, treeSpots } from './layout'
import type { Piece, ProfileLayout } from './layout'

/** Who's on the path if the data doesn't say. */
const DEFAULT_MIX: StripUser[] = ['walker', 'cyclist', 'wheelchair', 'child-cyclist', 'walker-dress', 'cargo-bike', 'cane', 'cyclist']
/** Room each needs along the path, ft, front to back. */
const LENGTH: Partial<Record<StripUser, number>> = { 'cyclist': 6, 'child-cyclist': 4.5, 'cargo-bike': 9, 'wheelchair': 3 }
/** A bridge ramp is solid fill up to this height, and stands on piers above it. */
const FILL_HEIGHT = 6

const isOpen = (s: Segment) => s.variant === 'open'

export interface ProfileScene { scene: string, objects: string, plain: string, front: string }

export function drawProfile(ids: Ids, g: ProfileGeometry, L: ProfileLayout): ProfileScene {
  const { S, X, Y, w, cutBottom } = L
  artScale(ids, S, S)
  const edge = g.width / 2
  let s = sky(ids, { w, left: 0, right: w, road: Y(Math.min(0, g.level)), curbH: 0, cutBottom, S, gs: S }, seedOf('sky', g.width, g.pathZ))

  // Every line that can bend somewhere: shapes are cut at these and at each piece's ends.
  const toe = edge + (g.under ? 2 : 0) + Math.abs(g.level) * (g.level > 0 ? 2 : 1.5)
  const bends = [...g.line.map(p => p.x), -toe, -edge - 2, -edge - 0.01, -edge, edge, edge + 0.01, edge + 2, toe, -g.half, g.half]
  const px = (p: Piece, x: number) => p.px0 + (x - p.x0) * S
  /** Sampled spots from a to b inside a piece, bends included. */
  const spots = (p: Piece, a = p.x0, b = p.x1): number[] => {
    const [lo, hi] = [Math.max(p.x0, a), Math.min(p.x1, b)]
    return hi <= lo ? [] : [...new Set([lo, ...bends.filter(x => x > lo && x < hi), hi])].sort((m, n) => m - n)
  }
  const lineOf = (p: Piece, xs: number[], z: (x: number) => number) => xs.map((x, i) => `${i ? 'L' : 'M'}${r2(px(p, x))} ${r2(Y(z(x)))}`).join(' ')
  /** The area between two heights, over each piece from a to b. */
  const area = (top: (x: number) => number, bottom: ((x: number) => number) | number, a?: number, b?: number): string => L.pieces.map((p) => {
    const xs = spots(p, a, b)
    if (!xs.length)
      return ''
    const low = typeof bottom === 'number' ? `L${r2(px(p, xs.at(-1)!))} ${r2(bottom)} L${r2(px(p, xs[0]))} ${r2(bottom)}` : [...xs].reverse().map(x => `L${r2(px(p, x))} ${r2(Y(bottom(x)))}`).join(' ')
    return `${lineOf(p, xs, top)} ${low} Z`
  }).join(' ').trim()
  const fill = (d: string, paint: string, cls = '') => d ? `<path d="${d}" style="fill:${paint.startsWith('url') ? paint : `var(--pvx-${paint})`}"${cls ? ` class="${cls}"` : ''}/>` : ''
  const stroke = (d: string, paint: string, width: number, cls = '') => d ? `<path d="${d}" style="fill:none;stroke:var(--pvx-${paint});stroke-width:${r2(width)};stroke-linejoin:round"${cls ? ` class="${cls}"` : ''}/>` : ''
  const path = (x: number) => pathAt(g, x)
  const ground = (x: number) => groundAt(g, x)
  /** Grass seen beyond the cut: a bank, not a strip. */
  const bank = (d: string) => fill(d, 'pf-bank') + fill(d, fillOf(ids, 'stipple'), 'only-ink') + fill(d, fillOf(ids, 'ht-t1'), 'only-print') + stroke(d, 'ink-soft', 0.8, 'only-ink')

  const slab = Math.max(0.4 * S, 2.5)
  const base = Math.max(0.5 * S, 3)
  let front = ''

  if (g.under) {
    // The raised road's banks, seen past the path.
    if (g.level > 0)
      s += bank(area(ground, () => 0, -toe, toe))
    // The cutting's side, from the path up to the original ground.
    const reach = g.half + g.ramp
    if (g.pathZ < 0) {
      const d = area(() => 0, path, -reach, reach)
      if (g.sides === 'slope') {
        s += bank(d)
      }
      else {
        s += fill(d, 'pf-wall', 'o')
        let joints = ''
        for (const p of L.pieces) {
          for (let x = Math.ceil(Math.max(p.x0, -reach) / 8) * 8; x < Math.min(p.x1, reach); x += 8) {
            if (path(x) < -0.4)
              joints += `M${r2(px(p, x))} ${r2(Y(0))} V${r2(Y(path(x)))}`
          }
        }
        s += stroke(joints, 'pf-joint', 1)
        // Coping along the top of the wall.
        s += stroke(L.pieces.map(p => lineOf(p, spots(p, -reach, reach), () => 0.12)).join(' '), 'curb', Math.max(0.3 * S, 1.5), 'no-ink')
      }
      s += railing(ids, L, x => Math.max(0, ground(x)), x => path(x) < -2.5 && Math.abs(x) > edge + 1.4, 3.5)
    }
    s += tunnel()
  }
  else if (g.crosses === 'water') {
    // The far bank below the ground, the water, and its bed.
    s += fill(area(() => g.level, () => g.level - 4.5, -edge, edge), 'pf-water') + fill(area(() => g.level, () => g.level - 4.5, -edge, edge), fillOf(ids, 'ht-t2'), 'only-print')
    let ripples = ''
    for (let i = 0; i < Math.floor(g.width / 7); i++) {
      const x = -edge + 3 + i * 7
      ripples += `M${r2(X(x))} ${r2(Y(g.level - 0.7 - (i % 3) * 1.1))} q${r2(0.6 * S)} ${r2(-0.35 * S)} ${r2(1.2 * S)} 0 t${r2(1.2 * S)} 0`
    }
    s += stroke(ripples, 'pf-ripple', 1) + stroke(`M${r2(X(-edge))} ${r2(Y(g.level))} H${r2(X(edge))}`, 'pf-ripple', 1.5)
  }

  // ---- The cut ground.
  if (g.under) {
    s += fill(area(path, cutBottom), 'soil')
    s += fill(area(x => path(x) - (slab + base) / S, x => path(x) - slab / S), 'gravel')
    s += paving(-1e6, 1e6)
  }
  else {
    const bed = (x: number) => g.crosses === 'water' && Math.abs(x) < edge ? g.level - 4.5 + Math.max(0, (Math.abs(x) - edge + 5) / 5) * 4.5 : ground(x)
    if (g.crosses === 'water') {
      bends.push(-edge + 5, edge - 5)
      s += fill(area(bed, cutBottom), 'soil')
    }
    else {
      s += fill(area(ground, cutBottom, -1e6, -edge), 'soil') + fill(area(ground, cutBottom, edge, 1e6), 'soil')
      s += roadBed()
    }
    // Grass on the original ground and the cutting's sides, up to where the path takes over.
    const lip = g.level < 0 && g.sides === 'wall' ? 0.01 : 0
    for (const [a, b] of [[-1e6, -edge - lip], [edge + lip, 1e6]] as const)
      s += stroke(L.pieces.map(p => lineOf(p, spots(p, Math.max(a, -g.half - g.ramp), Math.min(b, g.half + g.ramp)), x => ground(x) - 0.1)).join(' '), 'turf', Math.max(0.3 * S, 2))
    if (g.level < 0 && g.sides === 'wall') {
      // Retaining walls down each side of the cutting.
      for (const side of [-1, 1])
        s += rect(X(side * (edge + 0.75)) - 0.75 * S, Y(0.3), 1.5 * S, Math.min(Y(g.level - 2), cutBottom) - Y(0.3), 'curb', 'class="o"')
    }
    s += bridge()
    s += paving(-1e6, 1e6)
  }
  s += stroke(L.pieces.map(p => lineOf(p, spots(p), path)).join(' '), 'cut-line', 1)

  // Fade into the page at the bottom (rows of halftone in print), as under the cross-section.
  const fade = ids.next('fade')
  const fh = 14
  s += `<defs><linearGradient id="${fade}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--pvx-paper);stop-opacity:0"/><stop offset="1" style="stop-color:var(--pvx-paper);stop-opacity:1"/></linearGradient></defs>`
  s += rect(0, cutBottom - fh, w, fh + 1, `url(#${fade})`, 'class="no-print"')
  s += `<g class="only-print">${rect(0, cutBottom - 12, w, 13, 'paper')}${(['ht-c3', 'ht-c2', 'ht-c1'] as const).map((p, k) => rect(0, cutBottom - 12 + k * 4, w, 4, fillOf(ids, p))).join('')}</g>`

  // ---- Trees, people and vehicles: illustrated, and as plain symbols.
  let objects = ''
  let plain = ''
  const put = (x: number, y: number, art: string, simple: string) => {
    objects += place(x, y, S, art)
    plain += place(x, y, S, simple)
  }
  const clips = L.pieces.map((p) => {
    const id = ids.next('pc')
    s += `<defs><clipPath id="${id}"><rect x="${r2(p.px0)}" y="0" width="${r2(p.px1 - p.px0)}" height="${r2(L.H)}"/></clipPath></defs>`
    return id
  })
  for (const x of treeSpots(g, L)) {
    const clip = `url(#${clips[L.pieces.findIndex(p => x >= p.x0 && x <= p.x1)]})`
    objects += `<g clip-path="${clip}">${place(X(x), Y(0), S, tree(ids, treeHeight, seedOf('tree', x > 0 ? 'r' : 'l')))}</g>`
    plain += `<g clip-path="${clip}">${place(X(x), Y(0), S, plainItem('tree', 1))}</g>`
  }
  onRoad()
  onPath()
  // The bridge or the tunnel's roof stands in front of nothing that moves, so
  // only the break marks go on top.
  for (const gap of L.gaps) {
    const z = Y(0)
    const [a, b] = [gap.x0, gap.x1]
    const k = Math.min(5, (b - a) * 0.3)
    const zig = (x: number) => `${r2(x)} ${r2(z - 12)} L${r2(x + k)} ${r2(z - 5)} L${r2(x - k)} ${r2(z + 5)} L${r2(x)} ${r2(z + 12)}`
    front += `<path d="M${r2(a)} ${r2(gap.top)} L${zig(a)} L${r2(a)} ${r2(cutBottom + 1)} L${r2(b)} ${r2(cutBottom + 1)} L${r2(b)} ${r2(z + 12)} L${r2(b - k)} ${r2(z + 5)} L${r2(b + k)} ${r2(z - 5)} L${r2(b)} ${r2(z - 12)} L${r2(b)} ${r2(gap.top)} Z" style="fill:var(--pvx-paper)"/>`
    front += `<path class="pf-break" d="M${r2(a)} ${r2(gap.top)} L${zig(a)} L${r2(a)} ${r2(cutBottom)} M${r2(b)} ${r2(gap.top)} L${zig(b)} L${r2(b)} ${r2(cutBottom)}"/>`
    const shape = g.config.ramps ?? 'straight'
    if (shape !== 'straight')
      front += planSymbol(shape, (a + b) / 2, gap.top - 15)
  }
  return { scene: s + patternDefs(ids), objects, plain, front }

  // ---------------------------------------------------------------------

  /** The path's surface: an asphalt slab following its line. */
  function paving(a: number, b: number): string {
    return fill(area(path, x => path(x) - slab / S, a, b), 'asphalt')
      + stroke(L.pieces.map(p => lineOf(p, spots(p, a, b), x => path(x) - slab / S)).join(' '), 'paper', 0.8, 'only-ink')
  }

  /** The strips laid out in pixels. */
  function columns(): SceneColumn[] {
    let x = -edge
    return g.segments.filter(q => q.width > 0.05).map((q) => {
      const x0 = X(x)
      x += q.width
      return { s: q, x0, x1: X(x) }
    })
  }

  /** The tunnel under a road or track: its back wall and lights, then the bridge cut across. */
  function tunnel(): string {
    const top = g.level - g.depth
    let out = ''
    const cols = columns()
    const parapet = 1.25 * S
    // Runs of bridge between any openings that let in daylight.
    const runs: [number, number][] = []
    for (const c of cols) {
      if (isOpen(c.s))
        continue
      const last = runs.at(-1)
      if (last && Math.abs(last[1] - c.x0) < 0.5)
        last[1] = c.x1
      else
        runs.push([c.x0, c.x1])
    }
    if (!runs.length)
      runs.push([X(-edge), X(edge)])
    const [wx0, wx1] = [X(-edge) - parapet, X(edge) + parapet]
    out += rect(wx0, Y(top), wx1 - wx0, Y(g.pathZ) - Y(top), 'pf-wall')
    for (const [a, b] of runs) {
      const [ra, rb] = [a - parapet, b + parapet]
      out += rect(ra, Y(top), rb - ra, Y(g.pathZ) - Y(top), 'pf-shade')
      // Lights along the ceiling.
      const n = Math.max(1, Math.round((rb - ra) / S / 14))
      for (let i = 0; i < n; i++) {
        const lx = ra + ((i + 0.5) * (rb - ra)) / n
        out += rect(lx - 0.9 * S, Y(top), 1.8 * S, Math.max(0.4 * S, 2), 'furn-lens', 'class="o"')
      }
    }
    // The bridge: concrete, with each strip's own surface on top.
    for (const [a, b] of runs) {
      const [ra, rb] = [a - parapet, b + parapet]
      out += rect(ra, Y(g.level), rb - ra, Y(top) - Y(g.level), 'concrete') + rect(ra, Y(top) - Math.max(0.25 * S, 1.5), rb - ra, Math.max(0.25 * S, 1.5), 'concrete-shade')
      for (const ex of [ra, rb - parapet])
        out += rect(ex, Y(g.level + 0.8), parapet, Y(g.level) - Y(g.level + 0.8) + 0.5, 'curb')
    }
    for (const c of cols) {
      const wd = c.x1 - c.x0
      const y = surface(c.s)
      if (isOpen(c.s))
        continue
      if (y < Y(g.level))
        out += rect(c.x0, y, wd, Y(g.level) - y + 1, 'concrete')
      const surfaceName = surfaceOf(c.s)
      if (isGrassed(c.s))
        out += rect(c.x0, y, wd, 1.4 * S, 'pit') + rect(c.x0, y, wd, 1.4 * S, fillOf(ids, 'hatch'), 'class="only-ink"') + rect(c.x0, y - 1, wd, Math.max(0.25 * S, 2), 'turf')
      else if (surfaceName === 'gravel')
        out += rect(c.x0, y, wd, 1.2 * S, 'gravel') + rect(c.x0, y, wd, 1.2 * S, fillOf(ids, 'hatch'), 'class="only-ink"')
      else if (surfaceName !== 'concrete')
        out += rect(c.x0, y, wd, Math.max(0.35 * S, 2.5), { green: 'paint-green', red: 'paint-red', pavers: 'pavers', brick: 'brick', 'brick-red': 'brick-red', grass: 'turf', asphalt: 'asphalt' }[surfaceName])
      if (isRail(c.s)) {
        for (const k of [-2.35, 2.35])
          out += rect((c.x0 + c.x1) / 2 + (k - 0.18) * S, y - Math.max(0.4 * S, 2), Math.max(0.36 * S, 1.5), Math.max(0.4 * S, 2), 'furn-metal')
      }
    }
    // A railing on each edge of the bridge, seen end on.
    for (const [a, b] of runs) {
      for (const ex of [a - parapet / 2, b + parapet / 2])
        out += `<path d="M${r2(ex)} ${r2(Y(g.level + 0.8))} V${r2(Y(g.level + 4))}" style="fill:none;stroke:var(--pvx-furn-metal);stroke-width:${r2(Math.max(0.25 * S, 1.2))};stroke-linecap:round"/>`
    }
    return out
  }

  /** A road or trackbed under the bridge, cut the way the cross-section cuts a street. */
  function roadBed(): string {
    const cols = columns()
    const clip = ids.next('bed')
    const [a, b] = [X(-edge), X(edge)]
    const curbH = Math.max(2, 0.5 * S)
    const box = { w, left: a, right: b, road: Y(g.level), curbH, cutBottom: cutBottom + 60, S, gs: S }
    if (!cols.length)
      return rect(a, Y(g.level), b - a, cutBottom - Y(g.level), 'soil') + rect(a, Y(g.level), b - a, slab, 'asphalt')
    return `<defs><clipPath id="${clip}"><rect x="${r2(a)}" y="0" width="${r2(b - a)}" height="${r2(cutBottom)}"/></clipPath></defs><g clip-path="url(#${clip})">${groundCut(ids, cols, box)}</g>`
  }

  /** The bridge and its ramps: spans on piers, the low ends of the ramps on fill. */
  function bridge(): string {
    if (!g.pathZ && !g.depth)
      return ''
    let out = ''
    const deck = (x: number) => path(x) - (Math.abs(x) <= g.half ? g.depth : 1.3)
    const reach = g.half + g.ramp
    // Where the fill ends and the piers begin.
    const start = g.line.find((p, i) => i > 0 && p.z >= FILL_HEIGHT)
    let fillEnd = reach
    if (start && g.pathZ > FILL_HEIGHT) {
      const i = g.line.indexOf(start)
      const [a, b] = [g.line[i - 1], start]
      fillEnd = -(a.x + ((FILL_HEIGHT - a.z) / Math.max(b.z - a.z, 1e-6)) * (b.x - a.x))
    }
    else {
      fillEnd = g.half
    }
    bends.push(-fillEnd, fillEnd)
    if (g.ramp) {
      for (const side of [-1, 1]) {
        const [a, b] = side < 0 ? [-reach, -fillEnd] : [fillEnd, reach]
        out += fill(area(path, x => ground(x) - 0.6, a, b), 'soil')
        out += fill(area(path, deck, ...(side < 0 ? [-fillEnd, -g.half] : [g.half, fillEnd]) as [number, number]), 'concrete')
      }
    }
    const legs: { x: number, t: number }[] = [{ x: -g.half + 1, t: 2 }, { x: g.half - 1, t: 2 }]
    for (let x = g.half + 26; x < fillEnd - 6; x += 26)
      legs.push({ x: -x, t: 1.6 }, { x, t: 1.6 })
    if (fillEnd > g.half + 1)
      legs.push({ x: -fillEnd, t: 1.2 }, { x: fillEnd, t: 1.2 })
    for (const { x, t } of legs) {
      const p = L.pieces.find(q => x - t / 2 > q.x0 && x + t / 2 < q.x1)
      if (!p)
        continue
      const topZ = Math.min(path(x - t / 2), path(x + t / 2)) - (Math.abs(x) <= g.half ? g.depth : 1.3) + 0.3
      const foot = Y(ground(x)) + Math.min(2.2 * S, (cutBottom - Y(ground(x))) * 0.7)
      if (Y(topZ) >= foot)
        continue
      out += rect(px(p, x) - (t / 2) * S, Y(topZ), t * S, foot - Y(topZ), 'curb', 'class="o"') + rect(px(p, x) - t * S, foot - 0.7 * S, 2 * t * S, 0.7 * S, 'curb', 'class="o"')
    }
    // The main span: a girder with a shaded lower edge.
    const [a, b] = [X(-g.half), X(g.half)]
    out += rect(a, Y(g.pathZ), b - a, g.depth * S, 'concrete') + rect(a, Y(g.pathZ - g.depth) - Math.max(0.3 * S, 1.5), b - a, Math.max(0.3 * S, 1.5), 'concrete-shade')
    // The railing on the far side, behind the people: the same height on the ramps, except that a tall
    // fence stands only over the crossing and the ramps get the 54 in railing for people biking.
    const high = g.config.railing ?? 3.5
    out += railing(ids, L, path, x => Math.abs(x) <= g.half, high)
    out += railing(ids, L, path, x => Math.abs(x) >= g.half && path(x) > 2, high >= 8 ? 4.5 : high)
    return out
  }

  /** The pixel height of a strip's surface. */
  function surface(q: Segment): number {
    const lv = levelOf(q)
    return Y(g.level) - (lv === 'sidewalk' ? 0.5 * S : lv === 'intermediate' ? 0.2 * S : 0)
  }

  /** The road's own people, vehicles, trees and barriers, seen along the road. */
  function onRoad(): void {
    let trains = 0
    let wheelchair = false
    for (const c of columns()) {
      const q = c.s
      const y = surface(q)
      const mid = (c.x0 + c.x1) / 2
      const t = q.type
      const toward = q.direction !== 'outbound'
      if (isOpen(q))
        continue
      const types = [...new Set((q.items ?? []).map(i => i.type))]
      types.forEach((type, i) => {
        const offset = q.items!.find(it => it.type === type && it.offset !== undefined)?.offset
        const x = offset !== undefined ? c.x0 + offset * S : c.x0 + ((i + 1) * (c.x1 - c.x0)) / (types.length + 1)
        const arm = x < X(0) ? 1 : -1
        put(x, y, streetItem(ids, type, seedOf(q.id, type), arm), plainItem(type, arm))
      })
      if (t === 'shared-zone' || t === 'path' || t === 'shoulder') {
        layoutMix(q, q.width).forEach((u, k) => {
          const x = c.x0 + u.x * S
          const seed = seedOf(q.id, 'mix', k)
          const rider = riderOf(u.who)
          if (isVehicle(u.who))
            put(x, y, vehicle(u.who, seed, u.toward), plainVehicle(u.who))
          else if (rider)
            put(x, y, cyclist(seed, u.toward, rider), plainCyclist(rider))
          else
            put(x, y, pedestrian(u.who as PedestrianVariant, seed), plainPedestrian(u.who as PedestrianVariant))
        })
      }
      else if (t === 'sidewalk') {
        const r = rng(seedOf(q.id, 'walkers'))
        const pool = q.people?.length ? q.people : [PEDESTRIAN_POOL[Math.floor(r() * PEDESTRIAN_POOL.length)], ...(wheelchair ? [] : ['wheelchair' as const])]
        const who: PedestrianVariant[] = []
        let used = 0.8
        for (const v of pool) {
          if (used + PEDESTRIAN_WIDTH[v] + 0.4 <= q.width) {
            who.push(v)
            used += PEDESTRIAN_WIDTH[v] + 0.4
          }
        }
        wheelchair ||= who.includes('wheelchair')
        who.forEach((v, k) => put(c.x0 + ((k + 0.5) * (c.x1 - c.x0)) / who.length, y, pedestrian(v, seedOf(q.id, 'p', k)), plainPedestrian(v)))
      }
      else if (t === 'bike-lane' || t === 'protected-bike-lane') {
        const both = q.direction === 'both'
        const quarter = both ? (c.x1 - c.x0) / 4 : 0
        put(mid - quarter, y, cyclist(seedOf(q.id, 'bike'), toward), plainCyclist('commuter'))
        if (both)
          put(mid + quarter, y, cyclist(seedOf(q.id, 'bike2'), false), plainCyclist('commuter'))
      }
      else if (isRail(q)) {
        // One train, however many tracks.
        if (!trains++)
          put(mid, y - Math.max(0.4 * S, 2), vehicle('train', 1, toward), plainVehicle('train'))
      }
      else if (t === 'travel-lane' || t === 'transit-lane' || t === 'parking') {
        const v = q.vehicle ?? (t === 'transit-lane' ? 'bus' : laneVehicle(seedOf(q.id, 'car')))
        put(mid, y, vehicle(v, seedOf(q.id, 'car'), toward), plainVehicle(v))
      }
    }
  }

  /** People walking and biking along the path, from the side, keeping right. */
  function onPath(): void {
    const who = (g.config.mix ?? DEFAULT_MIX).filter(u => !isVehicle(u))
    if (!who.length)
      return
    const drawn: { x: number, u: StripUser, right: boolean, n: number }[] = []
    let n = 0
    // The middle first, so the crossing always has someone on it.
    const order = [...L.pieces.keys()].sort((a, b) => Math.abs(a - 1) - Math.abs(b - 1) || a - b)
    for (const i of L.pieces.length === 1 ? [0] : order) {
      const p = L.pieces[i]
      const middle = L.pieces.length === 1 || i === 1
      let x = p.x0 + (middle ? 5 : 3)
      while (x < p.x1 - 2 && n < 40) {
        const u = who[n % who.length]
        const half = (LENGTH[u] ?? 2.2) / 2
        const [a, b] = [x - half - 0.4, x + half + 0.4]
        const hit = L.keepClear.find(([k0, k1]) => X(b) > k0 && X(a) < k1)
        if (a < p.x0 || (hit && X(a) < hit[1])) {
          x = Math.max(x + 1, hit ? p.x0 + (hit[1] - p.px0) / S + half + 0.6 : x + 1)
          continue
        }
        if (b > p.x1)
          break
        drawn.push({ x, u, right: n % 2 === 0, n })
        n++
        x += half + 8 + (seedOf('gap', n) % 5)
      }
    }
    for (const d of [...drawn.filter(d => !d.right), ...drawn.filter(d => d.right)]) {
      const seed = seedOf('path', d.u, d.n)
      const y = Y(path(d.x))
      const rider = riderOf(d.u) as CyclistVariant | undefined
      if (rider) {
        // A bike sits on both wheels: tilt it to the ramp. A person stands upright.
        const slope = Math.atan2(path(d.x - 1.7) - path(d.x + 1.7), 3.4) * (180 / Math.PI)
        const tilt = (inner: string) => Math.abs(slope) > 0.2 ? `<g transform="rotate(${r2(slope)})">${inner}</g>` : inner
        put(X(d.x), y, tilt(cyclistSide(seed, d.right, rider)), tilt(plainCyclistSide(rider, d.right)))
      }
      else {
        const v = CROSSING_POOL.includes(d.u as PedestrianVariant) ? d.u as PedestrianVariant : 'walker'
        put(X(d.x), y, pedestrianSide(v, seed, d.right), plainPedestrianSide(v, d.right))
      }
    }
  }
}

/** A railing (or, from 8 ft up, a mesh fence) seen from the side, along any stretch where `on` holds. */
function railing(ids: Ids, L: ProfileLayout, z: (x: number) => number, on: (x: number) => boolean, high: number): string {
  let posts = ''
  let rails = ''
  let mesh = ''
  const step = high >= 8 ? 8 : 5
  for (const p of L.pieces) {
    const at = (x: number, up: number) => `${r2(p.px0 + (x - p.x0) * L.S)} ${r2(L.Y(z(x) + up))}`
    let open = false
    const levels = high >= 8 ? [0.3, high] : [1.2, 2.4, high]
    const runs: number[][] = []
    // Sampled every foot, on whole feet, so both ends of a run land on the grid.
    for (let x = Math.ceil(p.x0); x <= p.x1; x++) {
      if (on(x)) {
        if (!open)
          runs.push([])
        runs.at(-1)!.push(x)
        open = true
        if (high >= 8)
          mesh += `M${at(x, 0.3)} L${at(x, high)}`
      }
      else {
        open = false
      }
    }
    for (const run of runs) {
      if (run.length < 2)
        continue
      const last = run.at(-1)!
      for (let x = run[0]; x < last - 1.5; x += step)
        posts += `M${at(x, 0)} L${at(x, high)}`
      posts += `M${at(last, 0)} L${at(last, high)}`
      for (const up of levels)
        rails += run.map((x, i) => i === 0 || i === run.length - 1 || Math.abs(2 * z(x) - z(x - 1) - z(x + 1)) > 1e-6 ? `${i ? 'L' : 'M'}${at(x, up)}` : '').join(' ')
    }
  }
  const line = (d: string, k: number, a = 1) => d ? `<path d="${d}" style="fill:none;stroke:var(--pvx-pf-rail);stroke-width:${r2(k)};opacity:${a}"/>` : ''
  return line(mesh, 0.5, 0.55) + line(rails, Math.max(0.12 * L.S, 0.8)) + line(posts, Math.max(0.2 * L.S, 1.1))
}

/** A small plan of the ramp's real shape, over the break mark: 26 px across. */
function planSymbol(shape: 'switchback' | 'spiral', x: number, y: number): string {
  const d = shape === 'switchback'
    ? 'M-9 7 H7 A2.4 2.4 0 0 0 7 2.2 H-7 A2.4 2.4 0 0 1 -7 -2.6 H7 A2.4 2.4 0 0 0 7 -7.4 H-9'
    : 'M9 8 H0 A8 8 0 1 1 8 0 A5.4 5.4 0 0 1 0 5 A4.6 4.6 0 0 1 -4.4 0 A3.6 3.6 0 0 1 0 -3.4'
  return `<g transform="translate(${r2(x)} ${r2(y)})"><rect class="t-bg" x="-13" y="-12" width="26" height="24" rx="3"/><path class="pf-sym" d="${d}"/></g>`
}
