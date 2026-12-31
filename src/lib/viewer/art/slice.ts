// The top-down slice drawn under the cross-section: a short stretch of the
// same street seen from above, each strip directly under its column in the
// section (the street runs top to bottom; +y is toward the reader, the near
// end). Centered on the section's cut point, so items placed along the
// street by spacing land where the data puts them. Pixels, with objects
// placed in feet at the street's own scale.

import { BAY_CAR_WIDTH, barrierRuns, bayAt, blocksDriveway, crossing, crosswalkReaches, drivewaySpan, isBrick, isGrassed, isRail, isRaisedBuffer, isUnpaved, markingOf, onCrosswalk, onWalkway, RUN_ITEMS, parkingBarred, roadAfter, sideStrips, STALL_LENGTH, surfaceOf } from '../geometry'
import type { BayUse, CurbBay, FrontageType, ItemType, Segment, StreetFeature, StripUser } from '../types'
import { EDGE_BEAM, edgeBeamTop, water } from './bridge'
import type { Ids } from './core'
import { artScale, brickJoints, makeStamps, onBikePaint, overlay, patternDefs, place, r2, rect, rng, seedOf } from './core'
import { accessibleSymbol, barrierTop, bayWord, bikeLaneSymbol, crosswalkRamp, diners, DINING_STEP, diningTop, laneArrow, RAMP_LENGTH, runTop, sharrow, streetItemTop } from './items'
import { crownRadius, shrubTop, treeTop } from './nature'
import type { CyclistVariant, PedestrianVariant } from './people'
import { cyclistTop, CYCLIST_WIDTH, PEDESTRIAN_WIDTH, pedestrianTop } from './people'
import type { VehicleVariant } from './vehicles'
import { VEHICLE_LENGTH, VEHICLE_WIDTH, vehicleTop } from './vehicles'
import { levelOf } from '../geometry'
import { edgeStrip, edgeStripW, isRaisedSegment } from './scene'

const HEIGHT = { road: 0, intermediate: 1, sidewalk: 2 } as const

export interface SliceColumn {
  s: Segment
  x0: number
  x1: number
  /** Items' x positions, the same as in the section above. */
  items: { type: ItemType, x: number }[]
  /** Who's on this strip in the section, so the slice shows the same people and vehicles. */
  users?: { kind: 'pedestrians', variants: PedestrianVariant[] } | { kind: 'vehicle', variant: VehicleVariant, toward: boolean, rider?: CyclistVariant } | { kind: 'cyclist', variant: CyclistVariant, toward: boolean } | { kind: 'mix', users: MixUser[] }
}

export interface SliceBox {
  w: number
  left: number
  right: number
  /** Top of the slice, px. */
  y: number
  /** Height of the slice, px. */
  h: number
  /** Pixels per foot (the street's scale, both directions). */
  S: number
  /** Feet along the street at the middle of the slice (the section's cut point). */
  at: number
  /** No curbs: every strip at one height. */
  curbless?: boolean
  /** On a bridge: water past both edges, whatever the frontage. */
  bridge?: boolean
}

/** Someone or something on a shared surface, `x` ft from the strip's left edge. */
export interface MixUser { who: StripUser, x: number, toward: boolean }

const CYCLIST_OF: Partial<Record<StripUser, CyclistVariant>> = { 'cyclist': 'commuter', 'cargo-bike': 'cargo', 'child-cyclist': 'child' }
/** Which rider a strip user is, or undefined for a walker or a vehicle. */
export const riderOf = (u: StripUser): CyclistVariant | undefined => CYCLIST_OF[u]
export const isVehicle = (u: StripUser): u is VehicleVariant => u in VEHICLE_WIDTH
export const userWidth = (u: StripUser): number => isVehicle(u) ? VEHICLE_WIDTH[u] : riderOf(u) ? CYCLIST_WIDTH[riderOf(u)!] : PEDESTRIAN_WIDTH[u as PedestrianVariant]
export const userLength = (u: StripUser): number => isVehicle(u) ? VEHICLE_LENGTH[u] : riderOf(u) ? 6.5 : 4

/** Who's on a strip when its data doesn't say: walkers and riders on a path, people and a slow car on a shared surface, nobody on a shoulder. */
export const mixOf = (s: Segment): StripUser[] => s.mix ?? (s.type === 'path' ? ['cyclist', 'walker', 'cyclist'] : s.type === 'shared-zone' ? ['adult-child', 'cyclist', 'walker'] : [])

/** Lays a strip's users out across `width` ft: as many as fit, evenly spaced, those in the left half heading toward the reader. */
export function layoutMix(s: Segment, width: number): MixUser[] {
  const fit: StripUser[] = []
  let used = 0.4
  for (const u of mixOf(s)) {
    if (used + userWidth(u) + 0.4 > width)
      continue
    fit.push(u)
    used += userWidth(u) + 0.4
  }
  const gap = (width - fit.reduce((t, u) => t + userWidth(u), 0)) / (fit.length + 1)
  let x = 0
  return fit.map((who) => {
    x += gap + userWidth(who) / 2
    const at = x
    x += userWidth(who) / 2
    return { who, x: at, toward: at <= width / 2 }
  })
}

/** A strip user from above. */
export function userTop(u: StripUser, seed: number, toward: boolean): string {
  const rider = riderOf(u)
  return isVehicle(u) ? vehicleTop(u, seed, toward) : rider ? cyclistTop(seed, toward, rider) : pedestrianTop(u as PedestrianVariant, seed, toward)
}

/** A shoulder's rumble strip: 1.3 ft wide, grooves drawn every 2 ft (really every 12 in). */
export const RUMBLE_WIDTH = 1.3
/** The rumble strip's stretches of [from, to], broken by its gaps for bikes. */
export function rumbleRuns(r: NonNullable<Segment['rumble']>, from: number, to: number): [number, number][] {
  if (!r.gap || !r.every)
    return [[from, to]]
  const out: [number, number][] = []
  for (let a = Math.floor(from / r.every) * r.every; a < to; a += r.every) {
    const [p, q] = [Math.max(a + r.gap, from), Math.min(a + r.every, to)]
    if (q > p)
      out.push([p, q])
  }
  return out
}

const LANES = new Set<Segment['type']>(['travel-lane', 'turn-lane', 'transit-lane'])
/** A two-way bike lane's dotted center line, in feet: 2 ft dots every 6 ft (the spacing is only drawn as typical). */
const BIKE_CENTER_DASH = 2
const BIKE_CENTER_STEP = 6
/** A path's center line: 3 ft dashes, 9 ft gaps (MUTCD). */
export const PATH_CENTER_DASH = 3
export const PATH_CENTER_STEP = 12
const O_EDGE = 'class="o"'

