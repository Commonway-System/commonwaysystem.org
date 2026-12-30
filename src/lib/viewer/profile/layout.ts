// Fits a measured side view into a drawing: the scale, which stretches of a
// long ramp are left out at a break mark, and where every label goes. Pixels.

import type { Measure } from '../art/text'
import { spread } from '../geometry'
import { formatLength } from '../state'
import type { Change, Units } from '../types'
import { crossedName, groundAt, pathAt } from './compile'
import type { ProfileGeometry } from './compile'

/** A stretch of the path that is drawn: feet along it, and where it starts in the drawing. */
export interface Piece { x0: number, x1: number, px0: number, px1: number }

export interface TextLabel {
  id: string
  x: number
  y: number
  text: string
  anchor: 'start' | 'middle' | 'end'
  size: number
  cls: string
  tracking: number
  /** Text drawn over the scene sits on a plate this wide. */
  plate?: { x: number, y: number, w: number, h: number }
}

export interface ProfileLayout {
  w: number
  H: number
  S: number
  pieces: Piece[]
  gaps: { x0: number, x1: number, top: number }[]
  /** Pixel x of a spot along the path; inside a left-out stretch, the break mark's middle. */
  X: (ft: number) => number
  Y: (z: number) => number
  sceneTop: number
  cutBottom: number
  lines: { d: string, cls: string }[]
  labels: TextLabel[]
  /** Where people shouldn't stand, because a label is there. */
  keepClear: [number, number][]
  strips: { x: number, w: number, y: number, h: number }[]
  badges: { n: number, x: number, y: number, tx: number, ty: number, ring: boolean }[]
}

/** The most px a foot may take, as in the cross-section. */
const WIDEST_SCALE = 14
const FONT = 12

interface Options {
  g: ProfileGeometry
  w: number
  /** Height to fit into, or null for the drawing's natural height. */
  availH: number | null
  units: Units
  labels: boolean
  dimensions: boolean
  changes: Change[]
  measure: Measure
}

export const treeHeight = 20

