// Scene pieces for the cross-section, in pixels: sky and clouds, the ground
// cut under each strip (surface, base course, soil, curbs, tree pits), and
// the frontage past the property lines. The renderer lays the columns out
// and passes them in; objects standing in the scene are placed in feet with
// place() at the glyph scale.

import { isBrick, isGrassed, isRail, isRaisedBuffer, isUnpaved, levelOf, surfaceOf } from '../geometry'
import type { FrontageType, Segment } from '../types'
import { bridgeStructure, EDGE_BEAM } from './bridge'
import type { Ids } from './core'
import { ellipse, fillOf, overlay, patternDefs, place, r2, rect, rng, seedOf } from './core'
import { fencePost, streetLight } from './items'
import { cloud, shrub, tree } from './nature'
import { car } from './vehicles'

/** One strip of the street, laid out in pixels. */
export interface SceneColumn {
  s: Segment
  x0: number
  x1: number
  /** How far below the street this strip lies, px: a sunken freeway's (negative: on a deck above). */
  drop?: number
}

/** Vertical layout shared by every scene piece. */
export interface SceneBox {
  /** Drawing width, px. */
  w: number
  /** Left and right property lines, px. */
  left: number
  right: number
  /** Road surface, px from the top. */
  road: number
  /** Height a raised strip (sidewalk, curb) sits above the road, px. */
  curbH: number
  /** Bottom of the ground cut, px. */
  cutBottom: number
  /** Pixels per foot across the street. */
  S: number
  /** Pixels per foot for standing objects (smaller than S when the tallest wouldn't fit). */
  gs: number
  /** On a bridge: a slab on girders over water instead of ground. */
  bridge?: boolean
  /** Leaves out the fade at the bottom: more ground follows below (a side view with layers). */
  deeper?: boolean
}

/** Strips above the road surface (sidewalk level or a step below it). */
export function isRaisedSegment(s: Segment): boolean {
  return levelOf(s) !== 'road'
}

/** A planting strip paved as a driveway apron where a section is cut through a driveway. */
export const isApron = (s: Segment) => s.variant === 'apron'

/** Strips that are planted rather than paved. */
const isPlanted = (s: Segment) => isGrassed(s) && !isApron(s) && s.type !== 'verge' && s.type !== 'ditch'

/** Palette token for a strip's surface in section (see surfaceOf). */
export function surfacePaint(s: Segment): string {
  return { 'asphalt': 'asphalt', 'green': 'paint-green', 'red': 'paint-red', 'concrete': 'concrete', 'pavers': 'pavers', 'brick': 'brick', 'brick-red': 'brick-red', 'gravel': 'gravel', 'grass': 'turf' }[surfaceOf(s)]
}

/** Surface y of a column, px. */
export const surfaceY = (c: SceneColumn, b: SceneBox): number => {
  const level = levelOf(c.s)
  return (level === 'sidewalk' ? b.road - b.curbH : level === 'intermediate' ? b.road - b.curbH * INTERMEDIATE : b.road) + (c.drop ?? 0)
}

/** An intermediate strip's height as a share of the curb (a little under half, so the step up to the sidewalk reads). */
const INTERMEDIATE = 0.4

/** A sloped edge between two heights: which side is lower, and which strip the slope sits in. */
export interface EdgeStrip {
  low: 'left' | 'right'
  within: 'left' | 'right'
}

/**
 * Edges drawn as a narrow sloped strip (a mountable curb) rather than a
 * step. Where a raised bike lane meets a sidewalk, a rider who drifts onto
 * it can ride up without falling; the slope is in the bike lane. Where a
 * parking lane raised partway to the sidewalk meets the road, cars pull up
 * over it; the slope is in the parking lane, so the travel lane keeps its
 * full width. Undefined for any other edge.
 */
