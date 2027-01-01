import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteRow } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import { back, laneCut, on, outline, plain } from './_curb-street'

// Shared Vehicle Parking, FAC-SVP-19. Citation numbers are this page's References.
// Sourced or decided:
//   marked areas in the planting and furniture strip or a former car space,
//   never in the walking space or a clear corner (20 ft at 25 mph or less, 30 at
//   26 to 35); an edge a cane can find, 60 mm (2.4 in) high [4]; in the street,
//   the protection of a bike corral: wheel stops at both ends, reflective posts,
//   2 ft clear of traffic (docs/decisions.md); a raised crosswalk by default.
// TYPICAL, not sourced: the street (_curb-street.ts), 20 ft spaces, how many
//   vehicles are parked, the angle on the sidewalk, the 6 in wide edge, and the
//   whole "Left anywhere" version.
// There is no scooter seen from the side, so the side view shows a bike and the
// descriptions say so. Bikes without a rack are 'two-tier'
// places made too narrow for their trays to show.

const WIDE = 90
const loose = (id: string, x: number, y: number, count: number, facing: SiteRow['facing'], more: Partial<SiteRow> = {}): SiteRow =>
  ({ id, type: 'two-tier', at: [x, y], count, pitch: 0.4, aisle: 1.8, depth: 5.8, facing, full: 1, ...more })
const scooters = (id: string, x: number, y: number, count: number, facing: SiteRow['facing']): SiteRow => ({ id, type: 'scooter', at: [x, y], count, facing, full: 1 })
const crosswalk = { id: 'xw', type: 'raised-crosswalk' as const, at: 5, length: 10, label: 'Crosswalk', warningDepth: 2 }
const shops: SiteArea = { id: 'shop', type: 'building', box: [0, 48, WIDE, 6], label: 'Homes and shops', rank: 3, doors: [{ at: [60, 48] }] }
const corner: SiteArea = { id: 'corner', type: 'marked', box: [10.4, 28.3, 19.2, 7.4], label: 'Clear corner' }
const share = outline('car', [52, 28, 20, 8], 'Car-share space')
const traffic = [back('sedan', 30, 13), on('sedan', 62, 32), on('sedan', 82, 32), on('walker', 66, 4)]

const street: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [WIDE, 54],
  streets: plain([crosswalk]),
  areas: [shops, corner, ...outline('bay', [30, 28, 20, 8]), { id: 'pad', type: 'marked', box: [31.4, 29.6, 17.2, 6], surface: 'concrete', label: 'Marked bay', rank: 1 }, ...share],
  rows: [{ id: 'bikes', type: 'rack', at: [32, 30], count: 2, pitch: 4, facing: 'down', full: 1 }, scooters('sc', 40.3, 31, 4, 'down')],
  things: [
    { id: 'ws', type: 'wheel-stop', at: [[30.8, 32], [49.2, 32]], facing: 'right', size: 5, label: 'Wheel stops' },
    { id: 'fp', type: 'flex-post', at: [[31, 28.8], [36.9, 28.8], [43, 28.8], [49, 28.8]], label: 'Reflective posts' },
  ],
  figures: [...traffic, back('cane', 84, 41), { who: 'walker', at: [40, 39], turn: 180 }, on('stroller', 74, 44)],
  spans: [
    { id: 'clear', from: [10, 26], to: [30, 26], rank: 1 },
    { id: 'walk', from: [53, 36], to: [53, 48], rank: 1 },
  ],
}

const strip: SiteConfig = {
  ...street,
  areas: [
    shops, { ...corner, label: undefined }, ...share,
    { id: 'pad', type: 'marked', box: [30, 36.4, 20, 5], label: 'Marked bay', rank: 1 },
    { id: 'edge', type: 'walk', box: [30, 41.5, 20, 0.5], surface: 'brick-red', label: 'Raised edge', rank: 1 },
  ],
  rows: [{ id: 'bikes', type: 'rack', at: [31, 36.6], count: 2, pitch: 4.5, angle: 50, facing: 'up', full: 1 }, scooters('sc', 41.4, 36.9, 4, 'up')],
  things: [{ id: 'tr', type: 'tree', at: [[20, 39.6], [80, 39.6]], size: 7 }],
  figures: [...traffic, on('sedan', 40, 32), back('cane', 47, 45), on('stroller', 74, 45)],
  spans: [{ ...street.spans![0], label: 'Clear corner' }, { id: 'walk', from: [53, 42], to: [53, 48], rank: 1 }],
}

const anywhere: SiteConfig = {
  ...street,
  streets: plain([{ id: 'xw', type: 'crosswalk', at: 5, length: 10, label: 'Crosswalk' }]),
  areas: [shops],
  rows: [
    loose('bikes', 30, 39.2, 3, 'down', { label: 'Left across the sidewalk', rank: 1 }),
    scooters('b2', 14, 37, 1, 'right'),
    loose('b3', 46, 44.4, 1, 'left'),
    scooters('b4', 69, 38, 2, 'up'),
    loose('b5', 2.5, 36.4, 1, 'down', { label: 'In the way at the crosswalk', rank: 1 }),
  ],
  things: [],
  figures: [...traffic, on('sedan', 40, 32), back('cane', 41, 42), on('stroller', 64, 41)],
  spans: [],
}

