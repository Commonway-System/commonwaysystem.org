// Fits a side view into a drawing: the scale, the row of names and widths
// under the ground, and where every name, measurement, number and the round
// magnified inset goes so that none covers another. Pixels, pure.

import type { Measure } from '../art/text'
import { spread } from '../geometry'
import { layoutAnnotations } from '../section-layout'
import type { AnnotationLayout, LayoutColumn } from '../section-layout'
import type { Change, Segment, Units } from '../types'
import { bedsOf, cableAt, ceilingAt, channelFloor, floorAt, formatHeight, formatSlope, formatSpan, formatVolume, heightAt, isPanel, linerSpan, signalOf, SLAB, slopeOf, slopeText, volumeOf } from './compile'
import type { CutawayGeometry, Extent } from './compile'

/** What a scene is drawn through: feet to pixels, and the part of the place that shows. */
export interface View {
  X: (ft: number) => number
  Y: (z: number) => number
  S: number
  /** Pixels drawn, left to right. */
  left: number
  right: number
  cutBottom: number
}

export interface PxBox { x0: number, x1: number, y0: number, y1: number }
export interface Words { id: string, lines: { text: string, num: boolean }[], x: number, y: number, anchor: 'start' | 'middle' | 'end', size: number, plate?: PxBox }
export interface Inset extends View {
  cx: number
  cy: number
  r: number
  /** The spot it magnifies. */
  sx: number
  sy: number
  sr: number
  /** The two lines joining the spot to the inset. */
  join: string
}

export interface CutawayLayout {
  w: number
  H: number
  view: View
  ann: AnnotationLayout
  ay: number
  /** Left and right ends of the ground given, px (the drawing itself runs on to its edges). */
  left: number
  right: number
  inset?: Inset
  lines: { d: string, cls: string }[]
  /** Lines over the inset. */
  insetLines: { d: string, cls: string }[]
  words: Words[]
  strips: (PxBox & { slant?: number })[]
  badges: { n: number, x: number, y: number }[]
  /** Labels that found no room (for the console). */
  dropped: string[]
}

/** The most px a foot may take, as in the cross-section, so a 25 ft cut isn't gigantic. */
const WIDEST_SCALE = 24
/** A piece of a curb or a ramp, under 25 ft across, may grow to twice that: its heights are inches. */
const widestScale = (width: number) => width >= 25 ? WIDEST_SCALE : Math.min(2 * WIDEST_SCALE, (25 * WIDEST_SCALE) / width)
const SHORT: Record<string, string> = { 'road': 'Lane', 'parking': 'Parking', 'bike-lane': 'Bike lane', 'walk': 'Walk', 'platform': 'Platform', 'deck': 'Deck', 'planting': 'Planting', 'grass': 'Grass', 'track': 'Track', 'floor': 'Floor', 'water': 'Water', 'stairs': 'Stairs' }

interface Options {
  g: CutawayGeometry
  w: number
  /** Height to fit into, or null for the drawing's natural height. */
  availH: number | null
  units: Units
  labels: boolean
  dimensions: boolean
  changes: Change[]
  measure: Measure
}

export function layoutCutaway(o: Options): CutawayLayout {
  const byWidth = Math.min(widestScale(o.g.width), (o.w - (o.w < 480 ? 12 : 20)) / Math.max(o.g.width, 1))
  if (o.availH === null)
    return roomy(o, byWidth)
  // Full view: as big as fits the height.
  let S = byWidth
  let L = roomy(o, S)
  for (let i = 0; i < 40 && L.H > o.availH && S > 1; i++) {
    S *= Math.max(0.9, Math.min(0.985, o.availH / L.H))
    L = roomy(o, S)
  }
  return L.H < o.availH ? fit(o, S, L.view.Y(o.g.tallest), o.availH - L.H) : L
}

/** Adds sky until every name has a place (a few steps at most). */
function roomy(o: Options, S: number): CutawayLayout {
  const base = o.labels ? 24 : 8
  let L = fit(o, S, base, 0)
  for (let extra = 18; extra <= 72 && L.dropped.length; extra += 18) {
    const next = fit(o, S, base + extra, 0)
    if (next.dropped.length < L.dropped.length)
      L = next
  }
  return L
}