function surface(s: Segment): string {
  if (isGrassed(s))
    return 'p-grass'
  if (s.type === 'curb')
    return 'p-curb'
  return { 'asphalt': 'p-asphalt', 'green': 'p-green', 'red': 'p-red', 'concrete': 'p-concrete', 'pavers': 'p-pavers', 'brick': 'p-brick', 'brick-red': 'p-brick-red', 'gravel': 'p-gravel', 'grass': 'p-grass' }[surfaceOf(s)]
}

/** Seeded speckles of groundcover over a planted area. */
function speckles(x0: number, x1: number, y0: number, y1: number, S: number, seed: number): string {
  const r = rng(seed)
  const n = Math.min(28, Math.round(((x1 - x0) * (y1 - y0)) / (S * S * 3)))
  // Two groups, one per tone, with whole-pixel circles: the same look in far less markup.
  const tones = ['', '']
  for (let i = 0; i < n; i++)
    tones[i % 2] += `<circle cx="${Math.round(x0 + r() * (x1 - x0))}" cy="${Math.round(y0 + r() * (y1 - y0))}" r="${Math.max(1, Math.round(S * (0.18 + r() * 0.2)))}"/>`
  return `<g class="only-muted"><g style="fill:var(--pvx-p-grass-dk)">${tones[0]}</g><g style="fill:var(--pvx-p-grass-lt)">${tones[1]}</g></g>`
}

/**
 * Planting seen from above in the styles without hue: stipple in Drafting
 * ink, teal halftone in Two-ink print (Muted shows the speckles instead).
 */
function planted(ids: Ids, x: number, y: number, w: number, h: number): string {
  return overlay(ids, 'ink', 'stipple', x, y, w, h) + overlay(ids, 'print', 'ht-t2', x, y, w, h)
}

/**
 * What a surface's hue says, said again by pattern for ink and print: a red
 * surface (transit lane, Dutch cycle track) is hatched in ink and screened
 * dark in print; brick is screened teal in print (its joints show in all three).
 */
function surfaceOverlay(ids: Ids, s: Segment, x: number, y: number, w: number, h: number): string {
  const f = surfaceOf(s)
  if (s.type === 'furnishing' || s.type === 'median' || s.type === 'curb')
    return ''
  if (f === 'red' || f === 'brick-red')
    return overlay(ids, 'ink', 'hatch', x, y, w, h) + overlay(ids, 'print', 'ht-d3', x, y, w, h)
  if (f === 'brick')
    return overlay(ids, 'print', 'ht-t1', x, y, w, h)
  if (f === 'gravel')
    return overlay(ids, 'ink', 'stipple', x, y, w, h) + overlay(ids, 'print', 'ht-d1', x, y, w, h) + (isUnpaved(s) ? overlay(ids, 'muted', 'gravel', x, y, w, h) : '')
  return ''
}

/** Interval [a, b] of `along` feet a crown covers at column center x, or null. */
function crownSpan(cx: number, tx: number, ta: number, R: number, S: number): [number, number] | null {
  const dx = Math.abs(cx - tx) / S
  if (dx >= R)
    return null
  const h = Math.sqrt(R * R - dx * dx)
  return [ta - h, ta + h]
}

/** A driveway apron's flare at each end, on the road side, ft. */
export const APRON_FLARE = 3

/** A driveway's dashed green conflict marking across a bike lane: green 6 ft, gap 3 ft (typical). */
export const CONFLICT_DASH = 6
export const CONFLICT_GAP = 3

/**
 * The driveways on strip i's side of the street, with whether the road lies
 * to the strip's right (higher index) or left. `segments` is the street's
 * full strip list; strips missing from it (the section's walkway copies)
 * never match.
 */
export function drivewaysBeside(features: StreetFeature[], segments: Segment[], i: number): { f: StreetFeature, roadAfter: boolean }[] {
  return features.flatMap((f) => {
    if (f.type !== 'driveway' || i < 0)
      return []
    const strips = sideStrips(segments, f.side)
    if (!strips.includes(i))
      return []
    const lane = segments.findIndex(s => s.type === 'travel-lane' || s.type === 'turn-lane' || s.type === 'transit-lane' || s.type === 'shared-zone')
    return [{ f, roadAfter: i < lane }]
  })
}

/** The words painted in a bay (an accessible one gets the symbol, a parking one its stall marks). */
export const BAY_WORDS: Partial<Record<BayUse, string>> = { 'loading': 'LOADING', 'drop-off': 'DROP-OFF' }

/**
 * Where a bay's vehicle and its marking go, in feet along the street: the
 * vehicle at the near end and the marking in what's left, or, in a bay
 * widened for an access aisle, side by side at the middle.
 */
export function bayLayout(bay: CurbBay, vehicle: VehicleVariant, width: number): { vehicle: number, mark: [number, number], aisle: boolean } {
  const [d0, d1] = [bay.at - bay.length / 2, bay.at + bay.length / 2]
  if (width > BAY_CAR_WIDTH + 2)
    return { vehicle: bay.at, mark: [d0, d1], aisle: true }
  const len = VEHICLE_LENGTH[vehicle]
  return { vehicle: d0 + 0.7 + len / 2, mark: [d0 + len + 1.4, d1], aisle: false }
}

