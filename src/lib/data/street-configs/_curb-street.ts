import type { GroundPiece } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteFigure, SiteStreet } from '$lib/viewer/site/types'
import type { Segment } from '$lib/viewer/types'

// The street under the five curb pages (FAC-LDZ-16, FAC-NDH-17, FAC-PDZ-18,
// FAC-SVP-19, FAC-EVC-20), the same one fac-bpc-08, fac-bss-09 and fac-plz-07
// stand on, so the curb is one street throughout.
// Decided (docs/decisions.md): a one-way bike lane 7 ft wide next to the
//   sidewalk, behind a continuous curb (elm-pbl-37's curb version).
// TYPICAL, not sourced: 12 ft sidewalk, 10 ft lanes, 8 ft curb lane, 8 ft far
//   sidewalk, the 3 ft divider; and on the typical painted-lane street, 12 ft
//   lanes and a 6 ft lane between the travel lane and parked cars.

export type Box = [number, number, number, number]

const far: Segment = { id: 'sw-l', type: 'sidewalk', width: 8 }
const lanes = (width: number): Segment[] => [
  { id: 'ln-l', type: 'travel-lane', width, direction: 'inbound', marking: 'none' },
  { id: 'ln-r', type: 'travel-lane', width, direction: 'outbound', marking: 'none' },
]
const curbLane: Segment = { id: 'pk', type: 'parking', width: 8, marking: 'none' }
const near = (width: number): Segment => ({ id: 'sw-r', type: 'sidewalk', width })
const bikes = (width: number, label: string): Segment => ({ id: 'bk', type: 'bike-lane', width, direction: 'outbound', label })

/** Down the drawing: far sidewalk 0 to 8, lanes to 28, curb lane to 36. */
export const CURB = 36
const road = [far, ...lanes(10), curbLane]

type Features = SiteStreet['features']
/** With a 12 ft sidewalk, 36 to 48. */
export const plain = (features?: Features, sidewalk = 12): SiteStreet[] =>
  [{ id: 'st', along: 'x', at: 0, cast: 'none', segments: [...road, near(sidewalk)], features }]
/** The road alone, for a sidewalk with a notch in it. */
export const roadOnly = (): SiteStreet[] => [{ id: 'st', along: 'x', at: 0, cast: 'none', segments: road }]
/**
 * With a protected bike lane: curb lane to 36, a divider `gap` ft wide (see dividers), a 7 ft bike lane, a 12 ft
 * sidewalk. The bike lane and sidewalk are a street of their own, so a crossing can pave the bike lane alone.
 */
export const withBikes = (gap: number, road1?: Features, road2?: Features): SiteStreet[] => [
  { id: 'st', along: 'x', at: 0, cast: 'none', segments: road, features: road1 },
  { id: 'bike', along: 'x', at: CURB + gap, cast: 'none', segments: [bikes(7, 'Protected bike lane'), near(12)], features: road2 },
]
/** The divider's raised pieces, from x to x. */
export const dividers = (gap: number, runs: [number, number][], label?: string): SiteArea[] =>
  runs.map(([a, b], i) => ({ id: `div-${i}`, type: 'walk', box: [a, CURB, b - a, gap] as Box, surface: 'concrete', ...(label && i === runs.length - 1 ? { label, rank: 3 } : {}) }))
/** TYPICAL: a painted bike lane between the travel lane (to 32) and parked cars (38 to 46). */
export const painted = (sidewalk: number, features?: Features): SiteStreet[] =>
  [{ id: 'st', along: 'x', at: 0, cast: 'none', segments: [far, ...lanes(12), bikes(6, 'Painted bike lane'), curbLane, near(sidewalk)], features }]

/** A painted outline without stripes, so what stands in it stays clear. Its name sits on the line along the sidewalk side. */
export const outline = (id: string, [x, y, w, h]: Box, label?: string): SiteArea[] => ([
  [x, y + h - 0.4, w, 0.4], [x, y, w, 0.4], [x, y, 0.4, h], [x + w - 0.4, y, 0.4, h],
] as Box[]).map((box, i) => ({ id: i ? `${id}-${i}` : id, type: 'marked', solid: true, box, ...(i || !label ? {} : { label, rank: 1 as const }) }))

/** Turned the way traffic beside the curb runs, or against it. */
export const on = (who: SiteFigure['who'], x: number, y: number): SiteFigure => ({ who, at: [x, y], turn: -90 })
export const back = (who: SiteFigure['who'], x: number, y: number): SiteFigure => ({ who, at: [x, y], turn: 90 })

export const laneCut: GroundPiece = { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' }
