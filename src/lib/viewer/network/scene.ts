// The map as SVG markup: one string for the map, one for the legend's
// swatches, the same at build time and in the browser. Class names are
// painted by viewer-network.css; only sizes are written here.

import type { Ids } from '../art/core'
import { fillOf, patternDefs } from '../art/core'
import { add, inside, type P, right, roundCorners, sub, unit } from '../junction/geom'
import { cut, pointAt } from './compile'
import type { Bridge, LegendItem, NetworkLayout, Road, TripKey } from './layout'
import { CASE, PIN, SIGNAL_AT, SWATCH } from './layout'
import { n1, shifted, thin, trace } from './plane'
import type { Area, Place, Way, WayKind } from './types'

const stroke = (cls: string, d: string, width: number, dash?: number[], extra = '') =>
  d ? `<path class="nl n-${cls}" stroke-width="${n1(width)}"${dash ? ` stroke-dasharray="${dash.map(n1).join(' ')}"` : ''}${extra} d="${d}"/>` : ''
const shape = (cls: string, d: string) => d ? `<path class="n-${cls}" d="${d}"/>` : ''
const discs = (list: { at: P, r: number }[]) => list.map(({ at: [x, y], r }) => `M${n1(x - r)} ${n1(y)}a${n1(r)} ${n1(r)} 0 1 1 ${n1(2 * r)} 0a${n1(r)} ${n1(r)} 0 1 1 ${n1(-2 * r)} 0z`).join('')

/** Lowest first: a bigger street is painted over the end of a smaller one. */
const STREETS: WayKind[] = ['pedestrian', 'living', 'local', 'collector', 'arterial']

/** What lies on top of a street's fill: paving courses, lane lines. Never color alone. */
function detail(kind: WayKind, d: string, w: number, k: number): string {
  switch (kind) {
    case 'living': return stroke('course', d, w, [1, 3.2 * k])
    case 'pedestrian': return stroke('course', d, w, [1, 2.2 * k]) + stroke('course', d, 1)
    case 'arterial': return stroke('mid', d, 1.2)
    default: return ''
  }
}
/**
 * One street on its own, sides and all: for bridges and the legend. A piece
 * laid over the same street passes `at`, which gives the line a little longer
 * for each layer on top, so the ends don't show as a seam.
 */
function street(kind: WayKind, d: string, w: number, k: number, at: (more: number) => string = () => d): string {
  if (kind === 'path')
    return stroke('path-case', at(0), w + 4) + stroke('path', at(0.8), w, [5.5 * k, 3 * k])
  if (kind === 'rail')
    return stroke('path-case', at(0), w + 3) + stroke('rail', at(0.8), 1.8) + stroke('rail', at(0.8), w + 1, [1.6, 4.4])
  return stroke('case', at(0), w + 2 * CASE) + stroke(kind, at(0.8), w) + (kind === 'freeway' ? stroke('split', at(0.8), w * 0.72) + stroke(kind, at(1.6), w * 0.72 - 1.4) + stroke('split', at(1.6), 2.2 * k) : detail(kind, at(0.8), w, k))
}

/** The two routes. Both lie on a pale casing (trip-case), so they read over any street. */
export const tripLine = (key: TripKey, d: string, k: number): string =>
  key === 'car' ? stroke('trip-car', d, 4 * k) : stroke('trip-walk', d, 3.6 * k, [5.5 * k, 3 * k])

/** Bollards across a street, on a pale strip. */
function filterMark(at: P, dir: P, across: number, k: number): string {
  const n = right(dir)
  const d = trace([add(at, n, -across / 2), add(at, n, across / 2)])
  const step = across / 3.4
  return stroke('post-edge', d, 9 * k) + stroke('post-strip', d, 6.4 * k) + shape('post', discs([-1, 0, 1].map(i => ({ at: add(at, n, i * step), r: 2 * k }))))
}

