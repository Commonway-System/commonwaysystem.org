// Finds a place for every label: beside the streets where it can, never on
// another label, never past the edge. The same input always gives the same
// layout, so the build and the browser agree.
import type { Change, Units } from '../types'
import type { Measure } from '../art'
import type { Fact, Part, Scene } from './scene'
import { formatLength } from '../state'
import { formatInches } from './inches'
import { factText } from './diff'
import { inside, type P } from './geom'

export interface Frame {
  w: number
  h: number
  /** Pixels per foot. */
  S: number
  /** Feet to pixels. */
  X: (x: number) => number
  Y: (y: number) => number
}
export interface Box { x: number, y: number, w: number, h: number }
export interface Tag extends Box {
  key: string
  lines: string[]
  kind: 'label' | 'name' | 'trip' | 'badge' | 'break'
  /** "What changed" numbers, or a trip's own number. */
  nums: number[]
  /** The leader's two ends. */
  from?: P
  to?: P
}
export interface Measured { d: string, text: string, box: Box }
export interface Layout { tags: Tag[], dims: Measured[], bar?: { x: number, y: number, len: number, text: string } }

export const FONT = 12
export const BADGE = 21
const LINE = 14.5

const hits = (a: Box, b: Box, pad = 3) => a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad
const nearest = (b: Box, p: P): P => [Math.max(b.x, Math.min(b.x + b.w, p[0])), Math.max(b.y, Math.min(b.y + b.h, p[1]))]
const crosses = (a: P, b: P, r: Box): boolean => {
  for (let i = 1; i < 12; i++) {
    const t = i / 12
    const [x, y] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    if (x > r.x - 2 && x < r.x + r.w + 2 && y > r.y - 2 && y < r.y + r.h + 2)
      return true
  }
  return false
}
const side = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
const cut = (a: P, b: P, c: P, d: P) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0

/** Splits a long label into two lines of about the same length. */
function wrap(text: string, wide: (t: string) => number, max: number): string[] {
  if (wide(text) <= max || !text.includes(' '))
    return [text]
  const [name, size] = text.split(' · ')
  if (size && Math.max(wide(name), wide(size)) <= max * 1.25)
    return [name, size]
  const words = text.split(' ')
  let best = [text]
  let least = Infinity
  for (let i = 1; i < words.length; i++) {
    const l = [words.slice(0, i).join(' '), words.slice(i).join(' ')]
    const m = Math.max(wide(l[0]), wide(l[1]))
    if (m < least) {
      least = m
      best = l
    }
  }
  return best
}

/** `clearDims` keeps labels off the measured lines too, not only off their numbers, and the scale bar off numbered routes (site plans). */
export interface Options { labels: boolean, dimensions: boolean, units: Units, changes: Change[], measure: Measure, clearDims?: boolean }

/** The corners and the middles of the long sides of a label's box. */
const BOX_POINTS: P[] = [[0, 0], [0.5, 0], [1, 0], [0, 1], [0.5, 1], [1, 1]]