export function layoutProfile({ g, w, availH, units, labels: showLabels, dimensions, changes, measure }: Options): ProfileLayout {
  const narrow = w < 480
  const len = (ft: number) => formatLength(Math.round(ft * 10) / 10, units)
  const long = (ft: number) => formatLength(Math.round(ft), units)

  // ---- Height, in feet: what has to fit above and below the ground.
  const tall = g.segments.some(s => s.items?.some(i => ['tree', 'street-light', 'utility-pole', 'sound-wall'].includes(i.type)))
  const vehicle = g.crosses === 'water' ? 0 : g.crosses === 'rail' ? 12 : g.segments.some(s => s.type === 'transit-lane' || s.vehicle === 'bus' || s.vehicle === 'truck') ? 11 : 7
  const zTop = Math.max(treeHeight, g.pathZ + Math.max(7, g.under ? 0 : (g.config.railing ?? 3.5) + 0.5), g.level + (tall ? 22 : vehicle)) + 1.5
  const zBot = Math.min(0, g.pathZ, g.level - (g.crosses === 'water' ? 5 : 0))

  // ---- Scale: the crossing and enough of each side to read, or the whole
  // length where that is nearly as big. Full view may have to go smaller.
  const core = 2 * g.half
  const want = narrow ? (core > 90 ? 18 : 24) : core > 90 ? 32 : 42
  const close = Math.min(WIDEST_SCALE, w / (core + 2 * want))
  const whole = Math.min(WIDEST_SCALE, w / (2 * (g.half + g.ramp + 10)))
  const byWidth = whole >= close * 0.8 ? whole : close
  const breaksAt = (scale: number) => g.ramp > 0 && g.ramp + 6 > w / 2 / scale - g.half

  // ---- Rows above and below.
  const marked = changes.some(c => c.marks.length || c.segments.length)
  const bracket = showLabels || dimensions
  const badgeRow = marked ? 26 : 0
  const sceneTop = badgeRow + (bracket ? 28 : 4)
  let notes = noteLines(breaksAt(byWidth))
  // On a phone a ramp's name takes two lines, "RAMP" over "5%".
  const stacked = showLabels && g.ramp > 0 && narrow
  const rowH = (stacked ? FONT + 2 : 0) + (showLabels ? FONT + 10 : 8) + (dimensions ? FONT + 10 + FONT + 16 : 0)
  const below = 8 + rowH + (notes.length ? 6 + notes.length * (FONT + 4) : 0)

  const cap = availH === null ? byWidth : (availH - sceneTop - below - 14) / (zTop - zBot + 3)
  const S = Math.max(1, Math.min(cap, byWidth))
  const broken = breaksAt(S)
  if (!broken)
    notes = noteLines(false)
  const side = w / 2 / S - g.half
  const gapPx = narrow ? 10 : 13

  // ---- The stretches drawn.
  const pieces: Piece[] = []
  if (!broken) {
    pieces.push({ x0: -w / 2 / S, x1: w / 2 / S, px0: 0, px1: w })
  }
  else {
    const room = side - gapPx / S
    const flat = Math.min(11, room * 0.32)
    const foot = Math.min(9, (room - flat) * 0.38)
    const top = room - flat - foot
    const end = g.half + g.ramp
    const a = (flat + foot) * S
    pieces.push({ x0: -end - flat, x1: -end + foot, px0: 0, px1: a })
    pieces.push({ x0: -g.half - top, x1: g.half + top, px0: a + gapPx, px1: w - a - gapPx })
    pieces.push({ x0: end - foot, x1: end + flat, px0: w - a, px1: w })
  }
  const X = (ft: number) => {
    const p = pieces.find(q => ft >= q.x0 - 1e-6 && ft <= q.x1 + 1e-6)
    if (p)
      return p.px0 + (ft - p.x0) * S
    if (ft < pieces[0].x0)
      return pieces[0].px0
    const after = pieces.findIndex(q => ft < q.x0)
    return after > 0 ? (pieces[after - 1].px1 + pieces[after].px0) / 2 : w
  }
  const cutH = Math.max(3 * S, 16)
  const spare = availH === null ? 0 : Math.max(0, availH - sceneTop - below - cutH - (zTop - zBot) * S)
  const Y = (z: number) => sceneTop + spare + (zTop - z) * S
  const cutBottom = Y(zBot) + cutH
  const gapTop = Y(Math.max(g.pathZ, 0) + 9)
  const gaps = pieces.slice(1).map((p, i) => ({ x0: pieces[i].px1, x1: p.px0, top: gapTop }))

  // ---- Lines and labels.
  const lines: ProfileLayout['lines'] = []
  const labels: TextLabel[] = []
  const keepClear: [number, number][] = []
  const tick = (x: number, y: number) => `M ${x - 3.5} ${y + 3.5} L ${x + 3.5} ${y - 3.5} M ${x} ${y - 5} V ${y + 5}`
  const hTick = (x: number, y: number) => `M ${x - 3.5} ${y + 3.5} L ${x + 3.5} ${y - 3.5} M ${x - 5} ${y} H ${x + 5}`
  const LABEL = { size: FONT, weight: 600 as const, tracking: 0.04 }
  const NUM = { size: FONT + 1, weight: 700 as const, tracking: 0.02 }
  /** The first wording that fits. */
  const fit = (options: string[], room: number, style = LABEL as { size: number, weight: 600 | 700, tracking: number }) => options.find(t => measure(t, style) <= room)
  const caps = (s: string) => s.toUpperCase()

  // The crossed thing, bracketed over the drawing.
  const [cx0, cx1] = [X(-g.width / 2), X(g.width / 2)]
  const name = crossedName(g)
  if (bracket) {
    const y = badgeRow + 20
    const text = fit([[showLabels ? caps(name) : '', dimensions ? `${len(g.width)}${showLabels ? ' WIDE' : ''}` : ''].filter(Boolean).join(' · '), [showLabels ? caps(name) : '', dimensions ? len(g.width) : ''].filter(Boolean).join(' · '), dimensions ? len(g.width) : caps(name)], w - 8)
    lines.push({ d: `M ${cx0} ${y} H ${cx1}`, cls: 'dim' }, { d: `${tick(cx0, y)} ${tick(cx1, y)}`, cls: 'dim dim--tick' })
    lines.push({ d: `M ${cx0} ${y + 6} V ${Y(g.level)} M ${cx1} ${y + 6} V ${Y(g.level)}`, cls: 'guide' })
    if (text)
      labels.push({ id: 'crossed', x: w / 2, y: y - 7, text, anchor: 'middle', size: FONT, cls: 't t--label', tracking: 0.04, plate: marked ? { x: w / 2 - measure(text, LABEL) / 2 - 3, y: y - 7 - FONT, w: measure(text, LABEL) + 6, h: FONT + 4 } : undefined })
  }

  // Heights, inside the drawing. Each takes the first wording and side that
  // is clear of the labels before it, or is left out.
  const placed: { x0: number, x1: number, y0: number, y1: number }[] = []
  const plate = (id: string, options: { text: string, x: number, side: 1 | -1 | 0, y: number }[], stand?: number, always = false) => {
    // The words stay a size under the numbers below the drawing.
    const style = id === 'headroom' ? NUM : { ...LABEL, tracking: id === 'ground' ? 0.02 : 0 }
    const tries = options.map((o) => {
      const tw = measure(o.text, style)
      const off = marked ? 13 : 7
      const x0 = o.side === 0 ? o.x - tw / 2 : o.side > 0 ? o.x + off : o.x - off - tw
      return { o, tw, box: { x0: x0 - 3, x1: x0 + tw + 3, y0: o.y - FONT / 2 - 3, y1: o.y + FONT / 2 + 4 } }
    })
    const free = tries.filter(({ box: b }) => b.x0 >= 2 && b.x1 <= w - 2 && !placed.some(p => p.x0 < b.x1 && p.x1 > b.x0 && p.y0 < b.y1 && p.y1 > b.y0))
    // Clear of the break marks if it can be.
    const ok = free.find(({ box: b }) => !gaps.some(q => q.x0 - 1 < b.x1 && q.x1 + 1 > b.x0)) ?? (id === 'ground' ? undefined : free.at(-1)) ?? (always ? tries.at(-1) : undefined)
    if (!ok)
      return
    const { o, box: b } = ok
    placed.push(b)
    // People keep out from under a label that would cover them.
    if (stand !== undefined && b.y1 > stand - 6.8 * S && b.y0 < stand)
      keepClear.push([b.x0 - 1.2 * S, b.x1 + 1.2 * S])
    labels.push({ id, x: b.x0 + 3, y: o.y + FONT * 0.38, text: o.text, anchor: 'start', size: style.size, cls: id === 'headroom' ? 't t--num' : 't t--label', tracking: style.tracking, plate: { x: b.x0, y: b.y0, w: b.x1 - b.x0, h: b.y1 - b.y0 } })
  }
  const pathWay = g.pathZ < 0 ? 'down' : 'up'
  const levelWay = g.level < 0 ? 'down' : 'up'
  const at = { headroom: { x: 0, y: 0 }, path: { x: X(0), y: Y(g.pathZ) }, level: { x: X(0), y: Y(g.level) }, ramps: { x: X(g.half + Math.min(g.ramp / 2, side / 4)), y: Y(pathAt(g, g.half + Math.min(g.ramp / 2, side / 4))) }, crossing: { x: w / 2, y: Y(g.level) } }
  {
    // Clear height, just inside the edge of what's crossed.
    const walled = g.level < 0 && g.sides === 'wall'
    const hx = X(g.under ? -g.width / 2 + 2 : -g.width / 2 + (walled ? 1.5 : -1.5))
    const [z0, z1] = g.under ? [g.pathZ, g.pathZ + g.headroom] : [g.level, g.level + g.headroom]
    at.headroom = { x: hx, y: Y((z0 + z1) / 2) }
    if (dimensions) {
      lines.push({ d: `M ${hx} ${Y(z0)} V ${Y(z1)}`, cls: 'dim' }, { d: `${hTick(hx, Y(z0))} ${hTick(hx, Y(z1))}`, cls: 'dim dim--tick' })
      keepClear.push([hx - 1.4 * S, hx + 1.4 * S])
      const y = Math.max(Y(z1) + FONT * 0.9 + 1, Math.min(Y(z1 - 1.7), Y(z0 + 7.6)))
      plate('headroom', [{ text: `${len(g.headroom)} clear`, x: hx, side: 1, y }, { text: len(g.headroom), x: hx, side: 1, y }], g.under ? Y(z0) : undefined, true)
    }
  }
  if (dimensions) {
    // The heights the path and the road each move from the original ground.
    const vx = X(g.half + (g.under ? 0 : 1.5))
    const parts: number[] = [0]
    if (g.pathZ)
      parts.push(g.pathZ)
    const together = g.under && g.level > 0
    if (together)
      parts.push(g.level)
    if (parts.length > 1) {
      const [lo, hi] = [Math.min(...parts), Math.max(...parts)]
      lines.push({ d: `M ${vx} ${Y(lo)} V ${Y(hi)}`, cls: 'dim' }, { d: parts.map(z => hTick(vx, Y(z))).join(' '), cls: 'dim dim--tick' })
      if (g.under)
        keepClear.push([vx - 1.4 * S, vx + 1.4 * S])
    }
    if (g.pathZ) {
      const y = g.under ? Y(g.pathZ / 2) : Math.max(Y(g.pathZ / 2), Y(g.pathZ - g.depth) + FONT)
      at.path = { x: vx, y }
      const t = [`Path ${pathWay} ${len(Math.abs(g.pathZ))}`, `${len(Math.abs(g.pathZ))} ${pathWay}`]
      plate('path', [{ text: t[0], x: vx, side: 1, y }, { text: t[1], x: vx, side: 1, y }, { text: t[1], x: vx, side: -1, y }], Y(g.pathZ))
    }
    if (g.level) {
      const word = g.crosses === 'road' ? 'Road' : g.crosses === 'rail' ? 'Tracks' : 'Water'
      const t = [`${word} ${levelWay} ${len(Math.abs(g.level))}`, `${len(Math.abs(g.level))} ${levelWay}`]
      const y = Y(g.level / 2)
      if (together) {
        at.level = { x: vx, y }
        plate('level', [{ text: t[0], x: vx, side: 1, y }, { text: t[1], x: vx, side: 1, y }])
      }
      else {
        const lx = X(g.width / 2 + (g.under ? 1 : g.sides === 'wall' ? -1.5 : 2))
        const top = Y(0)
        lines.push({ d: `M ${lx} ${top} V ${Y(g.level)}`, cls: 'dim' }, { d: `${hTick(lx, top)} ${hTick(lx, Y(g.level))}`, cls: 'dim dim--tick' })
        at.level = { x: lx, y }
        plate('level', [{ text: t[0], x: lx, side: 1, y }, { text: t[0], x: lx, side: -1, y }, { text: t[1], x: lx, side: 1, y }, { text: t[1], x: lx, side: -1, y }])
      }
    }
  }
  // The original ground, dashed wherever something has moved away from it.
  if (g.pathZ < 0 || g.level !== 0) {
    const reach = Math.max(g.under ? g.half + g.ramp : 0, g.width / 2 + Math.abs(g.level) * (g.level > 0 ? 2 : g.sides === 'slope' ? 1.5 : 0) + 2)
    for (const p of pieces) {
      // A road that stays at ground level marks the line itself.
      const e = g.width / 2 + 1.5
      for (const [r0, r1] of g.level === 0 ? [[-reach, -e], [e, reach]] : [[-reach, reach]]) {
        const [a, b] = [Math.max(p.x0, r0), Math.min(p.x1, r1)]
        if (b > a)
          lines.push({ d: `M ${p.px0 + (a - p.x0) * S} ${Y(0)} H ${p.px0 + (b - p.x0) * S}`, cls: 'pf-ground' })
      }
    }
    if (showLabels) {
      const mid = pieces[pieces.length > 1 ? 1 : 0]
      const edge = Math.max(mid.x0, -reach)
      const y = Y(0) - FONT / 2 - 5
      const yLow = Y(0) + FONT / 2 + 5
      const spots = g.under
        ? [y, yLow].flatMap(yy => [(X(edge) + X(-g.half)) / 2, X(-g.width / 2 - 2) + 2].map((x, i) => ({ x, side: (i ? -1 : 0) as -1 | 0, y: yy })))
        : [{ x: X(-g.width / 2) + 8, side: 1 as const, y: yLow }, { x: X(-g.width / 2) + 8, side: 1 as const, y: yLow + 12 }]
      plate('ground', ['Original ground', 'Ground level'].flatMap(text => spots.map(s => ({ text, ...s }))), undefined)
    }
  }

  // ---- The row under the drawing: ramp, crossing, ramp.
  const xs = g.ramp ? [-g.half - g.ramp, -g.half, g.half, g.half + g.ramp] : [-g.half, g.half]
  let y = cutBottom + 8
  if (stacked)
    y += FONT + 2
  const nameY = y + FONT
  if (showLabels)
    y += FONT + 10
  const rowY = y
  if (showLabels || dimensions) {
    lines.push({ d: `M ${X(xs[0])} ${rowY} H ${X(xs.at(-1)!)}`, cls: 'dim' }, { d: xs.map(x => tick(X(x), rowY)).join(' '), cls: 'dim dim--tick' })
    lines.push({ d: xs.map(x => `M ${X(x)} ${Y(pathAt(g, x)) + 4} V ${rowY - 6}`).join(' '), cls: 'guide' })
    const cells = xs.slice(1).map((x, i) => ({ a: X(xs[i]), b: X(x), ft: x - xs[i], ramp: g.ramp > 0 && i !== 1 }))
    cells.forEach((c, i) => {
      // A ramp's words may run out over the unnamed flat stretch beside it.
      const past = stacked ? 8 : -3
      const [lo, hi] = [i === 0 && c.ramp ? 2 : c.a - (c.ramp ? past : -3), i === 2 ? w - 2 : c.b + (c.ramp ? past : -3)]
      const mid = Math.max(lo, Math.min(hi, (c.a + c.b) / 2))
      const put = (id: string, options: string[], style: typeof LABEL | typeof NUM, yy: number, cls: string) => {
        const text = fit(options, hi - lo, style)
        if (!text)
          return
        const half = measure(text, style) / 2
        labels.push({ id: `${id}-${i}`, x: Math.max(lo + half, Math.min(hi - half, mid)), y: yy, text, anchor: 'middle', size: style.size, cls, tracking: style.tracking })
      }
      if (stacked && c.ramp)
        put('top', ['RAMP'], LABEL, nameY - FONT - 2, 't t--label')
      if (stacked && c.ramp)
        put('cell', [`${g.grade}%`], LABEL, nameY, 't t--label')
      else if (showLabels)
        put('cell', c.ramp ? [`RAMP, ${g.grade}% SLOPE`, `RAMP, ${g.grade}%`, `${g.grade}%`] : g.under ? [g.config.label ? 'UNDERPASS' : `UNDER THE ${caps(name)}`, 'UNDERPASS', 'UNDER'] : ['BRIDGE'], LABEL, nameY, 't t--label')
      if (dimensions)
        put('len', [long(c.ft)], NUM, rowY + FONT + 6, 't t--num')
    })
    // The line itself breaks where a ramp does.
    for (const gap of gaps) {
      const x = (gap.x0 + gap.x1) / 2
      lines.push({ d: `M ${x - 4} ${rowY + 5} L ${x} ${rowY - 5} M ${x} ${rowY + 5} L ${x + 4} ${rowY - 5}`, cls: 'dim' })
    }
  }
  if (dimensions) {
    const y2 = rowY + FONT + 14
    const total = xs.at(-1)! - xs[0]
    const text = fit([`END TO END · ${long(total)}${g.climb ? ` · CLIMB OF ${len(g.climb)}` : ' · NO CLIMB'}`, `${long(total)} · ${g.climb ? `CLIMB ${len(g.climb)}` : 'NO CLIMB'}`], w - 8, NUM)
    lines.push({ d: `M ${X(xs[0])} ${y2} H ${X(xs.at(-1)!)}`, cls: 'dim' }, { d: `${tick(X(xs[0]), y2)} ${tick(X(xs.at(-1)!), y2)}`, cls: 'dim dim--tick' })
    if (text)
      labels.push({ id: 'total', x: w / 2, y: y2 + FONT + 6, text, anchor: 'middle', size: FONT + 1, cls: 't t--num', tracking: 0.02 })
  }
  const H = cutBottom + below
  notes.forEach((text, i) => labels.push({ id: `note-${i}`, x: 4, y: H - 5 - (notes.length - 1 - i) * (FONT + 4), text, anchor: 'start', size: FONT, cls: 't-soft', tracking: 0.02 }))

  function noteLines(cut: boolean): string[] {
    if (!showLabels)
      return []
    const kind = g.config.ramps && g.config.ramps !== 'straight' && g.ramp ? `${g.config.ramps === 'spiral' ? 'Spiral' : 'Switchback'} ramps, drawn straight` : ''
    const parts = [
      kind && cut ? `${kind} and shortened at the zigzags` : kind || (cut ? 'Ramps shortened at the zigzags' : ''),
      g.landings ? `Level landings every ${formatLength(2.5, units)} of height` : '',
      g.config.pathWidth && dimensions ? `Path ${len(g.config.pathWidth)} wide` : '',
    ].filter(Boolean).map(t => t.replace(/(\d) (?=ft|m)/g, '$1\u00A0'))
    const out: string[] = []
    for (const word of parts.join(' · ').split(' ').filter(Boolean)) {
      const line = out.length ? `${out.at(-1)} ${word}` : word
      if (out.length && measure(line, { size: FONT, weight: 600, tracking: 0.02 }) <= w - 10)
        out[out.length - 1] = line
      else
        out.push(word)
    }
    return out
  }

  // ---- What changed: highlighted strips, rings on heights and ramps, numbers on top.
  const strips: ProfileLayout['strips'] = []
  const targets: { n: number, tx: number, ty: number, ring: boolean }[] = []
  for (const c of changes) {
    for (const id of c.segments) {
      const i = g.segments.findIndex(s => s.id === id)
      if (i < 0)
        continue
      const x0 = -g.width / 2 + g.segments.slice(0, i).reduce((a, s) => a + s.width, 0)
      const wd = g.segments[i].width
      const h = 8 * S
      strips.push({ x: X(x0) + 1, w: Math.max(2, wd * S - 2), y: Y(g.level) - h, h: h + 3 })
      targets.push({ n: c.n, tx: X(x0 + wd / 2), ty: Y(g.level) - h, ring: false })
    }
    for (const m of c.marks) {
      const p = at[m as keyof typeof at]
      if (p)
        targets.push({ n: c.n, tx: p.x, ty: p.y, ring: true })
    }
  }
  targets.sort((a, b) => a.tx - b.tx)
  const bx = spread(targets.map(t => t.tx), 22, 12, w - 12)
  const badges = targets.map((t, i) => ({ ...t, x: bx[i], y: 13 }))

  return { w, H: availH === null ? H : Math.max(availH, H), S, pieces, gaps, X, Y, sceneTop, cutBottom, lines, labels, keepClear, strips, badges }
}

/** Where a tree can stand on the flat ground at either end: feet along the path. */
export function treeSpots(g: ProfileGeometry, L: ProfileLayout): number[] {
  const end = g.half + g.ramp
  const [first, last] = [L.pieces[0], L.pieces.at(-1)!]
  const spots: number[] = []
  if (-end - first.x0 > 7)
    spots.push(first.x0 + Math.min(6, (-end - first.x0) / 2))
  if (last.x1 - end > 7)
    spots.push(last.x1 - Math.min(5, (last.x1 - end) / 2))
  return spots.filter(x => Math.abs(groundAt(g, x)) < 0.01)
}
