import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import type { P, SiteArea, SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import { back, type Box, on, outline, plain, roadOnly } from './_curb-street'

// Electric Vehicle Charging, FAC-EVC-20. Citation numbers are this page's References.
// Sourced or decided:
//   accessible charging spaces 11 by 20 ft with a 5 ft aisle, a 30 by 48 in clear
//   space at the charger, controls no higher than 48 in, two per station, on an
//   accessible route; chargers level with the car, or, where one must stand on a
//   curb, no more than 10 in back from the curb face [3]; on the street, a slower
//   charger on a curb extension, never in the clear walking width and never where
//   a bike lane runs between curb and parked cars (the page); 9 ft spaces and a
//   24 ft aisle as on Surface Parking Lot (fac-spl-04).
// San Francisco's 24 in is not drawn: the page says an accessible on-street space
//   follows the 10 in instead.
// TYPICAL, not sourced: the street (_curb-street.ts) with a 16 ft sidewalk, wide
//   enough to take the 11 ft space and its aisle and leave 8 ft to walk, the
//   extension's size, a 5.5 ft post, the 6 ft ramps for a 6 in curb (8.3%), the
//   lot's strip and walkway, how many spaces, and the "Cord" version.

const IN = 1 / 12
const WIDE = 80
const homes = (y: number): SiteArea => ({ id: 'shop', type: 'building', box: [0, y, WIDE, 6], label: 'Homes', rank: 3, doors: [{ at: [58, y] }] })
/** A cable drawn as thin straight runs; `dark` puts a dark edge round it, to show on a pale sidewalk in every style. */
const cable = (pts: P[], label = '', dark = false): SiteArea[] => {
  const runs = (wide: number): Box[] => pts.slice(1).map((b, i) => {
    const a = pts[i]
    return [Math.min(a[0], b[0]) - wide, Math.min(a[1], b[1]) - wide, Math.abs(a[0] - b[0]) + 2 * wide, Math.abs(a[1] - b[1]) + 2 * wide]
  })
  return [
    ...(dark ? runs(0.25).map((box, i): SiteArea => ({ id: `edge-${i}`, type: 'walk', surface: 'asphalt', box })) : []),
    ...runs(dark ? 0.1 : 0.15).map((box, i): SiteArea => ({ id: `cable-${i}`, type: 'marked', solid: true, box, ...(i === 0 && label ? { label, rank: 1 as const } : {}) })),
  ]
}
const passing = [back('sedan', 22, 13), on('walker', 56, 4)]

// On the street. Down the drawing: curb lane 28 to 36; the accessible space 28 to 39 and its aisle 39 to 44 are cut into
// the 16 ft sidewalk, which leaves 44 to 52. The curb face at the space's head is x 38; a charger's own face is 10 in back.
const FACE = 38
const street: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [WIDE, 58],
  ground: 'paving',
  streets: roadOnly(),
  areas: [
    homes(52),
    { id: 'sw', type: 'walk', points: [[0, 36], [18, 36], [18, 44], [FACE, 44], [FACE, 36], [WIDE, 36], [WIDE, 52], [0, 52]] as P[] },
    { id: 'ext', type: 'walk', points: [[FACE, 29], [46, 29], [46, 36.2], [FACE, 36.2]] as P[], label: 'Curb extension', rank: 3 },
    ...outline('s1', [18, 28, 20, 11]),
    { id: 'aisle', type: 'marked', box: [18.2, 39.2, 19.6, 4.6] },
    ...outline('s2', [46, 28, 20, 8]),
    ...cable([[FACE + 0.8, 37], [34.5, 37], [34.5, 34.8]]),
  ],
  ramps: [{ id: 'rp', shape: 'straight', at: [18, 41.5], up: 'left', width: 5, sides: 'curb', label: 'Curb ramp' }],
  things: [{ id: 'ch', type: 'ev-charger', at: [FACE + 10 * IN + 0.6, 37.8], facing: 'left', label: 'Charger, by the curb', rank: 1, moved: 'now at the curb by the car' }, { id: 'ch2', type: 'ev-charger', at: [44.6, 32], facing: 'right' }],
  figures: [...passing, on('sedan', 28.5, 32), on('suv', 55, 32), on('wheelchair', 35.3, 41.5), back('stroller', 66, 46.5), back('cane', 28, 48)],
  spans: [
    { id: 'aw', from: [22, 28], to: [22, 39], label: 'Space', rank: 1 },
    { id: 'ai', from: [22, 39], to: [22, 44], label: 'Aisle', rank: 1 },
    { id: 'walk', from: [50, 44], to: [50, 52], label: 'Walking space', rank: 1 },
  ],
}

