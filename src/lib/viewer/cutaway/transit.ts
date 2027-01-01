// The kit for stations, water, cables and work zones: everything types.ts
// marks [kit]. A config that uses any of it says `kit: transitSide`, so only
// those pages load this file and art/transit-side.ts.
import { ellipse, fillOf, r2, rect, rng, seedOf } from '../art'
import type { Drawn } from '../art/cutaway-front'
import { CABIN, CAR, isFreight, VESSEL } from '../art/rolling'
import { barricade, bikeWithBox, cabin, charger, cone, covered, deer, freightEnd, funicular, parcelLocker, screenDoors, tower, trainSide, vanSide, vessel, wireMast } from '../art/transit-side'
import { BORE, cableAt, DEFAULT_FLOOR, heightAt, stations, stepsOf } from './compile'
import type { CutawayGeometry, LinkLine, Piece, Placed, Tier } from './compile'
import type { CutawayKit, KitScene } from './kit'
import type { CutawayThing } from './types'

/** Headroom drawn along a passage, and over an elevator's top stop, ft. */
const HEAD = 8
const PIT = 3.5
const RAIL = 0.6
const LANDING = 3

const vesselOf = (t: CutawayThing) => t.type === 'ferry' || t.type === 'car-ferry' || t.type === 'barge' ? VESSEL[t.type] : undefined
const isCabin = (t: CutawayThing) => t.type === 'gondola' || t.type === 'tram'
const mountOf = (t: CutawayThing) => t.mount ?? 18
const armOf = (t: CutawayThing) => t.arm ?? 8

/** Width and height over its foot. */
function sizes(t: CutawayThing, rise: number): [number, number] | undefined {
  switch (t.type) {
    case 'screen-doors': return [t.side ? t.length ?? 60 : 0.8, t.size ?? 8]
    case 'van': return [20, 8.9]
    case 'box-truck': return [26, 11.5]
    case 'cargo-bike': return [8.5, 3.7]
    case 'ev-charger': return [1.8, t.size ?? 5.5]
    case 'parcel-locker': return [(t.length ?? 8) + 0.6, (t.size ?? 6.5) + 0.3]
    case 'barricade': return [t.side ? t.length ?? 12 : 1.8, 3.6]
    case 'cone': return [1.3, 2.4]
    case 'covered-walkway': return [t.side ? (t.length ?? 24) + 1 : (t.size ?? 6) + 1.8, 11.2]
    case 'deer': return [4.9, 5.8]
    case 'tower': return [10, (t.size ?? 50) + 0.6]
    case 'funicular': return [t.length ?? 30, Math.abs(rise) * (t.length ?? 30) / 2 + 11]
    default: return undefined
  }
}

export const transitSide: CutawayKit = { box, item, ground, levels, links, check }

function box(t: CutawayThing, z: number, rise: number) {
  const around = (w: number, z0: number, z1: number) => ({ x0: t.x - w / 2, x1: t.x + w / 2, z0, z1 })
  const v = vesselOf(t)
  if (v)
    return around(t.length ?? v.length, z - v.draft, z + v.high)
  if (isCabin(t)) {
    const k = CABIN[t.type as 'gondola']
    return around(t.length ?? k.w, z - k.hang - k.h, z + 0.6)
  }
  if (t.type === 'wire-mast') {
    const arm = armOf(t) + 0.6
    return { x0: t.x - (t.facing === 'left' ? arm : 0.7), x1: t.x + (t.facing === 'left' ? 0.7 : arm), z0: z, z1: z + mountOf(t) + 4 }
  }
  if (t.type === 'train' && t.side) {
    const { length, high } = trainSide(t)
    return around(length, z, z - sunk(t) + high)
  }
  if (t.type === 'train' && isFreight(t.stock))
    return around(10, z, z + CAR[t.stock!][1])
  const s = sizes(t, rise)
  return s && around(s[0], t.type === 'funicular' ? z - Math.abs(rise) * s[0] / 2 : z, z + s[1])
}

/** A side-on train on a platform stands behind it: its rails are this far below. */
const sunk = (t: CutawayThing) => t.floor ?? 0