export function edgeStrip(a: Segment, c: Segment): EdgeStrip | undefined {
  const walk = (s: Segment) => (s.type === 'sidewalk' || s.type === 'curb') && levelOf(s) === 'sidewalk'
  if (levelOf(a) === 'intermediate' && walk(c))
    return { low: 'left', within: 'left' }
  if (levelOf(c) === 'intermediate' && walk(a))
    return { low: 'right', within: 'right' }
  const raisedParking = (s: Segment) => s.type === 'parking' && levelOf(s) === 'intermediate'
  if (raisedParking(a) && levelOf(c) === 'road')
    return { low: 'right', within: 'left' }
  if (raisedParking(c) && levelOf(a) === 'road')
    return { low: 'left', within: 'right' }
  return undefined
}

/** How deep a ditch is drawn, px: a quarter of its width, never through the cut. */
const ditchDepth = (c: SceneColumn, b: SceneBox): number => Math.min((c.x1 - c.x0) * 0.25, (b.cutBottom - b.road) * 0.55)

/** Width of the edge strip, px (a little over a foot, so the slope reads). */
export const edgeStripW = (b: { S: number }) => Math.max(1.2 * b.S, 5)

// ---------------------------------------------------------------------------

/**
 * The sky from the top of the drawing down to the road: a gradient with a
 * few flat clouds in Muted render, plain paper in Drafting ink (its sky
 * tokens are the paper), and in Two-ink print a halftone sun and a faint
 * halftone band behind the street.
 */
export function sky(ids: Ids, b: SceneBox, seed: number): string {
  const id = ids.next('sky')
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--pvx-sky-top)"/><stop offset="1" style="stop-color:var(--pvx-sky-bottom)"/></linearGradient></defs>`
  s += rect(0, 0, b.w, b.road, `url(#${id})`)
  const r = rng(seed)
  const n = b.w < 480 ? 2 : b.w < 800 ? 3 : 4
  const span = b.road - b.curbH
  for (let i = 0; i < n; i++) {
    const cw = Math.max(48, Math.min(b.w * 0.2, 200)) * (0.7 + r() * 0.6)
    s += `<g transform="translate(${r2((i + 0.2 + r() * 0.6) * (b.w / n))} ${r2(span * (0.1 + r() * 0.22) + cw * 0.15)})">${cloud(cw, seed + i)}</g>`
  }
  const sun = Math.max(18, Math.min(64, span * 0.2, b.w * 0.07))
  const band = span * 0.42
  s += `<g class="only-print"><circle cx="${r2(b.w * 0.62)}" cy="${r2(span * 0.08 + sun)}" r="${r2(sun)}" style="fill:${fillOf(ids, 'ht-t2')}"/>`
  s += rect(0, span - band, b.w, band, fillOf(ids, 'ht-t1'), 'opacity="0.35"') + '</g>'
  return s + patternDefs(ids)
}

/** Brick ends seen in section, as a pattern of joints; returns its id. */
function brickEnds(ids: Ids, S: number): { defs: string, brick: string } {
  const brick = ids.next('brick')
  // A joint every brick width (4 in), never under 4 px.
  const bw = Math.max(S / 3, 4)
  return { defs: `<defs><pattern id="${brick}" width="${r2(bw)}" height="40" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="0.8" height="40" style="fill:var(--pvx-brick-joint)"/></pattern></defs>`, brick: `url(#${brick})` }
}

/**
 * The cut through the ground: soil body edge to edge, then each strip's own
 * build-up (concrete slab on gravel for walks, asphalt on a base course for
 * the road, a planting pit for planted strips), curbs at every raised edge,
 * and the ground profile line on top. One markup for all three drawing
 * styles: Muted shows quiet strata; Drafting ink turns every layer to ink
 * (poché) with a thin paper line under each slab and hatched pits; Two-ink
 * print fills the cut in solid green that ends in halftone rows. `carved`
 * goes over the soil and under the strips (a sunken freeway's open air).
 */
