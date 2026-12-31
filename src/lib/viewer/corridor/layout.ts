// Fits a corridor to a box, in pixels. plan.ts and scene.ts give the road in
// feet; this decides which way it runs, how big a foot is, where the road folds
// into a second row, and where every word goes. Nothing here overlaps: headers
// and callouts have their own space beside the road, and a stretch too short
// for its own words is drawn longer (only what is drawn, never the number).
//
// Wide: road left to right. Stretch names over it, callouts under it.
// Narrow: road top to bottom on the left, all words in a column beside it.

import type { Measure } from '../art'
import { FONT } from '../junction/labels'
import { formatLength } from '../state'
import type { Change, Units } from '../types'
import { type Plan, planCorridor } from './plan'
import { buildRow, extent, type Lit, type Margin, type Row } from './scene'
import type { CorridorConfig, RoadSign, Stretch } from './types'

export const NARROW = 560
export const LINE = 15
export const NAME = 13.5
export const BADGE = 9.5
/** The speed plate beside a stretch's name. */
export const PLATE = { w: 34, h: 36 }
const TRACK = 0.01
/** Browsers round letters differently from one another: a little room over what was measured, px. */
const SLACK = 3
/** The most a foot takes on a narrow screen, px, so a tablet's road isn't endless. */
const TALL = 2.1
/** The most a foot may take, px, in the page and in the full view. */
const CAP = [2.7, 4.2]
/** Below this a road of four stretches or more folds, wide only. */
const FOLD = 1.2
/** Land drawn beside the road, ft: wide, narrow. */
const MARGIN = [26, 15]
/** A sign's reach past the edge of the public way, px: to its middle, and in all. */
const REACH = { wide: { mid: 21, all: 42 }, tall: { mid: 22, all: 43 } }
/** The least the road keeps between the signs' land on a narrow screen, px. */
const ROADWAY = 60
/** The gutters a folded road's return line runs in. */
const GUTTER = 20

type XY = [number, number]
export interface Rect { x: number, y: number, w: number, h: number }
export interface Header { key: string, x: number, y: number, speed?: { big: string, small: string, x: number, y: number }, name: { x: number, y: number, lines: string[] }, sub: { x: number, y: number, lines: string[] }, badges: { n: number, at: XY }[] }
export interface Callout { key: string, x: number, y: number, lines: string[], center: boolean, lead: string, dot?: XY, n?: number, w: number }
export interface Fitted { box: Rect, row: Row, S: number, at: (u: number, v: number) => XY, origin: XY }
export interface CorridorLayout {
  w: number
  H: number
  vertical: boolean
  rows: Fitted[]
  headers: Header[]
  callouts: Callout[]
  /** Length lines, with their words. */
  dims: { key: string, d: string, text: string, x: number, y: number, center: boolean }[]
  /** Thin lines that part one stretch's words from the next. */
  dividers: string[]
  /** The way back from the end of one row to the start of the next. */
  folds: { d: string, head: string }[]
  marks: { key: string, d: string, n?: number, at: XY }[]
  posts: { sign: RoadSign, at: XY, foot: XY }[]
  heading?: { text: string, x: number, y: number, arrow: string }
  lit: (Lit & { row: number })[]
  badges: { n: number, at: XY }[]
}
interface Options { cfg: CorridorConfig, w: number, availH: number | null, units: Units, labels: boolean, dimensions: boolean, changes: Change[], measure: Measure }

const thousands = (s: string) => s.replace(/^\d{4,}/, n => Number(n).toLocaleString('en-US'))
/** "at least 555 ft", "under 0.5 mi". */
export function lengthText(s: Stretch, units: Units): string {
  if (typeof s.length !== 'number')
    return ''
  const long = units === 'ft' ? s.length >= 1320 : s.length * 0.3048 >= 1000
  const n = units === 'ft' ? s.length / 5280 : (s.length * 0.3048) / 1000
  const t = long ? `${Number(n.toFixed(n < 1 ? 2 : 1))} ${units === 'ft' ? 'mi' : 'km'}` : thousands(formatLength(s.length, units))
  return s.lengthIs ? `${s.lengthIs === 'under' ? 'under' : 'at least'} ${t}` : t
}