function item(ids: KitScene['ids'], q: Placed): Drawn | undefined {
  const { t } = q
  const left = t.facing === 'left'
  const mirror = (d: Drawn): Drawn => left ? { art: `<g transform="scale(-1 1)">${d.art}</g>`, plain: `<g transform="scale(-1 1)">${d.plain}</g>` } : d
  if (vesselOf(t))
    return vessel(t, ids.next('hl'))
  if (isCabin(t))
    return cabin(t)
  switch (t.type) {
    case 'train': {
      if (!t.side)
        return isFreight(t.stock) ? freightEnd(t.stock!) : undefined
      const { d, length, high } = trainSide(t)
      const low = sunk(t)
      if (!low)
        return d
      const clip = ids.next('pf')
      const cut = (s: string) => `<g clip-path="url(#${clip})"><g transform="translate(0 ${r2(low)})">${s}</g></g>`
      return { art: `<clipPath id="${clip}"><rect x="${-length / 2 - 3}" y="${-high - 2}" width="${length + 6}" height="${high + 2}"/></clipPath>${cut(d.art)}`, plain: cut(d.plain) }
    }
    case 'funicular': return funicular(t.length ?? 30, q.rise ?? 0)
    case 'tower': return tower(t.size ?? 50)
    case 'wire-mast': return mirror(wireMast(armOf(t), mountOf(t)))
    case 'screen-doors': return screenDoors(t.size ?? 8, t.side ? t.length ?? 60 : undefined)
    case 'van':
    case 'box-truck': return vanSide(t.type === 'box-truck', left)
    case 'cargo-bike': return bikeWithBox(left)
    case 'ev-charger': return charger(t.size ?? 5.5, left)
    case 'parcel-locker': return parcelLocker(t.length ?? 8, t.size ?? 6.5)
    case 'barricade': return barricade(t.side ? t.length ?? 12 : undefined)
    case 'cone': return cone()
    case 'covered-walkway': return covered(t.size ?? 6, t.side ? t.length ?? 24 : undefined)
    case 'deer': return deer(left)
    default: return undefined
  }
}

// ---------------------------------------------------------------------------
// Pixels

const fill = (d: string, paint: string, extra = '') => `<path d="${d}" style="fill:${paint.startsWith('url') ? paint : `var(--pvx-${paint})`}"${extra}/>`
const line = (d: string, paint: string, w: number, extra = '') => d ? `<path d="${d}" style="fill:none;stroke:var(--pvx-${paint});stroke-width:${r2(w)};stroke-linejoin:round${extra}"/>` : ''
const O = ' class="o"'
const EDGE = ';stroke-linecap:round'

/** A piece's top, left to right, px. */
const topOf = (c: KitScene, p: Piece, a: number, b: number) => stations(p.g).map((u, i, all) => `${r2(i === 0 ? a : i === all.length - 1 ? b : c.v.X(p.x0 + u))} ${r2(c.v.Y(heightAt(p.g, u)))}`)

function railLine(c: KitScene, p: Piece, a: number, b: number): string {
  const { Y, S } = c.v
  const [y0, y1] = [Y(p.g.z), Y(p.g.zEnd ?? p.g.z)]
  const at = (x: number) => y0 + ((y1 - y0) * (x - a)) / (b - a || 1)
  const t = Math.max(0.5 * S, 2)
  let ties = ''
  for (let x = a + S; x < b - 0.4 * S; x += Math.max(2 * S, 7))
    ties += `M${r2(x)} ${r2(at(x) + t + 0.25 * S)} h${r2(Math.max(0.8 * S, 2.5))}`
  return line(ties, 'cw-tie', Math.max(0.5 * S, 2)) + fill(`M${r2(a)} ${r2(y0)} L${r2(b)} ${r2(y1)} v${r2(t)} L${r2(a)} ${r2(y0 + t)} Z`, 'furn-metal', O)
}

function handrail(c: KitScene, pts: [number, number][], every = 6): string {
  const { X, Y, S } = c.v
  const up = pts.map(([x, z]) => `${r2(X(x))} ${r2(Y(z + 3))}`)
  let posts = ''
  for (const [i, [x1, z1]] of pts.entries()) {
    const [x0, z0] = pts[i - 1] ?? [x1, z1]
    const n = Math.max(1, Math.round((x1 - x0) / every))
    for (let k = 1; i && k <= n; k++)
      posts += `M${r2(X(x0 + ((x1 - x0) * k) / n))} ${r2(Y(z0 + ((z1 - z0) * k) / n))} V${r2(Y(z0 + ((z1 - z0) * k) / n + 3))}`
  }
  posts += `M${r2(X(pts[0][0]))} ${r2(Y(pts[0][1]))} V${r2(Y(pts[0][1] + 3))}`
  return line(`M${up.join(' L')}`, 'furn-metal', Math.max(0.2 * S, 1.6), EDGE) + line(posts, 'furn-metal', Math.max(0.12 * S, 1))
}