export function groundCut(ids: Ids, cols: SceneColumn[], b: SceneBox, carved = ''): string {
  const t = brickEnds(ids, b.S)
  const top = b.road - b.curbH
  const esW = edgeStripW(b)
  // Sloped edges, found first: a slope inside a strip shortens that strip's slab.
  // A driveway apron ramps between its neighbors' heights, with no curb or edge strip either side.
  const nextToApron = (i: number) => isApron(cols[i].s) || isApron(cols[i + 1].s)
  const edges = cols.slice(0, -1).map((a, i) => surfaceY(a, b) === surfaceY(cols[i + 1], b) || nextToApron(i) ? undefined : edgeStrip(a.s, cols[i + 1].s))
  /** An apron's surface height at its left and right ends: its neighbors' (the sidewalk level at a property line). */
  const apronY = (i: number): [number, number] => [cols[i - 1] ? surfaceY(cols[i - 1], b) : top, cols[i + 1] ? surfaceY(cols[i + 1], b) : top]
  const insetL = (i: number) => (edges[i - 1]?.within === 'right' && surfaceY(cols[i], b) < surfaceY(cols[i - 1], b) ? esW : 0)
  const insetR = (i: number) => (edges[i]?.within === 'left' && surfaceY(cols[i], b) < surfaceY(cols[i + 1], b) ? esW : 0)
  let s = t.defs
  s += b.bridge ? bridgeStructure(ids, b, seedOf('bridge')) : rect(0, top, b.w, b.cutBottom - top, 'soil') + carved

  const slabT = Math.max(0.4 * b.S, 3)
  const walkBase = Math.max(0.5 * b.S, 3)
  const asphaltT = Math.max(0.35 * b.S, 2.5)
  const roadBase = Math.max(0.8 * b.S, 5)
  // Drafting ink's thin paper line under each slab, gathered into one path.
  let slab = ''
  const slabLine = (x0: number, x1: number, y: number) => {
    if (x1 - x0 > 4)
      slab += `M${r2(x0 + 1.5)} ${r2(y)}H${r2(x1 - 1.5)}`
  }
  let pits = ''
  cols.forEach((c, ci) => {
    const y = surfaceY(c, b)
    const w = c.x1 - c.x0
    if (b.bridge) {
      // On a bridge every strip sits on the slab: raised ones in concrete, with
      // paint or a thin layer of asphalt on top.
      const x0 = c.x0 + insetL(ci)
      const sw = w - insetL(ci) - insetR(ci)
      const paving = surfacePaint(c.s)
      s += rect(x0, y, sw, Math.max(b.road - y, 0) + asphaltT, 'concrete')
      if (paving !== 'concrete') {
        s += rect(x0, y, sw, asphaltT, paving)
        slabLine(x0, x0 + sw, y + asphaltT)
      }
    }
    else if (isApron(c.s)) {
      // A concrete ramp from one neighbor's height to the other's, on a gravel base.
      const [yl, yr] = apronY(ci)
      s += `<path d="M${r2(c.x0)} ${r2(yl + slabT)} L${r2(c.x1)} ${r2(yr + slabT)} L${r2(c.x1)} ${r2(yr + slabT + walkBase)} L${r2(c.x0)} ${r2(yl + slabT + walkBase)} Z" style="fill:var(--pvx-gravel)"/>`
      s += `<path d="M${r2(c.x0)} ${r2(yl)} L${r2(c.x1)} ${r2(yr)} L${r2(c.x1)} ${r2(yr + slabT)} L${r2(c.x0)} ${r2(yl + slabT)} Z" style="fill:var(--pvx-concrete)"/>`
      slab += `M${r2(c.x0 + 1.5)} ${r2(yl + slabT)}L${r2(c.x1 - 1.5)} ${r2(yr + slabT)}`
    }
    else if (isPlanted(c.s)) {
      // The planting pit: dark soil in Muted, hatched in ink, halftone in print.
      const inset = Math.min(4, w * 0.1)
      const depth = (b.cutBottom - y) * 0.72
      const [px, pw] = [c.x0 + inset, w - 2 * inset]
      s += rect(px, y, pw, depth, 'pit')
      pits += overlay(ids, 'ink', 'hatch', px, y, pw, depth) + overlay(ids, 'print', 'ht-c2', px, y, pw, depth)
      s += rect(c.x0, y - 1, w, Math.max(0.2 * b.S, 2), 'turf')
      // Groundcover: a mound or two.
      const n = Math.max(1, Math.min(3, Math.round(w / (2.2 * b.S))))
      const rx = Math.min(w / (n * 2.6), 1.3 * b.gs)
      const r = rng(seedOf(c.s.id, 'tufts'))
      for (let i = 0; i < n; i++) {
        const k = rx * (0.8 + r() * 0.3)
        s += ellipse(c.x0 + ((i + 0.5) * w) / n, y - 0.5, k, k * 0.55, 'groundcover', 'class="o"')
      }
    }
    else if (c.s.type === 'ditch') {
      // A dip in the ground: open air down to the turf on its slopes.
      const dip = ditchDepth(c, b)
      const [xa, xb] = [c.x0 + w * 0.38, c.x1 - w * 0.38]
      const d = `M${r2(c.x0)} ${r2(y - 0.5)} L${r2(xa)} ${r2(y + dip)} L${r2(xb)} ${r2(y + dip)} L${r2(c.x1)} ${r2(y - 0.5)}`
      s += `<path d="${d} Z" style="fill:var(--pvx-sky-bottom)"/><path d="${d}" style="fill:none;stroke:var(--pvx-turf);stroke-width:${r2(Math.max(0.25 * b.S, 2))}"/>`
    }
    else if (surfaceOf(c.s) === 'grass') {
      // Grass on plain ground (a verge, a grass track).
      s += rect(c.x0, y - 1, w, Math.max(0.3 * b.S, 2.5), 'turf') + overlay(ids, 'print', 'ht-c2', c.x0, y + 2, w, Math.max(0.5 * b.S, 4))
    }
    else if (surfaceOf(c.s) === 'gravel') {
      s += rect(c.x0, y, w, Math.max(0.6 * b.S, 4), 'gravel') + (isUnpaved(c.s) ? rect(c.x0, y, w, Math.max(0.6 * b.S, 4), fillOf(ids, 'stones')) : overlay(ids, 'ink', 'hatch', c.x0, y, w, Math.max(0.6 * b.S, 4)))
    }
    else if (surfaceOf(c.s) === 'concrete' || surfaceOf(c.s) === 'pavers' || isBrick(c.s)) {
      // Brick and pavers sit on a sand and gravel bed like a walk's slab.
      const x0 = c.x0 + insetL(ci)
      const sw = w - insetL(ci) - insetR(ci)
      s += rect(x0, y + slabT, sw, Math.max(0, Math.min(walkBase, b.cutBottom - y - slabT)), 'gravel')
      s += rect(x0, y, sw, slabT, surfacePaint(c.s)) + rect(x0, y + slabT - 1, sw, 1, 'concrete-shade')
      if (isBrick(c.s))
        s += rect(x0, y, sw, slabT, t.brick)
      slabLine(x0, x0 + sw, y + slabT)
    }
    else {
      s += rect(c.x0, y + asphaltT, w, Math.max(0, Math.min(roadBase, b.cutBottom - y - asphaltT)), 'base')
      s += rect(c.x0, y, w, asphaltT, surfacePaint(c.s))
      slabLine(c.x0, c.x1, y + asphaltT)
    }
    // Rails, 4 ft 8.5 in apart, standing just above the surface.
    if (isRail(c.s)) {
      const rw = Math.max(0.35 * b.S, 1.5)
      for (const k of [-2.35, 2.35])
        s += rect((c.x0 + c.x1) / 2 + k * b.S - rw / 2, y - Math.max(0.35 * b.S, 1.5), rw, Math.max(0.5 * b.S, 2.5), 'furn-metal')
    }
    // A detectable edge: low ribs along the surface, seen end on.
    if (c.s.variant === 'detectable-edge') {
      for (let k = 0; k < 3; k++)
        s += ellipse(c.x0 + ((k + 0.5) * w) / 3, y, w / 9, Math.max(0.12 * b.S, 1.2), 'curb', 'class="o"')
    }
    // Every painted buffer shows its two white edge stripes in section.
    if (c.s.type === 'buffer' && !isRaisedBuffer(c.s)) {
      const lw = Math.max(2, 0.33 * b.S)
      s += rect(c.x0 + 1, y - 0.5, lw, 1.5, 'cut-mark') + rect(c.x1 - 1 - lw, y - 0.5, lw, 1.5, 'cut-mark')
    }
  })
  if (slab)
    s += `<path class="only-ink" d="${slab}" style="fill:none;stroke:var(--pvx-paper);stroke-width:0.8"/>`
  s += pits

  // Curbs: a concrete section at every edge between two heights, from the
  // higher surface down into the base; a sloped edge strip where a raised
  // bike lane meets a sidewalk, or raised parking meets the road.
  const curbW = Math.max(0.5 * b.S, 3)
  const curbDeep = b.road + (b.bridge ? asphaltT : Math.max(1.5 * b.S, 10))
  const bevelL = new Set<number>()
  const bevelR = new Set<number>()
  for (let i = 0; i < cols.length - 1; i++) {
    const a = cols[i]
    const c = cols[i + 1]
    const ya = surfaceY(a, b)
    const yc = surfaceY(c, b)
    if (ya === yc || nextToApron(i) || a.drop !== c.drop)
      continue
    const e = edges[i]
    if (e) {
      // The slope runs from the low end to the high end across esW, inside
      // the strip named by `within`.
      const x = a.x1
      const toward = e.within === 'left' ? -1 : 1
      const xLowEnd = e.within === e.low ? x + toward * esW : x
      const xHighEnd = e.within === e.low ? x : x + toward * esW
      const yHigh = Math.min(ya, yc)
      const yLow = Math.max(ya, yc)
      const deep = yLow + Math.max(0.6 * b.S, 4)
      s += `<path d="M${r2(xLowEnd)} ${r2(yLow)} L${r2(xHighEnd)} ${r2(yHigh)} L${r2(xHighEnd)} ${r2(deep)} L${r2(xLowEnd)} ${r2(deep)} Z" style="fill:var(--pvx-curb);stroke:var(--pvx-cut-line);stroke-width:0.75"/>`
      if (e.within === 'left')
        bevelR.add(i)
      else
        bevelL.add(i + 1)
      continue
    }
    const x = ya < yc ? a.x1 - curbW : c.x0
    s += `<path d="M${r2(x)} ${r2(Math.min(ya, yc))} L${r2(x + curbW)} ${r2(Math.min(ya, yc))} L${r2(x + curbW)} ${r2(curbDeep)} L${r2(x)} ${r2(curbDeep)} Z" style="fill:var(--pvx-curb);stroke:var(--pvx-cut-line);stroke-width:0.75"/>`
  }

  // Ground profile line (sloping across each edge strip), then a fade into
  // the page at the bottom of the cut (Muted and ink), or rows of halftone
  // (print).
  const [d0, d1] = b.bridge ? [b.left - EDGE_BEAM * b.S, b.right + EDGE_BEAM * b.S] : [0, b.w]
  let d = `M${r2(d0)} ${r2(top)} L${r2(b.left)} ${r2(top)}`
  cols.forEach((c, i) => {
    const [yl, yr] = isApron(c.s) ? apronY(i) : [surfaceY(c, b), surfaceY(c, b)]
    if (c.s.type === 'ditch') {
      const [y, dip, w] = [surfaceY(c, b), ditchDepth(c, b), c.x1 - c.x0]
      d += ` L${r2(c.x0)} ${r2(y)} L${r2(c.x0 + w * 0.38)} ${r2(y + dip)} L${r2(c.x1 - w * 0.38)} ${r2(y + dip)} L${r2(c.x1)} ${r2(y)}`
      return
    }
    d += ` L${r2(bevelL.has(i) ? c.x0 + esW : c.x0)} ${r2(yl)} L${r2(bevelR.has(i) ? c.x1 - esW : c.x1)} ${r2(yr)}`
  })
  d += `${b.bridge ? ` L${r2(b.right)} ${r2(top)}` : ''} L${r2(d1)} ${r2(top)}`
  s += `<path d="${d}" style="fill:none;stroke:var(--pvx-cut-line);stroke-width:1"/>`
  return b.deeper ? s + patternDefs(ids) : `${s}${cutFade(ids, b, top)}${patternDefs(ids)}`
}