// Down the lot: building 0 to 6, walkway to 18, charger strip to 22, spaces to 42, aisle to 66, planting to 72.
const SPACE = 22
const lot: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [WIDE, 72],
  ground: 'grass',
  areas: [
    { id: 'pave', type: 'paving', box: [0, 18, WIDE, 48] },
    { id: 'shop', type: 'building', box: [0, 0, WIDE, 6], label: 'Homes', rank: 3, doors: [{ at: [44, 6] }] },
    { id: 'sw', type: 'walk', box: [0, 6, WIDE, 12] },
    ...cable([[14.8, 20.6], [14.8, 24.5]], 'Cable'),
  ],
  rows: [
    { id: 'acc', type: 'accessible', at: [6, SPACE], count: 2, pitch: 11, depth: 20, aisle: 5, facing: 'up', full: [0], label: 'Accessible charging spaces', rank: 1 },
    { id: 'std', type: 'parking', at: [42, SPACE], count: 4, depth: 20, facing: 'up', full: [0, 2], label: 'Other charging spaces', rank: 2 },
  ],
  ramps: [0, 1].map(i => ({ id: `rp-${i}`, shape: 'straight' as const, at: [19.5 + 16 * i, 18] as P, up: 'up' as const, width: 4 })),
  things: [{ id: 'ch', type: 'ev-charger', at: [[14.8, 20], [30.8, 20], [51, 20], [69, 20]], facing: 'down', label: 'Charger', rank: 1, moved: 'now at the head of the space' }],
  figures: [{ who: 'wheelchair', at: [19.5, 31], turn: 180 }, back('walker', 62, 10), on('stroller', 28, 9), back('sedan', 60, 54)],
  routes: [{ id: 'way', by: 'walk', line: [[19.5, 26.5], [19.5, 9.5], [44, 9.5], [44, 6.4]], label: 'Car to the door' }],
  spans: [
    { id: 'aw', from: [22, 44], to: [33, 44], label: 'Space', rank: 1 },
    { id: 'ai', from: [33, 44], to: [38, 44], label: 'Aisle', rank: 1 },
    { id: 'al', from: [40, 22], to: [40, 42], label: 'Length' },
  ],
}

const cord: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [WIDE, 54],
  streets: plain(),
  areas: [homes(48), ...cable([[47, 45], [33.5, 45], [33.5, 33.5], [32, 33.5]], 'Cord in the way', true)],
  things: [{ id: 'ch', type: 'ev-charger', at: [48, 45], facing: 'left', label: 'Charger', rank: 1 }],
  figures: [...passing, on('sedan', 24.5, 32), on('suv', 46, 32), on('sedan', 66, 32), back('wheelchair', 62, 41.5), on('cane', 24, 41.5)],
}

