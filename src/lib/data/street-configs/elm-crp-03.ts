import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig, SiteCorner, SiteFigure, SiteRamp, SiteStreet } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'
import { upDown } from '$lib/viewer/site/plan'

// Curb Ramp, ELM-CRP-03. Citation numbers are this page's own References.
// smallCorner() is also used by elm-crb-01.ts and elm-dws-10.ts.
//
// Sourced or decided:
//   one straight ramp for each crosswalk, lined up with it; a diagonal ramp
//   only when altering a corner where two can't be built [2, 4]; slope 1:12
//   at most, width 4 ft at least, landing and clear space 4 by 4 ft, sloped
//   sides 1:10 at most, warning strip at the bottom [4]; 10 ft corner radius
//   (docs/decisions.md, 2026-12-29); 4 ft planting strip minimum (same).
// TYPICAL, not sourced: the 6 in curb rise and so the 6 ft run; the 10 ft
//   lanes (col-def-01) and no parking; sidewalk, strip and crosswalk widths;
//   where the crosswalks sit; the whole "One diagonal ramp" drawing.

const IN = 1 / 12

// ---------------------------------------------------------------------------
// A corner where two streets meet, each two 10 ft lanes (col-def-01) wide.

const lanes: Segment[] = [
  { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound' },
  { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound' },
]
/** The drawing is 92 ft square; the curb lines sit at A and B on both axes. */
const A = 36
const B = 56
type Feature = NonNullable<SiteStreet['features']>[number]
type Corner = Omit<SiteCorner, 'at' | 'land' | 'id'>

/** A wheelchair user (or `who`) on the lower left ramp and someone walking on the upper right one, facing the street. */
function waiting(ramps: SiteRamp[], who: SiteFigure['who']): SiteFigure[] {
  const UP = { up: -90, down: 90, left: 180, right: 0 }
  const on = (corner: string, user: SiteFigure['who']): SiteFigure => {
    const r = ramps.find(q => q.id.startsWith(corner))!
    const a = ((UP[r.up] + (r.turn ?? 0)) * Math.PI) / 180
    const [x, y] = [Math.cos(a), Math.sin(a)]
    const d = r.shape === 'along' ? 2.5 : r.shape === 'both' ? 6 : 3.5
    return { who: user, at: [r.at[0] + x * d, r.at[1] + y * d], turn: (Math.atan2(x, -y) * 180) / Math.PI }
  }
  return [on('sw', who), on('ne', 'walker')]
}

/**
 * `cross` measures the upper crosswalk curb to curb at its middle. Where the corner curve is still under way there,
 * the curbs have moved apart, and the paint follows them.
 */
export function smallCorner(o: { corner: Corner, special?: Partial<Corner>, ramps: SiteRamp[], set: number, cross?: boolean, who?: SiteFigure['who'] }): SiteConfig {
  const wide = 10
  const mid = o.set + wide / 2
  const R = o.corner.radius
  /** How far the curb has moved back from its straight line `u` ft from where the curb lines meet. */
  const flare = (u: number) => u < R ? R - Math.sqrt(R ** 2 - (R - u) ** 2) : 0
  const e = Math.round(flare(mid) * 2) / 2
  // Where the curbs are straight the width is the same all along, so the line goes past the ramps, where a phone has room for it.
  const lineAt = A - mid - (e ? 0 : 4.5)
  // Paint past the far end of the curve is covered by the corner, so it can run as far as the widest point.
  const xw = (id: string, at: number, label?: string): Feature => ({ id, type: 'crosswalk', at, length: wide, inset: -flare(o.set), label })
  const corner = (id: string, at: [number, number], land: SiteCorner['land'], more: Partial<Corner> = {}): SiteCorner => ({ id, at, land, walk: [6, 6], strip: [6, 6], paved: [24, 24], ...o.corner, ...more })
  return {
    kind: 'site',
    size: [92, 92],
    ground: 'paving',
    streets: [
      { id: 'w', along: 'x', at: A, to: A, segments: lanes, features: [xw('xw-w', A - mid)], cast: 'none' },
      { id: 'e', along: 'x', at: A, from: B, segments: lanes, features: [xw('xw-e', B + mid)], cast: 'none' },
      { id: 'n', along: 'y', at: A, to: A, segments: upDown(lanes), features: [xw('xw-n', A - mid)], cast: 'none' },
      { id: 's', along: 'y', at: A, from: B, segments: upDown(lanes), features: [xw('xw-s', B + mid, 'Crosswalk')], cast: 'none' },
    ],
    corners: [
      corner('nw', [A, A], 'up-left'),
      corner('ne', [B, A], 'up-right'),
      corner('sw', [A, B], 'down-left'),
      corner('se', [B, B], 'down-right', o.special),
    ],
    ramps: o.ramps,
    figures: waiting(o.ramps, o.who ?? 'wheelchair'),
    spans: o.cross ? [{ id: 'cross', from: [A - e, lineAt], to: [B + e, lineAt], label: 'To cross', rank: 1 }] : undefined,
  }
}

/** Two ramps at every corner, in line with crosswalks whose middles are `mid` ft from the curb lines. */
export function pairedRamps(mid: number, more: Partial<SiteRamp> = {}): SiteRamp[] {
  const two = (key: string, x: number, y: number, sx: 1 | -1, sy: 1 | -1, label?: string): SiteRamp[] => [
    { id: `${key}-x`, shape: 'straight', at: [x + sx * mid, y], up: sy > 0 ? 'down' : 'up', label, ...more },
    { id: `${key}-y`, shape: 'straight', at: [x, y + sy * mid], up: sx > 0 ? 'right' : 'left', ...more },
  ]
  return [...two('nw', A, A, -1, -1), ...two('ne', B, A, 1, -1), ...two('sw', A, B, -1, 1), ...two('se', B, B, 1, 1, 'Curb ramp')]
}

/** One diagonal ramp a corner. The middle of a curve is (1 - 0.7071) x radius in from both curb lines. */
export function diagonalRamps(radius: number, more: Partial<SiteRamp> = {}): SiteRamp[] {
  const k = radius * (1 - Math.SQRT1_2)
  const one = (id: string, x: number, y: number, up: SiteRamp['up'], label?: string): SiteRamp => ({ id, shape: 'straight', at: [x, y], up, turn: 45, label, ...more })
  return [
    one('nw-d', A - k, A - k, 'left'), one('ne-d', B + k, A - k, 'up'),
    one('sw-d', A - k, B + k, 'down'), one('se-d', B + k, B + k, 'right', 'Diagonal ramp'),
  ]
}

/** 10 ft corners with two straight ramps each: also the warning strip's corner. `warning` 0 leaves the strips out. */
export const straightCorner = (more: Partial<SiteRamp> = {}, who?: SiteFigure['who']): SiteConfig =>
  smallCorner({ corner: { radius: 10 }, set: 11, ramps: pairedRamps(16, more), who })

const alongCorner = smallCorner({
  corner: { radius: 10, walk: [5, 5], strip: [0, 0], paved: [28, 28] },
  set: 13,
  ramps: pairedRamps(18, { shape: 'along', length: 6, landing: 5 }),
})
const bothCorner = smallCorner({
  corner: { radius: 10, strip: [4, 4] },
  set: 12,
  ramps: pairedRamps(17, { shape: 'both', length: 4, arm: 2, landing: 6 }),
})
const diagonalCorner = smallCorner({ corner: { radius: 10, cutBack: 5 }, set: 11, ramps: diagonalRamps(10) })

// ---------------------------------------------------------------------------
// Side views.

/** Cut down the middle of a ramp that runs straight out from the sidewalk. */
const rampCut = (label: string, open: string): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'ld', type: 'walk', width: 4, z: 6 * IN, label: 'Landing' },
    { id: 'rp', type: 'walk', width: 6, z: 6 * IN, zEnd: 0, warning: 'right', label },
    { id: 'rd', type: 'road', width: 8, z: 0, label: 'Street' },
  ],
  people: [{ who: 'wheelchair', x: 6.2, on: 'rp', facing: 'left' }],
  heights: [{ id: 'h', from: 0, to: 6 * IN, x: 10.6, label: 'Rise', rank: 1 }],
  spans: [{ id: 'clear', from: 10, to: 14, z: 1.6, label: open, rank: 1 }],
  slopes: [{ id: 's', on: 'rp', label: 'Slope', rank: 1 }],
})