/** The ground's lower edge: a fade into the page, or rows of halftone in print. */
export function cutFade(ids: Ids, b: SceneBox, top: number): string {
  const fade = ids.next('fade')
  const fh = Math.min(16, (b.cutBottom - top) * 0.6)
  let s = `<defs><linearGradient id="${fade}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--pvx-paper);stop-opacity:0"/><stop offset="1" style="stop-color:var(--pvx-paper);stop-opacity:1"/></linearGradient></defs>`
  s += rect(0, b.cutBottom - fh, b.w, fh, `url(#${fade})`, 'class="no-print"')
  if (b.bridge)
    return s
  const rh = Math.max(3, Math.min(7, (b.cutBottom - top) * 0.2))
  const y0 = b.cutBottom - 3 * rh
  s += `<g class="only-print">${rect(0, y0, b.w, 3 * rh + 1, 'paper')}`
  s += (['ht-c3', 'ht-c2', 'ht-c1'] as const).map((p, k) => rect(0, y0 + k * rh, b.w, rh, fillOf(ids, p))).join('')
  return `${s}</g>`
}

// ---------------------------------------------------------------------------
// Frontage past the property lines

/**
 * One side's frontage, clipped to its own area so nothing spills past the
 * drawing. `next` is the strip just inside the property line (an awning only
 * reaches over a sidewalk).
 */
