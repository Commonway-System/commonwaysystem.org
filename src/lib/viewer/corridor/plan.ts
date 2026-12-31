// A corridor's arithmetic, in feet: where each stretch starts, how wide every
// strip is at any distance along, and what is wrong with the data. No pixels
// and no drawing: scene.ts paints from this and layout.ts fits it to a screen.

import type { P } from '../junction/geom'
import { right } from '../junction/geom'
import { axisOf, type Band, between, dirOfLane, isBike, isLane, type Strand } from '../junction/strand'
import { levelOf, surfaceOf } from '../geometry'
import type { FeatureType, Segment, StreetFeature } from '../types'
import type { CorridorConfig, Stretch } from './types'

/** The strip islands stand in where the road has no median of its own. */
export const ISLE = 'isle'
export const REFUGE = { width: 8, length: 40, taper: 45 }
const TAPER = 20
export const FEATURES: FeatureType[] = ['crosswalk', 'raised-crosswalk', 'speed-table', 'speed-hump', 'speed-cushion', 'refuge-island', 'phb', 'rrfb', 'driveway']
const LENGTHS: Partial<Record<FeatureType, number>> = { 'crosswalk': 10, 'raised-crosswalk': 10, 'speed-table': 22, 'speed-hump': 12, 'speed-cushion': 12, 'refuge-island': REFUGE.length, 'driveway': 14 }
export const lengthOf = (f: StreetFeature): number => f.length ?? LENGTHS[f.type] ?? 0
export const isCrossing = (f: StreetFeature): boolean => f.type === 'crosswalk' || f.type === 'raised-crosswalk'

/** A feature with its place along the whole road. */
export interface Placed { f: StreetFeature, k: number, u: number }
interface Isle { u: number, half: number, taper: number, width: number }

export interface Plan {
  cfg: CorridorConfig
  segs: Segment[]
  stretches: Stretch[]
  /** Where each stretch starts, and where the last one ends. */
  starts: number[]
  total: number
  features: Placed[]
  isles: Isle[]
  /** The change into stretch k runs over this range. */
  change: (k: number) => [number, number]
  /** Zigzags. */
  cuts: { k: number, u: number }[]
  /** Every strip's place across the road at u; 0 is the center line. */
  bands: (u: number) => Band[]
  /** The same in the middle of stretch k, away from tapers and islands. */
  own: (k: number) => Band[]
  stretchAt: (u: number) => number
  /** Whether strip i, in whatever form, is there in stretch k. */
  goesOn: (k: number, i: number) => boolean
  /** Every distance where an edge bends. */
  stops: number[]
  problems: string[]
}

const CARRIAGE = new Set<Segment['type']>(['parking', 'shoulder', 'turn-lane'])
/** Pavement cars, or bikes at road level, use: painted as one roadway. */
export const inCarriage = (s: Segment): boolean => isLane(s) || CARRIAGE.has(s.type) || ((isBike(s) || s.type === 'buffer') && levelOf(s) === 'road')
/** The roadway narrows and widens smoothly; everything outside it begins and ends squarely, with grass between. */
export const isSoft = (s: Segment): boolean => inCarriage(s) || s.type === 'median'
/** Taken for an island, in this order, from the lanes outward. */
const ROOM: Segment['type'][][] = [['parking', 'furnishing', 'verge', 'ditch', 'buffer', 'divider'], ['shoulder']]

const ease = (t: number) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)
const word = (n: number) => Math.round(n * 10) / 10

