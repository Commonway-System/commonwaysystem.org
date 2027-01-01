// Draws a side view of a place through a View (feet to pixels), as markup:
// sky, the cut ground, buildings cut open, and everything standing there. The
// round inset is this same function through a closer View, so it can never
// disagree with the drawing. The ground itself is the cross-section's own
// (groundCut in art/scene.ts), one piece at a time at its own height.

import type { CyclistVariant, Ids, PedestrianVariant } from '../art'
import { artScale, cyclist, cyclistSide, ellipse, fillOf, groundCut, laneVehicle, patternDefs, pedestrian, pedestrianSide, place, plainCyclist, plainCyclistSide, plainPedestrian, plainPedestrianSide, plainVehicle, r2, rect, rng, seatedSide, seedOf, sky, vehicle } from '../art'
import { cutawayItem, room } from '../art/cutaway-front'
import { sideOn, wheelStopEnd } from '../art/elements-front'
import { lowPlants, roadside } from '../art/roadside'
import { cutFade, surfacePaint } from '../art/scene'
import type { Segment } from '../types'
import { armOf, bedsOf, ceilingAt, faceWidth, floorAt, grooveAt, heightAt, isBent, isSideOn, linerSpan, PARAPET, ROOF_EDGE, SLAB, stations, WALL } from './compile'
import type { Building, CutawayGeometry, Level, Piece } from './compile'
import type { View } from './layout'
import type { KitScene } from './kit'
import type { CutawayThing, GroundPiece } from './types'
import { drawBeds, drawRoots, materials } from './underground'

export interface CutawayScene { scene: string, objects: string, plain: string }

const plainSeated = '<circle class="g" cx="0.05" cy="-4.3" r="0.42"/><path class="g-line" d="M0 -3.85 L-0.05 -1.7 H0.85 L0.95 0 M0 -3.4 L0.9 -2.6"/>'

/** The street strip that a ground piece is painted as. */
function strip(g: GroundPiece): Segment {
  const base = { id: g.id, width: g.width, surface: g.surface, level: 'road' as const }
  switch (g.type) {
    case 'bike-lane': return { ...base, type: 'bike-lane' }
    case 'planting': return { ...base, type: 'furnishing' }
    case 'grass': return { ...base, type: 'verge', surface: g.surface ?? 'grass' }
    case 'track': return { ...base, type: 'verge', surface: g.surface ?? 'gravel' }
    case 'walk':
    case 'platform':
    case 'stairs':
    case 'floor': return { ...base, type: 'sidewalk' }
    default: return { ...base, type: 'travel-lane' }
  }
}

/** Rail heads stand this far over the ballast, ft: a track's z is the top of its rails. */
const RAIL = 0.6