/** Transit in the middle of a street: a band for bus lanes, rails on ties for tracks, a broken line where it shares. */
function inStreet(way: NonNullable<Way['inStreet']>, d: string, k: number): string {
  if (way === 'bus')
    return stroke('lane-case', d, 6.6 * k) + stroke('transit', d, 4.6 * k)
  if (way === 'train')
    return stroke('lane-case', d, 9 * k) + stroke('transit', d, 7.6 * k, [1.6, 3.6]) + stroke('transit', d, 5 * k) + stroke('lane-case', d, 2.2 * k)
  // Sharing: the lane breaks up on a wide pale strip.
  return stroke('lane-case', d, 8 * k) + stroke('transit', d, 3.6 * k, [3.6 * k, 4.4 * k])
}

/** Zebra stripes across the street beside a station, and a traffic light at the side. */
function signalMark(at: P, dir: P, across: number, k: number): string {
  const n = right(dir)
  const c = add(at, dir, SIGNAL_AT)
  const half = across / 2
  const stripes = [-3.3, 0, 3.3].map(i => trace([add(add(c, dir, i), n, -half), add(add(c, dir, i), n, half)])).join('')
  const lamp = add(c, n, -half - 8)
  return stroke('zebra-case', trace([add(c, n, -half), add(c, n, half)]), 11) + stroke('zebra', stripes, 1.7)
    + `<g transform="translate(${n1(lamp[0])} ${n1(lamp[1])}) scale(${n1(Math.min(1, k))})"><rect class="n-lamp" x="-4" y="-7.5" width="8" height="15" rx="3"/><path class="n-lamp-i" d="${discs([-4.2, 0, 4.2].map(y => ({ at: [0, y] as P, r: 1.5 })))}"/></g>`
}

const ICONS: Record<Place['kind'], string> = {
  home: 'M-5.4.2L0-4.8 5.4.2M-3.6-1.2V4.6H3.6V-1.2',
  shop: 'M-4-4.6H4L5.2-1H-5.2zM-3.8-1V4.6H3.8V-1M0 4.4V1',
  school: 'M0-2.6V-6.4L3-5.2 0-4M-5 4.6V.6L0-2.6 5 .6V4.6zM0 4.4V2.2',
  station: 'M-3.8-4.8H3.8V3H-3.8zM-3.8-.6H3.8M-2.2 3V5.2M2.2 3V5.2',
  center: 'M0-5L1.5-1.7 5-1.4 2.3.9 3.2 4.4 0 2.5-3.2 4.4-2.3.9-5-1.4-1.5-1.7z',
}
const FLAME = 'M0-4.4C.6-2.2 3-1.4 3 1.2A3 3 0 0 1-3 1.2C-3 0-2.2-.8-1.6-1.6-1.2-.6-.6-.4-.4-.6-.8-2-.4-3.4 0-4.4z'

const FIRE = `<circle class="n-fire" r="7.5"/><path class="n-fire-i" d="${FLAME}"/>`

const AREA_COATS: Partial<Record<Area['kind'], ['ink' | 'print', 'stipple' | 'hatch' | 'ht-t1' | 'ht-t2' | 'ht-d1'][]>> = {
  park: [['ink', 'stipple'], ['print', 'ht-t2']],
  cap: [['ink', 'stipple'], ['print', 'ht-t2']],
  water: [['print', 'ht-d1']],
  cell: [['print', 'ht-t1']],
  freed: [['ink', 'hatch'], ['print', 'ht-t1']],
}
const coat = (ids: Ids, kind: Area['kind'], d: string) => (AREA_COATS[kind] ?? []).map(([style, p]) => `<path class="only-${style}" style="fill:${fillOf(ids, p)}" d="${d}"/>`).join('')
/** Ripples or paving inside an area, on a grid of pixels so neighbors match. */
function areaMarks(kind: Area['kind'], x: number, y: number, w: number, h: number): string {
  let d = ''
  if (kind === 'water') {
    for (let j = 0, v = y + 9; v < y + h - 3; v += 13, j++) {
      for (let u = x + 8 + (j % 2) * 16; u < x + w - 12; u += 32) d += `M${n1(u)} ${n1(v)}q3-3 6 0t6 0`
    }
    return stroke('ripple', d, 1)
  }
  if (kind === 'square') {
    for (let u = x + 5; u < x + w; u += 5) d += `M${n1(u)} ${n1(y)}v${n1(h)}`
    for (let v = y + 5; v < y + h; v += 5) d += `M${n1(x)} ${n1(v)}h${n1(w)}`
    return stroke('course', d, 0.8)
  }
  return ''
}