/** Cut along the curb: the sidewalk itself goes down to the landing. */
const alongCut: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'a', type: 'walk', width: 4, z: 6 * IN, label: 'Sidewalk' },
    { id: 'r1', type: 'walk', width: 6, z: 6 * IN, zEnd: 0, label: 'Ramp' },
    { id: 'ld', type: 'walk', width: 4, z: 0, label: 'Landing', shortLabel: 'Flat' },
    { id: 'r2', type: 'walk', width: 6, z: 0, zEnd: 6 * IN, label: 'Ramp' },
    { id: 'b', type: 'walk', width: 4, z: 6 * IN, label: 'Sidewalk' },
  ],
  people: [{ who: 'wheelchair', x: 7, on: 'r1', facing: 'right' }],
  heights: [{ id: 'h', from: 0, to: 6 * IN, x: 12, label: 'Down', rank: 1 }],
  slopes: [{ id: 's', on: 'r2', label: 'Slope', rank: 1 }],
}

/** Cut across: a short slope through the planting strip up to a landing part way up. */
const bothCut: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'ld', type: 'walk', width: 6, z: 4 * IN, label: 'Landing' },
    { id: 'rp', type: 'walk', width: 4, z: 4 * IN, zEnd: 0, warning: 'right', label: 'Short ramp' },
    { id: 'rd', type: 'road', width: 8, z: 0, label: 'Street' },
  ],
  people: [{ who: 'wheelchair', x: 4, on: 'ld', facing: 'left' }],
  heights: [{ id: 'h', from: 0, to: 4 * IN, x: 10.6, label: 'Rise', rank: 1 }],
  spans: [{ id: 'clear', from: 10, to: 14, z: 1.6, label: 'Clear space', rank: 1 }],
  slopes: [{ id: 's', on: 'rp', label: 'Slope', rank: 1 }],
}