const walkway = (width: number): GroundPiece => ({ id: 'sw', type: 'walk', width, z: 0.5, label: 'Sidewalk' })
const sideStreet: CutawayConfig = {
  kind: 'cutaway',
  ground: [walkway(12), { id: 'bay', type: 'parking', width: 8, z: 0, label: 'Marked bay' }, laneCut],
  things: [
    { id: 'bike', type: 'bike-rack', x: 15, on: 'bay', label: 'Shared bike' },
    { id: 'fp', type: 'flex-post', x: 19.2, on: 'bay', label: 'Reflective post' },
    { id: 'car', type: 'car', x: 25, on: 'ln' },
  ],
  people: [{ who: 'cane', x: 5, on: 'sw' }],
  spans: [{ id: 'gap', from: 18, to: 20, z: 5.2, label: 'Clear of traffic', rank: 1 }],
}
const EDGE = 0.2
const sideStrip: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Walking space', shortLabel: 'Walk' },
    { id: 'ed', type: 'walk', width: 0.5, z: 0.5 + EDGE, surface: 'brick-red' },
    { id: 'bay', type: 'walk', width: 5.5, z: 0.5, label: 'Marked bay', shortLabel: 'Bay' },
    { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' },
    laneCut,
  ],
  things: [
    { id: 'bike', type: 'bike-rack', x: 9.4, on: 'bay', label: 'Shared bike' },
    { id: 'pkd', type: 'car', x: 16.2, on: 'pk' },
    { id: 'car', type: 'car', x: 25, on: 'ln' },
  ],
  people: [{ who: 'cane', x: 2.8, on: 'sw' }],
  detail: { x: 6.25, z: 0.6, radius: 1, label: 'Edge a cane can find', heights: [{ from: 0.5, to: 0.5 + EDGE, x: 5.7, label: 'Edge' }] },
}
// A cargo bike, the one side-on bike that is drawn without a rack.
const sideAnywhere: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [walkway(12), { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking' }, laneCut],
  things: [{ id: 'bike', type: 'cargo-bike', x: 7.2, on: 'sw', label: 'Bike in the way' }, { id: 'pkd', type: 'car', x: 16, on: 'pk' }, { id: 'car', type: 'car', x: 25, on: 'ln' }],
  people: [{ who: 'cane', x: 1.5, on: 'sw' }],
}

const commonway = (place: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { place }, config, cutaway, description, ...(cite.length ? { cite } : {}) })

const data: ViewerData = {
  id: 'FAC-SVP-19',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'place',
    label: 'Where scooters and bikes go',
    default: 'street',
    options: [{ id: 'street', label: 'Former car space' }, { id: 'strip', label: 'Sidewalk\'s edge' }],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Left anywhere',
      description: 'A typical street with no marked parking for shared vehicles, shown as an example of what goes wrong. Shared bikes and scooters stand across the sidewalk and beside the crosswalk. A person walking with a white cane meets them in the middle of the path, and someone with a stroller has to steer around them. In a German survey of 276 blind and partly sighted people, half had tripped or fallen over a parked e-scooter. The street is typical, and the places they were left are made up to show the problem.',
      cite: [1],
      config: anywhere,
      cutaway: sideAnywhere,
    },
    commonway('street', street, sideStreet, 'A former car space, about 20 ft long, is now a marked bay for shared scooters and bikes. The side view shows a bike, and scooters use the same bay. It starts 20 ft past a raised crosswalk, so the corner stays clear. On a street at 26 to 35 mph, that is 30 ft. The bay has the protection of a bike corral: a wheel stop at each end, reflective posts beside traffic and 2 ft between the bikes and moving cars. People reach it from the sidewalk, and the whole 12 ft sidewalk stays free. The next space is reserved for a shared car that is always returned there. The curb is an edge a white cane can find. Space sizes and street widths are typical.', []),
    commonway('strip', strip, sideStrip, 'A marked bay for shared scooters and bikes at the outer edge of the sidewalk, in line with the street trees. The side view shows a bike, and scooters use the same bay. A raised edge separates it from the walking path, so a person using a white cane can find it. UK sight-loss advice asks for at least 60 mm, or 2.4 in. Here 6 ft of the 12 ft sidewalk stays clear to walk. The bay starts 20 ft past a raised crosswalk, so the corner stays clear. On a street at 26 to 35 mph, that is 30 ft. A space at the curb is reserved for a shared car that is always returned there. The bay\'s size, the angled parking and the street widths are typical.', [4]),
  ],
}

export default data