export function drawNetwork(ids: Ids, L: NetworkLayout): string {
  const { k, roads } = L
  const line = (pts: P[], closed = false) => trace(thin(pts), closed)
  const lineOf = (r: Road) => line(r.pts, !!r.way.closed)
  const joined = (kind: WayKind) => roads.filter(r => r.way.kind === kind)
  const d = (list: Road[]) => list.map(lineOf).join('')
  let out = `<rect class="n-land" x="${n1(L.map.x)}" y="${n1(L.map.y)}" width="${n1(L.map.w)}" height="${n1(L.map.h)}"/>`

  // ---- Ground: areas, buildings, trees.
  const caps = L.areas.filter(a => a.area.kind === 'cap')
  const onCap = (p: P) => caps.some(c => inside(c.pts, p))
  for (const { area, pts, lit } of L.areas) {
    if (area.kind === 'cap')
      continue
    const a = line([...pts, pts[0]]) + 'z'
    // A dense area or a strip of freed land shows its number only: a glow would crowd what's beside it.
    if (lit && area.kind !== 'dense' && area.kind !== 'freed')
      out += stroke('lit', a, 6)
    out += shape(area.kind, a) + coat(ids, area.kind, a)
    if (area.kind === 'water' || area.kind === 'square') {
      const clip = ids.next('nc')
      const [xs, ys] = [pts.map(p => p[0]), pts.map(p => p[1])]
      const [x, y] = [Math.max(L.map.x, Math.min(...xs)), Math.max(L.map.y, Math.min(...ys))]
      const [x1, y1] = [Math.min(L.map.x + L.map.w, Math.max(...xs)), Math.min(L.map.y + L.map.h, Math.max(...ys))]
      out += `<clipPath id="${clip}"><path d="${a}"/></clipPath><g clip-path="url(#${clip})">${areaMarks(area.kind, x, y, x1 - x, y1 - y)}</g>`
    }
    if (area.kind === 'cell' || area.kind === 'freed')
      out += stroke('cell-edge', a, 1.8, [7, 4])
    else if (area.kind === 'dense')
      out += stroke('dense-edge', a, 1.2, [2, 3])
    else if (area.kind !== 'park')
      out += stroke(area.kind === 'water' ? 'shore' : 'case', a, 1)
  }
  if (L.dense.length)
    out += `<g class="art">${shape('bldg-dense', L.dense.map(q => trace(q, true)).join(''))}</g>`
  out += `<g class="art">${shape('bldg', L.buildings.map(q => trace(q, true)).join(''))}${shape('tree', discs(L.trees.filter(t => !onCap(t.at))))}</g>`

  // ---- Changed streets glow from underneath.
  for (const r of roads) {
    if (r.lit)
      out += stroke('lit', lineOf(r), r.width + (r.way.kind === 'path' ? 4 : 2 * CASE) + (r.way.fireRoute ? 4 : 0) + 5) + shape('lit-end', discs(L.bulbs.filter(b => b.road === r).map(b => ({ at: b.at, r: b.r + CASE + 2.5 }))))
  }

  // ---- Paths first, so streets cover their ends; then the streets, all the
  // dark sides before any fill, so that junctions come out open.
  const paths = joined('path')
  if (paths.length)
    out += stroke('path-case', d(paths), 3 * k + 4) + stroke('path', d(paths), 3 * k, [5.5 * k, 3 * k])
  for (const r of roads) {
    if (r.way.fireRoute)
      out += stroke('fire-edge', lineOf(r), r.width + 2 * CASE + 4)
  }
  // Where two streets end at the same spot, a round corner closes the notch between them.
  const ends = roads.filter(r => STREETS.includes(r.way.kind) && !r.way.closed).flatMap(road => [road.pts[0], road.pts[road.pts.length - 1]].map(at => ({ road, at })))
  const elbows = ends.filter(e => ends.some(o => o.road !== e.road && Math.hypot(o.at[0] - e.at[0], o.at[1] - e.at[1]) < 3)).map(e => ({ ...e, r: e.road.width / 2 }))
  const rounds = (kind: WayKind, more: number) => discs([...L.bulbs, ...elbows].filter(b => b.road.way.kind === kind).map(b => ({ at: b.at, r: b.r + more })))
  for (const kind of STREETS) {
    const list = joined(kind)
    if (list.length)
      out += stroke('case', d(list), list[0].width + 2 * CASE) + shape('case-end', rounds(kind, CASE))
  }
  for (const kind of STREETS) {
    const list = joined(kind)
    if (list.length)
      out += stroke(kind, d(list), list[0].width) + shape(`${kind}-end`, rounds(kind, 0)) + (kind === 'arterial' ? '' : detail(kind, d(list), list[0].width, k))
  }
  // An arterial's lane line runs on through its junctions.
  out += detail('arterial', d(joined('arterial')), 0, k)

  // ---- Lines in the street, then the signal crossings over them.
  for (const r of roads) {
    if (r.way.inStreet)
      out += inStreet(r.way.inStreet, lineOf(r), k)
  }
  for (const s of L.stations) {
    if (!s.station.signal)
      continue
    out += signalMark(s.at, s.dir, s.across, k)
  }

  // ---- Bus and train lines beside the street, with beads.
  for (const r of roads) {
    if (!r.way.transit)
      continue
    const parts = r.pts.slice(1).map((b, i) => ({ a: r.pts[i], b, off: r.width / 2 + CASE + 3.2 }))
    const t = line(shifted(parts))
    out += stroke('transit-case', t, 5) + stroke('transit', t, 2) + stroke('transit bead', t, 6, [0.1, 34 * k])
  }
  for (const kind of ['rail', 'freeway'] as const) {
    for (const r of joined(kind)) out += street(kind, lineOf(r), r.width, k)
  }
  // ---- Caps, over the freeway; the paths that cross them go down again on top.
  for (const { area, pts, lit } of caps) {
    const a = line([...pts, pts[0]]) + 'z'
    const clip = ids.next('nc')
    out += (lit ? stroke('lit', a, 8) : '') + shape('cap', a) + coat(ids, 'cap', a) + stroke('case', a, 1.6)
      + `<clipPath id="${clip}"><path d="${a}"/></clipPath><g clip-path="url(#${clip})">${stroke('path-case', d(paths), 3 * k + 4)}${stroke('path', d(paths), 3 * k, [5.5 * k, 3 * k])}</g>`
      + `<g class="art">${shape('tree', discs(L.trees.filter(t => inside(pts, t.at))))}</g>`
  }
  const bridges = caps.length ? L.bridges.filter(b => b.upper.way.kind !== 'path' || !onCap(b.at)) : L.bridges
  const chevrons = L.arrows.map(({ at, dir }) => {
    const n = right(dir)
    const a = 2.7 * k
    return trace([add(add(at, dir, -a * 0.6), n, -a), add(at, dir, a * 0.8), add(add(at, dir, -a * 0.6), n, a)])
  }).join('')
  out += stroke('arrow', chevrons, 1.7)
  for (const p of L.fires) out += `<g transform="translate(${n1(p[0])} ${n1(p[1])})">${FIRE}</g>`

  // ---- Bridges. A way that passes over is drawn again across what it
  // passes; one that carries a route below it waits until the route is down.
  const piece = (b: Bridge, more = 0) => {
    const reach = b.lower.half + 5 * k + more
    return cut(b.upper, Math.max(0, b.su - reach), Math.min(b.upper.s[b.upper.s.length - 1], b.su + reach))
  }
  const deck = (b: Bridge) => street(b.upper.way.kind, '', b.upper.width, k, more => trace(piece(b, more)))
  const sealed = (r: Road) => r.way.kind === 'freeway' || r.way.kind === 'rail'
  for (const b of bridges) {
    if (!b.lowerRouted && !(sealed(b.upper) && !sealed(b.lower)))
      out += deck(b)
  }

  // ---- The two routes, corners rounded, casings first.
  const trips = (['walk', 'car'] as const).flatMap(key => L.routes[key] ? [{ key, d: line(roundCorners(L.routes[key]!, 5 * k)) }] : [])
  out += trips.map(t => stroke('trip-case', t.d, 7.2 * k)).join('') + trips.map(t => tripLine(t.key, t.d, k)).join('')
  // A freeway or rail line over a routed tunnel goes down again whole, and
  // then so does every bridge over it.
  const again = new Set(bridges.filter(b => b.lowerRouted && sealed(b.upper)).map(b => b.upper))
  for (const r of again) out += street(r.way.kind, lineOf(r), r.width, k)
  for (const b of bridges) {
    if (sealed(b.upper) || !(b.lowerRouted || again.has(b.lower)))
      continue
    out += deck(b)
    const wide = b.upper.half + 1
    const within = (more: number, inner: string) => {
      const p = piece(b, more)
      const [a, z] = [p[0], p[p.length - 1]]
      const n = right(unit(sub(z, a)))
      const clip = ids.next('nc')
      return `<clipPath id="${clip}"><path d="${trace([add(a, n, wide), add(z, n, wide), add(z, n, -wide), add(a, n, -wide)], true)}"/></clipPath><g clip-path="url(#${clip})">${inner}</g>`
    }
    // The route on top of the bridge, but not the one below it.
    const [car, walk] = [b.routes.upper.includes('car'), b.routes.upper.includes('walk')]
    const over = trips.filter(t => t.key === 'car' ? car : walk)
    if (over.length)
      out += within(0, over.map(t => stroke('trip-case', t.d, 7.2 * k)).join('')) + within(0.8, over.map(t => tripLine(t.key, t.d, k)).join(''))
  }
  for (const b of bridges) out += passing(b, k)

  // ---- Marks over everything: filters, then the places.
  for (const f of L.filters) {
    if (f.lit)
      out += stroke('lit', trace([add(f.at, right(f.dir), -f.across / 2 - 3), add(f.at, right(f.dir), f.across / 2 + 3)]), 15 * k)
    out += filterMark(f.at, f.dir, f.across, k)
  }
  for (const { place, at } of L.pins) out += `<g transform="translate(${n1(at[0])} ${n1(at[1])})"><circle class="n-pin" r="${PIN}"/><path class="n-pin-i" d="${ICONS[place.kind]}"/></g>`
  return patternDefs(ids) + out
}