function fit(o: Options, S: number, sky: number, spare: number): CutawayLayout {
  const { g, w, units, measure, changes } = o
  const narrow = w < 480
  const font = narrow ? 10.5 : 12
  const left = (w - g.width * S) / 2
  const right = w - left
  const X = (ft: number) => left + ft * S

  // ---- Under the drawing: each piece of ground, its name and its width.
  const cols = g.pieces.map((p): LayoutColumn => {
    const label = p.g.label
    // The section's rows want a street strip; an unnamed piece gets a blank.
    const s = { id: p.g.id, type: 'sidewalk', width: p.g.width, label: label || '\u00A0', shortLabel: label ? p.g.shortLabel ?? (label.includes(' ') || p.g.type === 'walk' ? SHORT[p.g.type] : label) : '\u00A0' } as Segment
    return { s, wd: p.g.width, x0: X(p.x0), x1: X(p.x1), cx: X((p.x0 + p.x1) / 2) }
  })
  const ann = layoutAnnotations({ cols, left, right, w, h: w * 0.6, labels: o.labels, dimensions: o.dimensions, units, isRaised: () => true, measure })
  for (const l of ann.labels) {
    l.lines = l.lines.filter(t => t.trim())
    l.rotated = l.rotated?.replace(/^\s*·?\s*/, '')
  }
  // Only the strip row is used: no right of way or zone band here.
  const annH = ann.stripY === undefined ? 6 : (ann.labels.some(l => l.width) ? ann.stripWidthY! : ann.stripY) + 8

  // ---- Heights.
  const zTop = g.config.top ?? g.tallest
  const grounds = changes.flatMap(c => c.marks).some(m => m.startsWith('ground:'))
  const cutH = Math.max(grounds ? 30 : 16, Math.min(3.2 * S, 44))
  const boxOf = (b: Extent, base: (z: number) => number): PxBox => ({ x0: X(b.x0), x1: X(b.x1), y0: base(b.z1), y1: base(b.z0) })
  /** Everything that stands there, over a range of px: how far up it reaches, ft. */
  const solids: Extent[] = [...g.things.map(t => t.box), ...g.people.map(p => p.box), ...g.buildings.map(b => ({ x0: b.x0, x1: b.x1, z0: b.z, z1: b.top })), ...g.tiers.map(t => ({ x0: t.x0, x1: t.x1, z0: t.bottom, z1: t.top })), ...g.links.map(l => ({ x0: l.x0, x1: l.x1, z0: l.z0, z1: Math.max(l.z0, l.z1) + 3 }))]
  const reach = (a: number, b: number) => Math.max(0, ...solids.filter(q => X(q.x0) < b && X(q.x1) > a).map(q => q.z1), ...[...(o.dimensions ? g.config.heights ?? [] : [])].filter(h => X(h.x) > a && X(h.x) < b).map(h => Math.max(h.from, h.to)), ...(o.dimensions ? g.config.spans ?? [] : []).filter(s => X(Math.min(s.from, s.to)) < b && X(Math.max(s.from, s.to)) > a).map(s => s.z))

  // ---- The inset: in the sky, over the place where the least stands, with
  // its own measurements written on either side of the circle.
  const d = g.config.detail
  /** The circle's middle in the ground it shows: the drawing's own, or another cut's. */
  const c = d?.cut ?? d
  const r = narrow ? Math.min(60, w * 0.17) : Math.max(72, Math.min(100, w * 0.125))
  const insetFont = narrow ? 10.5 : 12
  const sideWords = (d && o.dimensions ? [...(d.heights ?? []).map((h, i) => ({ i, span: false, x: h.x, z: (h.from + h.to) / 2, value: formatHeight(Math.abs(h.to - h.from), units), label: o.labels ? h.label : undefined })), ...(d.spans ?? []).map((s, i) => ({ i, span: true, x: (s.from + s.to) / 2, z: s.z, value: formatSpan(Math.abs(s.to - s.from), units), label: o.labels ? s.label : undefined }))] : []).map((q) => {
    const room = narrow ? Math.max(56, w / 2 - r - 14) : 120
    const lines = [...(q.label ? wrap(q.label, room, insetFont, 600, measure, 3) : []).map(text => ({ text, num: false })), { text: q.value, num: true }]
    return { ...q, lines, wide: Math.max(...lines.map(l => measure(l.text, { size: l.num ? insetFont + 1 : insetFont, weight: l.num ? 700 : 600 }))), tall: lines.length * (insetFont + 3) }
  })
  // Left and right by where they are measured, evened out so neither side is crowded.
  sideWords.sort((a, b) => a.x - b.x || b.z - a.z)
  const cutAt = c ? sideWords.filter(q => q.x < c.x - 1e-6).length : 0
  const nLeft = sideWords.length > 1 ? Math.max(1, Math.min(sideWords.length - 1, cutAt)) : cutAt
  const sides = { l: sideWords.slice(0, nLeft), r: sideWords.slice(nLeft) }
  const caption = d && o.labels ? wrap(d.label ?? 'Closer look', 2 * r + 40, insetFont, 700, measure, 2) : []
  let place: { cx: number, up: number } | undefined
  if (d) {
    const wl = Math.max(0, ...sides.l.map(q => q.wide + 14))
    const wr = Math.max(0, ...sides.r.map(q => q.wide + 14))
    const tall = (list: typeof sideWords) => list.reduce((a, q) => a + q.tall + 6, 0) / 2
    const [lo, hi] = [6 + wl + r, w - 6 - wr - r]
    let best = Infinity
    for (let cx = lo; cx <= Math.max(hi, lo); cx += 6) {
      // px above z 0 that the circle's middle has to be.
      const up = Math.max(reach(cx - r - 8, cx + r + 8) * S + r + 12, wl ? reach(cx - r - wl, cx - r) * S + tall(sides.l) + 4 : 0, wr ? reach(cx + r, cx + r + wr) * S + tall(sides.r) + 4 : 0)
      const cost = up + Math.abs(cx - X(d.x)) * 0.12
      if (cost < best) {
        best = cost
        place = { cx: hi < lo ? w / 2 : cx, up }
      }
    }
  }
  const insetTop = place ? place.up + r + caption.length * (insetFont + 3) + 8 : 0
  const need = Math.max(zTop * S + sky, insetTop)
  const y0 = need + spare
  const Y = (z: number) => y0 - z * S
  const cutBottom = Y(g.deepest) + cutH
  const view: View = { X, Y, S, left: 0, right: w, cutBottom }
  const ay = cutBottom
  const H = ay + annH

  const lines: CutawayLayout['lines'] = []
  const insetLines: CutawayLayout['lines'] = []
  const words: Words[] = []
  const hard: PxBox[] = []
  const dropped: string[] = []

  // ---- Inset geometry and its measurements.
  let inset: Inset | undefined
  if (d && place) {
    const cy = y0 - place.up
    const k = r / d.radius
    const { cx } = place
    const [IX, IY] = [(ft: number) => cx + (ft - c!.x) * k, (z: number) => cy - (z - c!.z) * k]
    const [sx, sy, sr] = [X(d.x), Y(d.z), Math.max(d.radius * S, 7)]
    inset = { X: IX, Y: IY, S: k, left: cx - r - 1, right: cx + r + 1, cutBottom: cy + r + 24, cx, cy, r, sx, sy, sr, join: tangents(sx, sy, sr, cx, cy, r) }
    hard.push({ x0: cx - r - 3, x1: cx + r + 3, y0: cy - r - 3 - caption.length * (insetFont + 3), y1: cy + r + 3 })
    if (caption.length)
      words.push({ id: 'detail', lines: caption.map(text => ({ text, num: false })), x: cx, y: cy - r - 6 - (caption.length - 1) * (insetFont + 3), anchor: 'middle', size: insetFont })
    for (const q of sideWords) {
      if (q.span) {
        const s = d.spans![q.i]
        const [a, b] = [IX(Math.min(s.from, s.to)), IX(Math.max(s.from, s.to))]
        insetLines.push({ d: `M ${a} ${IY(s.z)} H ${b}`, cls: 'dim cw-dim' }, { d: `${vTick(a, IY(s.z))} ${vTick(b, IY(s.z))}`, cls: 'dim dim--tick cw-dim' })
      }
      else {
        const h = d.heights![q.i]
        const x = IX(h.x)
        insetLines.push({ d: `M ${x} ${IY(h.from)} V ${IY(h.to)}`, cls: 'dim cw-dim' }, { d: `${hTick(x, IY(h.from))} ${hTick(x, IY(h.to))}`, cls: 'dim dim--tick cw-dim' })
      }
    }
    for (const [list, dir] of [[sides.l, -1], [sides.r, 1]] as const) {
      const ordered = [...list].sort((a, b) => b.z - a.z)
      const total = ordered.reduce((a, q) => a + q.tall + 6, -6)
      // Each beside its own measurement if there is room, otherwise stacked.
      let at = ordered.length === 1 ? Math.max(cy - r * 0.6, Math.min(cy + r * 0.6, IY(ordered[0].z))) - total / 2 : cy - total / 2
      for (const q of ordered) {
        const my = at + q.tall / 2
        const edge = cx + dir * Math.sqrt(Math.max(0, r * r - (my - cy) ** 2))
        const x = cx + dir * (r + 10)
        insetLines.push({ d: `M ${IX(q.x)} ${IY(q.z)} L ${edge} ${my} H ${x - dir * 2}`, cls: 'cw-lead' })
        words.push({ id: `detail-${q.span ? 's' : 'h'}${q.i}`, lines: q.lines, x: x + dir * 1, y: at + insetFont, anchor: dir < 0 ? 'end' : 'start', size: insetFont })
        hard.push(dir < 0 ? { x0: x - q.wide - 3, x1: x + 2, y0: at - 1, y1: at + q.tall + 2 } : { x0: x - 2, x1: x + q.wide + 3, y0: at - 1, y1: at + q.tall + 2 })
        at += q.tall + 6
      }
    }
  }

  // ---- What names should keep off: things and people more than walls.
  const soft: { b: PxBox, k: number }[] = [
    ...g.things.map(t => ({ b: boxOf(t.box, Y), k: t.t.type === 'canopy' || t.t.type === 'shelter' ? 0.5 : 1.5 })),
    ...g.people.map(p => ({ b: boxOf(p.box, Y), k: 2 })),
    ...g.buildings.map(b => ({ b: { x0: X(b.x0), x1: X(b.x1), y0: Y(b.top), y1: Y(b.z) }, k: 0.15 })),
    ...g.buildings.flatMap(b => b.levels.map(l => ({ b: { x0: X(b.x0), x1: X(b.x1), y0: Y(floorAt(b, l, b.x0)) - 1, y1: Y(floorAt(b, l, b.x0)) + SLAB * S }, k: 0.8 }))),
  ]
  for (const t of g.tiers)
    soft.push({ b: { x0: X(t.x0), x1: X(t.x1), y0: Y(t.z), y1: Y(t.bottom) }, k: 0.6 })
  for (const l of g.links) {
    // Along the run, so that the space over and under a stair stays free for names.
    for (let i = 0; i < 6; i++) {
      const at = (k: number) => l.l.kind === 'elevator' ? l.z0 + (l.z1 + 9 - l.z0) * k : l.z0 + (l.z1 - l.z0) * k
      const [xa, xb] = l.l.kind === 'elevator' ? [l.x0, l.x1] : [l.x0 + (l.x1 - l.x0) * i / 6, l.x0 + (l.x1 - l.x0) * (i + 1) / 6]
      const [za, zb] = [at(i / 6), at((i + 1) / 6)]
      soft.push({ b: { x0: X(xa), x1: X(xb), y0: Y(Math.max(za, zb) + (l.l.kind === 'elevator' ? 0 : 3)), y1: Y(Math.min(za, zb)) }, k: 2 })
    }
  }
  // A sign's panel and a signal's housing are what the drawing is about.
  for (const t of g.things) {
    if (t.t.type === 'signal' || (t.t.type === 'sign' && isPanel(t.t))) {
      const high = t.t.type === 'signal' ? signalOf(t.t).high - signalOf(t.t).low : t.t.size ?? 2.5
      const at = t.t.type === 'signal' ? t.x + (t.t.facing === 'left' ? -1 : 1) * signalOf(t.t).arm : t.x
      const low = t.z + (t.t.type === 'signal' ? signalOf(t.t).low : t.t.mount ?? 7)
      soft.push({ b: { x0: X(at - high / 2), x1: X(at + high / 2), y0: Y(low + high), y1: Y(low) }, k: 5 })
    }
  }
  // Names on the soil itself read badly; the sky is better.
  const beds = [...bedsOf(g.pieces), ...g.tiers.flatMap(t => bedsOf(t.pieces))]
  for (const p of g.pieces)
    soft.push({ b: { x0: X(p.x0), x1: X(p.x1), y0: Y(p.g.z) - 2, y1: cutBottom }, k: 0.9 })
  if (inset)
    soft.push({ b: { x0: inset.sx - inset.sr, x1: inset.sx + inset.sr, y0: inset.sy - inset.sr, y1: inset.sy + inset.sr }, k: 1.5 })

  // ---- What changed: boxes round what did, and their numbers.
  const strips: CutawayLayout['strips'] = []
  const badges: CutawayLayout['badges'] = []
  const inGround: { n: number, x: number }[] = []
  for (const c of changes) {
    for (const m of c.marks) {
      const [kind, id] = m.split(/:(.*)/s)
      let box: PxBox | undefined
      if (kind === 'ground') {
        const p = g.pieces.find(q => q.g.id === id)
        if (p) {
          strips.push({ x0: X(p.x0) + 1, x1: X(p.x1) - 1, y0: Y(Math.max(p.g.z, p.g.zEnd ?? p.g.z) + (p.g.hump?.height ?? 0)) - 3, y1: cutBottom - 3 })
          inGround.push({ n: c.n, x: X((p.x0 + p.x1) / 2) })
          continue
        }
        const q = g.tiers.flatMap(t => t.pieces).find(q => q.g.id === id)
        if (!q)
          continue
        box = { x0: X(q.x0) + 3, x1: X(q.x1) - 3, y0: Y(Math.max(q.g.z, q.g.zEnd ?? q.g.z)), y1: Y(q.base) + 5 }
      }
      if (kind === 'layer') {
        const q = beds.find(q => q.id === id)
        if (q) {
          strips.push({ x0: X(q.x0) + 1, x1: X(q.x1) - 1, y0: Y(q.top) + 1, y1: Y(q.bottom) - 1 })
          // On the edge away from the names, which start at the other one.
          badges.push({ n: c.n, x: Math.max(12, X(q.x0) + 4), y: Y((q.top + q.bottom) / 2) })
          hard.push({ x0: X(q.x0) - 7, x1: X(q.x0) + 15, y0: Y((q.top + q.bottom) / 2) - 10.5, y1: Y((q.top + q.bottom) / 2) + 10.5 })
        }
        continue
      }
      if (kind === 'level' || kind === 'link') {
        const q = kind === 'level' ? g.tiers.find(q => q.l.id === id) : g.links.find(q => q.l.id === id)
        box = q && boxOf('bottom' in q ? { x0: q.x0, x1: q.x1, z0: q.bottom, z1: q.top } : { x0: q.x0, x1: q.x1, z0: Math.min(q.z0, q.z1), z1: Math.max(q.z0, q.z1) + (q.l.kind === 'elevator' ? 9 : 3) }, Y)
      }
      else if (kind === 'cable') {
        const q = g.config.cables?.find(q => q.id === id)
        box = q && boxOf({ x0: Math.min(...q.line.map(p => p[0])), x1: Math.max(...q.line.map(p => p[0])), z0: Math.min(...q.line.map(p => p[1])), z1: Math.max(...q.line.map(p => p[1])) }, Y)
      }
      else if (kind === 'thing') {
        const t = g.things.find(q => q.t.id === id)
        box = t && boxOf(t.box, Y)
      }
      else if (kind === 'height') {
        const h = o.dimensions ? g.config.heights?.find(q => q.id === id) : undefined
        box = h && { x0: X(h.x) - 5, x1: X(h.x) + 5, y0: Y(Math.max(h.from, h.to)) - 4, y1: Y(Math.min(h.from, h.to)) + 4 }
      }
      else if (kind === 'span') {
        const s = o.dimensions ? g.config.spans?.find(q => q.id === id) : undefined
        box = s && { x0: X(Math.min(s.from, s.to)) - 3, x1: X(Math.max(s.from, s.to)) + 3, y0: Y(s.z) - 6, y1: Y(s.z) + 6 }
      }
      else {
        const [sid, part] = id.split('/')
        const b = g.buildings.find(q => q.s.id === sid)
        const l = b?.levels.find(q => q.f.id === part)
        const n = b?.s.liners?.find(q => q.id === part)
        const on = n ? b!.levels.find(q => q.f.id === n.floor) : l
        if (b && on) {
          // A floor's own room stops where another use begins, as its name does.
          const cut = n ? [] : (b.s.liners ?? []).filter(q => q.floor === on.f.id)
          const [a, z] = n
            ? linerSpan(b, n)
            : [Math.max(b.x0, ...cut.filter(q => q.side === 'left').map(q => linerSpan(b, q)[1])), Math.min(b.x1, ...cut.filter(q => q.side === 'right').map(q => linerSpan(b, q)[0]))]
          const mid = (a + z) / 2
          strips.push({ x0: X(a) + 2, x1: X(z) - 2, y0: Y(ceilingAt(b, on, mid) - SLAB) + 1, y1: Y(floorAt(b, on, mid)) - 1, slant: on.rise })
          // On a phone a number that covers several floors is written once, to leave room for names.
          if (w < 480 && badges.some(q => q.n === c.n))
            continue
          place1(c.n, { x0: X(a) + 2, x1: X(z) - 2, y0: Y(ceilingAt(b, on, mid) - SLAB) + 1, y1: Y(floorAt(b, on, mid)) - 1 }, true)
          continue
        }
        box = b && { x0: X(b.x0) - 2, x1: X(b.x1) + 2, y0: Y(b.top) - 2, y1: Y(b.z) }
      }
      if (!box)
        continue
      const pad = { x0: Math.max(2, box.x0 - 3), x1: Math.min(w - 2, box.x1 + 3), y0: box.y0 - 3, y1: box.y1 + 2 }
      strips.push(pad)
      place1(c.n, pad, false)
    }
  }
  inGround.sort((a, b) => a.x - b.x)
  spread(inGround.map(b => b.x), 21, 12, w - 12).forEach((x, i) => badges.push({ n: inGround[i].n, x, y: cutBottom - 14 }))
  for (const b of badges.slice(-inGround.length || badges.length))
    hard.push({ x0: b.x - 10.5, x1: b.x + 10.5, y0: b.y - 10.5, y1: b.y + 10.5 })

  /** A number on the edge of what it counts, on whichever corner is free. */
  function place1(n: number, b: PxBox, inside: boolean) {
    const [l, m, e] = [b.x0 + (inside ? 12 : 0), (b.x0 + b.x1) / 2, b.x1 - (inside ? 12 : 0)]
    const top = b.y0 + (inside ? 11 : 0)
    const spots: [number, number][] = [[l, top], [e, top], [m, top], [l, (b.y0 + b.y1) / 2], [e, (b.y0 + b.y1) / 2], [l, b.y1 - 10], [e, b.y1 - 10], [m, b.y0 - 16]]
    const near = (x: number, y: number) => badges.some(q => Math.hypot(q.x - x, q.y - y) < 21) || hard.some(h => x + 10 > h.x0 && x - 10 < h.x1 && y + 10 > h.y0 && y - 10 < h.y1)
    const [x, y] = spots.map(([x, y]) => [Math.max(11, Math.min(w - 11, x)), Math.max(11, y)] as const).find(([x, y]) => !near(x, y)) ?? [Math.max(11, Math.min(w - 11, m)), Math.max(11, top)]
    badges.push({ n, x, y })
    hard.push({ x0: x - 10.5, x1: x + 10.5, y0: y - 10.5, y1: y + 10.5 })
  }

  // ---- Measured lengths and heights, then names. Each takes the cheapest
  // free spot: clear of other words always, of people and things if it can.
  interface Spot { x: number, y: number, /** Where x is on the words. */ at: 0 | 0.5 | 1, /** Extra cost. */ c?: number }
  const lineH = font + 3
  const put = (id: string, texts: Words['lines'][], spots: Spot[], own?: PxBox, extra?: (b: PxBox) => number): PxBox | undefined => {
    let best: { cost: number, b: PxBox, t: Words['lines'] } | undefined
    texts.forEach((t, ti) => {
      const tw = Math.max(...t.map(l => measure(l.text, { size: l.num ? font + 0.5 : font, weight: l.num ? 700 : 600 })))
      const th = t.length * lineH
      for (const s of spots) {
        const x0 = s.x - tw * s.at - 4
        const b = { x0, x1: x0 + tw + 8, y0: s.y - th / 2 - 1, y1: s.y + th / 2 + 1 }
        if (b.x0 < 2 || b.x1 > w - 2 || b.y0 < 2 || b.y1 > cutBottom || hard.some(h => hits(h, b)))
          continue
        let cost = (s.c ?? 0) + ti * 6 + (extra?.(b) ?? 0)
        for (const q of soft) {
          if (own && q.b.x0 === own.x0 && q.b.y0 === own.y0)
            cost += overlap(q.b, b) * 0.4
          else
            cost += overlap(q.b, b) * q.k
        }
        if (!best || cost < best.cost - 0.01)
          best = { cost, b, t }
      }
    })
    if (!best) {
      dropped.push(id)
      return undefined
    }
    const { b, t } = best
    hard.push({ x0: b.x0 - 2, x1: b.x1 + 2, y0: b.y0 - 1, y1: b.y1 + 1 })
    words.push({ id, lines: t, x: (b.x0 + b.x1) / 2, y: b.y0 + font * 0.98 + 1, anchor: 'middle', size: font, plate: b })
    return b
  }
  const says = (label: string | undefined, value: string): Words['lines'][] => {
    if (!label || !o.labels)
      return [[{ text: value, num: true }]]
    const out: Words['lines'][] = [[{ text: `${label}: ${value}`, num: false }], [{ text: label, num: false }, { text: value, num: true }]]
    const two = wrap(label, measure(label, { size: font, weight: 600 }) * 0.62, font, 600, measure, 2)
    if (two.length > 1)
      out.push([...two.map(text => ({ text, num: false })), { text: value, num: true }])
    return out
  }

  // ---- Under the ground: each layer's name and depth beside or inside it,
  // then the pipe, the liner and the water. They have the soil to themselves.
  const below: { id: string, texts: Words['lines'][], x0: number, x1: number, y: number, tall: number, to?: readonly [number, number] }[] = []
  for (const q of beds) {
    if (!q.l.label || !(o.labels || o.dimensions))
      continue
    const depth = formatHeight(q.l.depth, units)
    const [x0, x1, y0, y1] = [X(q.x0), X(q.x1), Y(q.top), Y(q.bottom)]
    below.push({ id: `layer-${q.id}`, texts: o.dimensions ? says(q.l.label, depth) : [[{ text: q.l.label, num: false }]], x0, x1, y: (y0 + y1) / 2, tall: y1 - y0 })
    if (o.dimensions && y1 - y0 > 7) {
      const x = x1 - Math.min(9, (x1 - x0) * 0.12)
      lines.push({ d: `M ${x} ${y0} V ${y1}`, cls: 'dim cw-dim' }, { d: `${hTick(x, y0)} ${hTick(x, y1)}`, cls: 'dim dim--tick cw-dim' })
      soft.push({ b: { x0: x - 3, x1: x + 3, y0, y1 }, k: 5 })
    }
  }
  for (const p of g.pieces) {
    const { pipe, water, linerLabel, liner } = p.g
    const deep = beds.filter(q => q.piece === p.g.id)
    const [x0, x1] = deep.length ? [X(deep[0].x0), X(deep[0].x1)] : [X(p.x0), X(p.x1)]
    if (pipe && deep.length) {
      const [cx, cy, r] = [X(p.x0 + (pipe.x ?? p.g.width / 2)), Y(deep.at(-1)!.bottom + (pipe.up ?? 0.15) + pipe.size / 2), Math.max((pipe.size / 2) * S, 3)]
      hard.push({ x0: cx - r - 2, x1: cx + r + 2, y0: cy - r - 2, y1: cy + r + 2 })
      if (pipe.label && (o.labels || o.dimensions))
        below.push({ id: `pipe-${p.g.id}`, texts: o.dimensions ? says(pipe.label, formatHeight(pipe.size, units)) : [[{ text: pipe.label, num: false }]], x0: cx - r, x1: cx + r, y: cy, tall: 0, to: [cx, cy] })
    }
    if (water?.label && (o.labels || o.dimensions)) {
      const y = Y(p.base + water.depth)
      below.push({ id: `water-${p.g.id}`, texts: o.dimensions ? says(water.label, formatHeight(water.depth, units)) : [[{ text: water.label, num: false }]], x0: X(p.x0), x1: X(p.x1), y: Y(p.base + water.depth / 2), tall: 0, to: [X((p.x0 + p.x1) / 2), (y + Y(p.base)) / 2] })
    }
    if (liner && linerLabel && o.labels && deep.length)
      below.push({ id: `liner-${p.g.id}`, texts: [[{ text: linerLabel, num: false }]], x0, x1, y: Y(deep.at(-1)!.bottom + 0.25), tall: 0, to: [x1 - 2, Y(deep.at(-1)!.bottom + 0.3)] })
  }
  for (const v of g.config.volumes ?? []) {
    const q = beds.find(k => k.id === v.of[0])
    if (q && o.dimensions)
      below.push({ id: `volume-${v.id}`, texts: says(v.label ?? 'Soil', formatVolume(volumeOf(beds, v), units)), x0: X(q.x0), x1: X(q.x1), y: Y((q.top + q.bottom) / 2), tall: Y(q.bottom) - Y(q.top) })
  }
  for (const q of below) {
    const mid = (q.x0 + q.x1) / 2
    const spots: Spot[] = []
    // Inside it where it is thick enough, else out to one side at its own height.
    for (const k of q.to ? [] : [0, -0.25, 0.25, -0.4, 0.4]) {
      for (const f of [0.5, 0.3, 0.7])
        spots.push({ x: q.x0 + (q.x1 - q.x0) * f, y: q.y + k * q.tall, at: 0.5, c: Math.abs(k) * 8 + Math.abs(f - 0.5) * 6 })
    }
    for (const dy of [0, -9, 9, -18, 18, -30, 30, -44, 44, -58, 58]) {
      for (const dx of [12, 30, 56])
        spots.push({ x: q.x1 + dx, y: q.y + dy, at: 0, c: 4 + Math.abs(dy) * 0.12 + dx * 0.03 }, { x: q.x0 - dx, y: q.y + dy, at: 1, c: 4.5 + Math.abs(dy) * 0.12 + dx * 0.03 })
    }
    if (q.to) {
      for (const dy of [-20, 20, -32, 32, -46, 46])
        spots.push({ x: mid, y: q.y + dy, at: 0.5, c: 6 + Math.abs(dy) * 0.12 })
    }
    else {
      // Straight under its own column, for a narrow screen where the sides belong to the neighbors.
      const deep = Math.max(...beds.filter(k => X(k.x0) < mid && X(k.x1) > mid).map(k => Y(k.bottom)), q.y)
      for (const dy of [14, 30, 46])
        spots.push({ x: mid, y: deep + dy, at: 0.5, c: 9 + dy * 0.12 })
    }
    /** Over or under a neighbor's own layers, a name reads as theirs. */
    const strange = (b: PxBox) => beds.some(k => (X(k.x0) >= q.x1 - 1 || X(k.x1) <= q.x0 + 1) && (b.x0 + b.x1) / 2 > X(k.x0) && (b.x0 + b.x1) / 2 < X(k.x1)) ? 14 : 0
    const others = (b: PxBox) => strange(b) + (beds.some(k => X(k.x0) > q.x1 - 1 || X(k.x1) < q.x0 + 1 ? hits(b, { x0: X(k.x0), x1: X(k.x1), y0: Y(k.top), y1: Y(k.bottom) }) : false) ? 30 : 0)
    // Inside means wholly inside: a name half over the next layer would be read as that one's.
    const fits = (b: PxBox) => others(b) + (q.to || b.x0 >= q.x1 || b.x1 <= q.x0 ? 0 : b.y0 < q.y - q.tall / 2 - 1 || b.y1 > q.y + q.tall / 2 + 1 || b.x0 < q.x0 || b.x1 > q.x1 ? 60 : 0)
    const b = put(q.id, q.texts, spots, undefined, fits)
    if (b && (q.to || b.x0 >= q.x1 || b.x1 <= q.x0 || b.y0 > q.y + q.tall / 2)) {
      const right = b.x0 >= mid
      const [tx, ty] = q.to ?? [b.x0 < mid && b.x1 > mid ? mid : right ? q.x1 - 3 : q.x0 + 3, q.y]
      lines.push({ d: lead(b, tx, ty), cls: 'cw-lead' }, { d: `M ${tx - 2} ${ty} a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0`, cls: 'cw-lead cw-lead--end' })
    }
  }

  if (o.dimensions) {
    const byRank = <T extends { rank?: 1 | 2 }>(list: T[] = []) => [...list].sort((a, b) => (a.rank ?? 2) - (b.rank ?? 2))
    // The lines themselves are drawn always; keep words off all of them first.
    for (const s of g.config.spans ?? []) {
      const [a, b] = [X(Math.min(s.from, s.to)), X(Math.max(s.from, s.to))]
      const y = Y(s.z)
      lines.push({ d: `M ${a} ${y} H ${b}`, cls: 'dim cw-dim' }, { d: `${vTick(a, y)} ${vTick(b, y)}`, cls: 'dim dim--tick cw-dim' })
      soft.push({ b: { x0: a, x1: b, y0: y - 3, y1: y + 3 }, k: 6 })
    }
    for (const h of g.config.heights ?? []) {
      const [lo, hi] = [Y(Math.min(h.from, h.to)), Y(Math.max(h.from, h.to))]
      const x = X(h.x)
      lines.push({ d: `M ${x} ${lo} V ${hi}`, cls: 'dim cw-dim' }, { d: `${hTick(x, lo)} ${hTick(x, hi)}`, cls: 'dim dim--tick cw-dim' })
      soft.push({ b: { x0: x - 3, x1: x + 3, y0: hi - 5, y1: lo + 5 }, k: 6 })
    }
    // Slopes: an arrow over the surface, pointing downhill.
    const slopes = byRank(g.config.slopes).flatMap((s) => {
      const run = g.links.find(q => q.l.id === s.on)
      if (run) {
        // A ramp's or a gangway's: the arrow goes over its handrail.
        const at = (k: number) => [X(run.x0 + (run.x1 - run.x0) * k), Y(run.z0 + (run.z1 - run.z0) * k + 4) - 5] as const
        const [a, b] = run.z0 < run.z1 ? [at(0.8), at(0.2)] : [at(0.2), at(0.8)]
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
        const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
        const wing = (k: number) => `M ${b[0] - ux * 7 - k * uy * 4.5} ${b[1] - uy * 7 + k * ux * 4.5} L ${b[0]} ${b[1]}`
        lines.push({ d: `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} ${wing(1)} ${wing(-1)}`, cls: 'dim cw-dim' })
        soft.push({ b: { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), y0: Math.min(a[1], b[1]) - 4, y1: Math.max(a[1], b[1]) + 4 }, k: 6 })
        return [{ s, steep: formatSlope((Math.abs(run.z1 - run.z0) / (run.x1 - run.x0)) * 100), a, b }]
      }
      const p = g.pieces.find(q => q.g.id === s.on)
      const steep = p && slopeOf(p.g)
      if (!p || steep === undefined)
        return []
      const ramp = p.g.hump ? p.g.hump.ramp ?? 6 : p.g.channel ? channelFloor(p.g)[0] : p.g.width
      // Of a table's two ramps, the one with less standing on it.
      const busy = (a: number, z: number) => solids.reduce((n, q) => n + Math.max(0, Math.min(q.x1, z) - Math.max(q.x0, a)), 0)
      const far = (!!p.g.hump || !!p.g.channel) && busy(p.x1 - ramp, p.x1) < busy(p.x0, p.x0 + ramp)
      const at = (k: number) => {
        const u = far ? p.g.width - ramp * k : ramp * k
        return [X(p.x0 + u), Y(heightAt(p.g, u)) - 9] as const
      }
      const [a, b] = (p.g.zEnd ?? p.g.z + (p.g.channel ? -1 : 1)) > p.g.z ? [at(0.86), at(0.14)] : [at(0.14), at(0.86)]
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      const wing = (k: number) => `M ${b[0] - ux * 7 - k * uy * 4.5} ${b[1] - uy * 7 + k * ux * 4.5} L ${b[0]} ${b[1]}`
      lines.push({ d: `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} ${wing(1)} ${wing(-1)}`, cls: 'dim cw-dim' })
      soft.push({ b: { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), y0: Math.min(a[1], b[1]) - 4, y1: Math.max(a[1], b[1]) + 4 }, k: 6 })
      return [{ s, steep: slopeText(p.g)!, a, b }]
    })
    for (const { s, steep, a, b } of slopes) {
      const [m, y] = [(a[0] + b[0]) / 2, Math.min(a[1], b[1])]
      const spots: Spot[] = []
      for (const up of [0.8, 1.6, 2.4, 3.4]) {
        for (const x of [m, m - 24, m + 24, m - 50, m + 50])
          spots.push({ x, y: y - lineH * up - 2, at: 0.5, c: up * 4 + Math.abs(x - m) * 0.08 })
      }
      const box = put(`slope-${s.id}`, says(s.label ?? 'Slope', steep), spots)
      if (box && box.y1 < y - 14)
        lines.push({ d: lead(box, m, (a[1] + b[1]) / 2), cls: 'cw-lead' })
    }
    for (const s of byRank(g.config.spans)) {
      const [a, b] = [X(Math.min(s.from, s.to)), X(Math.max(s.from, s.to))]
      const [m, y] = [(a + b) / 2, Y(s.z)]
      const spots: Spot[] = []
      for (const up of [1, 1.8, 2.6]) {
        for (const x of [m, a, b])
          spots.push({ x, y: y - lineH * up - 2, at: x === m ? 0.5 : x === a ? 0 : 1, c: (up - 1) * 5 + (x === m ? 0 : 2) }, { x, y: y + lineH * up, at: x === m ? 0.5 : x === a ? 0 : 1, c: 3 + (up - 1) * 5 + (x === m ? 0 : 2) })
      }
      spots.push({ x: b + 6, y, at: 0, c: 3 }, { x: a - 6, y, at: 1, c: 3 })
      put(`span-${s.id}`, says(s.label, formatSpan(Math.abs(s.to - s.from), units)), spots)
    }
    for (const h of byRank(g.config.heights)) {
      const [lo, hi] = [Y(Math.min(h.from, h.to)), Y(Math.max(h.from, h.to))]
      const x = X(h.x)
      const spots: Spot[] = []
      const step = Math.max(8, (lo - hi) / 6)
      const m = (lo + hi) / 2
      for (const dir of [1, -1] as const) {
        for (const off of [7, 18, 30]) {
          for (let y = hi - 4 * lineH; y <= lo + 2 * lineH; y += step)
            spots.push({ x: x + dir * off, y, at: dir > 0 ? 0 : 1, c: (off - 7) * 0.2 + Math.max(0, hi - y, y - lo) * 0.25 + Math.abs(y - m) * 0.03 + (dir < 0 ? 0.5 : 0) })
        }
      }
      spots.push({ x, y: hi - lineH, at: 0.5, c: 2 }, { x, y: hi - 1.8 * lineH, at: 0.5, c: 3 }, { x, y: hi - 2.4 * lineH, at: 0.5, c: 4 })
      const b = put(`height-${h.id}`, says(h.label, formatHeight(Math.abs(h.to - h.from), units, h.inches)), spots)
      // Words that ended up away from their line get a leader.
      if (b && (b.y0 > lo + 2 || b.y1 < hi - 2 || b.x0 > x + 14 || b.x1 < x - 14))
        lines.push({ d: lead(b, x, Math.max(hi, Math.min(lo, m))), cls: 'cw-lead' })
    }
  }

  if (o.labels) {
    // Rooms first: a name has to sit in its own room.
    const named = new Set<string>()
    for (const b of g.buildings) {
      const rooms = [...(b.s.liners ?? []).map(l => ({ id: l.id, label: l.label, span: linerSpan(b, l), l: b.levels.find(q => q.f.id === l.floor) })), ...b.levels.map((l) => {
        const taken = (b.s.liners ?? []).filter(n => n.floor === l.f.id)
        return { id: l.f.id, label: l.f.label, span: [Math.max(b.x0, ...taken.filter(n => n.side === 'left').map(n => linerSpan(b, n)[1])), Math.min(b.x1, ...taken.filter(n => n.side === 'right').map(n => linerSpan(b, n)[0]))] as [number, number], l }
      })]
      for (const q of rooms) {
        if (!q.label || !q.l || named.has(q.label))
          continue
        named.add(q.label)
        const l = q.l
        const [a, z] = [X(q.span[0]) + 4, X(q.span[1]) - 4]
        const spots: Spot[] = []
        for (const t of [0.5, 0.3, 0.7, 0.15, 0.85]) {
          const ft = q.span[0] + t * (q.span[1] - q.span[0])
          const top = Y(ceilingAt(b, l, ft) - SLAB)
          for (const k of [0, 6, 14])
            spots.push({ x: X(ft), y: top + lineH / 2 + 3 + k, at: 0.5, c: Math.abs(t - 0.5) * 4 + k * 0.1 })
        }
        const inRoom = (box: PxBox) => box.x0 < a || box.x1 > z ? 14 + Math.max(a - box.x0, box.x1 - z) * 0.4 : 0
        const lab = [[{ text: q.label, num: false }], wrap(q.label, z - a - 8, font, 600, measure, 2).map(text => ({ text, num: false }))]
        put(`room-${b.s.id}-${q.id}`, lab, spots, undefined, inRoom)
      }
      if (b.s.label) {
        const top = Y(b.top)
        const spots: Spot[] = []
        for (const t of [0.5, 0.35, 0.65, 0.2, 0.8]) {
          for (const k of [0, 12, 26])
            spots.push({ x: X(b.x0 + t * b.s.width), y: top - lineH / 2 - 4 - k, at: 0.5, c: Math.abs(t - 0.5) * 4 + k * 0.1 })
        }
        put(`structure-${b.s.id}`, [[{ text: b.s.label, num: false }]], spots)
      }
    }
    for (const t of g.tiers) {
      // Its name sits under its ceiling, or over or under it where it has none.
      const roofed = t.l.kind === 'box' || t.l.kind === 'bored'
      const spots: Spot[] = []
      for (const k of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8, 0.1, 0.9]) {
        const x = X(t.x0 + k * (t.x1 - t.x0))
        for (const dy of [0, 8, 18, 30])
          spots.push({ x, y: roofed ? Y(t.top) + lineH / 2 + 4 + dy : Y(t.bottom) + lineH / 2 + 5 + dy, at: 0.5, c: (t.l.level ? 30 : 0) + Math.abs(k - 0.5) * 5 + dy * 0.1 }, { x, y: Y(roofed ? t.top + 2 : t.top) - lineH / 2 - 4 - dy * 1.6, at: 0.5, c: (t.l.level ? 0 : 12) + Math.abs(k - 0.5) * 5 + dy * 0.1 })
      }
      spots.push({ x: X(t.x1) + 10, y: Y((t.top + t.z) / 2), at: 0, c: 8 }, { x: X(t.x0) - 10, y: Y((t.top + t.z) / 2), at: 1, c: 8 })
      const outside = (b: PxBox) => roofed && b.y0 > Y(t.top) - 1 && b.y0 < Y(t.z) ? Math.max(0, X(t.x0) + 2 - b.x0, b.x1 - X(t.x1) + 2) * 0.6 : 0
      if (t.l.label) {
        const b = put(`level-${t.l.id}`, [[{ text: t.l.label, num: false }]], spots, undefined, outside)
        if (b && (b.y1 < Y(t.top) - 24 || b.x0 > X(t.x1) || b.x1 < X(t.x0)))
          lines.push({ d: lead(b, Math.max(X(t.x0) + 4, Math.min(X(t.x1) - 4, (b.x0 + b.x1) / 2)), Y(Math.min(t.top, t.z + 4))), cls: 'cw-lead' })
      }
      for (const p of t.pieces) {
        if (!p.g.label || named.has(p.g.label))
          continue
        named.add(p.g.label)
        const [m, y] = [(X(p.x0) + X(p.x1)) / 2, Y(Math.max(p.g.z, p.g.zEnd ?? p.g.z))]
        const at: Spot[] = []
        for (const dx of [0, -40, 40, -90, 90]) {
          for (const dy of [lineH / 2 + 4, lineH + 6, 2 * lineH + 6, 3 * lineH + 6])
            at.push({ x: m + dx, y: y + dy, at: 0.5, c: Math.abs(dx) * 0.05 + dy * 0.12 }, { x: m + dx, y: y - dy - 14, at: 0.5, c: 6 + Math.abs(dx) * 0.05 + dy * 0.1 })
        }
        const b = put(`ground-${p.g.id}`, o.dimensions ? says(p.g.label, formatSpan(p.g.width, units)) : [[{ text: p.g.label, num: false }]], at)
        if (b && (b.y0 > y + lineH + 4 || b.y1 < y - 24 || b.x1 < X(p.x0) || b.x0 > X(p.x1)))
          lines.push({ d: lead(b, m, y + 3), cls: 'cw-lead' })
      }
    }
    for (const q of g.links) {
      if (!q.l.label || named.has(q.l.label))
        continue
      named.add(q.l.label)
      const lift = q.l.kind === 'elevator'
      const [mx, my] = [X((q.x0 + q.x1) / 2), Y((q.z0 + q.z1) / 2 + (lift ? 5 : 1.5))]
      const spots: Spot[] = []
      for (const dy of [0, -16, 16, -32, 32, -50, 50, -70, 70]) {
        const half = lift ? X(q.x1) - mx : 0
        for (const dx of [12, 26, 44, 70])
          spots.push({ x: mx + half + dx, y: my + dy, at: 0, c: dx * 0.06 + Math.abs(dy) * 0.07 }, { x: mx - half - dx, y: my + dy, at: 1, c: dx * 0.06 + Math.abs(dy) * 0.07 })
        spots.push({ x: mx, y: my + dy, at: 0.5, c: Math.abs(dy) * 0.07 + 1 })
      }
      const b = put(`link-${q.l.id}`, [[{ text: q.l.label, num: false }]], spots)
      if (b)
        lines.push({ d: lead(b, lift ? Math.max(X(q.x0) + 2, Math.min(X(q.x1) - 2, b.x0 > mx ? 1e6 : -1e6)) : mx, lift ? Math.max(Y(q.z1 + 8), Math.min(Y(q.z0), (b.y0 + b.y1) / 2)) : my), cls: 'cw-lead' })
    }
    for (const c of g.config.cables ?? []) {
      if (!c.label || named.has(c.label))
        continue
      named.add(c.label)
      const [xa, xb] = [Math.min(...c.line.map(p => p[0])), Math.max(...c.line.map(p => p[0]))]
      const spots: Spot[] = []
      for (const k of [0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9]) {
        const x = xa + (xb - xa) * k
        for (const dy of [5, 14, 26, 40])
          spots.push({ x: X(x), y: Y(cableAt(c, x) ?? 0) - lineH / 2 - dy, at: 0.5, c: Math.abs(k - 0.5) * 5 + dy * 0.1 }, { x: X(x), y: Y(cableAt(c, x) ?? 0) + lineH / 2 + dy, at: 0.5, c: 2 + Math.abs(k - 0.5) * 5 + dy * 0.1 })
      }
      put(`cable-${c.id}`, [[{ text: c.label, num: false }]], spots)
    }
    for (const t of g.things) {
      const label = t.t.label
      if (!label || named.has(label))
        continue
      named.add(label)
      // Things that share a name are named once, on whichever has the best spot.
      const group = g.things.filter(q => q.t.label === label)
      const spots: (Spot & { of: number })[] = []
      group.forEach((q, i) => {
        const b = boxOf(q.box, Y)
        const mid = (b.x0 + b.x1) / 2
        for (let k = 0; b.y0 - 4 - lineH / 2 - k > 4 && k < 170; k += 9) {
          for (const dx of [0, -26, 26, -56, 56, -90, 90])
            spots.push({ x: mid + dx, y: b.y0 - lineH / 2 - 4 - k, at: 0.5, c: k * 0.09 + Math.abs(dx) * 0.06, of: i })
        }
        for (const y of [b.y0 + lineH / 2 + 2, (b.y0 + b.y1) / 2])
          spots.push({ x: b.x1 + 5, y, at: 0, c: 1.5, of: i }, { x: b.x0 - 5, y, at: 1, c: 1.5, of: i })
        // Inside something big: a bus, a tree's crown.
        if (b.x1 - b.x0 > 60)
          spots.push({ x: mid, y: b.y0 + lineH / 2 + 5, at: 0.5, c: 5, of: i })
      })
      const texts = [[{ text: label, num: false }]]
      const two = wrap(label, measure(label, { size: font, weight: 600 }) * 0.62, font, 600, measure, 2)
      if (two.length > 1)
        texts.push(two.map(text => ({ text, num: false })))
      const b = put(`thing-${t.t.id}`, texts, spots, boxOf(t.box, Y))
      if (b) {
        // Tie it to the nearest of its group when it isn't right beside it.
        const near = group.map(q => boxOf(q.box, Y)).map(q => ({ q, gap: Math.max(0, q.y0 - b.y1, b.y0 - q.y1) + Math.max(0, q.x0 - b.x1, b.x0 - q.x1) })).sort((m, n) => m.gap - n.gap)[0]
        const mid = (near.q.x0 + near.q.x1) / 2
        if (near.gap > 7 || (b.y1 <= near.q.y0 && (mid < b.x0 || mid > b.x1)))
          lines.push({ d: lead(b, mid, near.q.y0 + Math.min(4, (near.q.y1 - near.q.y0) / 2)), cls: 'cw-lead' })
      }
    }
  }

  return { w, H, view, ann, ay, left, right, inset, lines, insetLines, words, strips, badges, dropped }
}