function ground(c: KitScene, p: Piece, a: number, b: number): string {
  const { Y, S, cutBottom } = c.v
  if (p.g.type === 'water') {
    const [y, bed] = [Y(p.g.z), Y(p.g.z - (p.g.deep ?? 12))]
    let waves = ''
    const r = rng(seedOf(p.g.id, 'waves'))
    for (let yy = y + 9; yy < bed - 5; yy += 15) {
      for (let x = a + 6 + r() * 30; x < b - 16; x += 40 + r() * 40)
        waves += `M${r2(x)} ${r2(yy + r() * 5)} q3 -3 6 0 t6 0`
    }
    return rect(a, bed - 1, b - a, cutBottom - bed + 1, 'soil') + rect(a, y, b - a, bed - y, 'water') + rect(a, y, b - a, bed - y, fillOf(c.ids, 'ht-t1'), 'class="only-print"')
      + line(waves, 'ripple', 1) + line(`M${r2(a)} ${r2(bed)} H${r2(b)}`, 'cut-line', 1) + line(`M${r2(a)} ${r2(y)} H${r2(b)}`, 'cw-water-line', 1.8)
  }
  const top = topOf(c, p, a, b)
  const solid = `M${top.join(' L')} V${r2(cutBottom)} H${r2(a)} Z`
  const low = Math.max(0.7 * S, 3)
  const band = (paint: string, t: number) => fill(`M${r2(a)} ${r2(Y(p.g.z))} L${r2(b)} ${r2(Y(p.g.zEnd ?? p.g.z))} v${r2(t)} L${r2(a)} ${r2(Y(p.g.z) + t)} Z`, paint)
  if (p.g.type === 'stairs') {
    let s = fill(`M${r2(a)} ${r2(Y(p.g.z))} L${r2(b)} ${r2(Y(p.g.zEnd ?? p.g.z))} V${r2(cutBottom)} H${r2(a)} Z`, 'soil')
    s += fill(`M${top.join(' L')} L${r2(b)} ${r2(Y(p.g.zEnd ?? p.g.z) + 2 * low)} L${r2(a)} ${r2(Y(p.g.z) + 2 * low)} Z`, c.paving(p), O)
    if (p.g.runnel)
      s += line(`M${r2(a)} ${r2(Y(p.g.z) - 0.2 * S)} L${r2(b)} ${r2(Y(p.g.zEnd ?? p.g.z) - 0.2 * S)}`, 'car-low', Math.max(0.55 * S, 3)) + line(`M${r2(a)} ${r2(Y(p.g.z) - 0.2 * S)} L${r2(b)} ${r2(Y(p.g.zEnd ?? p.g.z) - 0.2 * S)}`, 'furn-band', Math.max(0.2 * S, 1.2))
    return s + (p.g.handrail ? handrail(c, [[p.x0, p.g.z], [p.x1, p.g.zEnd ?? p.g.z]]) : '')
  }
  let s = fill(solid, 'soil')
  if (p.g.type === 'track')
    return s + band('gravel', Math.max(1.8 * S, 5)) + railLine(c, p, a, b)
  if (p.g.type === 'grass' || p.g.type === 'planting') {
    s += line(`M${top.join(' L')}`, 'turf', Math.max(0.3 * S, 2.5))
    const r = rng(seedOf(p.g.id, 'tufts'))
    const n = Math.round((b - a) / (S * (p.g.type === 'planting' ? 2 : 5)))
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.3 + r() * 0.4) * p.g.width) / n
      const k = (0.5 + r() * 0.4) * S
      s += ellipse(c.v.X(p.x0 + u), Y(heightAt(p.g, u)), k, k * 0.45, 'groundcover', 'class="o"')
    }
    return s
  }
  return s + band(c.paving(p), low) + (p.g.handrail ? handrail(c, [[p.x0, p.g.z], [p.x1, p.g.zEnd ?? p.g.z]]) : '')
}