export function drawCutaway(ids: Ids, g: CutawayGeometry, v: View, H: number): CutawayScene {
  const { X, Y, S, cutBottom } = v
  artScale(ids, S, S)
  const w = v.right - v.left
  /** Feet that show, so the inset draws only what is in it. */
  const [f0, f1] = [(v.left - X(0)) / S, (v.right - X(0)) / S]
  const shows = (a: number, b: number) => b >= f0 && a <= f1
  const at = (d: string, fill: string, extra = '') => `<path d="${d}" style="fill:${fill.startsWith('url') ? fill : `var(--pvx-${fill})`}"${extra}/>`
  const stroke = (d: string, paint: string, width: number, extra = '') => d ? `<path d="${d}" style="fill:none;stroke:var(--pvx-${paint});stroke-width:${r2(width)}"${extra}/>` : ''
  const O = ' class="o"'
  const last = g.pieces.length - 1
  /** The end pieces run on to the drawing's edge. */
  const px = (i: number): [number, number] => [i === 0 ? v.left : X(g.pieces[i].x0), i === last ? v.right : X(g.pieces[i].x1)]
  const surface = (p: Piece) => p.g.type === 'track' ? p.base - RAIL : p.base
  /** Water, stairs and slopes of soil are drawn by the kit. */
  const kit = g.config.kit
  const byKit = (p: GroundPiece) => !!kit && (p.type === 'water' || p.type === 'stairs' || (p.zEnd !== undefined && (['grass', 'planting', 'track'].includes(p.type) || Math.abs(p.zEnd - p.z) > 3)))

  /** With layers under some pieces, the others keep the depth of ground they always have, over more plain soil. */
  const beds = bedsOf(g.pieces)
  const shallow = cutBottom - (Y(g.deepest) - Y(g.lowest))
  const under = shallow < cutBottom - 0.5
  const mats = materials(ids)

  let s = `<g transform="translate(${r2(v.left)} 0)">${sky(ids, { w, left: 0, right: w, road: Y(g.lowest) + 1, curbH: 0, cutBottom, S, gs: S }, seedOf('sky', g.width))}</g>`

  // ---- Buildings, behind: what is inside each room.
  let defs = ''
  let objects = ''
  let plain = ''
  const put = (x: number, y: number, art: string, simple: string, turn = 0) => {
    const spin = (inner: string) => turn ? `<g transform="rotate(${r2(turn)})">${inner}</g>` : inner
    objects += place(x, y, S, spin(art))
    plain += place(x, y, S, spin(simple))
  }
  for (const b of g.buildings.filter(b => shows(b.x0 - 5, b.x1 + 5)))
    s += rooms(b)

  // ---- The raised ends of an island, beyond the path cut through it.
  const islands = g.things.filter(t => t.t.type === 'island-end' && shows(t.box.x0, t.box.x1))
  for (const q of islands) {
    const high = q.t.size ?? 0.5
    if (high <= q.z + 0.02)
      continue
    const [xa, xb, y] = [X(q.box.x0), X(q.box.x1), Y(high)]
    // The curb round its end, stone by stone, under a paler top edge.
    const n = Math.max(3, Math.round((q.box.x1 - q.box.x0) / 2))
    s += rect(xa, y, xb - xa, Y(q.z) - y + 2, 'cw-end', O.trim()) + stroke(Array.from({ length: n - 1 }, (_, i) => `M${r2(xa + ((i + 1) * (xb - xa)) / n)} ${r2(y)} V${r2(Y(q.z))}`).join(''), 'cw-end-side', 1.2) + rect(xa - 1, y - 1, xb - xa + 2, Math.max(0.12 * S, 2.5), 'curb', O.trim())
      + stroke(`M${r2(xa)} ${r2(Y(q.z))} V${r2(y - 1)} H${r2(xb)} V${r2(Y(q.z))}`, 'cut-line', 1.2)
  }

  // ---- The cut ground.
  /** Heights at a piece's two ends, and how wide its curb faces are there (0 unless `curb` shapes them). */
  const ends = g.pieces.map((p) => {
    const rail = p.g.type === 'track' ? RAIL : 0
    return p.g.type === 'deck' || (rail && p.g.zEnd === undefined) ? [surface(p), surface(p)] : rail ? [p.g.z - RAIL, p.g.zEnd! - RAIL] : [heightAt(p.g, 0), heightAt(p.g, p.g.width)]
  })
  const face = (i: number, side: 'left' | 'right') => {
    const [mine, q] = side === 'left' ? [ends[i][0], ends[i - 1]?.[1]] : [ends[i][1], ends[i + 1]?.[0]]
    return q === undefined || mine - q < 0.02 ? 0 : faceWidth(g.pieces[i].g.curb?.[side], mine - q)
  }
  /** The line along a piece's top, left to right, px: its slope, hump, grooves and curb faces. */
  const topLine = (i: number): string[] => {
    const p = g.pieces[i]
    const [a, b] = px(i)
    const [fl, fr] = [face(i, 'left'), face(i, 'right')]
    const at = (x: number, z: number) => `${r2(x)} ${r2(Y(z))}`
    const out: string[] = [at(a, fl ? ends[i - 1][1] : ends[i][0])]
    if (fl)
      out.push(at(X(p.x0 + fl), heightAt(p.g, fl)))
    if (isBent(p.g))
      stations(p.g).filter(u => u > fl + 1e-6 && u < p.g.width - fr - 1e-6 && shows(p.x0 + u - 0.1, p.x0 + u + 0.1)).forEach(u => out.push(at(X(p.x0 + u), heightAt(p.g, u) - grooveAt(p.g, u))))
    if (fr)
      out.push(at(X(p.x1 - fr), heightAt(p.g, p.g.width - fr)))
    out.push(at(b, fr ? ends[i + 1][0] : ends[i][1]))
    return out
  }
  const shaped = (i: number) => !!g.pieces[i].g.rumble || face(i, 'left') > 0 || face(i, 'right') > 0
  /** Something the kit drew runs to the bottom, so the whole cut fades out together. */
  const fading = g.pieces.some(p => byKit(p.g))
  const inside: KitScene | undefined = kit && {
    ids,
    g,
    v,
    H,
    body: `M${r2(v.left)} ${r2(H)} L${g.pieces.flatMap((_, i) => topLine(i)).join(' L')} L${r2(v.right)} ${r2(H)} Z`,
    dressing: (p, a, b) => dressing(p, a, b),
    beds: (p, a, b, bottom) => drawBeds(mats, p, bedsOf([p]), { ...v, cutBottom: bottom }, a, b),
    paving: p => surfacePaint(strip(p.g)),
  }
  g.pieces.forEach((p, i) => {
    if (!shows(i === 0 ? f0 : p.x0, i === last ? f1 : p.x1))
      return
    const [a, b] = px(i)
    const y = Y(surface(p))
    if (byKit(p.g)) {
      s += kit!.ground(inside!, p, a, b)
      return
    }
    if (p.g.layers || p.g.channel || p.g.water) {
      s += drawBeds(mats, p, beds, v, a, b)
      return
    }
    if (under)
      s += rect(a - 0.3, shallow - 1, b - a + 0.6, cutBottom - shallow + 1, 'soil')
    const clip = ids.next('gc')
    s += `<defs><clipPath id="${clip}">${shaped(i) ? `<path d="M${r2(a - 0.3)} ${r2(H)} L${topLine(i).join(' L')} L${r2(b + 0.3)} ${r2(H)} Z"/>` : `<rect x="${r2(a - 0.3)}" y="0" width="${r2(b - a + 0.6)}" height="${r2(H)}"/>`}</clipPath></defs><g clip-path="url(#${clip})">${groundCut(ids, [{ s: strip(p.g), x0: a, x1: b }], { w: v.right, left: a, right: b, road: y, curbH: 0, cutBottom: shallow, S, gs: S, deeper: under || fading })}</g>`
  })
  // Ramps and humps: more of the same paving on top.
  g.pieces.forEach((p, i) => {
    if ((p.g.zEnd === undefined && !p.g.hump) || byKit(p.g))
      return
    const [a, b] = px(i)
    const d = `M${r2(a)} ${r2(Y(p.base) + 0.5)} L${topLine(i).join(' L')} L${r2(b)} ${r2(Y(p.base) + 0.5)} Z`
    const paving = surfacePaint(strip(p.g))
    s += at(d, paving)
    if (paving === 'brick' || paving === 'brick-red')
      s += at(d, fillOf(ids, 'hatch'), ' class="only-ink"')
  })
  s += drawRoots(g, v)
  if (under || beds.length || fading)
    s += `<g transform="translate(${r2(v.left)} 0)">${cutFade(ids, { w, left: 0, right: w, road: Y(g.lowest), curbH: 0, cutBottom, S, gs: S }, cutBottom - 26)}</g>`
  // Curbs, or a platform's wall, wherever the ground steps.
  const curbW = Math.max(0.5 * S, 3)
  let profile = ''
  g.pieces.forEach((p, i) => {
    const [a, b] = px(i)
    profile += `${i ? 'L' : 'M'}${topLine(i).join(' L')} `
    const q = g.pieces[i + 1]
    const [zp, zq] = [ends[i][1], ends[i + 1]?.[0]]
    if (!q || Math.abs(zp - zq) < 0.02 || !shows(p.x1 - 1, p.x1 + 1))
      return
    const high = zp > zq
    const [top, low] = [Y(Math.max(zp, zq)), Y(Math.min(zp, zq))]
    const soft = (high ? p : q).g.type
    if (kit && [p, q].some(k => k.g.type === 'water' || k.g.type === 'stairs'))
      return
    // Grass and planting meet lower ground at a curb too, but never beside open ballast.
    if (soft === 'grass' && [p, q].some(k => k.g.type === 'track'))
      return
    // A planter's own wall is concrete already.
    if ((high ? p : q).g.layers?.[0]?.what === 'concrete')
      return
    const x = high ? b - curbW : b
    const deep = Math.min(low + Math.max(1.2 * S, 8), shallow - 4)
    const run = (high ? face(i, 'right') : face(i + 1, 'left')) * S
    if (run) {
      // A shaped face, on a curb a little wider than it.
      const dir = high ? -1 : 1
      const back = b + dir * (run + curbW)
      s += `<path d="M${r2(b)} ${r2(low)} L${r2(b + dir * run)} ${r2(top)} H${r2(back)} V${r2(deep)} H${r2(b)} Z" style="fill:var(--pvx-curb);stroke:var(--pvx-cut-line);stroke-width:0.75"/>`
      return
    }
    s += `<path d="M${r2(x)} ${r2(top)} H${r2(x + curbW)} V${r2(deep)} H${r2(x)} Z" style="fill:var(--pvx-curb);stroke:var(--pvx-cut-line);stroke-width:0.75"/>`
  })
  s += stroke(profile.trim(), 'cut-line', 1)
  g.pieces.forEach((p, i) => {
    if (shows(p.x0, p.x1))
      s += dressing(p, ...px(i), face(i, 'left'), face(i, 'right'))
  })
  if (kit)
    s += kit.levels(inside!)
  // What the path hides of an island's ends: dashed, as a hidden edge is drawn.
  for (const q of islands) {
    const high = q.t.size ?? 0.5
    const [xa, xb] = [X(q.box.x0) + 1, X(q.box.x1) - 1]
    if (q.z > 0.02) {
      const d = `M${r2(xa)} ${r2(Y(Math.min(q.z, high)) + 2)} V${r2(Y(0))} H${r2(xb)} V${r2(Y(Math.min(q.z, high)) + 2)}`
      s += `<path d="${d}" style="fill:none;stroke:var(--pvx-text-bg);stroke-width:3.4;opacity:0.55"/><path d="${d}" style="fill:none;stroke:var(--pvx-text);stroke-width:1.6;stroke-dasharray:6 4"/>`
    }
  }
  for (const b of g.buildings.filter(b => shows(b.x0 - 5, b.x1 + 5)))
    s += shell(b)
  // Light, behind everything that stands in it.
  for (const q of g.things) {
    if (q.t.type !== 'street-light' || !q.t.size || !q.t.cone)
      continue
    const at = q.x + (q.t.facing === 'left' ? -1 : 1) * armOf(q.t)
    const [xa, xb] = [at - q.t.cone[0], at + q.t.cone[1]]
    const ground = (x: number) => {
      const p = g.pieces.find(k => x >= k.x0 && x <= k.x1)
      return p ? heightAt(p.g, x - p.x0) : 0
    }
    const foot = g.pieces.flatMap(p => [p.x0 + 0.01, p.x1 - 0.01]).filter(x => x > xa && x < xb)
    const lamp = q.z + q.t.size
    const d = `M${r2(X(at - 0.5))} ${r2(Y(lamp))} L${[xa, ...foot, xb].map(x => `${r2(X(x))} ${r2(Y(ground(x)))}`).join(' L')} L${r2(X(at + 0.5))} ${r2(Y(lamp))} Z`
    s += `<path d="${d}" style="fill:var(--pvx-cw-light)"/><path d="M${r2(X(xa))} ${r2(Y(ground(xa)))} L${r2(X(at - 0.5))} ${r2(Y(lamp))} M${r2(X(at + 0.5))} ${r2(Y(lamp))} L${r2(X(xb))} ${r2(Y(ground(xb)))}" style="fill:none;stroke:var(--pvx-cw-light-edge);stroke-width:1.4;stroke-dasharray:7 5"/>`
  }

  // ---- What stands there: big things behind, people in front.
  const depth: Record<string, number> = { 'ferry': -1, 'car-ferry': -1, 'barge': -1, 'tower': -1, 'canopy': 0, 'island-end': 0, 'tree': 1, 'signal': 1, 'street-light': 1, 'shelter': 2, 'sign': 2, 'kiosk': 2 }
  const rank = (t: CutawayThing) => t.side && t.type === 'train' ? -3 : t.side && t.type === 'screen-doors' ? -2 : depth[t.type] ?? 3
  const things = g.things.filter(t => shows(t.box.x0 - 1, t.box.x1 + 1)).sort((a, b) => rank(a.t) - rank(b.t))
  /** The kit's stairs, lifts and cables go in front of trains and vessels, behind the rest. */
  let linked = !kit
  const between = () => {
    if (linked)
      return
    linked = true
    const art = kit!.links(inside!)
    objects += art
    plain += art
  }
  for (const q of things) {
    const { t } = q
    const seed = seedOf(t.id, t.type)
    if (rank(t) >= 0)
      between()
    const mine = kit?.item(ids, q)
    if (mine) {
      put(X(q.x), Y(q.z), mine.art, mine.plain)
      continue
    }
    if (isSideOn(t)) {
      const d = sideOn(t.type as 'car', seed, t.facing !== 'left')
      put(X(q.x), Y(q.z), d.art, d.plain, q.tip)
      continue
    }
    if (t.type === 'wheel-stop' && t.size) {
      const d = wheelStopEnd(t.size)
      put(X(q.x), Y(q.z), d.art, d.plain)
      continue
    }
    if (t.type === 'island-end') {
      if (t.planted) {
        const d = lowPlants(q.box.x1 - q.box.x0 - 1.2, seed)
        put(X(q.x), Y(Math.max(q.z, t.size ?? 0.5)), d.art, d.plain)
      }
      continue
    }
    const road = roadside(t, seed)
    if (road) {
      put(X(q.x), Y(q.z), road.art, road.plain)
      continue
    }
    if (t.type === 'car' || t.type === 'truck') {
      const kind = t.type === 'truck' ? 'truck' : laneVehicle(seed)
      put(X(q.x), Y(q.z), vehicle(kind, seed, t.facing !== 'left'), plainVehicle(kind))
      continue
    }
    const d = cutawayItem(ids, t, seed, q.door, q.floor)
    put(X(q.x), Y(q.z), d.art, d.plain)
  }
  between()
  for (const q of g.people.filter(p => shows(p.box.x0, p.box.x1))) {
    const seed = seedOf('person', q.p.who, q.n)
    const right = q.p.facing !== 'left'
    const [x, y] = [X(q.x), Y(q.z)]
    if (q.p.who === 'seated') {
      put(x, y, seatedSide(seed, right), right ? plainSeated : `<g transform="scale(-1 1)">${plainSeated}</g>`)
    }
    else if (q.p.who === 'cyclist') {
      const kind: CyclistVariant = 'commuter'
      put(x, y, q.side ? cyclistSide(seed, right, kind) : cyclist(seed, right, kind), q.side ? plainCyclistSide(kind, right) : plainCyclist(kind))
    }
    else {
      const who = q.p.who as PedestrianVariant
      put(x, y, q.side ? pedestrianSide(who, seed, right) : pedestrian(who, seed), q.side ? plainPedestrianSide(who, right) : plainPedestrian(who))
    }
  }
  return { scene: mats.defs() + s + defs + patternDefs(ids), objects, plain }

  // -------------------------------------------------------------------------

  /** What lies on a piece of ground: rails, a deck on its supports, a warning strip. */
  function dressing(p: Piece, a: number, b: number, fl = 0, fr = 0): string {
    const y = Y(p.g.z)
    let out = ''
    if (p.g.type === 'track' && !p.g.along && p.g.zEnd === undefined) {
      // The rails are under the train that stands here, if there is one.
      const train = g.things.find(t => t.t.type === 'train' && t.t.on === p.g.id)
      const mid = X(train?.x ?? (p.x0 + p.x1) / 2)
      out += rect(mid - 4.2 * S, Y(p.g.z - 0.5), 8.4 * S, 0.45 * S, 'cw-tie', 'class="o"')
      for (const k of [-2.35, 2.35])
        out += rect(mid + (k - 0.12) * S, y, Math.max(0.24 * S, 1.6), Math.max(0.55 * S, 2.5), 'furn-metal') + rect(mid + (k - 0.25) * S, Y(p.g.z - 0.42), Math.max(0.5 * S, 2.4), Math.max(0.1 * S, 1), 'furn-metal')
    }
    if (p.g.type === 'deck') {
      const base = Y(p.base)
      const board = Math.max(0.13 * S, 2)
      const drain = p.g.drain
      const [da, db] = drain ? [a + (drain.side === 'left' ? drain.size * S : 0), b - (drain.side === 'right' ? drain.size * S : 0)] : [a, b]
      out += rect(a, y, b - a, base - y, 'cw-under')
      // Supports under the boards, none in the drain channel, where the gutter's water runs.
      const n = Math.max(2, Math.round((db - da) / S / 1.6))
      for (let k = 0; k < n; k++) {
        const sx = da + 0.15 * S + (k * (db - da - 0.3 * S)) / (n - 1)
        out += rect(sx - 0.12 * S, y + board, Math.max(0.24 * S, 1.5), base - y - board, 'cw-post-in', 'class="o"') + rect(sx - 0.25 * S, base - Math.max(0.07 * S, 0.8), Math.max(0.5 * S, 3), Math.max(0.07 * S, 0.8), 'furn-metal')
      }
      if (drain) {
        const x0 = drain.side === 'left' ? a : db
        out += rect(x0, base - Math.max(0.13 * S, 1.5), drain.size * S, Math.max(0.13 * S, 1.5), 'cw-drain')
      }
      out += rect(a, y, b - a, board, 'cw-deck', 'class="o"')
      let joints = ''
      const step = Math.max(0.46 * S, 5)
      for (let x = a + step; x < b - 2; x += step)
        joints += `M${r2(x)} ${r2(y)} V${r2(y + board)}`
      out += stroke(joints, 'cw-joint', Math.max(0.03 * S, 0.7))
    }
    for (const side of p.g.warning === 'both' ? ['left', 'right'] as const : p.g.warning ? [p.g.warning] : []) {
      const d = Math.min((p.g.warningDepth ?? 2) * S, b - a)
      const x0 = side === 'right' ? X(p.x1) - d - fr * S : X(p.x0) + fl * S
      const turn = p.g.zEnd === undefined ? '' : ` transform="rotate(${r2(-Math.atan((p.g.zEnd - p.g.z) / p.g.width) * (180 / Math.PI))} ${r2(X(p.x0))} ${r2(y)})"`
      let strip = ''
      if (S >= 90) {
        // Close up, at true size: a thin tile let into the paving, and domes 0.2 in high, 0.9 in across, 2.35 in apart.
        const [h, r, gap] = [(0.2 / 12) * S, (0.45 / 12) * S, (2.35 / 12) * S]
        strip += rect(x0, y - 0.5, d, 0.03 * S, 'p-dw', 'class="o"')
        for (let c = x0 + gap / 2; c < x0 + d; c += gap)
          strip += `<path d="M${r2(c - r)} ${r2(y)} C${r2(c - r * 0.75)} ${r2(y - h * 1.3)} ${r2(c + r * 0.75)} ${r2(y - h * 1.3)} ${r2(c + r)} ${r2(y)} Z" style="fill:var(--pvx-p-dw);stroke:var(--pvx-p-dw-dome);stroke-width:1.2"/>`
      }
      else {
        const t = Math.max(0.08 * S, 2)
        strip += rect(x0, y - t * 0.55, d, t, 'p-dw', 'class="o"')
        const n = Math.max(4, Math.round(d / Math.max(0.2 * S, 4)))
        for (let k = 0; k < n; k++)
          strip += ellipse(x0 + ((k + 0.5) * d) / n, y - t * 0.55, d / n * 0.28, Math.max(0.035 * S, 0.9), 'p-dw-dome')
      }
      out += turn ? `<g${turn}>${strip}</g>` : strip
    }
    return out
  }

  /** The four corners of part of a floor's room, wall to wall and slab to slab. */
  function corners(b: Building, l: Level, x0: number, x1: number): string {
    const roof = (x: number) => Y(ceilingAt(b, l, x) - SLAB)
    return `M${r2(X(x0))} ${r2(Y(floorAt(b, l, x0)))} L${r2(X(x0))} ${r2(roof(x0))} L${r2(X(x1))} ${r2(roof(x1))} L${r2(X(x1))} ${r2(Y(floorAt(b, l, x1)))} Z`
  }

  /** A room's far wall: its own color in Muted, its own pattern in ink and print. */
  function paper(use: string, d: string): string {
    const stripes = (gap: number, turn: number, ink: string, width: number) => {
      const id = ids.next('rm')
      defs += `<defs><pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${turn})"><path d="M0 0V${gap}" style="stroke:var(--pvx-${ink});stroke-width:${width}"/></pattern></defs>`
      return `url(#${id})`
    }
    const over = { shop: [fillOf(ids, 'stipple'), fillOf(ids, 'ht-t1')], home: [stripes(9, 0, 'ink-soft', 0.9), stripes(9, 0, 'print-2', 2)], office: [stripes(7, 90, 'ink-soft', 0.9), stripes(7, 90, 'print-2', 1.6)], bikes: [stripes(9, 45, 'ink-soft', 0.7), stripes(9, 45, 'print-2', 1.4)] }[use]
    return at(d, `cw-room-${use}`) + (over ? at(d, over[0], ' class="only-ink"') + at(d, over[1], ' class="only-print"') : '')
  }

  /** Every room of a building: its far wall, and what is in it. */
  function rooms(b: Building): string {
    let out = ''
    for (const l of b.levels) {
      const mine = (b.s.liners ?? []).filter(n => n.floor === l.f.id)
      const [fa, fb] = [Math.max(b.x0, ...mine.filter(n => n.side === 'left').map(n => linerSpan(b, n)[1])), Math.min(b.x1, ...mine.filter(n => n.side === 'right').map(n => linerSpan(b, n)[0]))]
      if (!l.open)
        out += paper(l.f.use, corners(b, l, fa, fb))
      const own = g.things.filter(t => t.t.on === `${b.s.id}/${l.f.id}`)
      if (l.f.use === 'parking') {
        parked(b, l, fa, fb, own.map(t => [t.box.x0 - 0.6, t.box.x1 + 0.6]))
      }
      else if (l.f.use !== 'open' && !own.length) {
        const d = room(l.f.use, fb - fa - 2 * WALL, l.f.height - SLAB, seedOf(b.s.id, l.f.id))
        put(X(fa + WALL), Y(floorAt(b, l, fa)), d.art, d.plain)
      }
      for (const n of mine) {
        const [a, z] = linerSpan(b, n)
        out += paper(n.use, corners(b, l, a, z))
        if (!g.things.some(t => t.t.on === `${b.s.id}/${n.id}`)) {
          const d = room(n.use, n.width - 2 * WALL, l.f.height - SLAB, seedOf(b.s.id, n.id))
          put(X(a + WALL), Y(floorAt(b, l, a)), d.art, d.plain)
        }
      }
    }
    return out
  }

  /** Cars in their spaces, three to a bay between columns, seen end on. */
  function parked(b: Building, l: Level, a: number, z: number, keep: number[][]): void {
    const bays = Math.max(1, Math.floor((z - a - 2) / 28.5))
    const bay = (z - a - 2) / bays
    const n = Math.max(1, Math.floor((bay - 1.5) / 8.6))
    const turn = -Math.atan(l.rise) * (180 / Math.PI)
    for (let i = 0; i < bays; i++) {
      for (let k = 0; k < n; k++) {
        const x = a + 1 + i * bay + 0.75 + ((k + 0.5) * (bay - 1.5)) / n
        const seed = seedOf(b.s.id, l.f.id, i, k)
        if (rng(seed)() < 0.2 || keep.some(([p, q]) => x + 3 > p && x - 3 < q))
          continue
        const kind = laneVehicle(seed)
        put(X(x), Y(floorAt(b, l, x)), vehicle(kind, seed, seed % 3 !== 0), plainVehicle(kind), turn)
      }
    }
  }

  /** What is cut through: slabs, outer walls, the roof, columns and partitions. */
  function shell(b: Building): string {
    let out = ''
    const poche = (d: string) => at(d, 'cw-cut', O)
    const slab = (x0: number, x1: number, z: (x: number) => number, t = SLAB) => poche(`M${r2(X(x0))} ${r2(Y(z(x0)))} L${r2(X(x1))} ${r2(Y(z(x1)))} L${r2(X(x1))} ${r2(Y(z(x1) - t))} L${r2(X(x0))} ${r2(Y(z(x0) - t))} Z`)
    const wall = (x: number, z0: number, z1: number, t = WALL) => rect(X(x), Y(z1), t * S, (z1 - z0) * S, 'cw-cut', 'class="o"')
    const top = b.levels.at(-1)!
    for (const l of b.levels) {
      // A floor that slopes up from the street stands on fill.
      if (l.i === 0 && l.rise) {
        out += at(`M${r2(X(b.x0))} ${r2(Y(floorAt(b, l, b.x0)))} L${r2(X(b.x1))} ${r2(Y(floorAt(b, l, b.x1)))} L${r2(X(b.x1))} ${r2(Y(b.z - 0.6))} L${r2(X(b.x0))} ${r2(Y(b.z - 0.6))} Z`, 'soil')
      }
      out += slab(b.x0, b.x1, x => floorAt(b, l, x), l.i === 0 ? 0.6 : SLAB)
      // Columns, seen beyond the cut, between the bays of a parking floor.
      if (l.f.use === 'parking') {
        const mine = (b.s.liners ?? []).filter(n => n.floor === l.f.id)
        const a = Math.max(b.x0, ...mine.filter(n => n.side === 'left').map(n => linerSpan(b, n)[1]))
        const z = Math.min(b.x1, ...mine.filter(n => n.side === 'right').map(n => linerSpan(b, n)[0]))
        const bays = Math.max(1, Math.floor((z - a - 2) / 28.5))
        for (let i = 1; i < bays && !l.open; i++) {
          const x = a + 1 + (i * (z - a - 2)) / bays
          out += rect(X(x - 0.6), Y(ceilingAt(b, l, x) - SLAB), 1.2 * S, (ceilingAt(b, l, x) - SLAB - floorAt(b, l, x)) * S, 'cw-column', 'class="o"')
        }
      }
      for (const n of (b.s.liners ?? []).filter(n => n.floor === l.f.id)) {
        const [a, z] = linerSpan(b, n)
        const x = n.side === 'left' ? z - WALL / 2 : a - WALL / 2
        out += wall(x, floorAt(b, l, x), ceilingAt(b, l, x) - SLAB / 2, WALL)
      }
      for (const side of ['left', 'right'] as const) {
        const kind = b.s.walls?.[side] ?? 'solid'
        const x = side === 'left' ? b.x0 : b.x1 - WALL
        const [z0, z1] = [floorAt(b, l, x), ceilingAt(b, l, x) - SLAB / 2]
        const lined = (b.s.liners ?? []).some(n => n.floor === l.f.id && n.side === side)
        const cars = l.f.use === 'parking' && !lined
        if (l.open || (cars && kind !== 'solid' && !(kind === 'glass' && l.i === 0))) {
          // Open to the air over a low wall that stops cars.
          out += wall(x, z0, z0 + PARAPET)
        }
        else if (kind === 'glass' && l.i === 0) {
          const y = Y(z1)
          out += rect(X(x + 0.2), y, 0.3 * S, (z1 - z0) * S, 'cw-glass', 'class="ow"') + wall(x, z0, z0 + 0.7) + wall(x, z1 - Math.max(1, z1 - z0 - 11), z1)
          // An awning over the sidewalk.
          const dir = side === 'left' ? -1 : 1
          const ax = X(side === 'left' ? b.x0 : b.x1)
          out += at(`M${r2(ax)} ${r2(Y(z0 + 10.8))} L${r2(ax + dir * 4 * S)} ${r2(Y(z0 + 9.2))} V${r2(Y(z0 + 8.5))} L${r2(ax)} ${r2(Y(z0 + 8.5))} Z`, 'awning', O)
        }
        else if ((l.f.use === 'home' || l.f.use === 'office') && z1 - z0 > 7) {
          // A window in the wall, seen from its edge.
          out += wall(x, z0, z0 + 2.8) + rect(X(x + 0.2), Y(z0 + 7), 0.3 * S, 4.2 * S, 'cw-glass', 'class="ow"') + wall(x, z0 + 7, z1)
        }
        else {
          out += wall(x, z0, z1)
        }
      }
    }
    if (!top.open) {
      const z = (x: number) => floorAt(b, top, x) + top.f.height
      out += slab(b.x0, b.x1, z) + wall(b.x0, z(b.x0), z(b.x0) + ROOF_EDGE) + wall(b.x1 - WALL, z(b.x1), z(b.x1) + ROOF_EDGE)
    }
    return out
  }
}
