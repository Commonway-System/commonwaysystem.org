import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteCorner, SiteRamp, SiteStreet } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'

// Curb Extension, ELM-CBE-02. Citation numbers are this page's own References.
//
// Sourced or decided:
//   depth 6 ft, 1 ft narrower than the 7 ft parking lane (page: 1 to 2 ft
//   narrower [3]); no parked cars within 20 ft of a crossing at 25 mph or less
//   (page "Clear corners", docs/decisions.md); shorter crossing and better
//   view, not more drivers stopping (page, evidence). The 20 ft side street is
//   loc-def-01's shared roadway.
// TYPICAL, not sourced: two 10 ft lanes (col-def-01) with 7 ft parking; 6 ft
//   sidewalk and planting strip; 10 ft corner radius; 5 ft taper; the 25 mph
//   speed chosen for the drawing; the whole typical version, including a car
//   parked 2 ft from the crosswalk (Washington State bans parking within 20 ft [4]).

const DEEP = 6
const CAR = 15

type Feature = NonNullable<SiteStreet['features']>[number]
const crosswalk = (id: string, at: number, clear = true): Feature =>
  ({ id, type: 'crosswalk', at, length: 10, marking: { style: 'bars', bar: 2, clear } })
// A parking lane drawn as plain asphalt, so only the cars placed below stand in
// it: a 'parking' strip would fill itself and keep its own distance.
const park = (id: string): Segment => ({ id, type: 'buffer', width: 7, surface: 'asphalt', marking: 'none' })
const lanes = (w: number): Segment[] => [
  { id: 'l1', type: 'travel-lane', width: w, direction: 'inbound' },
  { id: 'l2', type: 'travel-lane', width: w, direction: 'outbound' },
]
const strip: Segment = { id: 'fs', type: 'furnishing', width: 6 }
const walk: Segment = { id: 'sw', type: 'sidewalk', width: 6 }

/** Parked cars: `x` is each car's end nearest the low end of the drawing. */
const cars = (top: number[], bottom: number[], yTop: number, yBottom: number) => [
  ...top.map(x => ({ who: 'sedan' as const, at: [x + CAR / 2, yTop] as [number, number], turn: 90 })),
  ...bottom.map(x => ({ who: 'sedan' as const, at: [x + CAR / 2, yBottom] as [number, number], turn: 270 })),
]
const ramp = (id: string, x: number, y: number, up: SiteRamp['up']): SiteRamp =>
  ({ id, shape: 'straight', at: [x, y], up })

// ---- Corner: a 20 ft side street meets the parking street at the top.
// Curb lines: main street y 30 and 64, side street x 14 and 34.

const corner = (extended: boolean): SiteConfig => {
  const top = extended ? 30 + DEEP : 30
  const bottom = extended ? 64 - DEEP : 64
  const land = (id: string, at: number, side: SiteCorner['land'], length: number, label?: string, taper = 5): SiteCorner => ({
    id, at: [at, 30], land: side, radius: 10, walk: [6, 6], strip: [6, 6], paved: [24, 20], label,
    ...(extended ? { extension: { x: { depth: DEEP, length, taper } } } : {}),
  })
  return {
    kind: 'site',
    size: [112, 78],
    ground: 'paving',
    streets: [
      { id: 'main', along: 'x', at: 30, cast: 'none', segments: [park('pk-l'), ...lanes(10), park('pk-r'), strip, walk], features: [crosswalk('xw', 47, extended)] },
      { id: 'side', along: 'y', at: 14, to: 30, cast: 'none', segments: [{ id: 'ln', type: 'travel-lane', width: 20, direction: 'both' }], features: [crosswalk('xw-side', 17)] },
    ],
    corners: [
      land('nw', 14, 'up-left', 10, undefined, 4),
      land('ne', 34, 'up-right', 33, extended ? 'Curb extension' : undefined),
    ],
    areas: [
      // Paving through the planting strip, for the ramp's landing.
      { id: 'pad', type: 'walk', box: [43, 64, 8, 6] },
      ...(extended ? [{ id: 'ext-b', type: 'walk' as const, points: [[0, 64], [0, bottom], [67, bottom], [72, 64]] as [number, number][] }] : []),
    ],
    ramps: [
      ramp('a', 47, top, 'up'), ramp('b', 47, bottom, 'down'),
      ramp('c', 14, 17, 'left'), ramp('d', 34, 17, 'right'),
    ],
    figures: [
      ...(extended ? cars([72, 93], [72, 93], 33.5, 60.5) : cars([54, 75], [25, 54, 75], 33.5, 60.5)),
      { who: 'wheelchair', at: [41, top - 2.6] },
    ],
    spans: [
      { id: 'x', from: [55, top], to: [55, bottom], label: 'To cross', rank: 1 },
      { id: 'clear', from: [52, 60.5], to: [extended ? 72 : 54, 60.5], label: 'Clear of parked cars', rank: 1 },
    ],
  }
}

// ---- Midblock: the same street, curb lines y 14 and 48.