/** A tier's floors: what its pieces are made of, standing on the structure. */
function floors(c: KitScene, t: Tier): string {
  const { X, Y, S } = c.v
  let s = ''
  for (const p of t.pieces) {
    const [a, b] = [X(p.x0), X(p.x1)]
    const base = Y(t.deck)
    if (p.g.layers || ((p.g.type === 'planting' || p.g.type === 'grass') && p.g.zEnd === undefined)) {
      s += c.beds(p, a, b, base)
    }
    else if (p.g.type === 'track') {
      const along = p.g.along || p.g.zEnd !== undefined || c.g.things.some(q => q.t.on === p.g.id && q.t.side)
      const y = Y(p.g.z - RAIL)
      s += rect(a, y, b - a, base - y, 'gravel') + (along ? railLine(c, p, a, b) : c.dressing(p, a, b))
      continue
    }
    else {
      const top = topOf(c, p, a, b)
      s += fill(`M${top.join(' L')} V${r2(base)} H${r2(a)} Z`, 'concrete', O) + fill(`M${top.join(' L')} v${r2(Math.max(0.35 * S, 2))} L${r2(a)} ${r2(Y(p.g.z) + Math.max(0.35 * S, 2))} Z`, c.paving(p))
      if (p.g.handrail)
        s += handrail(c, [[p.x0, p.g.z], [p.x1, p.g.zEnd ?? p.g.z]])
    }
    s += line(`M${topOf(c, p, a, b).join(' L')}`, 'cut-line', 1) + c.dressing(p, a, b)
  }
  return s
}

const streetAt = (g: CutawayGeometry, x: number) => {
  const p = g.pieces.find(q => x >= q.x0 && x <= q.x1)
  return !p ? 0 : p.g.type === 'water' ? p.g.z - (p.g.deep ?? 12) : heightAt(p.g, x - p.x0)
}

