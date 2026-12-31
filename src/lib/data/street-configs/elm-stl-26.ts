import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Street Light, ELM-STL-26. Citation numbers are this page's own References.
//
// Sourced or decided:
//   a light before the crosswalk on each side drivers come from, at least
//   10 ft ahead of it and never over it; about 20 lux on the person, measured
//   5 ft above the road [5] [6]; LED limits (shielded, 3000 K at most) are
//   Commonway's own; the crosswalk is raised by default on a two-lane street at
//   30 mph or less with under 9,000 vehicles a day (docs/decisions.md).
// Drawn: the lights 12 ft ahead. The cones and pools of light are pictures of
//   where light falls, not a measured lighting plan.
// TYPICAL, not sourced: the 25 ft pole, two 10 ft lanes, 6 ft sidewalk and
//   planting strip, the 6 in raised height and 6 ft car ramps, and the whole
//   typical version (a flat crosswalk with one light over it).

const START = 34
const WIDE = 10
const AHEAD = 12
const POLE = 25

const side = (now: boolean): CutawayConfig => ({
  kind: 'cutaway',
  // The car ramps are pieces of their own, so the crosswalk's width is written as 10 ft.
  ground: now
    ? [
        { id: 'a', type: 'road', width: START - 6, z: 0 },
        { id: 'up', type: 'road', width: 6, z: 0, zEnd: 0.5 },
        { id: 'raised', type: 'road', width: WIDE, z: 0.5, label: 'Raised crosswalk', shortLabel: 'Raised' },
        { id: 'down', type: 'road', width: 6, z: 0.5, zEnd: 0 },
        { id: 'b', type: 'road', width: 56 - START - WIDE - 6, z: 0 },
      ]
    : [
        { id: 'a', type: 'road', width: START, z: 0 },
        { id: 'flat', type: 'road', width: WIDE, z: 0, label: 'Crosswalk' },
        { id: 'b', type: 'road', width: 56 - START - WIDE, z: 0 },
      ],
  things: [
    { id: 'car', type: 'car', side: true, x: 9.5, on: 'a' },
    now
      ? { id: 'light', type: 'street-light', x: START - AHEAD, on: 'a', size: POLE, arm: 0, cone: [8, AHEAD + WIDE], label: 'Light before the crosswalk' }
      : { id: 'over', type: 'street-light', x: START - 1, on: 'a', size: POLE, arm: 6, facing: 'right', cone: [8, 8], label: 'Light over the crosswalk' },
  ],
  people: [{ who: 'walker', x: START + WIDE / 2, on: now ? 'raised' : 'flat', facing: 'left' }],
  heights: now ? [{ id: 'aim', x: START + WIDE / 2 + 3, from: 0.5, to: 5.5, label: 'Light measured at', rank: 1 }] : [],
  spans: now
    ? [{ id: 'ahead', from: START - AHEAD, to: START, z: 9, label: 'Set back', rank: 1 }]
    : [],
  top: 28,
})

const street = (now: boolean): SiteConfig => ({
  kind: 'site',
  size: [90, 60],
  streets: [{
    id: 'st', along: 'x', at: 8, cast: 'none',
    segments: [
      { id: 'sw-l', type: 'sidewalk', width: 6 },
      { id: 'fs-l', type: 'furnishing', width: 6 },
      { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
      { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
      { id: 'fs-r', type: 'furnishing', width: 6 },
      { id: 'sw-r', type: 'sidewalk', width: 6 },
    ],
    features: [now
      ? { id: 'xw', type: 'raised-crosswalk', at: 45, length: WIDE, marking: { style: 'bars', bar: 2, clear: true }, warningDepth: 3, label: 'Raised crosswalk' }
      : { id: 'xw', type: 'crosswalk', at: 45, length: WIDE, marking: { style: 'bars', bar: 2, clear: true }, label: 'Crosswalk' }],
  }],
  ramps: now ? [] : [
    { id: 'a', shape: 'straight', at: [45, 20], up: 'up', width: 5, sides: 'curb', landing: 5 },
    { id: 'b', shape: 'straight', at: [45, 40], up: 'down', width: 5, sides: 'curb', landing: 5 },
  ],
  // Drivers in the top lane come from the high end of x, the others from the low end.
  things: now
    ? [
        { id: 'light', type: 'street-light', at: [50 + AHEAD, 18], facing: 'down', pool: 40, label: 'Light before the crosswalk', rank: 1 },
        { id: 'light2', type: 'street-light', at: [40 - AHEAD, 42], facing: 'up', pool: 40 },
      ]
    : [{ id: 'over', type: 'street-light', at: [45, 42], facing: 'up', pool: 20, label: 'Light over the crosswalk', rank: 1 }],
  figures: [
    { who: 'wheelchair', at: [47, 30] },
    { who: 'sedan', at: [13, 35], turn: 270 },
    { who: 'sedan', at: [78, 25], turn: 90 },
  ],
  spans: now
    ? [
        { id: 'ahead', from: [50, 15], to: [50 + AHEAD, 15], label: 'Set back', rank: 1 },
        { id: 'ahead2', from: [40 - AHEAD, 45], to: [40, 45], rank: 2 },
      ]
    : [],
})

const data: ViewerData = {
  id: 'ELM-STL-26',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, light overhead',
      shortLabel: 'Typical',
      description: 'A typical version: one tall street light hangs directly over a flat crosswalk, on a street with one 10 ft lane each way. The side view cuts along the street, with a car coming toward a person who is crossing. A lamp straight overhead lights the pavement more than the person. The side of the person that the driver sees stays dim. The street view shows the same light from above, with a curb ramp at each end. The patch of light is a picture of where light falls, not a measured lighting plan. The pole height is typical, not a rule.',
      cite: [5],
      cutaway: side(false),
      config: street(false),
    },
    {
      id: 'commonway',
      description: 'A light stands before the crosswalk on each side drivers come from, 12 ft ahead of it here and at least 10 ft. It lights the side of the person that drivers see, and never hangs over the crossing. The aim is about 20 lux on the person, measured 5 ft above the road. LED lamps are shielded and 3000 K at most, the Commonway System\'s own limits. The crosswalk is raised 6 in, for a street at 30 mph or less with under 9,000 vehicles a day. The side view shows one of the two lights. The light shapes are pictures of where light falls, not a measured lighting plan.',
      cite: [5, 6],
      cutaway: side(true),
      config: street(true),
    },
  ],
}

export default data