export function layoutLabels(scene: Scene, f: Frame, opt: Options): Layout {
  const { units } = opt
  const small = f.w < 480
  const wide = (t: string) => opt.measure(t, { size: FONT })
  const px = (p: P): P => [f.X(p[0]), f.Y(p[1])]
  const shown = (p: P, m = 6) => p[0] > m && p[1] > m && p[0] < f.w - m && p[1] < f.h - m
  // Each with its bounds: most points tried are nowhere near most shapes.
  const busy = scene.busy.map((b) => {
    const pts = b.map(px)
    const [xs, ys] = [pts.map(p => p[0]), pts.map(p => p[1])]
    return { pts, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }
  })
  const onBusy = (q: P) => busy.some(b => q[0] >= b.x0 && q[0] <= b.x1 && q[1] >= b.y0 && q[1] <= b.y1 && inside(b.pts, q))
  const taken: Box[] = []
  const signs: Box[] = []
  const tags: Tag[] = []
  const badgeOf = new Map(opt.changes.flatMap(c => c.marks.map(id => [id, c.n] as const)))

  // Signs and signals stay in sight.
  for (const p of scene.placed) {
    const at = px(p.at)
    if (p.min && shown(at, 0)) {
      const q = 3.6 * Math.max(p.min, f.S)
      const box = { x: at[0] - q, y: at[1] - q, w: 2 * q, h: 2 * q }
      taken.push(box)
      signs.push(box)
    }
  }
  for (const [p, q] of scene.keep.map(k => k.map(px))) {
    const [x, y] = [Math.min(p[0], q[0]), Math.min(p[1], q[1])]
    taken.push({ x, y, w: Math.abs(q[0] - p[0]), h: Math.abs(q[1] - p[1]) })
  }
  for (const b of scene.breaks) {
    const at = px(b.at)
    const w = wide(b.text) + 12
    if (!shown(at))
      continue
    const box = { x: Math.max(2, Math.min(f.w - w - 2, at[0] - w / 2)), y: at[1] - 10, w, h: 20 }
    taken.push(box)
    tags.push({ ...box, key: `break-${b.text}-${at[0]}`, lines: [b.text], kind: 'break', nums: [] })
  }

  // Measured lines and the scale bar.
  const dims: Measured[] = []
  let bar: Layout['bar']
  if (opt.dimensions) {
    // Only a site drawn up close is this small: it gets a short bar.
    const tiny = Math.max(f.w, f.h) / f.S <= 45 ? units === 'm' ? [1.64042, 3.28084, 6.56168, 16.4042] : [2, 5, 10] : []
    const ft = tiny.length ? tiny : units === 'm' ? [32.8084, 65.6168, 164.042, 328.084] : [20, 50, 100, 200]
    const bft = ft.find(n => n * f.S > (small ? 28 : 44)) ?? ft[ft.length - 1]
    const text = formatLength(bft, units)
    bar = { x: 10, y: f.h - 12, len: bft * f.S, text }
    const room = bar.len + wide(text) + 22
    // Site plans: a route that starts in the corner sends the bar to the other one.
    if (opt.clearDims && scene.trips.some(t => t.line.map(px).some(p => p[0] < room + 14 && p[1] > f.h - 42)))
      bar.x = f.w - room + 6
    taken.push({ x: bar.x - 6, y: f.h - 28, w: room, h: 26 })
    const seenDims = new Set(scene.dims.filter(d => d.rank === 1).map(d => d.ft))
    for (const d of scene.dims) {
      // The opposite leg only says something new.
      if (d.rank > 1 && (small || (!d.label && seenDims.has(d.ft))))
        continue
      const [a, b] = [px(d.a), px(d.b)]
      if (!shown(a, 0) || !shown(b, 0))
        continue
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      const size = d.inches ? formatInches(d.ft, units) : formatLength(d.ft, units)
      const text2 = d.label ? `${d.label} ${size}` : size
      const u: P = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      const n: P = [-u[1], u[0]]
      const w = wide(text2) + 6
      const along = Math.abs(u[0]) * w + Math.abs(u[1]) * 17
      const m: P = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const fits = l > along + 10
      const push = fits ? 0 : (Math.abs(n[0]) * w + Math.abs(n[1]) * 17) / 2 + 5
      const beyond = (Math.abs(u[0]) * w + Math.abs(u[1]) * 17) / 2 + 6
      const box = [...(d.past ? [{ x: b[0] + u[0] * beyond - w / 2, y: b[1] + u[1] * beyond - 8.5, w, h: 17 }] : []), ...[1, -1].map(k => ({ x: m[0] + n[0] * push * k - w / 2, y: m[1] + n[1] * push * k - 8.5, w, h: 17 }))].find(q => !taken.some(t => hits(t, q, 1)) && q.x > 0 && q.x + q.w < f.w)
      if (!box)
        continue
      taken.push(box)
      const t = (p: P) => `M${r(p[0] + n[0] * 5)} ${r(p[1] + n[1] * 5)}L${r(p[0] - n[0] * 5)} ${r(p[1] - n[1] * 5)}`
      dims.push({ d: `M${r(a[0])} ${r(a[1])}L${r(b[0])} ${r(b[1])}${t(a)}${t(b)}`, text: text2, box })
    }
  }

  if (opt.clearDims) {
    for (const d of scene.dims.filter(q => dims.some(m => m.d.startsWith(`M${r(px(q.a)[0])} ${r(px(q.a)[1])}L${r(px(q.b)[0])} ${r(px(q.b)[1])}M`)))) {
      const [a, b] = [px(d.a), px(d.b)]
      const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14))
      for (let k = 0; k <= n; k++)
        taken.push({ x: a[0] + ((b[0] - a[0]) * k) / n - 3, y: a[1] + ((b[1] - a[1]) * k) / n - 3, w: 6, h: 6 })
    }
  }

  /** Best free place for a box that belongs to one of these spots. */
  const trail = scene.trips.map((t) => {
    const l = t.line.map(px)
    return l.slice(1).flatMap((p, i) => {
      const n = Math.max(1, Math.ceil(Math.hypot(p[0] - l[i][0], p[1] - l[i][1]) / 12))
      return Array.from({ length: n }, (_, k): P => [l[i][0] + ((p[0] - l[i][0]) * k) / n, l[i][1] + ((p[1] - l[i][1]) * k) / n])
    })
  }).flat()
  for (const t of scene.trips) {
    for (const p of [t.line[0], t.line[t.line.length - 1]].map(px))
      taken.push({ x: p[0] - 12, y: p[1] - 12, w: 24, h: 24 })
  }
  const ends = scene.trips.flatMap(t => [px(t.line[0]), px(t.line[t.line.length - 1])])
  const seek = (w: number, h: number, spots: P[], ideal: number, onStreet: number, limit: number, isSign = false): { box: Box, to?: P, cost: number } | undefined => {
    let best: { box: Box, to: P, cost: number } | undefined
    const step = small ? 6 : 9
    for (let y = 3; y <= f.h - h - 3; y += step) {
      for (let x = 3; x <= f.w - w - 3; x += step) {
        const box = { x, y, w, h }
        if (taken.some(t => hits(box, t)))
          continue
        // How many of the box's six points sit on the street. Slow to work out,
        // so only once a spot could still win without it.
        let over = -1
        const onTrip = trail.some(p => p[0] > x - 4 && p[0] < x + w + 4 && p[1] > y - 4 && p[1] < y + h + 4) ? 130 : 0
        for (const s of spots) {
          if (ends.some(e => Math.hypot(e[0] - s[0], e[1] - s[1]) < 13))
            continue
          const e = nearest(box, s)
          const d = Math.hypot(e[0] - s[0], e[1] - s[1])
          if (Math.abs(d - ideal) + onTrip + (d < 5 ? 60 : 0) > (best?.cost ?? limit))
            continue
          if (over < 0)
            over = BOX_POINTS.filter(([i, j]) => onBusy([x + w * i, y + h * j])).length
          let cost = Math.abs(d - ideal) + over * onStreet + onTrip + (d < 5 ? 60 : 0)
          if (cost > (best?.cost ?? limit))
            continue
          // A dot under another label points at nothing.
          if (tags.some(q => hits({ x: s[0], y: s[1], w: 0, h: 0 }, q, 2)))
            continue
          // A dot on a sign would name the sign.
          if (!isSign && signs.some(q => hits({ x: s[0], y: s[1], w: 0, h: 0 }, q, 0)))
            continue
          for (const t of tags) {
            if (crosses(e, s, t))
              cost += 400
            if (t.from && t.to && (cut(e, s, t.from, t.to)))
              cost += 120
            if (t.from && t.to && crosses(t.from, t.to, box))
              cost += 400
          }
          if (!isSign && signs.some(q => crosses(e, s, q)))
            cost += 60
          for (const d2 of dims) {
            if (crosses(e, s, d2.box))
              cost += 60
            if (hits({ x: s[0], y: s[1], w: 0, h: 0 }, d2.box, 0))
              cost += 150
          }
          if (cost < (best?.cost ?? limit))
            best = { box, to: s, cost }
        }
      }
    }
    return best
  }

  if (opt.labels) {
    for (const [i, m] of scene.names.entries()) {
      if (small && scene.names.findIndex(q => q.text === m.text) < i)
        continue
      const w = wide(m.text) + 10
      const p = px(m.at)
      // Toward the end of the leg, at the edge of the drawing.
      const u = m.u
      const k = Math.min(u[0] ? ((u[0] > 0 ? f.w : 0) - p[0]) / u[0] : 1e9, u[1] ? ((u[1] > 0 ? f.h : 0) - p[1]) / u[1] : 1e9)
      const end: P = [p[0] + u[0] * k, p[1] + u[1] * k]
      const best = seek(w, 20, [end], 0, 34, 900)
      if (best) {
        taken.push(best.box)
        tags.push({ ...best.box, key: `name-${i}`, lines: [m.text], kind: 'name', nums: [] })
      }
    }
  }
  for (const t of opt.labels ? scene.trips : []) {
    const lines = wrap(t.label, s => wide(s), small ? 130 : 190)
    const w = Math.max(...lines.map(s => wide(s))) + BADGE + 12
    const h = Math.max(22, lines.length * LINE + 7)
    const l = t.line.map(px).filter(p => shown(p))
    const best = l.length ? seek(w, h, [l[Math.floor(l.length * 0.3)], l[Math.floor(l.length * 0.55)], l[Math.floor(l.length * 0.75)]], 16, 20, 900) : undefined
    if (best) {
      taken.push(best.box)
      tags.push({ ...best.box, key: `trip-${t.id}`, lines, kind: 'trip', nums: [t.n], from: nearest(best.box, best.to!), to: best.to })
    }
  }

  // Labels: parts that say the same thing share one.
  const groups = new Map<string, { parts: Part[], text: string, rank: number }>()
  for (const p of scene.parts) {
    if (!p.rank || !shown(px(p.at)))
      continue
    const facts = opt.dimensions ? p.facts.filter(x => x.show) : []
    const key = `${p.label}|${facts.map(x => factText(x, units)).join()}`
    const g = groups.get(key)
    if (g)
      g.parts.push(p)
    else
      groups.set(key, { parts: [p], rank: p.rank, text: facts.map(x => sized(x, units)).join(', ') })
  }
  const nums = new Set<number>()
  const max = small ? 5 : 14
  let count = 0
  const list = [...groups.values()].sort((a, b) => a.rank - b.rank)
  for (const g of opt.labels || opt.dimensions ? list : []) {
    if ((!opt.labels && !g.text) || count >= max || (small && g.rank > 5))
      continue
    const name = g.parts.length > 1 ? g.parts[0].many ?? g.parts[0].label : g.parts[0].label
    const text = g.text ? `${name} · ${g.text}` : name
    const mine = [...new Set(g.parts.flatMap(p => badgeOf.get(p.id) ?? []))].filter(n => !nums.has(n)).slice(0, 3)
    const lines = wrap(text, s => wide(s), small ? 120 : 170)
    const w = Math.max(...lines.map(s => wide(s))) + 10 + mine.length * BADGE
    const h = Math.max(lines.length * LINE + 5, mine.length ? 22 : 0)
    const best = seek(w, h, g.parts.flatMap(p => [p.at, ...(p.or ?? [])]).map(px), 20, small ? 24 : 26, g.rank <= 2 ? (small ? 300 : 420) : small ? 105 : 190, /sign|beacon/i.test(name))
    if (!best)
      continue
    count++
    mine.forEach(n => nums.add(n))
    taken.push(best.box)
    tags.push({ ...best.box, key: `l-${g.parts[0].id}`, lines, kind: 'label', nums: mine, from: nearest(best.box, best.to!), to: best.to })
  }
  // Numbers whose part has no label.
  for (const c of opt.changes) {
    if (nums.has(c.n))
      continue
    const spots = scene.parts.filter(p => c.marks.includes(p.id)).flatMap(p => [p.at, ...(p.or ?? [])]).map(px).filter(p => shown(p))
    const best = spots.length ? seek(BADGE, BADGE, spots, 14, 3, 700) : undefined
    if (best) {
      taken.push(best.box)
      tags.push({ ...best.box, key: `n-${c.n}`, lines: [], kind: 'badge', nums: [c.n], from: nearest(best.box, best.to!), to: best.to })
    }
  }
  return { tags, dims, bar }
}
const r = (n: number) => Math.round(n * 10) / 10
const sized = (x: Fact, units: Units) => `${factText(x, units)}${x.name === 'width' || !x.name ? '' : ` ${x.name}`}`