export function frontage(ids: Ids, kind: FrontageType, side: 'left' | 'right', b: SceneBox, next: Segment | undefined, seed: number): string {
  const a = side === 'left' ? 0 : b.right
  const z = side === 'left' ? b.left : b.w
  const face = side === 'left' ? b.left : b.right
  const dir = side === 'left' ? 1 : -1
  const top = b.road - b.curbH
  const w = z - a
  const clip = ids.next('front')
  let s = ''

  if (kind === 'buildings') {
    const fl = 12 * b.gs
    const color = side === 'left' ? 'bldg-a' : 'bldg-b'
    // An elevation: filled in Muted, outlined in Drafting ink, screened in
    // halftone with a solid band at the top in Two-ink print.
    s += rect(a, 0, w, top, color, 'class="o"') + overlay(ids, 'print', 'ht-d2', a, 0, w, top)
    const floors = Math.ceil(top / fl)
    for (let k = 1; k <= floors; k++) {
      const yb = top - k * fl
      s += rect(a, yb - 1.5, w, 2.5, 'bldg-trim')
      if (k === 1)
        continue
      const pitch = 3.5 * b.gs + 6
      const nW = Math.max(1, Math.floor((w - 8) / pitch))
      const ww = Math.min(3.5 * b.gs, (w - 8) / nW - 6)
      const wh = 5.5 * b.gs
      for (let i = 0; i < nW; i++) {
        const wx = a + 4 + i * ((w - 8) / nW) + ((w - 8) / nW - ww) / 2
        const wy = yb + fl * 0.3
        s += rect(wx, wy, ww, wh, seedOf(seed, k, i) % 3 === 0 ? 'window-lit' : 'window', 'class="ow"') + rect(wx, wy + wh, ww, 2, 'bldg-trim', 'class="no-ink"')
      }
    }
    // Storefront glass and mullions, a base course, and an awning over the walk.
    const sf = top - 10 * b.gs
    s += rect(a + 3, sf, w - 6, 10 * b.gs, 'storefront', 'class="ow"')
    for (let i = 1; i < 3; i++)
      s += rect(a + 3 + (i * (w - 6)) / 3 - 1, sf, 2, 10 * b.gs, 'bldg-trim')
    s += rect(a, top - 0.6 * b.gs, w, 0.6 * b.gs, 'bldg-trim')
    // The awning reaches over the sidewalk, past the clip, so it's added after.
    let awning = ''
    if (next?.type === 'sidewalk' || next?.type === 'frontage-zone') {
      const reach = (next.type === 'sidewalk' ? Math.min(3.5, next.width * 0.6) : 3.5) * b.S
      const ay = top - 9 * b.gs
      awning = `<path d="M${r2(face)} ${r2(ay - 1.6 * b.gs)} L${r2(face + dir * reach)} ${r2(ay)} L${r2(face + dir * reach)} ${r2(ay + 0.6 * b.gs)} L${r2(face)} ${r2(ay + 0.6 * b.gs)} Z" class="o" style="fill:var(--pvx-awning)"/>`
    }
    return `<defs><clipPath id="${clip}"><rect x="${r2(a)}" y="0" width="${r2(w)}" height="${r2(top)}"/></clipPath></defs><g clip-path="url(#${clip})">${s}</g>${awning}${patternDefs(ids)}`
  }

  if (kind === 'parking-lot') {
    s += rect(a, top - 1, w, Math.max(0.35 * b.S, 2.5), 'asphalt')
    const cx = a + w / 2
    s += place(cx, top - 1, b.gs, car(seed, side === 'left'))
    s += rect(face - dir * (0.8 * b.S) - (dir > 0 ? 0.6 * b.S : 0), top - 0.5 * b.gs, 0.6 * b.S, 0.5 * b.gs, 'concrete')
    s += place(a + w * (side === 'left' ? 0.15 : 0.85), top - 1, b.gs, streetLight(side === 'left' ? 1 : -1))
  }
  else if (kind === 'woods') {
    s += rect(a, top - 2, w, 4, 'turf')
    const n = Math.max(2, Math.round(w / (6 * b.gs)))
    for (let i = 0; i < n; i++)
      s += place(a + ((i + 0.5) * w) / n, top - 1, b.gs * (0.8 + 0.18 * (seedOf(seed, i) % 2)), tree(ids, 22, seedOf(seed, 'w', i)))
  }
  else if (kind === 'field') {
    s += rect(a, top - 2, w, 4, 'turf')
    const r = rng(seed)
    const n = Math.max(3, Math.round(w / 8))
    for (let i = 0; i < n; i++) {
      const tx = a + ((i + 0.5) * w) / n
      const th = (1.2 + r() * 1.2) * b.gs
      s += `<path d="M${r2(tx - 0.25 * b.gs)} ${r2(top)} L${r2(tx - 0.5 * b.gs)} ${r2(top - th)} L${r2(tx)} ${r2(top - th * 0.4)} L${r2(tx + 0.45 * b.gs)} ${r2(top - th * 0.9)} L${r2(tx + 0.3 * b.gs)} ${r2(top)} Z" class="o" style="fill:var(--pvx-${i % 2 ? 'grass' : 'grass-dk'})"/>`
    }
    // A fence post at the property line (its wire runs along the street, out of the cut).
    s += place(face - dir * 0.3 * b.gs, top, b.gs, fencePost())
  }
  else {
    s += rect(a, top - 2, w, 4, 'turf')
    const sw = Math.min(5, (w / b.gs) * 0.8)
    if (sw > 1.5)
      s += place(a + w / 2 - dir * 0.1 * w, top - 1, b.gs, shrub(ids, sw, sw * 0.8, seed))
    s += place(face - dir * 0.3 * b.gs, top, b.gs, fencePost())
  }
  return `<defs><clipPath id="${clip}"><rect x="${r2(a)}" y="0" width="${r2(w)}" height="${r2(b.cutBottom)}"/></clipPath></defs><g clip-path="url(#${clip})">${s}</g>`
}