function levels(c: KitScene): string {
  const { g } = c
  const { X, Y, S } = c.v
  const body = c.ids.next('bd')
  const buried = (s: string) => s ? `<g clip-path="url(#${body})">${s}</g>` : ''
  let s = `<defs><clipPath id="${body}"><path d="${c.body}"/></clipPath></defs>`
  const ways = g.links.map(q => ({ q, d: passage(c, q) }))
  const wall = Math.max(1.6 * S, 4)
  // The ways' own concrete first, so that the rooms they join open into them.
  s += buried(ways.map(w => `<path d="${w.d}" style="fill:var(--pvx-cw-cut);stroke:var(--pvx-cw-cut);stroke-width:${r2(wall)};stroke-linejoin:round"/>`).join(''))
  for (const t of g.tiers.filter(t => t.l.kind === 'box' || t.l.kind === 'bored')) {
    const thick = t.deck - t.bottom
    if (t.l.kind === 'bored') {
      const R = (t.x1 - t.x0) / 2
      const [cx, cy] = [X((t.x0 + t.x1) / 2), Y(t.z + BORE * 2 * R)]
      const ring = (t.l.thick ?? 1) * S
      const clip = c.ids.next('br')
      s += `<defs><clipPath id="${clip}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R * S)}"/></clipPath></defs><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R * S + ring)}" style="fill:var(--pvx-cw-cut)"${O}/><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R * S)}" style="fill:var(--pvx-cw-void)"${O}/>`
      s += `<g clip-path="url(#${clip})">${rect(X(t.x0), Y(t.deck), (t.x1 - t.x0) * S, (R * 2) * S, 'concrete')}${floors(c, t)}</g>`
      continue
    }
    const [a, b] = [X(t.x0), X(t.x1)]
    s += rect(a - thick * S, Y(t.top + thick), b - a + 2 * thick * S, (t.top - t.bottom + thick) * S, 'cw-cut', 'class="o"') + rect(a, Y(t.top), b - a, (t.top - t.deck) * S, 'cw-void', 'class="o"') + floors(c, t)
  }
  s += buried(ways.map(w => fill(w.d, 'cw-void')).join(''))
  for (const t of g.tiers.filter(t => t.l.kind === 'bridge' || t.l.kind === 'float')) {
    const [a, b] = [X(t.x0), X(t.x1)]
    if (t.l.kind === 'float') {
      const sea = g.pieces.find(p => p.g.type === 'water' && p.x0 <= t.x0 + 0.1 && p.x1 >= t.x1 - 0.1)
      const surface = sea?.g.z ?? t.z - 2
      const bed = surface - (sea?.g.deep ?? 12)
      for (const x of [t.x0 + 1.5, t.x1 - 1.5])
        s += rect(X(x - 0.7), Y(surface + 9), 1.4 * S, (surface + 9 - bed + 2) * S, 'cw-pile', 'class="o"')
      s += rect(a, Y(t.deck), b - a, (t.deck - t.bottom) * S, 'cw-hull', 'class="o"') + rect(a, Y(Math.min(surface, t.deck)), b - a, Math.max(0, Math.min(surface, t.deck) - t.bottom) * S, 'cw-hull-low') + floors(c, t)
      continue
    }
    const wide = t.x1 - t.x0
    const thick = t.deck - t.bottom
    const slab = Math.min(1.2, thick)
    // A narrow bridge is a slab on a tapered girder; a long one is seen along its girder.
    const inset = wide < 60 ? wide * 0.16 : 0
    for (const x of t.l.piers ?? [(t.x0 + t.x1) / 2]) {
      const foot = streetAt(g, x)
      const half = Math.min(3, wide * 0.12)
      s += rect(X(x - half), Y(t.bottom), 2 * half * S, (t.bottom - foot + 1.5) * S, 'cw-column', 'class="o"') + rect(X(x - half - 1), Y(t.bottom), (2 * half + 2) * S, Math.max(1.2 * S, 3), 'cw-column', 'class="o"')
    }
    if (t.l.level)
      s += rect(a - 1.2 * S, Y(t.deck), b - a + 2.4 * S, thick * S, 'concrete', 'class="o"') + floors(c, t)
    else
      s += fill(`M${r2(a + inset * S)} ${r2(Y(t.deck - slab))} L${r2(a + inset * 1.5 * S)} ${r2(Y(t.bottom))} H${r2(b - inset * 1.5 * S)} L${r2(b - inset * S)} ${r2(Y(t.deck - slab))} Z`, 'cw-cut', O) + rect(a, Y(t.deck), b - a, slab * S, 'cw-cut', 'class="o"') + floors(c, t)
    if (t.l.parapet) {
      const up = Math.max(...t.pieces.map(p => p.g.z))
      s += [a, b - S].map(x => rect(x, Y(up + t.l.parapet!), S, (up + t.l.parapet! - t.deck) * S, 'cw-cut', 'class="o"')).join('')
    }
  }
  // Where the water meets a bank: a wall down to its bed.
  g.pieces.forEach((p, i) => {
    for (const [q, x, dir] of [[g.pieces[i - 1], p.x0, -1], [g.pieces[i + 1], p.x1, 1]] as const) {
      if (p.g.type !== 'water' || !q || q.g.type === 'water')
        continue
      const top = heightAt(q.g, dir < 0 ? q.g.width : 0)
      if (top - p.g.z < 0.5)
        continue
      s += rect(X(dir < 0 ? x - 1.2 : x), Y(top), 1.2 * S, (top - p.g.z + (p.g.deep ?? 12) + 3) * S, 'curb', 'class="o"')
    }
  })
  return s
}

/** The room a link takes through whatever it passes: 8 ft over its floor, or its shaft. */
function passage(c: KitScene, q: LinkLine): string {
  const { X, Y } = c.v
  if (q.l.kind === 'elevator')
    return `M${r2(X(q.x0))} ${r2(Y(q.z0 - PIT))} V${r2(Y(q.z1 + 10))} H${r2(X(q.x1))} V${r2(Y(q.z0 - PIT))} Z`
  return `M${r2(X(q.x0))} ${r2(Y(q.z0))} V${r2(Y(q.z0 + HEAD))} L${r2(X(q.x1))} ${r2(Y(q.z1 + HEAD))} V${r2(Y(q.z1))} Z`
}