export function slice(ids: Ids, cols: SliceColumn[], b: SliceBox, frontage: { left: FrontageType, right: FrontageType }, features: StreetFeature[], seed: number, segments: Segment[] = cols.map(c => c.s)): string {
  const L = b.h / b.S
  const a0 = b.at - L / 2
  const Y = (along: number) => b.y + (along - a0) * b.S
  const y1 = b.y + b.h
  const clip = ids.next('slice')
  const idx = (c: SliceColumn) => segments.indexOf(c.s)
  /** Driveway openings (ft along the street) on strip i's side of the street. */
  const openings = (i: number) => drivewaysBeside(features, segments, i).map(({ f }) => drivewaySpan(f))
  // Trees and shrubs seen from above keep their halftone's screen size.
  artScale(ids, undefined, b.S)
  let s = ''

  // Frontage past the property lines.
  for (const [x0, x1, side] of [[0, b.left, 'left'], [b.right, b.w, 'right']] as const) {
    const kind = frontage[side]
    const dir = side === 'left' ? 1 : -1
    if (b.bridge) {
      const beam = EDGE_BEAM * b.S
      s += water(ids, x0, b.y, x1 - x0, b.h, seedOf(seed, side, 'water')) + edgeBeamTop(dir > 0 ? x1 - beam : x0, b.y, beam, b.h)
      continue
    }
    if (kind === 'buildings') {
      s += rect(x0, b.y, x1 - x0, b.h, 'roof') + rect(x0 + 3, b.y, x1 - x0 - 6, b.h, 'roof-dk') + rect(x0 + 6, b.y, x1 - x0 - 12, b.h, 'roof')
      const r = rng(seedOf(seed, side, 'roof'))
      for (let i = 0; i < 2; i++) {
        const uw = 3 * b.S
        const ux = x0 + 8 + r() * Math.max(1, x1 - x0 - 16 - uw)
        const uy = b.y + 6 + r() * Math.max(1, b.h - 12 - 2.4 * b.S)
        s += rect(ux + 2, uy + 2, uw, 2.4 * b.S, 'shadow') + rect(ux, uy, uw, 2.4 * b.S, 'p-concrete', 'class="o"')
      }
      s += overlay(ids, 'ink', 'hatch', x0, b.y, x1 - x0, b.h, 'opacity="0.35"') + overlay(ids, 'print', 'ht-d2', x0, b.y, x1 - x0, b.h)
      // The building's shadow falls onto the walk (light from the top left).
      s += rect(dir > 0 ? x1 : x1 - 0.9 * b.S, b.y, 0.9 * b.S, b.h, 'shadow')
    }
    else if (kind === 'parking-lot') {
      s += rect(x0, b.y, x1 - x0, b.h, 'p-asphalt')
      const stall = 9 * b.S
      for (let y = b.y - ((b.y - Y(0)) % stall); y < y1; y += stall)
        s += rect(x0, y, x1 - x0, Math.max(1, 0.33 * b.S), 'p-white')
      const r = rng(seedOf(seed, side, 'lot'))
      for (let y = b.y - ((b.y - Y(0)) % stall) + stall / 2; y < y1 + stall; y += stall) {
        if (r() < 0.65)
          s += `<g transform="translate(${r2((x0 + x1) / 2 + dir * 1.5 * b.S)} ${r2(y)}) rotate(${dir > 0 ? -90 : 90}) scale(${r2(b.S)})">${vehicleTop('sedan', seedOf(seed, side, y), true)}</g>`
      }
    }
    else {
      s += rect(x0, b.y, x1 - x0, b.h, kind === 'field' ? 'p-grass-dk' : 'p-grass')
      s += speckles(x0, x1, b.y, y1, b.S, seedOf(seed, side, 'grass')) + planted(ids, x0, b.y, x1 - x0, b.h)
      if (kind === 'woods') {
        for (let k = 0; k < 3; k++)
          s += place((x0 + x1) / 2 + dir * (k % 2) * 3, Y(a0 + (L * (k + 0.5)) / 3), b.S, treeTop(ids, 22, seedOf(seed, side, 'wood', k)))
      }
      if (kind === 'lawn' && x1 - x0 > 2 * b.S)
        s += place((x0 + x1) / 2, Y(b.at + L * 0.25 * dir), b.S, shrubTop(ids, Math.min(5, (x1 - x0) / b.S * 0.8), seedOf(seed, side, 'shrub')))
    }
  }

  // Strip surfaces.
  const bricks = cols.some(c => isBrick(c.s)) ? brickJoints(ids, b.S) : undefined
  if (bricks)
    s += bricks.def
  for (const c of cols) {
    const t = c.s.type
    const w = c.x1 - c.x0
    s += rect(c.x0, b.y, w, b.h, surface(c.s)) + surfaceOverlay(ids, c.s, c.x0, b.y, w, b.h)
    if (bricks && isBrick(c.s))
      s += rect(c.x0, b.y, w, b.h, bricks.fill)
    // A brick buffer still gets its painted chevrons, below.
    if (surfaceOf(c.s) === 'pavers' && !isGrassed(c.s)) {
      // A running-bond paving grid, 1 by 2 ft units.
      for (let a = Math.floor(a0); a < a0 + L; a += 1) {
        s += rect(c.x0, Y(a), w, 1, 'p-joint')
        for (let x = c.x0 + ((Math.round(a) % 2) ? b.S : 0); x < c.x1; x += 2 * b.S)
          s += rect(x, Y(a), 1, b.S, 'p-joint')
      }
    }
    else if ((t === 'sidewalk' || t === 'frontage-zone' || t === 'platform') && surfaceOf(c.s) === 'concrete') {
      const first = Math.floor(a0 / 5) * 5
      for (let a = first, k = 0; a < a0 + L; a += 5, k++) {
        if (Math.abs(Math.round(a / 5)) % 2)
          s += rect(c.x0, Y(a), w, 5 * b.S, 'p-concrete-2')
        s += rect(c.x0, Y(a), w, 1, 'p-joint')
      }
    }
    else if (isGrassed(c.s)) {
      // A ditch: its bottom reads darker than its slopes.
      if (t === 'ditch')
        s += rect(c.x0 + w * 0.38, b.y, w * 0.24, b.h, 'p-grass-dk') + rect(c.x0 + w * 0.38, b.y, 1, b.h, 'p-joint') + rect(c.x1 - w * 0.38, b.y, 1, b.h, 'p-joint')
      s += speckles(c.x0, c.x1, b.y, y1, b.S, seedOf(c.s.id, 'grass')) + planted(ids, c.x0, b.y, w, b.h)
      // A driveway paves a planting strip on its side as its apron, flared
      // toward the road.
      if (t === 'furnishing') {
        for (const { f, roadAfter } of drivewaysBeside(features, segments, idx(c))) {
          const [d0, d1] = drivewaySpan(f)
          const fl = Math.min(APRON_FLARE, (d1 - d0) / 2)
          const [xFar, xRoad] = roadAfter ? [c.x0, c.x1] : [c.x1, c.x0]
          s += `<path d="M${r2(xFar)} ${r2(Y(d0))} L${r2(xRoad)} ${r2(Y(d0 - fl))} L${r2(xRoad)} ${r2(Y(d1 + fl))} L${r2(xFar)} ${r2(Y(d1))} Z" style="fill:var(--pvx-p-concrete)"/>`
        }
      }
      // A crosswalk paves a planting strip it crosses: the walkway to the sidewalk.
      if (t === 'furnishing') {
        for (const f of features) {
          if ((f.type !== 'crosswalk' && f.type !== 'raised-crosswalk') || !crosswalkReaches(f, segments, idx(c)))
            continue
          const half = (f.length ?? 10) / 2
          const ya = Math.max(b.y, Y(f.at - half))
          const yb = Math.min(y1, Y(f.at + half))
          if (yb > ya)
            s += rect(c.x0, ya, w, yb - ya, 'p-concrete')
        }
      }
    }
    else if (t === 'buffer' && !isRaisedBuffer(c.s) && !c.items.some(i => RUN_ITEMS.has(i.type))) {
      // A painted buffer: chevrons between its two edge stripes (drawn
      // with the markings below, centered `sm` inside each edge), ending on
      // them; none across a driveway opening.
      const sm = Math.max(0.33 * b.S, 1.4)
      const open = openings(idx(c))
      for (let a = Math.floor(a0 / 8) * 8; a < a0 + L + 8; a += 8) {
        if (open.some(([d0, d1]) => a + w / b.S >= d0 && a <= d1))
          continue
        s += `<path class="mkl" d="M${r2(c.x0 + sm)} ${r2(Y(a) + w - sm)} L${r2(c.x1 - sm)} ${r2(Y(a) + sm)}" stroke-width="${r2(Math.max(1, 0.33 * b.S))}" style="stroke:var(--pvx-p-white)"/>`
      }
    }
  }

  // A detectable edge: ribs along the path that a foot or a cane can feel (never domes, which mean a crossing).
  for (const c of cols) {
    if (c.s.variant !== 'detectable-edge')
      continue
    const w = c.x1 - c.x0
    for (const k of w > 6 ? [0.3, 0.7] : [0.5])
      s += `<path d="M${r2(c.x0 + w * k)} ${r2(b.y + 2)}V${r2(y1)}" stroke-width="${r2(Math.max(1.2, 0.16 * b.S))}" style="fill:none;stroke:var(--pvx-ink-soft)"/>`
  }

  // A brick parking lane or buffer is plain asphalt across a driveway opening on its side.
  for (const c of cols) {
    if ((c.s.type !== 'parking' && c.s.type !== 'buffer') || !isBrick(c.s))
      continue
    for (const [d0, d1] of openings(idx(c)))
      s += rect(c.x0, Y(d0), c.x1 - c.x0, (d1 - d0) * b.S, 'p-asphalt')
  }

  // Curbs: the top of the curb, and its shadow on the road side.
  const curbW = Math.max(0.5 * b.S, 2)
  for (let i = 0; i < cols.length - 1; i++) {
    const a = cols[i]
    const c = cols[i + 1]
    const e = edgeStrip(a.s, c.s)
    if (e) {
      // The sloped edge strip: a light concrete band, no shadow.
      const ew = edgeStripW(b)
      s += rect(e.within === 'left' ? a.x1 - ew : a.x1, b.y, ew, b.h, 'p-concrete-2') + rect(a.x1 - 0.5, b.y, 1, b.h, 'p-joint')
      continue
    }
    if (b.curbless)
      continue
    const ha = HEIGHT[levelOf(a.s)]
    const hc = HEIGHT[levelOf(c.s)]
    if (ha === hc)
      continue
    const leftRaised = ha > hc
    const x = leftRaised ? a.x1 - curbW : c.x0
    s += rect(x, b.y, curbW, b.h, 'p-curb') + rect(leftRaised ? x + curbW : x - 2, b.y, 2, b.h, 'shadow')
  }

  // Strip edges as ink lines (Drafting ink and Two-ink print draw every
  // edge; Muted lets the surfaces meet), except between two lanes, where
  // the paint says it.
  let edgesD = `M${r2(b.left)} ${r2(b.y)}v${r2(b.h)}M${r2(b.right)} ${r2(b.y)}v${r2(b.h)}`
  for (let i = 0; i < cols.length - 1; i++) {
    if (!(LANES.has(cols[i].s.type) && LANES.has(cols[i + 1].s.type)))
      edgesD += `M${r2(cols[i].x1)} ${r2(b.y)}v${r2(b.h)}`
  }
  s += `<path class="no-muted sl-edge" d="${edgesD}"/>`

  // Lane markings, by the pair of strips either side of each edge.
  const mw = Math.max(0.33 * b.S, 1.4)
  // Painted lines are stroked paths, their width a presentation attribute,
  // so Drafting ink can thin them to ink lines from the stylesheet.
  const run = (x: number, ya: number, yb: number, color: string) => `<path class="mkl" d="M${r2(x)} ${r2(ya)}V${r2(yb)}" stroke-width="${r2(mw)}" style="stroke:var(--pvx-${color})"/>`
  const solid = (x: number, color: string) => run(x, b.y, b.y + b.h, color)
  // A line broken at the given stretches along the street; with `dash`, the
  // breaks are filled with 2 ft dashes every 4 ft instead (a buffer's stripes
  // across a driveway opening).
  const broken = (x: number, color: string, gaps: [number, number][], dash = false) => {
    if (!gaps.length)
      return solid(x, color)
    let out = ''
    const ends = [a0, ...gaps.flat().filter(g => g > a0 && g < a0 + L), a0 + L].sort((p, q) => p - q)
    for (let k = 0; k < ends.length - 1; k++) {
      const [p, q] = [ends[k], ends[k + 1]]
      const inside = gaps.some(([g0, g1]) => (p + q) / 2 > g0 && (p + q) / 2 < g1)
      if (!inside)
        out += run(x, Y(p), Y(q), color)
      else if (dash)
        for (let a = p; a < q; a += 4)
          out += run(x, Y(a), Y(a + Math.min(2, q - a)), color)
    }
    return out
  }
  for (let i = 0; i < cols.length - 1; i++) {
    const a = cols[i].s
    const c = cols[i + 1].s
    const x = cols[i].x1
    const lane = (t: Segment['type']) => LANES.has(t)
    // Every buffer has a white stripe down each side, just inside its edge.
    // A driveway opening breaks the painted lines of a parking lane or buffer on its side.
    const gaps = [...(a.type === 'parking' || a.type === 'buffer' ? openings(idx(cols[i])) : []), ...(c.type === 'parking' || c.type === 'buffer' ? openings(idx(cols[i + 1])) : [])]
    if (isUnpaved(a) || isUnpaved(c)) {
      // Nothing can be painted on gravel.
    }
    else if (isRaisedBuffer(a) || isRaisedBuffer(c)) {
      // Paved at sidewalk level: no paint.
    }
    else if (a.type === 'buffer' || c.type === 'buffer') {
      if (a.type === 'buffer')
        s += broken(x - mw, 'p-white', gaps, true)
      if (c.type === 'buffer')
        s += broken(x + mw, 'p-white', gaps, true)
    }
    else if (lane(a.type) && lane(c.type) && a.marking === 'none' && c.marking === 'none') {
      // A roadway with no center line.
    }
    else if (isRail(a) && isRail(c)) {
      // Two tracks side by side have no paint between them.
    }
    else if (lane(a.type) && lane(c.type)) {
      if (a.type === 'turn-lane' || c.type === 'turn-lane')
        s += solid(x - mw, 'p-yellow') + solid(x + mw, 'p-yellow')
      else if ((a.direction ?? 'outbound') !== (c.direction ?? 'outbound'))
        s += solid(x - mw * 1.1, 'p-yellow') + solid(x + mw * 1.1, 'p-yellow')
      else
        for (let a2 = Math.floor(a0 / 40) * 40; a2 < a0 + L; a2 += 40)
          s += run(x, Y(a2), Y(a2 + 10), 'p-white')
    }
    else if ((a.type === 'parking' && a.marking === 'none') || (c.type === 'parking' && c.marking === 'none')) {
      // Parking with no painted line (a yield street).
    }
    else if (a.type === 'divider' || c.type === 'divider') {
      // A separator has no paint of its own.
    }
    else if ([a, c].some(q => q.line === 'dashed') && [a, c].some(q => lane(q.type))) {
      // A dashed edge line: 3 ft dashes, 3 ft gaps.
      for (let a2 = Math.floor(a0 / 6) * 6; a2 < a0 + L; a2 += 6)
        s += run(x, Y(a2), Y(a2 + 3), 'p-white')
    }
    else if ([a, c].some(q => lane(q.type)) && [a, c].some(q => q.type === 'shoulder' && q.variant === 'inside')) {
      s += solid(lane(a.type) ? x - mw : x + mw, 'p-yellow')
    }
    else if ((lane(a.type) && !isRaisedSegment(c)) || (lane(c.type) && !isRaisedSegment(a))) {
      s += broken(lane(a.type) ? x - mw : x + mw, 'p-white', gaps)
    }
  }
  for (let i = 0; i < cols.length; i++) {
    const { s: sg, x0, x1 } = cols[i]
    const [prev, next] = [cols[i - 1]?.s, cols[i + 1]?.s]
    // Rails, on ties where the track bed is gravel.
    if (isRail(sg)) {
      const [cx, rw] = [(x0 + x1) / 2, Math.max(0.25 * b.S, 1.2)]
      if (surfaceOf(sg) === 'gravel') {
        for (let a = Math.floor(a0 / 2) * 2; a < a0 + L; a += 2)
          s += rect(cx - 4.2 * b.S, Y(a), 8.4 * b.S, 0.7 * b.S, 'furn-wood', 'opacity="0.7"')
      }
      s += rect(cx - 2.35 * b.S - rw / 2, b.y, rw, b.h, 'furn-metal') + rect(cx + 2.35 * b.S - rw / 2, b.y, rw, b.h, 'furn-metal')
    }
    // A platform's detectable warning strip along each edge beside a lane.
    if (sg.type === 'platform') {
      const d = Math.min(2 * b.S, (x1 - x0) / 3)
      if (prev && LANES.has(prev.type))
        s += rect(x0, b.y, d, b.h, 'p-dw', O_EDGE)
      if (next && LANES.has(next.type))
        s += rect(x1 - d, b.y, d, b.h, 'p-dw', O_EDGE)
    }
    if (sg.rumble) {
      const x = prev && LANES.has(prev.type) ? x0 + 0.4 * b.S : x1 - (0.4 + RUMBLE_WIDTH) * b.S
      for (const [p, q] of rumbleRuns(sg.rumble, a0, a0 + L)) {
        for (let a = p; a < q; a += 2)
          s += rect(x, Y(a), RUMBLE_WIDTH * b.S, 0.9 * b.S, 'p-joint') + rect(x, Y(a), RUMBLE_WIDTH * b.S, 0.35 * b.S, 'p-white', 'opacity="0.55"')
      }
    }
    // A path's dashed center line.
    if (sg.type === 'path' && markingOf(sg) !== 'none') {
      for (let a = Math.floor(a0 / PATH_CENTER_STEP) * PATH_CENTER_STEP; a < a0 + L; a += PATH_CENTER_STEP) {
        if (!onCrosswalk(features, a, a + PATH_CENTER_DASH))
          s += run((x0 + x1) / 2, Y(a), Y(a + PATH_CENTER_DASH), markingOf(sg) === 'path-center-white' ? 'p-white' : 'p-yellow')
      }
    }
  }
  // The driveway opening's two edges, a white line across each parking lane on its side.
  for (const c of cols) {
    if (c.s.type !== 'parking')
      continue
    for (const [d0, d1] of openings(idx(c))) {
      for (const d of [d0, d1])
        s += `<path class="mkl" d="M${r2(c.x0)} ${r2(Y(d))}H${r2(c.x1)}" stroke-width="${r2(mw)}" style="stroke:var(--pvx-p-white)"/>`
    }
  }

  // A two-way bike lane: a dotted yellow center line between the two
  // directions (NACTO's Urban Bikeway Design Guide), stopping short of any
  // crosswalk.
  for (const c of cols) {
    if ((c.s.type !== 'bike-lane' && c.s.type !== 'protected-bike-lane') || c.s.direction !== 'both')
      continue
    const x = (c.x0 + c.x1) / 2
    let dots = ''
    for (let a2 = Math.floor(a0 / BIKE_CENTER_STEP) * BIKE_CENTER_STEP; a2 < a0 + L; a2 += BIKE_CENTER_STEP) {
      if (!onCrosswalk(features, a2 - 1, a2 + BIKE_CENTER_DASH + 1))
        dots += run(x, Y(a2), Y(a2 + BIKE_CENTER_DASH), 'p-yellow')
    }
    s += onBikePaint(surfaceOf(c.s) === 'green', dots)
  }

  // A driveway's conflict marking where a bike lane on its side crosses it:
  // the green broken into dashes, with dotted white lines along both edges.
  for (const c of cols) {
    if (c.s.type !== 'bike-lane' && c.s.type !== 'protected-bike-lane')
      continue
    for (const { f } of drivewaysBeside(features, segments, idx(c))) {
      if (!f.conflictMarking)
        continue
      const [d0, d1] = drivewaySpan(f)
      const gaps: [number, number][] = []
      for (let a = d0 + CONFLICT_DASH; a < d1; a += CONFLICT_DASH + CONFLICT_GAP) {
        gaps.push([a, Math.min(a + CONFLICT_GAP, d1)])
        s += rect(c.x0, Y(a), c.x1 - c.x0, Math.min(CONFLICT_GAP, d1 - a) * b.S, 'p-asphalt')
      }
      // The edge dots cross green dashes and asphalt gaps in turn: on-bike
      // paint for the whole dot, then the plain paint again over each gap.
      let onGreen = ''
      let onGap = ''
      for (let a = d0; a < d1; a += 4) {
        const e = a + Math.min(2, d1 - a)
        for (const x of [c.x0 + 1.5 * mw, c.x1 - 1.5 * mw]) {
          onGreen += run(x, Y(a), Y(e), 'p-white')
          for (const [g0, g1] of gaps) {
            if (Math.min(e, g1) > Math.max(a, g0))
              onGap += run(x, Y(Math.max(a, g0)), Y(Math.min(e, g1)), 'p-white')
          }
        }
      }
      const green = surfaceOf(c.s) === 'green'
      s += onBikePaint(green, onGreen) + (green ? onGap : '')
    }
  }

  // Curb bays: past a bay's ends the strip is planted at sidewalk height, or
  // an open curb lane with a painted line across each end of the bay.
  for (const c of cols) {
    if (!c.s.bays?.length)
      continue
    const w = c.x1 - c.x0
    const after = roadAfter(segments, idx(c))
    const ends = c.s.bays.map(bay => [bay.at - bay.length / 2, bay.at + bay.length / 2]).filter(([d0, d1]) => d1 > a0 && d0 < a0 + L)
    if (c.s.betweenBays === 'street') {
      if (c.s.marking === 'none')
        continue
      for (const d of ends.flat())
        s += `<path class="mkl" d="M${r2(c.x0)} ${r2(Y(d))}H${r2(c.x1)}" stroke-width="${r2(mw)}" style="stroke:var(--pvx-p-white)"/>`
      continue
    }
    for (const [d0, d1] of ends) {
      for (const [p, q] of [[a0, d0], [d1, a0 + L]]) {
        if (q - p < 0.1)
          continue
        s += rect(c.x0, Y(p), w, (q - p) * b.S, 'p-grass') + speckles(c.x0, c.x1, Y(p), Y(q), b.S, seedOf(c.s.id, 'fill', p === a0 ? 0 : 1)) + planted(ids, c.x0, Y(p), w, (q - p) * b.S)
        s += rect(after ? c.x1 - curbW : c.x0, Y(p), curbW, (q - p) * b.S, 'p-curb', 'class="o"') + rect(c.x0, p === a0 ? Y(q) - curbW : Y(p), w, curbW, 'p-curb', 'class="o"')
      }
    }
  }

  // Parking stalls: a white T at each stall line, laid in white bricks on
  // the edge nearest the travel lane (inside the mountable curb, if any).
  cols.forEach((c, i) => {
    if (c.s.type !== 'parking' || markingOf(c.s) !== 'stalls')
      return
    const left = cols[i - 1]
    const right = cols[i + 1]
    // The T goes on the edge toward the travel lane (or, failing that, the road-level side).
    const laneLeft = !!left && LANES.has(left.s.type)
    const laneRight = !!right && LANES.has(right.s.type)
    const streetLeft = laneLeft || laneRight ? laneLeft : !!left && !isRaisedSegment(left.s)
    const streetRight = laneLeft || laneRight ? laneRight : !!right && !isRaisedSegment(right.s)
    if (streetLeft === streetRight)
      return
    const other = streetLeft ? left : right
    const inset = edgeStrip(streetLeft ? other.s : c.s, streetLeft ? c.s : other.s) ? edgeStripW(b) : 0
    const tb = Math.max(b.S / 2, 4)
    const barX = streetLeft ? c.x0 + inset : c.x1 - inset - tb
    const stemX = streetLeft ? barX + tb : barX - 2.5 * b.S
    for (let a = Math.floor(a0 / STALL_LENGTH) * STALL_LENGTH; a <= a0 + L + 2; a += STALL_LENGTH) {
      if (parkingBarred(features, segments, idx(c), a - 2, a + 2) || (c.s.bays?.length && bayAt(c.s, a)?.use !== 'parking'))
        continue
      for (const [x, y, w, h] of [[barX, Y(a - 2), tb, 4 * b.S], [stemX, Y(a) - tb / 2, 2.5 * b.S, tb]])
        s += `<rect class="mk-fill-white" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"/>` + (bricks && isBrick(c.s) ? rect(x, y, w, h, bricks.fill) : '')
    }
  })

  // Crosswalks inside the window: continental bars, parallel to traffic.
  // Their span stays clear of vehicles and of lane markings.
  const crossings: [number, number][] = []
  for (const f of features) {
    if (f.type !== 'crosswalk' && f.type !== 'raised-crosswalk')
      continue
    const len = f.length ?? 10
    if (f.at + len / 2 < a0 || f.at - len / 2 > a0 + L)
      continue
    // Stripes every 4 ft across the strips the crosswalk crosses (bike lanes
    // too, at any height), none on the strips people walk on.
    const { crossed, warnings } = crossing(f, cols.map((c, i) => ({ i, s: c.s })))
    if (!crossed.length)
      continue
    crossings.push([f.at - len / 2 - 1, f.at + len / 2 + 1])
    if (f.type === 'raised-crosswalk') {
      // The raised table, level with the sidewalk, and a ramp up to it at each side of every lane.
      for (const i of crossed) {
        const [c0, cw] = [cols[i].x0, cols[i].x1 - cols[i].x0]
        s += rect(c0 - curbW, Y(f.at - len / 2), cw + 2 * curbW, len * b.S, surface(cols[i].s))
        if (LANES.has(cols[i].s.type)) {
          s += place(c0 + cw / 2, Y(f.at - len / 2 - RAMP_LENGTH / 2), b.S, crosswalkRamp(cw / b.S))
            + place(c0 + cw / 2, Y(f.at + len / 2 + RAMP_LENGTH / 2), b.S, `<g transform="rotate(180)">${crosswalkRamp(cw / b.S)}</g>`)
        }
      }
    }
    const xa = cols[crossed[0]].x0
    const xb = cols[crossed.at(-1)!].x1
    if (f.marking === 'lines') {
      // Two lines, 1 ft wide, along the crosswalk's edges.
      for (const i of crossed) {
        for (const at of [f.at - len / 2, f.at + len / 2 - 1])
          s += `<rect class="mk-fill-white" x="${r2(cols[i].x0)}" y="${r2(Y(at))}" width="${r2(cols[i].x1 - cols[i].x0)}" height="${r2(b.S)}"/>`
      }
    }
    for (let x = xa + b.S; f.marking !== 'lines' && x < xb - b.S; x += 4 * b.S) {
      for (const i of crossed) {
        const x0 = Math.max(x, cols[i].x0 + 0.5 * b.S)
        const x1 = Math.min(x + 2 * b.S, cols[i].x1 - 0.5 * b.S)
        if (x1 - x0 > 0.4 * b.S)
          s += `<rect class="mk-fill-white" x="${r2(x0)}" y="${r2(Y(f.at - len / 2))}" width="${r2(x1 - x0)}" height="${r2(len * b.S)}"/>`
      }
    }
    // Detectable warnings: yellow truncated domes, 2 ft deep, at each edge
    // where the crosswalk leaves a walkable strip.
    for (const { i, edge, depth } of warnings) {
      const c = cols[i]
      const d = Math.min(depth * b.S, c.x1 - c.x0)
      const x0 = edge === 'end' ? c.x1 - d : c.x0
      s += `<rect class="s-dw" x="${r2(x0)}" y="${r2(Y(f.at - len / 2))}" width="${r2(d)}" height="${r2(len * b.S)}"/>`
      const step = Math.max(0.5 * b.S, 4)
      for (let dx = step / 2; dx < d; dx += step) {
        for (let dy = step / 2; dy < len * b.S; dy += step)
          s += `<circle cx="${r2(x0 + dx)}" cy="${r2(Y(f.at - len / 2) + dy)}" r="${r2(step * 0.28)}" style="fill:var(--pvx-p-dw-dome)"/>`
      }
    }
  }

  // Items at their spacing, and the crowns they cast. Each strip's item is
  // drawn once and reused at every position.
  const stamps = makeStamps(ids)
  const crowns: { x: number, along: number, R: number }[] = []
  let itemsMarkup = ''
  for (const c of cols) {
    const list = c.s.items ?? []
    const t2 = c.s.type
    // Outdoor dining: a table every DINING_STEP ft, some seats taken.
    if (t2 === 'frontage-zone' && c.s.variant === 'dining') {
      const sd = seedOf(c.s.id, 'dining')
      for (let n = Math.ceil((a0 - 3) / DINING_STEP); n * DINING_STEP < a0 + L + 3; n++) {
        const who = diners(sd, n)
        itemsMarkup += place((c.x0 + c.x1) / 2, Y(n * DINING_STEP), b.S, stamps.use(`${c.s.id}|dining|${who}`, () => diningTop(sd, who)))
      }
    }
    for (const it of c.items) {
      const spec = list.find(i => i.type === it.type)
      const toward = it.x < (b.left + b.right) / 2 ? 1 : -1
      if (it.type === 'barrier' || (RUN_ITEMS.has(it.type) && !spec?.spacing)) {
        for (const [r0, r1] of it.type === 'railing' ? [[a0 - 1, a0 + L + 1]] : barrierRuns(features, a0 - 1, a0 + L + 1))
          itemsMarkup += place(it.x, Y((r0 + r1) / 2), b.S, it.type === 'barrier' ? barrierTop(r1 - r0) : runTop(it.type, r1 - r0, toward))
        continue
      }
      const step = spec?.spacing
      const start = spec?.start ?? 0
      const positions: number[] = []
      if (step) {
        for (let a = start + Math.floor((a0 - start - 12) / step) * step; a <= a0 + L + 12; a += step)
          positions.push(a)
      }
      else {
        positions.push(b.at)
      }
      // Nothing stands on a crosswalk's walkway or a driveway apron, and no
      // tree within the clear-view distance beside a driveway.
      const keep = (a: number) => !((t2 === 'furnishing' || t2 === 'verge' || (t2 === 'buffer' && step)) && onWalkway(features, a)) && !drivewaysBeside(features, segments, idx(c)).some(({ f }) => {
        const [d0, d1] = drivewaySpan(f)
        return (t2 === 'furnishing' && a >= d0 - APRON_FLARE && a <= d1 + APRON_FLARE) || (it.type === 'tree' && blocksDriveway([f], segments, idx(c), a))
      })
      for (const a of positions.filter(keep)) {
        if (it.type === 'tree')
          crowns.push({ x: it.x, along: a, R: crownRadius(22) })
        itemsMarkup += place(it.x, Y(a), b.S, stamps.use(`${c.s.id}|${it.type}|${toward}`, () => streetItemTop(ids, it.type, seedOf(c.s.id, it.type), toward)))
      }
    }
  }

  // People and vehicles, kept out from under the crowns where they can be.
  let users = ''
  // Words and symbols painted in curb bays go over the crowns: they have to be read.
  let bayMarks = ''
  const blocked = (cx: number) => crowns.map(k => crownSpan(cx, k.x, k.along, k.R, b.S)).filter((v): v is [number, number] => v !== null)
  // The first spot (seeded order) where a `len`-foot object fits clear of crowns and other things.
  const findSpot = (cx: number, len: number, taken: [number, number][], key: string, partial = false, throughCrossings = false): number | null => {
    const r = rng(seedOf(key))
    const lo = partial ? a0 - len * 0.3 : a0 + len / 2 + 0.5
    const hi = partial ? a0 + L + len * 0.3 : a0 + L - len / 2 - 0.5
    if (hi < lo)
      return null
    const clear = [...blocked(cx), ...taken, ...(partial || throughCrossings ? [] : crossings)]
    const tries = Array.from({ length: 24 }, () => lo + r() * (hi - lo))
    for (const a of tries) {
      if (clear.every(([p, q]) => a + len / 2 <= p || a - len / 2 >= q))
        return a
    }
    return null
  }
  for (const c of cols) {
    const u = c.users
    const cx = (c.x0 + c.x1) / 2
    const t = c.s.type
    const taken: [number, number][] = []
    if (u?.kind === 'pedestrians') {
      const widths = u.variants.map(v => PEDESTRIAN_WIDTH[v] * b.S)
      const gap = (c.x1 - c.x0 - widths.reduce((p, q) => p + q, 0)) / (u.variants.length + 1)
      let px = c.x0 + gap
      u.variants.forEach((v, k) => {
        const x = px + widths[k] / 2
        const a = findSpot(x, 4, taken, `${c.s.id}|ped|${k}`)
        px += widths[k] + gap
        if (a === null)
          return
        taken.push([a - 2, a + 2])
        users += place(x, Y(a), b.S, pedestrianTop(v, seedOf(c.s.id, 'p', k), k % 2 === 0))
      })
    }
    else if (u?.kind === 'vehicle') {
      const len = VEHICLE_LENGTH[u.variant]
      const bay = c.s.bays?.length ? bayAt(c.s, b.at) : undefined
      if (bay) {
        const spot = bayLayout(bay, u.variant, (c.x1 - c.x0) / b.S)
        const after = roadAfter(segments, idx(c))
        const vx = spot.aisle ? (after ? c.x1 - (BAY_CAR_WIDTH * b.S) / 2 : c.x0 + (BAY_CAR_WIDTH * b.S) / 2) : cx
        // Unmarked parking (a yield street) is a row of cars: show the ones near the cut, where the top-down view has them.
        if (c.s.marking === 'none' && bay.use === 'parking') {
          for (let ft = bay.at - bay.length / 2 + STALL_LENGTH / 2; ft < bay.at + bay.length / 2; ft += STALL_LENGTH) {
            if (Math.abs(ft - b.at) < (L + len) / 2)
              users += place(vx, Y(ft), b.S, vehicleTop(u.variant, seedOf(c.s.id, 'car'), u.toward))
          }
          continue
        }
        users += place(vx, Y(spot.vehicle), b.S, vehicleTop(u.variant, seedOf(c.s.id, 'car'), u.toward))
        // The marking, in the part of the bay the slice shows.
        const [m0, m1] = [Math.max(spot.mark[0], a0 + 0.5), Math.min(spot.mark[1], a0 + L) - 0.5]
        const word = BAY_WORDS[bay.use]
        if (bay.use === 'accessible' && (spot.aisle || m1 - m0 > 4.6))
          bayMarks += place(spot.aisle ? (after ? c.x0 : c.x1) + ((after ? 1 : -1) * (c.x1 - c.x0 - BAY_CAR_WIDTH * b.S)) / 2 : cx, spot.aisle ? Y(bay.at) : Y((m0 + m1) / 2), b.S, accessibleSymbol())
        else if (word && m1 - m0 > 5)
          bayMarks += place(cx, Y((m0 + m1) / 2), b.S, bayWord(word, Math.min(3, (m1 - m0) / (word.length * 0.72 + 0.7)), true))
      }
      else if (u.rider) {
        // A wide shared lane: a rider toward the reader in the left half, a
        // car the other way in the right, with a sharrow (if the lane has them) where there's room.
        const q = (c.x1 - c.x0) / 4
        const car = findSpot(cx + q, len, crossings, `${c.s.id}|veh`, true)
        const bike = findSpot(cx - q, 6.5, [], `${c.s.id}|rider`, false, true)
        if (car !== null)
          users += place(cx + q, Y(car), b.S, vehicleTop(u.variant, seedOf(c.s.id, 'car'), u.toward))
        if (bike !== null)
          users += place(cx - q, Y(bike), b.S, cyclistTop(seedOf(c.s.id, 'rider'), true, u.rider))
        const mark = markingOf(c.s) !== 'sharrow' ? null : findSpot(cx - q, 9.5, bike === null ? [] : [[bike - 3.25, bike + 3.25]], `${c.s.id}|arrow`)
        if (mark !== null)
          users += place(cx - q, Y(mark), b.S, sharrow(true))
        continue
      }
      else if (VEHICLE_WIDTH[u.variant] * b.S <= c.x1 - c.x0 + 2 * b.S) {
        // A car in a marked parking lane sits in the stall nearest the cut.
        const stall = Math.round((b.at - STALL_LENGTH / 2) / STALL_LENGTH) * STALL_LENGTH + STALL_LENGTH / 2
        const a = t === 'parking' && markingOf(c.s) === 'stalls'
          ? (parkingBarred(features, segments, idx(c), stall - len / 2, stall + len / 2) ? null : stall)
          : findSpot(cx, len, [...taken, ...crossings], `${c.s.id}|veh`, true)
        if (a !== null) {
          taken.push([a - len / 2, a + len / 2])
          users += place(cx, Y(a), b.S, vehicleTop(u.variant, seedOf(c.s.id, 'car'), u.toward))
        }
      }
      if (LANES.has(t) && c.s.marking !== 'none' && !isUnpaved(c.s)) {
        // A shared lane gets its sharrow; any other lane, a direction arrow.
        const shared = markingOf(c.s) === 'sharrow'
        const a = findSpot(cx, shared ? 10 : 7, taken, `${c.s.id}|arrow`)
        // A two-way shared lane: one sharrow each way, each in its own half
        // (left half toward the reader, as the left lanes run in this data).
        if (a !== null && shared && c.s.direction === 'both')
          users += place(c.x0 + (c.x1 - c.x0) / 4, Y(a), b.S, sharrow(true)) + place(c.x1 - (c.x1 - c.x0) / 4, Y(a), b.S, sharrow(false))
        // One arrow would make a two-way lane look one-way.
        else if (a !== null && (shared || c.s.direction !== 'both'))
          users += place(cx, Y(a), b.S, shared ? sharrow(u.toward) : laneArrow(6, u.toward))
      }
    }
    else if (u?.kind === 'mix') {
      for (const [k, m] of u.users.entries()) {
        const x = c.x0 + m.x * b.S
        const len = userLength(m.who)
        const a = findSpot(x, len, taken, `${c.s.id}|mix|${k}`, isVehicle(m.who))
        if (a === null)
          continue
        taken.push([a - len / 2, a + len / 2])
        users += place(x, Y(a), b.S, userTop(m.who, seedOf(c.s.id, 'mix', k), m.toward))
      }
    }
    else if (u?.kind === 'cyclist') {
      // One rider and one marking per direction: a two-way bike lane gets one
      // each way, each keeping right (toward the reader in the left half).
      const ride = (x: number, toward: boolean, variant: CyclistVariant, key: string, spots: [number, number][]) => {
        const a = findSpot(x, 6.5, spots, `${c.s.id}|${key}`, false, true)
        if (a !== null) {
          spots.push([a - 3.25, a + 3.25])
          users += place(x, Y(a), b.S, cyclistTop(seedOf(c.s.id, key), toward, variant))
        }
        // The lane's marking, if there's room: the bike lane symbol with its
        // arrow ahead of it, or a sharrow.
        const mark = markingOf(c.s)
        // Kept off a driveway's conflict marking.
        const drives = drivewaysBeside(features, segments, idx(c)).map(({ f }) => drivewaySpan(f))
        const g = mark === 'none' ? null : findSpot(x, mark === 'sharrow' ? 9.5 : 10.5, [...spots, ...drives], `${c.s.id}|${key === 'bike' ? 'symbol' : `${key}|symbol`}`)
        if (g !== null) {
          if (mark === 'sharrow')
            users += place(x, Y(g), b.S, sharrow(toward))
          else
            users += onBikePaint(surfaceOf(c.s) === 'green', place(x, Y(g + (toward ? -2.6 : 2.6)), b.S, bikeLaneSymbol(toward)) + place(x, Y(g + (toward ? 3.2 : -3.2)), b.S, laneArrow(4.2, toward)))
        }
      }
      if (c.s.direction === 'both') {
        const q = (c.x1 - c.x0) / 4
        ride(cx - q, true, u.variant, 'bike', taken)
        ride(cx + q, false, u.variant === 'cargo' ? 'commuter' : u.variant, 'bike2', [])
      }
      else {
        ride(cx, u.toward, u.variant, 'bike', taken)
      }
    }
  }

  // Vehicles and people first, so crowns pass over them; the slice stays drawn in Simplified view (it is already a plan diagram).
  const art = `<g class="art art--slice">${stamps.defs()}${users}${itemsMarkup}${bayMarks}</g>`
  return `<defs><clipPath id="${clip}"><rect x="0" y="${r2(b.y)}" width="${r2(b.w)}" height="${r2(b.h)}"/></clipPath></defs>${patternDefs(ids)}<g clip-path="url(#${clip})">${s}${art}</g>`
    + `<rect x="0.5" y="${r2(b.y)}" width="${r2(b.w - 1)}" height="${r2(b.h)}" style="fill:none;stroke:var(--pvx-cut-line);stroke-width:1"/>`
}