// Side view on the street: cut along the curb, so the cars are seen from the side.
const sideStreet: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 's1', type: 'parking', width: 20, z: 0, label: 'Accessible charging space', shortLabel: 'Space' },
    { id: 'ext', type: 'walk', width: 8, z: 0.5, label: 'Curb extension', shortLabel: 'Curb' },
    { id: 's2', type: 'parking', width: 20, z: 0, label: 'Other charging space', shortLabel: 'Space' },
  ],
  things: [
    { id: 'c1', type: 'car', side: true, x: 7.7, on: 's1' },
    { id: 'ch', type: 'ev-charger', x: 20 + 10 * IN + 0.65, on: 'ext', facing: 'left', label: 'Charger' },
    { id: 'c2', type: 'car', side: true, x: 38, on: 's2' },
  ],
  people: [{ who: 'wheelchair', x: 16.8, on: 's1', facing: 'right' }],
  detail: { x: 20.4, z: 0.7, radius: 1.3, label: 'Charger at the curb', spans: [{ from: 20, to: 20 + 10 * IN, z: 1.2, label: 'From the curb face, at most' }] },
}
const sideLot: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'sp', type: 'parking', width: 20, z: 0, label: 'Accessible charging space', shortLabel: 'Space' },
    { id: 'st', type: 'parking', width: 4, z: 0, label: 'Level strip', shortLabel: 'Strip' },
    { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Walkway' },
  ],
  things: [
    { id: 'c1', type: 'car', side: true, x: 10.5, on: 'sp' },
    { id: 'ch', type: 'ev-charger', x: 22.4, on: 'st', facing: 'left', label: 'Charger' },
  ],
  people: [{ who: 'wheelchair', x: 31, on: 'sw', facing: 'right' }],
  heights: [{ id: 'ctl', x: 25.2, from: 0, to: 4, label: 'Controls, at most', rank: 1, inches: true }],
}
const sideCord: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Sidewalk' },
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' },
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' },
  ],
  things: [
    { id: 'ch', type: 'ev-charger', x: 3, on: 'sw', label: 'Charger' },
    { id: 'c1', type: 'car', x: 16, on: 'pk' },
  ],
  cables: [{ id: 'cord', kind: 'wire', line: [[4, 0.75], [12, 0.65], [13.2, 2.4]], sag: 0, label: 'Cord' }],
  people: [{ who: 'cane', x: 8, on: 'sw' }],
}

const commonway = (place: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { place }, config, cutaway, description, cite })

const data: ViewerData = {
  id: 'FAC-EVC-20',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'place',
    label: 'Where the charger goes',
    default: 'lot',
    options: [
      { id: 'lot', label: 'Off the street', advice: 'preferred', note: 'Lots and garages come first, where cars already sit for hours.' },
      { id: 'street', label: 'On the street', note: 'Slower chargers only, and not where a bike lane runs between the curb and parked cars.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Cord across the sidewalk',
      shortLabel: 'Cord in the way',
      description: 'A careless layout, shown as an example of what goes wrong. The charger stands on the sidewalk near the homes, and the car is parked at the curb. The cord between them lies across the whole walking path. A person with a white cane can catch a foot or the cane on it, and a person using a wheelchair has to bump over it or turn back. US Access Board advice is that cables must not block an accessible route, whether plugged in or stored. The Commonway System also advises against running home charging cords across sidewalks. The street drawn here, with its 12 ft sidewalk, is typical.',
      cite: [3],
      config: cord,
      cutaway: sideCord,
    },
    commonway('lot', lot, sideLot, 'Chargers in a parking lot, the first choice, because cars already sit there for hours. Each charger stands at the head of a space, between the car and the walkway, so no cable reaches the walking path. Two spaces are accessible. Each is 11 ft wide and 20 ft long, with an access aisle 5 ft wide beside it. Their chargers are level with the cars, not up behind a curb, with a clear space of at least 30 by 48 in beside them. The controls are no higher than 48 in. A ramp at the end of each aisle leads to the walkway and the homes. These sizes are US Access Board recommendations, not yet a rule. The rest of the lot is typical.', [3]),
    commonway('street', street, sideStreet, 'Slower chargers on the street, on a curb extension between two parking spaces. One space is accessible: 11 ft wide and 20 ft long, with an access aisle 5 ft wide beside it, level with the car. Its charger stands on the curb, no more than 10 in back from the curb face, so a person in the aisle can reach it. The controls are no higher than 48 in. These are US Access Board recommendations, not yet a rule. A ramp at the other end of the aisle leads to the sidewalk. The cable stays beside the car, and 8 ft of sidewalk stays clear. No bike lane runs between the curb and the cars. Where one does, on-street charging is ruled out. The 16 ft sidewalk and the extension\'s size are typical.', [3]),
  ],
}

export default data