// ---------------------------------------------------------------------------

const vTick = (x: number, y: number) => `M ${x - 3.5} ${y + 3.5} L ${x + 3.5} ${y - 3.5} M ${x} ${y - 5} V ${y + 5}`
const hTick = (x: number, y: number) => `M ${x - 3.5} ${y + 3.5} L ${x + 3.5} ${y - 3.5} M ${x - 5} ${y} H ${x + 5}`

const hits = (a: PxBox, b: PxBox) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0
/** How much of a label something covers, 0 to about 20. */
function overlap(q: PxBox, b: PxBox): number {
  const [ox, oy] = [Math.min(q.x1, b.x1) - Math.max(q.x0, b.x0), Math.min(q.y1, b.y1) - Math.max(q.y0, b.y0)]
  return ox > 0 && oy > 0 ? 2 + 18 * (ox * oy) / ((b.x1 - b.x0) * (b.y1 - b.y0)) : 0
}

/** A leader from the nearest edge of a label to a point. */
function lead(b: PxBox, x: number, y: number): string {
  const fx = Math.max(b.x0 + 6, Math.min(b.x1 - 6, x))
  const fy = y > b.y1 ? b.y1 : y < b.y0 ? b.y0 : (b.y0 + b.y1) / 2
  const sx = y >= b.y0 && y <= b.y1 ? (x > b.x1 ? b.x1 : b.x0) : fx
  return `M ${sx} ${fy} L ${x} ${y}`
}

/** Breaks words into lines no wider than `room`, at most `most` of them. */
function wrap(text: string, room: number, size: number, weight: 600 | 700, measure: Measure, most: number): string[] {
  const out: string[] = []
  for (const word of text.split(' ')) {
    const line = out.length ? `${out.at(-1)} ${word}` : word
    if (out.length && (measure(line, { size, weight }) <= room || out.length === most))
      out[out.length - 1] = line
    else
      out.push(word)
  }
  return out
}

/** The two outer tangent lines from a small circle to a big one. */
function tangents(x0: number, y0: number, r0: number, x1: number, y1: number, r1: number): string {
  const dist = Math.hypot(x1 - x0, y1 - y0)
  if (dist <= Math.abs(r1 - r0))
    return ''
  const base = Math.atan2(y1 - y0, x1 - x0)
  const a = Math.acos((r0 - r1) / dist)
  return [a, -a].map(t => `M ${x0 + r0 * Math.cos(base + t)} ${y0 + r0 * Math.sin(base + t)} L ${x1 + r1 * Math.cos(base + t)} ${y1 + r1 * Math.sin(base + t)}`).join(' ')
}