const midblock = (extended: boolean): SiteConfig => {
  const top = extended ? 14 + DEEP : 14
  const bottom = extended ? 48 - DEEP : 48
  return {
    kind: 'site',
    size: [110, 62],
    streets: [{
      id: 'main', along: 'x', at: 2, cast: 'none',
      segments: [{ ...walk, id: 'sw-t' }, { ...strip, id: 'fs-t' }, park('pk-l'), ...lanes(10), park('pk-r'), strip, walk],
      features: [crosswalk('xw', 55, extended)],
    }],
    areas: [
      { id: 'pad-t', type: 'walk', box: [51, 8, 8, 6] },
      { id: 'pad-b', type: 'walk', box: [51, 48, 8, 6] },
      ...(extended
      ? [
          { id: 'ext-t', type: 'walk', points: [[30, 14], [35, top], [75, top], [80, 14]], label: 'Curb extension', rank: 1 },
          { id: 'ext-b', type: 'walk', points: [[30, 48], [35, bottom], [75, bottom], [80, 48]] },
        ] as SiteArea[]
      : []),
    ],
    ramps: [ramp('a', 55, top, 'up'), ramp('b', 55, bottom, 'down')],
    figures: [
      ...(extended ? cars([15, 80], [15, 80], 17.5, 44.5) : cars([33, 62], [33, 62], 17.5, 44.5)),
      { who: 'wheelchair', at: [48, top - 2.6] },
    ],
    spans: [
      { id: 'x', from: [63, top], to: [63, bottom], label: 'To cross', rank: 1 },
      { id: 'clear', from: [60, 44.5], to: [extended ? 80 : 62, 44.5], label: 'Clear of parked cars', rank: 1 },
    ],
  }
}

// ---- Side view: cut across the street beside the curb ramps.

const sideExtended: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
    { id: 'fs', type: 'walk', width: 6, z: 0.5 },
    { id: 'ex', type: 'walk', width: DEEP, z: 0.5, label: 'Curb extension', shortLabel: 'Extension' },
    { id: 'g1', type: 'road', width: 1, z: 0 },
    { id: 'l1', type: 'road', width: 10, z: 0, label: 'Travel lane' },
    { id: 'l2', type: 'road', width: 10, z: 0, label: 'Travel lane' },
    { id: 'g2', type: 'road', width: 1, z: 0 },
    { id: 'e2', type: 'walk', width: DEEP, z: 0.5 },
  ],
  things: [{ id: 'car', type: 'car', x: 24, on: 'l1' }],
  people: [{ who: 'walker', x: 16.8, on: 'ex', facing: 'right' }],
  spans: [{ id: 'x', from: 18, to: 40, z: 7, label: 'To cross', rank: 1 }],
}

const sideTypical: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
    { id: 'fs', type: 'walk', width: 6, z: 0.5 },
    { id: 'p1', type: 'parking', width: 7, z: 0, label: 'Parking' },
    { id: 'l1', type: 'road', width: 10, z: 0, label: 'Travel lane' },
    { id: 'l2', type: 'road', width: 10, z: 0, label: 'Travel lane' },
    { id: 'p2', type: 'parking', width: 7, z: 0, label: 'Parking' },
  ],
  things: [
    { id: 'parked', type: 'car', x: 15.3, on: 'p1', label: 'Parked car' },
    { id: 'car', type: 'car', x: 24, on: 'l1' },
  ],
  people: [{ who: 'walker', x: 11, on: 'fs', facing: 'right' }],
  spans: [{ id: 'x', from: 12, to: 46, z: 7, label: 'To cross', rank: 1 }],
}

// ---- Entries

const entry = (id: 'baseline' | 'commonway', place: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry => ({
  id, when: { place }, config, cutaway, description, cite,
  ...(id === 'baseline' ? { label: 'Typical, no extension', shortLabel: 'Typical' } : {}),
})

const data: ViewerData = {
  id: 'ELM-CBE-02',
  views: [
    { id: 'street', label: 'On the street', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'place',
    label: 'Where',
    default: 'corner',
    options: [
      { id: 'corner', label: 'At a corner' },
      { id: 'midblock', label: 'Midblock' },
    ],
  }],
  configs: [
    entry('baseline', 'corner', corner(false), sideTypical,
      'A typical corner with no curb extension, where a side street meets a street with parking. Cars park as close as 2 ft from the crosswalk. Someone waiting at the curb stands behind a parked car, where drivers may not see them, and then walks 34 ft across parking and two 10 ft lanes. Washington State bans parking within 20 ft of a crosswalk. The 20 ft side street has no parking. The side view cuts across the street beside the curb ramps.', [1, 2, 4]),
    entry('commonway', 'corner', corner(true), sideExtended,
      'At a corner, the curb is pushed 6 ft out into the 7 ft parking lane. Someone waiting stands out where drivers can see them and be seen, and walks 22 ft instead of 34. No cars park within 20 ft of the crosswalk, the rule on a street at 25 mph or less. The 20 ft side street has no parking, so its curbs stay put. The side view cuts across the street beside the curb ramps. It does not make drivers stop.', [1, 3, 4]),
    entry('baseline', 'midblock', midblock(false), sideTypical,
      'A typical crosswalk between intersections with no curb extension. Cars park on both sides, as close as 2 ft from the crosswalk. Someone waiting at the curb stands behind a parked car, where drivers may not see them, and then walks 34 ft across parking and two 10 ft lanes. Washington State bans parking within 20 ft of a crosswalk. A curb ramp leads down to each end of the crosswalk, which is painted with wide white bars. The side view cuts across the street beside those ramps.', [1, 2, 4]),
    entry('commonway', 'midblock', midblock(true), sideExtended,
      'Between intersections, the curb on both sides is pushed 6 ft out into the 7 ft parking lane. Someone waiting stands out where drivers can see them and be seen, and walks 22 ft instead of 34. No cars park within 20 ft of the crosswalk, the rule on a street at 25 mph or less, and each extension covers that space. The side view cuts across the street beside the curb ramps. An extension does not make drivers stop.', [1, 3, 4]),
  ],
}

export default data