const commonway = (shape: string, config: SiteConfig, cutaway: CutawayConfig, description: string): ConfigEntry =>
  ({ id: 'commonway', when: { shape }, config, cutaway, description, cite: [4, 6] })

const data: ViewerData = {
  id: 'ELM-CRP-03',
  views: [
    { id: 'close', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'shape',
    label: 'Ramp shape',
    default: 'straight',
    options: [
      { id: 'straight', label: 'Straight out' },
      { id: 'along', label: 'Along the curb' },
      { id: 'both', label: 'A bit of both' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'One diagonal ramp',
      shortLabel: 'Diagonal',
      description: 'A typical older US corner where two streets meet, with one ramp on the curve of each corner. The ramp points toward the middle of the intersection, not along either crosswalk. A person using a wheelchair can end up in the roadway outside the crosswalk, and a blind person can be aimed into the middle of the intersection. The up close view cuts down the ramp: a 4 ft landing, then a 6 ft slope to the street. Federal guidance allows one diagonal ramp only when altering a corner where two can\'t be built, though the 2010 ADA Standards still allow them. The sizes drawn are typical.',
      cite: [2, 3, 4, 5],
      config: diagonalCorner,
      cutaway: rampCut('Ramp', 'Open road'),
    },
    commonway('straight', straightCorner(), rampCut('Ramp', 'Clear space'), 'Each corner has two ramps, one for each crosswalk, running straight out from the sidewalk. The up close view cuts down one ramp. A level landing at least 4 ft square sits at the top. The ramp drops 6 in over 6 ft, a slope of 8.3%, the steepest normally allowed. A warning strip 2 ft deep covers the bottom. Past it, a clear space at least 4 ft square stays inside the crosswalk. The ramp is at least 4 ft wide, and its sloped sides are no steeper than 1 in 10. The corner radius is 10 ft. The 6 in curb height is typical.'),
    commonway('along', alongCorner, alongCut, 'A ramp along the curb, for a narrow sidewalk. Each corner still has two, one for each crosswalk. The sidewalk itself slopes down 6 in over 6 ft from both sides, a slope of 8.3%, to a level landing at street level. The up close view cuts along the curb, through both slopes and the landing. The landing is at least 4 ft square. A warning strip 2 ft deep runs along its street edge. Water and dirt can collect on the landing, so a drain goes nearby. The sidewalk here is 5 ft wide, with no planting strip. The corner radius is 10 ft. The sidewalk width and curb height are typical.'),
    commonway('both', bothCorner, bothCut, 'A mix of both shapes, for a sidewalk with a planting strip beside the curb. Each corner has two, one for each crosswalk. A short ramp rises 4 in over 4 ft from the street, across the planting strip, to a level landing in the sidewalk. The sidewalk then slopes up the last 2 in on each side over 2 ft. Every slope is 8.3%, the steepest normally allowed. The up close view cuts from the landing down to the street. A warning strip 2 ft deep covers the bottom of the short ramp, with a clear space at least 4 ft square past it. The corner radius is 10 ft. The curb height and widths are typical.'),
  ],
}

export default data