function links(c: KitScene): string {
  const { X, Y, S } = c.v
  let s = ''
  for (const q of c.g.links) {
    const at = (x: number) => q.z0 + ((q.z1 - q.z0) * (x - q.x0)) / (q.x1 - q.x0 || 1)
    const pt = (x: number, z: number) => `${r2(X(x))} ${r2(Y(z))}`
    const ends: [number, number][] = [[q.x0, q.z0], [q.x1, q.z1]]
    if (q.l.kind === 'elevator') {
      const w = q.x1 - q.x0
      const side = Math.max(0.5 * S, 2)
      const [x0, x1] = [X(q.x0), X(q.x1)]
      const [top, pit] = [q.z1 + 10, q.z0 - PIT]
      const street = streetAt(c.g, (q.x0 + q.x1) / 2)
      s += rect(x0, Y(top), w * S, (top - pit) * S, 'cw-void', 'class="o"')
      if (top > street)
        s += rect(x0, Y(top), w * S, (top - Math.max(street, pit)) * S, 'cw-clear')
      const doors = q.l.doors ?? 'right'
      for (const [x, name] of [[x0, 'left'], [x1 - side, 'right']] as const) {
        const open = doors === 'both' || doors === name
        let z = pit
        for (const stop of open ? q.stops : []) {
          s += rect(x, Y(stop), side, (stop - z) * S, 'cw-frame', 'class="o"')
          // The landing door, a thin leaf in its opening.
          s += rect(x + side * 0.3, Y(stop + 7), side * 0.4, 7 * S, 'furn-metal')
          z = stop + 7
        }
        s += rect(x, Y(top), side, (top - z) * S, 'cw-frame', 'class="o"')
      }
      s += rect(x0, Y(top), w * S, Math.max(0.6 * S, 2), 'cw-frame', 'class="o"')
      const here = q.stops[Math.min(q.l.at ?? 0, q.stops.length - 1)] ?? q.z0
      const [ca, cw] = [x0 + side + 0.4 * S, w * S - 2 * side - 0.8 * S]
      s += line(`M${r2((x0 + x1) / 2)} ${r2(Y(top))} V${r2(Y(here + 8))}`, 'cw-cable', Math.max(0.15 * S, 1)) + rect(ca, Y(here + 8), cw, 8 * S, 'cw-door', 'class="o"') + rect(ca + cw * 0.14, Y(here + 7), cw * 0.72, 4.2 * S, 'car-glass', 'class="ow"') + rect(ca, Y(here + 0.5), cw, 0.5 * S, 'furn-metal')
      continue
    }
    if (q.l.kind === 'escalator') {
      // Flat plates at both ends, a truss under the steps, glass sides and a moving handrail.
      const run: [number, number][] = [[q.x0 - LANDING, q.z0], ...ends, [q.x1 + LANDING, q.z1]]
      const down = [...run].reverse()
      s += fill(`M${run.map(p => pt(...p)).join(' L')} L${down.map(([x, z]) => pt(x, z - 2.4)).join(' L')} Z`, 'cw-escalator', O)
      let steps = ''
      const n = Math.max(2, Math.round((q.x1 - q.x0) / 1.33))
      for (let i = 0; i < n; i++) {
        const [xa, xb] = [q.x0 + ((q.x1 - q.x0) * i) / n, q.x0 + ((q.x1 - q.x0) * (i + 1)) / n]
        steps += `M${pt(xa, at(xa))} V${r2(Y(at(xb)))} H${r2(X(xb))}`
      }
      s += fill(`M${run.map(([x, z]) => pt(x, z)).join(' L')} L${down.map(([x, z]) => pt(x, z + 3)).join(' L')} Z`, 'cw-clear', ' class="ow"') + line(steps, 'furn-metal', Math.max(0.16 * S, 1)) + line(`M${run.map(([x, z]) => pt(x, z + 3.1)).join(' L')}`, 'tire', Math.max(0.35 * S, 2), EDGE)
      continue
    }
    if (q.l.kind === 'stairs') {
      const n = Math.max(1, Math.round(Math.abs(q.z1 - q.z0) * 2))
      const up = q.z1 > q.z0
      let top = `M${pt(q.x0, q.z0)}`
      for (let i = 0; i < n; i++) {
        const [x, z] = [q.x0 + ((q.x1 - q.x0) * (i + 1)) / n, q.z0 + ((q.z1 - q.z0) * (i + (up ? 1 : 0))) / n]
        top += ` V${r2(Y(z))} H${r2(X(x))}`
      }
      s += fill(`${top} L${pt(q.x1, q.z1 - 1.1)} L${pt(q.x0, q.z0 - 1.1)} Z`, 'cw-cut', O) + handrail(c, ends)
      continue
    }
    const deep = q.l.kind === 'gangway' ? 0.5 : 0.8
    s += fill(`M${pt(q.x0, q.z0)} L${pt(q.x1, q.z1)} L${pt(q.x1, q.z1 - deep)} L${pt(q.x0, q.z0 - deep)} Z`, q.l.kind === 'gangway' ? 'furn-metal' : 'concrete', O)
    if (q.l.kind === 'gangway') {
      // Its sides are the truss that carries it, so it can rise and fall with the water.
      const n = Math.max(2, Math.round((q.x1 - q.x0) / 4))
      let web = ''
      for (let i = 0; i < n; i++) {
        const [xa, xb] = [q.x0 + ((q.x1 - q.x0) * i) / n, q.x0 + ((q.x1 - q.x0) * (i + 1)) / n]
        web += i % 2 ? `M${pt(xa, at(xa) + 3.5)} L${pt(xb, at(xb))}` : `M${pt(xa, at(xa))} L${pt(xb, at(xb) + 3.5)}`
      }
      const low = q.z0 < q.z1 ? ends[0] : ends[1]
      s += line(web, 'furn-metal', Math.max(0.14 * S, 1)) + line(`M${pt(q.x0, q.z0)} L${pt(q.x0, q.z0 + 3.5)} L${pt(q.x1, q.z1 + 3.5)} L${pt(q.x1, q.z1)}`, 'furn-metal', Math.max(0.28 * S, 1.8), EDGE)
        + `<circle cx="${r2(X(low[0]))}" cy="${r2(Y(low[1] + 0.3))}" r="${r2(Math.max(0.5 * S, 2.5))}" style="fill:var(--pvx-tire)"/>`
      continue
    }
    s += handrail(c, ends)
  }
  for (const k of c.g.config.cables ?? []) {
    const d = k.line.slice(1).map(([xb], i) => {
      const xa = k.line[i][0]
      return Array.from({ length: 13 }, (_, n) => xa + ((xb - xa) * n) / 12).map(x => `${r2(X(x))} ${r2(Y(cableAt({ ...k, line: [k.line[i], k.line[i + 1]] }, x) ?? 0))}`).join(' L')
    }).join(' L')
    s += line(`M${d}`, 'cw-cable', k.kind === 'wire' ? Math.max(0.1 * S, 1.3) : Math.max(0.22 * S, 2))
  }
  return s
}