/** How one way passes another: the railings of a bridge, or a tunnel's two mouths and the hidden stretch dotted across. */
function passing(b: Bridge, k: number): string {
  const tunnel = b.lower.way.under?.includes(b.upper.way.id)
  const wing = 4.5 * k
  if (tunnel) {
    const reach = b.upper.width / 2 + CASE + 1
    // Where the tunnel meets the upper way's sides, allowing for a slanted crossing.
    const [u, l] = [b.upper, b.lower].map((r, i) => {
      const s = i ? b.sl : b.su
      return unit(sub(pointAt(r, s + 2), pointAt(r, s - 2)))
    })
    const run = reach / Math.max(0.4, Math.abs(l[0] * u[1] - l[1] * u[0]))
    const mouths = [1, -1].map((side) => {
      const s = b.sl + side * run
      const at = pointAt(b.lower, s)
      const out: P = [l[0] * side, l[1] * side]
      const n = right(l)
      const h = Math.max(b.lower.width / 2, 3.5 * k) + 2.5
      return [1, -1].map(j => trace([add(add(at, n, j * (h + wing * 0.8)), out, wing), add(at, n, j * h), add(add(at, n, j * h), out, -2)])).join('')
    }).join('')
    const hidden = trace(cut(b.lower, b.sl - run + 1, b.sl + run - 1))
    return stroke(b.upper.way.kind === 'freeway' ? 'ghost-lt' : 'ghost', hidden, Math.max(2.4, 2.6 * k), [2.6 * k, 2.4 * k]) + stroke('mouth-case', mouths, 4.6) + stroke('mouth', mouths, 2)
  }
  const reach = b.lower.width / 2 + 5 * k
  const p = cut(b.upper, b.su - reach, b.su + reach)
  const d = unit(sub(p[p.length - 1], p[0]))
  const n = right(d)
  const h = b.upper.half + 0.8
  const rails = [1, -1].map(j => trace([add(add(p[0], n, j * (h + wing * 0.8)), d, -wing), ...p.map(q => add(q, n, j * h)), add(add(p[p.length - 1], n, j * (h + wing * 0.8)), d, wing)])).join('')
  return stroke('mouth-case', rails, 4) + stroke('mouth', rails, 1.8)
}

