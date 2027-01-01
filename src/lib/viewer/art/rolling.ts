// Sizes of trains, vessels and cabins, ft, shared by the side view
// (transit-side.ts) and the view from above (transit-top.ts), so the two
// drawings of one page agree.
import type { Stock } from '../cutaway/types'

/** Length and height of one car. */
export const CAR: Record<Stock, [number, number]> = { 'metro': [75, 12], 'intercity': [85, 14], 'high-speed': [85, 12.5], 'locomotive': [70, 15.5], 'boxcar': [55, 15.5], 'tank-car': [55, 15], 'container-car': [70, 14] }
/** Between two cars. */
export const GAP = 2.5
export const isFreight = (s: Stock | undefined): boolean => s === 'locomotive' || s === 'boxcar' || s === 'tank-car' || s === 'container-car'
/** A car's width. */
export const carWide = (s: Stock): number => s === 'high-speed' ? 11 : s === 'tank-car' ? 9 : 10
/** How deep each sinks, its usual length and width, and its height over the water. */
export const VESSEL = { 'ferry': { draft: 4, length: 70, beam: 22, high: 25 }, 'car-ferry': { draft: 11, length: 200, beam: 60, high: 52 }, 'barge': { draft: 8, length: 180, beam: 42, high: 22 } } as const
export const CABIN = { gondola: { w: 7, hang: 6, h: 7.5 }, tram: { w: 20, hang: 14, h: 10 } } as const