/** `shows` stretches the drawn lengths (layout.ts evens out the rows of a folded road with it). */
export function planCorridor(cfg: CorridorConfig, shows: number[] = cfg.stretches.map(s => s.show)): Plan {
  const problems: string[] = []
  const { stretches } = cfg
  const n = stretches.length
  const hasMedian = cfg.segments.some(s => s.type === 'median')
  const wantsIsle = stretches.some(s => s.island || s.features?.some(f => f.type === 'refuge-island'))
  // A low edge fire trucks can drive onto, between the lanes or beside the median, is part of the roadway and keeps its own paving.
  const lanes = cfg.segments.flatMap((s, i) => isLane(s) || s.type === 'median' ? [i] : [])
  let segs: Segment[] = cfg.segments.map((s, i) => ({ ...s, bays: undefined, ...(s.type === 'buffer' && i > lanes[0] && i < lanes.at(-1)! ? { level: 'road' as const, surface: surfaceOf(s) } : {}) }))
  const lastIn = segs.findLastIndex(s => isLane(s) && dirOfLane(s) === 'inbound')
  if (wantsIsle && !hasMedian) {
    if (lastIn < 0)
      problems.push('an island needs a lane each way')
    segs = [...segs.slice(0, lastIn + 1), { id: ISLE, type: 'median', width: 0, surface: 'concrete', label: 'Island', bays: undefined }, ...segs.slice(lastIn + 1)]
  }
  const middle = segs.findIndex(s => s.type === 'median')

  const starts = [0]
  shows.forEach((s, k) => starts.push(starts[k] + s))
  const total = starts[n]
  const base = stretches.map(s => segs.map(q => s.widths?.[q.id] ?? q.width))
  const change = (k: number): [number, number] => {
    if (k <= 0)
      return [-1e6, -1e6]
    if (k >= n)
      return [1e6, 1e6]
    // Two stretches with the same strips join without a seam.
    if (base[k].every((w, i) => Math.abs(w - base[k - 1][i]) < 0.05))
      return [starts[k], starts[k]]
    // A roundabout keeps its own widths, so the whole change is outside it.
    const all = Math.min(stretches[k].taper ?? TAPER, shows[k] / 2, shows[k - 1] / 2)
    if (stretches[k].circle || stretches[k - 1].circle)
      return stretches[k].circle ? [starts[k] - all, starts[k]] : [starts[k], starts[k] + all]
    const half = Math.min((stretches[k].taper ?? TAPER) / 2, shows[k] / 2, shows[k - 1] / 2)
    return [starts[k] - half, starts[k] + half]
  }
  const features: Placed[] = stretches.flatMap((s, k) => (s.features ?? []).map(f => ({ f, k, u: starts[k] + f.at })))
  const isles: Isle[] = stretches.flatMap((s, k): Isle[] => [
    ...(s.island ? [{ u: (starts[k] + starts[k + 1]) / 2, half: s.island.length / 2, taper: s.island.taper, width: s.island.width }] : []),
    ...features.filter(p => p.k === k && p.f.type === 'refuge-island').map(p => ({ u: p.u, half: lengthOf(p.f) / 2, taper: REFUGE.taper, width: REFUGE.width })),
  ])

  const stretchAt = (u: number) => Math.max(0, Math.min(n - 1, starts.findLastIndex(s => u >= s)))
  /** Two forms of one strip ('ln-l' and 'ln-l.town': see join.ts) take over from each other in a line across, not in a point. */
  const root = (i: number) => segs[i].id.split('.')[0]
  const twins = [...new Set(segs.map((_, i) => root(i)))].map(r => segs.map((_, i) => i).filter(i => root(i) === r)).filter(g => g.length > 1)
  const goesOn = (k: number, i: number) => k >= 0 && k < n && segs.some((_, j) => root(j) === root(i) && base[k][j] > 0.05)
  const swap = (w: number[], j: number, after: boolean): number[] => {
    for (const g of twins) {
      const [old, now] = [g.find(i => base[j - 1][i] > 0.05), g.find(i => base[j][i] > 0.05)]
      if (old === undefined || now === undefined || old === now)
        continue
      const all = w[old] + w[now]
      w[old] = after ? 0 : all
      w[now] = after ? all : 0
    }
    return w
  }
  const flat = (u: number): number[] => {
    const k = stretchAt(u)
    for (const j of [k, k + 1]) {
      const [a, b] = change(j)
      if (j > 0 && j < n && u > a && u < b) {
        const t = ease((u - a) / (b - a))
        return swap(base[j].map((w, i) => base[j - 1][i] + (w - base[j - 1][i]) * t), j, u >= starts[j])
      }
    }
    return [...base[k]]
  }
  /** Opens the middle for an island, and takes the room from the strips beside the lanes. */
  const open = (w: number[], want: number): number => {
    const add = want - w[middle]
    if (add <= 0)
      return 0
    w[middle] = want
    let short = 0
    for (const side of [segs.map((_, i) => i).filter(i => i < middle).reverse(), segs.map((_, i) => i).filter(i => i > middle)]) {
      let need = add / 2
      for (const types of ROOM) {
        for (const i of side) {
          if (!types.includes(segs[i].type) || need <= 0)
            continue
          const take = Math.min(need, w[i])
          w[i] -= take
          need -= take
        }
      }
      short = Math.max(short, need)
    }
    return short
  }
  const isleAt = (u: number) => Math.max(0, ...isles.map((i) => {
    const d = Math.abs(u - i.u) - i.half
    return i.width * (d <= 0 ? 1 : ease(1 - d / i.taper))
  }))
  const lay = (w: number[]): Band[] => {
    let v = -axisOf(segs, w)
    return segs.map((s, i) => {
      const v0 = v
      v += w[i]
      return { s, i, v0, v1: v }
    })
  }
  const memo = new Map<number, Band[]>()
  const bands = (u: number) => {
    let out = memo.get(u)
    if (!out) {
      const w = flat(u)
      if (middle >= 0 && isles.length)
        open(w, isleAt(u))
      memo.set(u, out = lay(w))
    }
    return out
  }
  const owns = base.map(lay)

  const ramp = (a: number, b: number) => b - a < 0.1 ? [a] : Array.from({ length: 9 }, (_, i) => a + ((b - a) * i) / 8)
  const stops = [
    ...stretches.flatMap((_, k) => k ? [...ramp(...change(k)), starts[k] - 0.01, starts[k]] : []),
    ...isles.flatMap(i => [...ramp(i.u - i.half - i.taper, i.u - i.half), ...ramp(i.u + i.half, i.u + i.half + i.taper)]),
  ].sort((a, b) => a - b)

  // ---- What the data got wrong.
  const known = new Set(cfg.segments.map(s => s.id))
  const ids = new Set<string>()
  const unique = (id: string) => ids.has(id) ? problems.push(`the id "${id}" is used twice`) : ids.add(id)
  if (new Set(cfg.segments.map(s => s.id)).size < cfg.segments.length)
    problems.push('two strips have the same id')
  if (cfg.segments.some(s => isLane(s) && s.direction === 'both'))
    problems.push('a lane shared by both directions: split it into two halves with marking: \'none\'')
  stretches.forEach((s, k) => {
    unique(s.id)
    const at = `stretch "${s.id}"`
    for (const id of [...Object.keys(s.widths ?? {}), ...(s.bare ?? [])]) {
      if (!known.has(id))
        problems.push(`${at} names a strip "${id}" that isn't in segments`)
    }
    if (!base[k].some((w, i) => w > 0 && isLane(segs[i])))
      problems.push(`${at} has no lane`)
    for (const f of s.features ?? []) {
      unique(f.id)
      if (!FEATURES.includes(f.type))
        problems.push(`"${f.id}" is a ${f.type}, which this view can't draw`)
      if (f.at - lengthOf(f) / 2 < 0 || f.at + lengthOf(f) / 2 > s.show)
        problems.push(`"${f.id}" at ${f.at} ft doesn't fit inside ${at}, ${s.show} ft long`)
      for (const id of f.across ?? []) {
        if (!known.has(id))
          problems.push(`"${f.id}" goes across a strip "${id}" that isn't in segments`)
      }
      if (s.circle)
        problems.push(`"${f.id}" is in ${at}, which a roundabout fills`)
      if (s.length !== undefined && Math.abs(f.at - (s.cut ?? s.show / 2)) < lengthOf(f) / 2 + 8)
        problems.push(`"${f.id}" is on the zigzag in ${at}: move it or set \`cut\``)
    }
    const island = s.island
    if (island && island.length + 2 * island.taper > s.show)
      problems.push(`the island in ${at} needs ${island.length + 2 * island.taper} ft with its tapers, but \`show\` is ${s.show}`)
    const want = Math.max(island?.width ?? 0, s.features?.some(f => f.type === 'refuge-island') ? REFUGE.width : 0)
    if (want && middle >= 0) {
      const short = open([...base[k]], want)
      if (short > 0.05)
        problems.push(`the island in ${at} is ${word(short * 2)} ft wider than the room beside the lanes`)
    }
    if (s.length !== undefined && s.length !== 'varies' && s.length < s.show)
      problems.push(`${at} is drawn longer (${s.show} ft) than it is (${s.length} ft)`)
  })
  for (const m of [...(cfg.signs ?? []), ...(cfg.marks ?? [])]) {
    unique(m.id)
    const s = stretches.find(q => q.id === m.in)
    if (!s)
      problems.push(`"${m.id}" is in a stretch "${m.in}" that doesn't exist`)
    else if (m.at < 0 || m.at > s.show)
      problems.push(`"${m.id}" at ${m.at} ft is outside stretch "${m.in}", ${s.show} ft long`)
  }
  for (const s of cfg.signs ?? []) {
    if (s.type !== 'town' && !s.mph)
      problems.push(`the sign "${s.id}" needs mph`)
  }

  return {
    cfg,
    segs,
    stretches,
    starts,
    total,
    features: features.filter(p => FEATURES.includes(p.f.type)),
    isles,
    change,
    cuts: stretches.flatMap((s, k) => s.length === undefined ? [] : [{ k, u: starts[k] + (s.cut ?? s.show / 2) }]),
    bands,
    own: k => owns[k],
    stretchAt,
    goesOn,
    stops,
    problems,
  }
}