export function layoutCorridor(o: Options): CorridorLayout {
  const { cfg, w, availH, units, measure, changes } = o
  const vertical = w < NARROW
  const wide = (t: string, size = FONT, weight: 600 | 700 = 600) => measure(t, { size, weight, tracking: TRACK }) + SLACK
  const wrap = (t: string | undefined, max: number, size = FONT, weight: 600 | 700 = 600): string[] => {
    const out: string[] = []
    for (const word of (t ?? '').split(' ').filter(Boolean)) {
      const last = out.at(-1)
      if (last !== undefined && wide(`${last} ${word}`, size, weight) <= max)
        out[out.length - 1] = `${last} ${word}`
      else
        out.push(word)
    }
    return out
  }
  const reach = vertical ? REACH.tall : REACH.wide
  /** Land beside the road, ft, with room for the signs that stand on it. */
  // On a very narrow screen signs would leave the road no room: then the side facing back goes without, then both. Their callouts stay.
  let posted: [boolean, boolean] = [true, true]
  const stands = (sign: RoadSign) => posted[sign.facing === 'back' ? 0 : 1]
  const margins = (S: number, from: number, to: number): Margin => {
    const least = MARGIN[vertical ? 1 : 0]
    const here = (cfg.signs ?? []).filter(s => cfg.stretches.slice(from, to + 1).some(q => q.id === s.in))
    const side = (back: boolean) => here.some(s => (s.facing === 'back') === back && stands(s)) ? Math.max(least, reach.all / S) : least
    return [side(true), side(false)]
  }
  const longest = (t: string | undefined, size = FONT, weight: 600 | 700 = 600) => Math.max(0, ...(t ?? '').split(' ').map(q => wide(q, size, weight)))
  const n = cfg.stretches.length
  const speedOf = (s: Stretch) => units === 'm' && s.kmh ? { big: `${s.kmh}`, small: 'km/h' } : s.speed ? { big: `${s.speed}`, small: 'mph' } : undefined
  const numbers = (mark: string) => changes.filter(c => c.marks.includes(mark)).map(c => c.n)

  /** Room for "What changed" numbers after a stretch's name. */
  const extra = (s: Stretch) => numbers(`stretch:${s.id}`).length * 24
  /** A name's lines in `max` px, once for its place and its height alike. Its numbers follow the last word, or take a line of their own where even one word leaves no room. */
  const title = (s: Stretch, max: number) => {
    const own = extra(s) > 0 && longest(s.name, NAME, 700) + extra(s) > max
    const lines = wrap(s.name, own ? max : max - extra(s), NAME, 700)
    // A stretch with no name still needs a line for its number.
    const rows = Math.max(lines.length, extra(s) ? 1 : 0)
    return { lines, own, rows, h: Math.max((rows + (own ? 1.5 : 0)) * LINE, speedOf(s) ? PLATE.h : 0) }
  }
  /** Clear of the line above too, whose tails (g, y) reach down to it. */
  const reachOf = (name: string[]) => Math.max(0, ...name.slice(-2).map(q => wide(q, NAME, 700)))
  const after = (s: Stretch, { lines, own, rows }: ReturnType<typeof title>, x: number, y: number) => numbers(`stretch:${s.id}`).map((c, i) =>
    ({ n: c, at: [x + (own || !lines.length ? 10 : reachOf(lines) + 13) + i * 22, y + (own ? rows * LINE + 1 : (rows - 1) * LINE - 5.5)] as XY }))

  /** Moves signs on one side apart where a small scale would stack them; each post still leads to its own spot. */
  const spread = (row: Row, S: number): Row => {
    for (const side of [-1, 1]) {
      const on = row.posts.filter(q => q.side === side && stands(q.sign)).sort((a, b) => a.u - b.u)
      const sizes = on.map(({ sign }) => sign.type === 'speed-ahead' ? 38 : vertical ? 27 : sign.type === 'town' ? 36 : 25)
      settle(on.map(q => q.u * S), sizes, 3, row.u0 * S, row.u1 * S).forEach((x, i) => on[i].u = x / S)
    }
    return row
  }

  // ---- What there is to say about the road, in the order it is met.
  const say = (row: Row, S: number) => {
    const p = plan
    const out: { key: string, text: string, u: number, v: number, rank: number, n?: number, edge?: boolean, k: number }[] = []
    if (o.labels) {
      const said = new Set<string>()
      for (const s of row.spots) {
        if (said.has(s.text))
          continue
        said.add(s.text)
        out.push({ key: s.id + s.text, text: s.fact && o.dimensions ? `${s.text}, ${formatLength(s.fact, units)} wide` : s.text, u: s.u, v: s.v, rank: s.rank, k: p.stretchAt(s.u) })
      }
      for (const q of row.posts) {
        const text = q.sign.label ?? (q.sign.type === 'town' ? 'Town sign' : q.sign.type === 'speed-ahead' ? 'Reduced Speed Limit Ahead sign' : undefined)
        if (text)
          out.push({ key: q.sign.id, text, u: q.u, v: stands(q.sign) ? q.v + (q.side * reach.mid) / S : q.foot, rank: 2, k: p.stretchAt(q.u) })
      }
    }
    // Marks are what their page is about, so they stay with Labels off, like names and speeds.
    for (const m of cfg.marks ?? []) {
      const k = cfg.stretches.findIndex(s => s.id === m.in)
      const u = p.starts[k] + m.at
      if (k >= 0 && u >= row.u0 && u <= row.u1)
        out.push({ key: m.id, text: m.text, u, v: row.v1, rank: 0, n: m.n, edge: true, k })
    }
    return out.sort((a, b) => a.u - b.u)
  }

  // ---- How big a foot is, and how long each stretch is drawn.
  const usable = (width: number, rows: number) => width - (rows > 1 ? 2 * GUTTER : 0)
  /** Room a stretch's words need along the road, wide view, px. */
  const need = cfg.stretches.map(s => Math.max((speedOf(s) ? PLATE.w + 6 : 0) + longest(s.name, NAME, 700) + extra(s), o.labels ? longest(s.sub) : 0, o.dimensions ? wide(lengthText(s, units)) + 8 : 0) + 14)
  const base = cfg.stretches.map(s => s.show)
  const sum = (xs: number[]) => xs.reduce((t, x) => t + x, 0)
  const grown = (part: number[], S: number) => part.map(k => Math.max(base[k], need[k] / S))
  const cap = CAP[availH === null ? 0 : 1]
  const fit = (part: number[], width: number) => {
    let S = Math.min(cap, width / sum(part.map(k => base[k])))
    for (let i = 0; i < 12; i++) S = Math.min(cap, width / sum(grown(part, S)))
    return S
  }
  /** The best way to split the road into this many rows: the biggest foot. */
  const split = (rows: number, width: number): { parts: number[][], S: number } => {
    const all = Array.from({ length: n }, (_, k) => k)
    let best = { parts: [all], S: rows === 1 ? fit(all, width) : 0 }
    const go = (from: number, left: number, parts: number[][]) => {
      if (left === 1) {
        const ps = [...parts, all.slice(from)]
        const S = Math.min(...ps.map(q => fit(q, width)))
        if (S > best.S + 0.001)
          best = { parts: ps, S }
        return
      }
      for (let to = from + 1; to <= n - left + 1; to++) go(to, left - 1, [...parts, all.slice(from, to)])
    }
    if (rows > 1)
      go(0, rows, [])
    return best
  }
  /** Longer drawn lengths, so a row fills its width: first the stretches that are cut anyway. */
  const fill = (part: number[], S: number, width: number): number[] => {
    const now = grown(part, S)
    const spare = width / S - sum(now)
    const flexible = part.map(k => cfg.stretches[k].length !== undefined)
    const who = flexible.some(Boolean) ? flexible : part.map(k => !cfg.stretches[k].circle && !cfg.stretches[k].island)
    const total = sum(now.filter((_, i) => who[i]))
    return spare <= 0.5 || !total ? now : now.map((x, i) => who[i] ? x + (spare * x) / total : x)
  }

  let plan: Plan = planCorridor(cfg)
  const layWide = (width: number, most = 3): CorridorLayout => {
    let rows = 1
    let best = split(1, usable(width, 1))
    while (best.S < FOLD && n > 3 && rows < Math.min(most, Math.floor(n / 2))) {
      rows++
      best = split(rows, usable(width, rows))
    }
    const { parts, S } = best
    const inner = usable(width, rows)
    const X0 = (w - inner) / 2
    plan = planCorridor(cfg, parts.flatMap(q => fill(q, S, inner)))
    const L: CorridorLayout = { w, H: 0, vertical, rows: [], headers: [], callouts: [], dims: [], dividers: [], folds: [], marks: [], posts: [], lit: [], badges: [] }
    let y = 4
    if (cfg.heading) {
      const tw = wide(cfg.heading)
      L.heading = { text: cfg.heading, x: X0, y: y + 12, arrow: `M${X0 + tw + 8} ${y + 8}h22m-5 -4.5l5 4.5l-5 4.5` }
      y += 24
    }
    parts.forEach((part, r) => {
      const [u0, u1] = [plan.starts[part[0]], plan.starts[part.at(-1)! + 1]]
      const X = (u: number) => X0 + (u - u0) * S
      const top = y
      // Names and speeds, one column to a stretch.
      let headH = 0
      for (const k of part) {
        const s = cfg.stretches[k]
        const [x, max] = [X(plan.starts[k]) + (k === part[0] ? 0 : 7), (plan.starts[k + 1] - plan.starts[k]) * S - 14]
        const sp = speedOf(s)
        const tx = x + (sp ? PLATE.w + 6 : 0)
        const name = title(s, x + max - tx)
        // The second line sits under the name while it fits beside the plate, else under both.
        const sub = o.labels ? wrap(s.sub, x + max - tx) : []
        const beside = sub.length && Math.max(...sub.map(q => wide(q))) <= x + max - tx && !name.own && name.rows + sub.length <= 3
        const lines = beside ? sub : o.labels ? wrap(s.sub, max) : []
        L.headers.push({ key: s.id, x, y: top, speed: sp && { ...sp, x, y: top }, name: { x: tx, y: top + 12, lines: name.lines }, sub: beside ? { x: tx, y: top + 12 + name.rows * LINE, lines } : { x, y: top + name.h + 13, lines }, badges: after(s, name, tx, top + 12) })
        headH = Math.max(headH, beside ? Math.max(name.h, (name.rows + lines.length) * LINE) : name.h + (lines.length ? lines.length * LINE + 2 : 0))
      }
      y = top + headH + 6
      const lengths = o.dimensions ? part.filter(k => lengthText(cfg.stretches[k], units)) : []
      if (lengths.length) {
        for (const k of lengths) {
          const [a, b] = [X(plan.starts[k]) + 1, X(plan.starts[k + 1]) - 1]
          L.dims.push({ key: cfg.stretches[k].id, d: `M${a} ${y + 20}H${b}M${a} ${y + 16}v8M${b} ${y + 16}v8`, text: lengthText(cfg.stretches[k], units), x: (a + b) / 2, y: y + 12, center: true })
        }
        y += 28
      }
      for (const k of part.slice(1)) L.dividers.push(`M${X(plan.starts[k])} ${top}V${y - 2}`)
      const row = spread(buildRow(plan, false, u0, u1, margins(S, part[0], part.at(-1)!)), S)
      const box: Rect = { x: X0, y, w: (u1 - u0) * S, h: (row.v1 - row.v0) * S }
      const oy = y - row.v0 * S
      place(L, { box, row, S, at: (u, v) => [X(u), oy + v * S], origin: [X0 - u0 * S, oy] })
      const bandTop = y
      y += box.h
      // Callouts under the road: each word group under its own spot, as near as the others allow.
      let items = say(row, S)
      const widthOf = (t: string, m: number) => Math.max(...wrap(t, m).map(q => wide(q)))
      const size = (m: number) => items.map(i => widthOf(i.text, m) + (i.n ? 23 : 0))
      let max = 150
      const total = () => sum(size(max)) + 14 * Math.max(0, items.length - 1)
      while (items.length && total() > inner) {
        if (max > 84)
          max -= 6
        else
          items = items.toSorted((a, b) => a.rank - b.rank || a.u - b.u).slice(0, -1).toSorted((a, b) => a.u - b.u)
      }
      if (items.length) {
        const ws = size(max)
        const xs = settle(items.map(i => X(i.u)), ws, 14, X0, X0 + inner)
        const ly = y + 26
        let lines = 1
        items.forEach((i, j) => {
          const text = wrap(i.text, max)
          lines = Math.max(lines, text.length)
          const from: XY = i.edge ? [X(i.u), y] : [X(i.u), oy + i.v * S]
          L.callouts.push({ key: i.key, x: xs[j], y: ly + 12, lines: text, center: true, n: i.n, w: ws[j], dot: i.edge ? undefined : from, lead: `M${from[0]} ${from[1]}V${y + 6}L${xs[j]} ${ly - 1}` })
        })
        y = ly + lines * LINE + 4
      }
      if (r < parts.length - 1) {
        // Off the end of this row, back under it, and in at the start of the next.
        const next = y + 14
        const from = bandTop + box.h / 2
        L.folds.push({ d: `M${X0 + box.w + 3} ${from}H${w - GUTTER / 2 + 2}V${next}H${GUTTER / 2 - 2}V`, head: `${X0}` })
        y = next + 14
      }
    })
    // The return line can end only once the next row's place is known.
    L.folds.forEach((f, i) => {
      const { box } = L.rows[i + 1]
      const mid = box.y + box.h / 2
      f.d += `${mid}H${X0 - 4}`
      f.head = `M${X0 - 1} ${mid}l-8 -5v10Z`
    })
    L.H = y + 2
    return L
  }

  const layNarrow = (): CorridorLayout => {
    const L: CorridorLayout = { w, H: 0, vertical, rows: [], headers: [], callouts: [], dims: [], dividers: [], folds: [], marks: [], posts: [], lit: [], badges: [] }
    const room = w - Math.round(Math.max(112, Math.min(170, w * 0.37))) - 20
    for (const choice of [[true, true], [false, true], [false, false]] as [boolean, boolean][]) {
      posted = choice
      const sides = [true, false].filter(back => cfg.signs?.some(s => (s.facing === 'back') === back && stands(s))).length
      if (room - sides * reach.all >= ROADWAY)
        break
    }
    // The land beside the road grows as the scale shrinks, so settle the two together.
    let S = TALL
    let across = 0
    for (let i = 0; i < 12; i++) {
      const [a, b] = extent(plan, 0, plan.total, margins(S, 0, n - 1))
      across = b - a
      S = Math.min(TALL, room / across)
    }
    const land = margins(S, 0, n - 1)
    const probe = buildRow(plan, true, 0, plan.total, land)
    across = probe.v1 - probe.v0
    S = Math.min(S, room / across)
    const col = Math.floor(Math.min(260, w - across * S - 20))
    const cx = across * S + 20
    const gapB = 7
    // Each stretch as tall as its own words, so no word belongs to the wrong stretch.
    const words = say(probe, S)
    const parts = cfg.stretches.map((s, k) => {
      const sp = speedOf(s)
      const name = title(s, col - (sp ? PLATE.w + 6 : 0))
      const sub = o.labels ? wrap(s.sub, col) : []
      const len = o.dimensions ? wrap(lengthText(s, units), col - 12) : []
      const headH = name.h + (sub.length ? sub.length * LINE + 3 : 0) + (len.length ? len.length * LINE + 5 : 0)
      const mine = words.filter(q => q.k === k).map(q => ({ q, lines: wrap(q.text, col - (q.n ? 23 : 0)) }))
      return { s, sp, name, sub, len, headH, mine, need: headH + sum(mine.map(m => m.lines.length * LINE + gapB)) + 22 }
    })
    plan = planCorridor(cfg, parts.map((q, k) => Math.max(base[k], q.need / S)))
    let y = 4
    if (cfg.heading) {
      const tw = wide(cfg.heading)
      L.heading = { text: cfg.heading, x: 0, y: y + 12, arrow: `M${tw + 14} ${y}v17m-4.5 -5l4.5 5l4.5 -5` }
      y += 24
    }
    const row = spread(buildRow(plan, true, 0, plan.total, land), S)
    const top = y
    const box: Rect = { x: 0, y: top, w: (row.v1 - row.v0) * S, h: plan.total * S }
    // Top to bottom, the driver's right is the reader's left.
    place(L, { box, row, S, at: (u, v) => [(row.v1 - v) * S, top + u * S], origin: [row.v1 * S, top] })
    const again = say(row, S)
    parts.forEach((q, k) => {
      const y0 = top + plan.starts[k] * S + (k ? 9 : 0)
      const x = cx
      L.headers.push({ key: q.s.id, x, y: y0, speed: q.sp && { ...q.sp, x, y: y0 }, name: { x: x + (q.sp ? PLATE.w + 6 : 0), y: y0 + 12, lines: q.name.lines }, sub: { x, y: y0 + q.name.h + 14, lines: q.sub }, badges: after(q.s, q.name, x + (q.sp ? PLATE.w + 6 : 0), y0 + 12) })
      if (k)
        L.dividers.push(`M${box.w + 3} ${y0 - 9}H${w}`)
      if (q.len.length) {
        const [a, b] = [top + plan.starts[k] * S + 2, top + plan.starts[k + 1] * S - 2]
        const dx = box.w + 6
        L.dims.push({ key: q.s.id, d: `M${dx} ${a}V${b}M${dx - 4} ${a}h8M${dx - 4} ${b}h8`, text: q.len.join(' '), x, y: y0 + q.headH - q.len.length * LINE + 11, center: false })
      }
      // Callouts keep below the header and above the next stretch.
      const mine = again.filter(i => i.k === k).map(i => ({ i, lines: q.mine.find(m => m.q.key === i.key)?.lines ?? wrap(i.text, col) }))
      const hs = mine.map(m => m.lines.length * LINE)
      const ys = settle(mine.map(m => top + m.i.u * S), hs, gapB, y0 + q.headH + 6, top + plan.starts[k + 1] * S - 4)
      mine.forEach(({ i, lines }, j) => {
        const from: XY = i.edge ? [box.w, top + i.u * S] : [(row.v1 - i.v) * S, top + i.u * S]
        const tx = cx
        L.callouts.push({ key: i.key, x: tx, y: ys[j] - hs[j] / 2 + 11.5, lines, center: false, n: i.n, w: col, dot: i.edge ? undefined : from, lead: `M${from[0]} ${from[1]}H${Math.max(from[0], box.w + 2)}L${tx - 5} ${ys[j]}` })
      })
    })
    L.H = top + box.h + 2
    return L
  }

  /** Puts a row's art, signs, marks, highlights and callout numbers on the page. */
  function place(L: CorridorLayout, f: Fitted) {
    const r = L.rows.push(f) - 1
    const { row, S, at } = f
    for (const q of row.posts) {
      if (stands(q.sign))
        L.posts.push({ sign: q.sign, at: at(q.u, q.v + (q.side * reach.mid) / S), foot: at(q.at, q.foot) })
    }
    for (const m of cfg.marks ?? []) {
      const k = cfg.stretches.findIndex(s => s.id === m.in)
      const u = plan.starts[k] + m.at
      if (k < 0 || u < row.u0 || u > row.u1)
        continue
      const [a, b] = [at(u, row.v0), at(u, row.v1)]
      L.marks.push({ key: m.id, d: `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, n: m.n, at: at(u, row.v0 + 14 / S) })
    }
    const taken: XY[] = L.marks.map(m => m.at)
    /** Off every sign: a diamond, a plate, or a town's board on its legs. */
    const offSigns = ([x, y]: XY) => L.posts.every(({ sign, at: [px, py] }) => {
      const [dx, dy] = [Math.abs(x - px), Math.abs(y - py)]
      return sign.type === 'speed-ahead' ? dx + dy > 34 : sign.type === 'town' ? dx > 29 || dy > 26 : dx > 23.5 || dy > 25
    })
    const free = ([x, y]: XY) => x > f.box.x + 11 && x < f.box.x + f.box.w - 11 && y > f.box.y + 11 && y < f.box.y + f.box.h - 11 && offSigns([x, y]) && taken.every(t => Math.hypot(t[0] - x, t[1] - y) > 23)
    for (const c of changes) {
      const spots = c.marks.flatMap((m): { u: number, v: number }[] => {
        const l = row.lit.find(q => q.ids.includes(m))
        const post = row.posts.find(q => m === `sign:${q.sign.id}`)
        if (l)
          L.lit.push({ ...l, row: r })
        return l ? [l] : post ? [{ u: post.u, v: stands(post.sign) ? post.v : post.foot }] : []
      }).filter(q => q.u >= row.u0 && q.u <= row.u1)
      if (!spots.length || L.badges.some(b => b.n === c.n))
        continue
      const goal = at(spots[0].u, spots[0].v)
      const tries = Array.from({ length: 80 }, (_, i): XY => {
        const [ring, turn] = [Math.floor((i + 7) / 8) * 12, ((i + 7) % 8) * (Math.PI / 4)]
        return [goal[0] + Math.cos(turn) * ring, goal[1] + Math.sin(turn) * ring]
      })
      const spot = tries.find(free) ?? goal
      taken.push(spot)
      L.badges.push({ n: c.n, at: spot })
    }
  }

  if (vertical)
    return layNarrow()
  const L = layWide(w)
  // In the full view a low window gets a smaller road rather than a scrollbar, down to half size.
  if (availH !== null && L.H > availH) {
    for (let width = w * 0.94; width > w * 0.5; width *= 0.94) {
      const small = layWide(width, L.rows.length)
      if (small.H <= availH)
        return small
    }
    return layWide(w)
  }
  return L
}

/** Moves centers apart until things of these sizes keep `gap` between them, inside lo and hi. */
function settle(goals: number[], sizes: number[], gap: number, lo: number, hi: number): number[] {
  if (!goals.length)
    return []
  // As points: take each one's own half-widths out, spread, and put them back.
  const before = sizes.map((_, i) => sizes.slice(0, i).reduce((t, s) => t + s + gap, 0) + sizes[i] / 2)
  const all = sizes.reduce((t, s) => t + s, 0) + gap * (sizes.length - 1)
  const xs = goals.map((g, i) => g - before[i])
  // Averages neighbors that are out of order: the least total movement.
  const blocks: { sum: number, n: number }[] = []
  for (const x of xs) {
    blocks.push({ sum: x, n: 1 })
    while (blocks.length > 1 && blocks.at(-2)!.sum / blocks.at(-2)!.n > blocks.at(-1)!.sum / blocks.at(-1)!.n) {
      const b = blocks.pop()!
      blocks.at(-1)!.sum += b.sum
      blocks.at(-1)!.n += b.n
    }
  }
  const flat = blocks.flatMap(b => Array.from({ length: b.n }, () => b.sum / b.n))
  return flat.map((x, i) => Math.max(lo, Math.min(Math.max(lo, hi - all), x)) + before[i])
}