/** The little pictures beside the legend's words, and the line sample beside each trip distance. */
export function drawLegend(ids: Ids, L: NetworkLayout): string {
  return L.legend.map(i => `<g transform="translate(${n1(i.x)} ${n1(i.y)})">${swatch(ids, i, L)}</g>`).join('') + patternDefs(ids)
}

function swatch(ids: Ids, { key }: LegendItem, L: NetworkLayout): string {
  const k = 0.9
  const [w, y] = [SWATCH, 9]
  const d = `M0 ${y}h${w}`
  const widths: Partial<Record<string, number>> = { freeway: 15, arterial: 12, collector: 9.5, local: 7, living: 9, pedestrian: 9, path: 3, rail: 6 }
  const wd = widths[key]
  if (wd)
    return street(key as WayKind, d, wd, k)
  switch (key) {
    case 'in-bus':
    case 'in-bus-shared':
    case 'in-train':
    case 'in-train-shared': return street('arterial', d, 12, k) + inStreet(key.slice(3) as NonNullable<Way['inStreet']>, d, k)
    case 'station': return `<rect class="n-station" x="5" y="1" width="16" height="16" rx="3.5"/>`
    case 'signal': return street('local', d, 10, k) + signalMark([w / 2 - SIGNAL_AT, y], [1, 0], 12, k).replace(/<g transform.*<\/g>$/, '')
    case 'filter': return street('local', d, 7, k) + filterMark([w / 2, y], [1, 0], 15, 0.9)
    case 'one-way': return street('local', d, 8, k) + stroke('arrow', `M5 ${y - 2.7}l3.4 2.7-3.4 2.7M16 ${y - 2.7}l3.4 2.7-3.4 2.7`, 1.7)
    case 'dead-end': return stroke('case', `M0 ${y}h18`, 6 + 2 * CASE) + shape('case-end', discs([{ at: [18, y], r: 6.2 + CASE }])) + stroke('local', `M0 ${y}h18`, 6) + shape('local-end', discs([{ at: [18, y], r: 6.2 }]))
    case 'under':
    case 'over': {
      const up = 'M13 0v18'
      const cross = (kind: 'local' | 'freeway', dd: string, ww: number) => street(kind, dd, ww, 0.8)
      const wings = key === 'under' ? 'M3 2.5l3.4 2.8h1.2M3 15.5l3.4-2.8h1.2M23 2.5l-3.4 2.8h-1.2M23 15.5l-3.4-2.8h-1.2' : 'M3 2l3 2.8h14l3-2.8M3 16l3-2.8h14l3 2.8'
      return key === 'under'
        ? stroke('path-case', d, 6) + stroke('path', d, 3) + cross('freeway', up, 9) + stroke('mouth', wings, 1.8)
        : cross('local', up, 9) + stroke('path-case', d, 8.4) + stroke('path', d, 3) + stroke('mouth', wings, 1.8)
    }
    case 'transit': return stroke('transit', d, 2) + stroke('transit bead', `M6 ${y}h${w}`, 6, [0.1, 14])
    case 'fire': return stroke('fire-edge', d, 12.4) + street('local', d, 6.4, k) + `<g transform="translate(13 ${y})">${FIRE}</g>`
  }
  const box = `M.5 2.5h25v13h-25z`
  const kind = key as Area['kind']
  if (kind === 'dense')
    return shape('dense', box) + shape('bldg-dense', 'M3 5h6v8h-6zM10 5h6v8h-6zM17 5h6v8h-6z') + stroke('dense-edge', box, 1.2, [2, 3])
  const dashed = kind === 'cell' || kind === 'freed'
  return shape(kind, box) + coat(ids, kind, box) + (kind === 'water' ? stroke('ripple', 'M4 9q3-3 6 0t6 0t6 0', 1) : kind === 'square' ? stroke('course', 'M5.5 2.5v13M10.5 2.5v13M15.5 2.5v13M20.5 2.5v13M.5 6.5h25M.5 11h25', 0.8) : '') + stroke(dashed ? 'cell-edge' : kind === 'square' ? 'case' : 'shore', box, dashed ? 1.8 : 1, dashed ? [5, 3] : undefined)
}