// ---------------------------------------------------------------------------
// Mistakes

function check(g: CutawayGeometry): string[] {
  const out: string[] = []
  const c = g.config
  const ids = new Set<string>()
  for (const q of [...c.levels ?? [], ...c.cables ?? [], ...c.structures ?? [], ...c.ground]) {
    if (ids.has(q.id))
      out.push(`two parts are called "${q.id}": levels, cables, structures and ground need names of their own`)
    ids.add(q.id)
  }
  const waterAt = (x: number) => g.pieces.find(p => p.g.type === 'water' && x >= p.x0 - 0.1 && x <= p.x1 + 0.1)
  for (const t of g.tiers) {
    if (t.x0 < -0.01 || t.x1 > g.width + 0.01)
      out.push(`level "${t.l.id}" runs from ${t.x0} to ${t.x1} ft, outside the drawing (0 to ${g.width})`)
    if (t.l.kind === 'box' && t.l.ground.some(p => p.type === 'platform' || p.type === 'floor' || p.type === 'walk') && t.top - Math.max(...t.pieces.map(p => p.g.z).filter(z => z < t.top - 0.1)) < 8) // A piece as high as the ceiling is a wall.
      out.push(`level "${t.l.id}" has under 8 ft over its highest floor`)
    if (t.l.kind === 'bored' && t.l.ground.length !== 1)
      out.push(`bored tunnel "${t.l.id}" takes one piece, as wide as its diameter`)
    if (t.l.kind === 'box' || t.l.kind === 'bored') {
      const roof = t.top + (t.l.thick ?? (t.l.kind === 'bored' ? 1 : 2))
      const low = Math.min(...[t.x0, (t.x0 + t.x1) / 2, t.x1].map(x => streetAt(g, Math.max(0, Math.min(g.width, x)))))
      if (roof > low + 0.01)
        out.push(`the roof of "${t.l.id}" (${roof.toFixed(1)} ft) comes up through the ground (${low.toFixed(1)} ft)`)
    }
    if (t.l.kind === 'float') {
      const [a, b] = [waterAt(t.x0), waterAt(t.x1)]
      if (!a || a !== b)
        out.push(`floating level "${t.l.id}" isn't over one water piece`)
      else if (t.bottom < a.g.z - (a.g.deep ?? 12) || t.bottom > a.g.z)
        out.push(`floating level "${t.l.id}" doesn't float: its hull runs from ${t.bottom.toFixed(1)} to ${t.deck.toFixed(1)} ft, and the water is at ${a.g.z}`)
    }
    if (t.l.kind === 'bridge') {
      for (const p of g.pieces) {
        const over = Math.min(t.x1, p.x1) - Math.max(t.x0, p.x0)
        if (over > 0.5 && p.g.type === 'road' && t.bottom - p.g.z < 14)
          out.push(`the underside of bridge "${t.l.id}" is ${(t.bottom - p.g.z).toFixed(1)} ft over "${p.g.id}": 14 ft at least, and most states want 16`)
      }
    }
    for (const u of g.tiers) {
      if (u !== t && u.l.id > t.l.id && t.x0 < u.x1 - 0.1 && t.x1 > u.x0 + 0.1 && t.bottom < u.top - 0.1 && t.top > u.bottom + 0.1)
        out.push(`levels "${t.l.id}" and "${u.l.id}" run into each other`)
    }
  }
  for (const q of g.links) {
    const run = q.x1 - q.x0
    const rise = Math.abs(q.z1 - q.z0)
    if (q.l.kind === 'elevator')
      continue
    if (run < 0.5)
      out.push(`${q.l.kind} "${q.l.id}" has no length`)
    else if ((q.l.kind === 'stairs' || q.l.kind === 'escalator') && (rise / run > 0.75 || rise / run < 0.3))
      out.push(`${q.l.kind} "${q.l.id}" climbs ${rise.toFixed(1)} ft in ${run.toFixed(1)}: about 1.75 ft along for each ft up`)
  }
  for (const q of g.things) {
    const what = `${q.t.type} "${q.t.id}"`
    const v = vesselOf(q.t)
    if (v) {
      const w = waterAt(q.x)
      if (!w || w.g.id !== q.t.on)
        out.push(`${what} isn't on a water piece`)
      else if (v.draft > (w.g.deep ?? 12))
        out.push(`${what} needs ${v.draft} ft of water; "${w.g.id}" is ${w.g.deep ?? 12} deep`)
      else if (q.box.x0 < w.x0 - 0.1 || q.box.x1 > w.x1 + 0.1)
        out.push(`${what} runs past its water`)
    }
    if (isCabin(q.t)) {
      if (!c.cables?.some(k => k.id === q.t.on))
        out.push(`${what} hangs on "${q.t.on}", which isn't a cable`)
      const under = Math.max(streetAt(g, q.x), ...g.tiers.filter(t => q.x > t.x0 && q.x < t.x1 && t.l.kind === 'bridge' && t.z < q.z).map(t => t.z))
      if (q.box.z0 < under - 0.3)
        out.push(`the floor of ${what} is ${(under - q.box.z0).toFixed(1)} ft under what is below it`)
    }
    if (q.t.type === 'funicular' && !q.rise)
      out.push(`${what} needs a sloped track`)
    if (q.t.type === 'train' && q.t.side && !q.t.floor && q.t.on && [...g.pieces, ...g.tiers.flatMap(t => t.pieces)].some(p => p.g.id === q.t.on && p.g.type === 'platform'))
      out.push(`${what} stands on a platform: give \`floor\`, the platform's height over the rails (${DEFAULT_FLOOR.train})`)
    if (q.t.cars && !q.t.side)
      out.push(`${what} has \`cars\`, but is seen end on`)
  }
  for (const k of c.cables ?? []) {
    if (k.line.length < 2)
      out.push(`cable "${k.id}" needs two points or more`)
  }
  for (const p of [...c.ground, ...(c.levels ?? []).flatMap(l => l.ground)]) {
    if (p.type === 'stairs') {
      const rise = Math.abs((p.zEnd ?? p.z) - p.z)
      if (!rise)
        out.push(`stairs "${p.id}" need \`zEnd\``)
      else if (p.width / stepsOf(p) < 0.9)
        out.push(`the treads of stairs "${p.id}" are ${(p.width / stepsOf(p) * 12).toFixed(0)} in deep: 11 at least`)
    }
  }
  return out
}