/** Mistakes in the data, in words. Empty when all is well. */
export const checkCorridor = (cfg: CorridorConfig): string[] => planCorridor(cfg).problems

/** Along the road and across it, to the drawing's own x and y: left to right, or top to bottom. */
export const placer = (vertical: boolean) => {
  const d: P = vertical ? [0, 1] : [1, 0]
  const n = right(d)
  return { d, n, at: (u: number, v: number): P => [d[0] * u + n[0] * v, d[1] * u + n[1] * v] }
}

/** Some of the road's strips between two distances, in the form the junction painters take. */
export function strandOf(p: Plan, vertical: boolean, lo: number, hi: number, keep: (s: Segment, i: number) => Segment | undefined, curbless: boolean): Strand {
  const { d, at } = placer(vertical)
  const kept = p.segs.flatMap((s, i) => {
    const q = keep(s, i)
    return q ? [{ s: q, i }] : []
  })
  return {
    id: 'road',
    segs: kept.map(q => q.s),
    lo,
    hi,
    at,
    head: () => d,
    bands: (u) => {
      const all = p.bands(u)
      return kept.map((q, j) => ({ s: q.s, i: j, v0: all[q.i].v0, v1: all[q.i].v1 }))
    },
    stations: (a, b) => between(p.stops, a, b),
    curbless,
  }
}
