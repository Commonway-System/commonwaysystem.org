import type { SiteArea, SiteConfig, SiteRow, SiteStreet, SiteThing } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Surface Parking Lot, FAC-SPL-04. Citation numbers are this page's References.
//
// Sourced or decided:
//   lot behind or beside the building in walkable places (docs/decisions.md);
//   9 by 18 ft spaces and 24 ft two-way aisles [3]; accessible car space 8 ft
//   with a 5 ft aisle, van 11 ft with a 5 ft aisle, 2 accessible spaces for 26
//   to 50 spaces, one of them a van space [4]; walking routes to the door and
//   the sidewalk, accessible route not behind parked cars [3][4]; trees
//   shading half the parking area within 15 years [5]; flat sidewalk across
//   the driveway (docs/decisions.md). The street is Default Local (loc-def-01):
//   6 ft sidewalks, 6 ft planted strips, one shared 20 ft roadway.
// TYPICAL, not sourced: the number of spaces (48, the same in every version),
//   building and walkway sizes, planted strip widths, tree crowns (40 ft at
//   15 years), and the whole "Lot in front" layout.
// The shade share in each description is worked out below, not judged by eye.

const street = (at: number, features: SiteStreet['features']): SiteStreet => ({
  id: 'st',
  along: 'x',
  at,
  features,
  segments: [
    { id: 'sw-l', type: 'sidewalk', width: 6 },
    { id: 'fs-l', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
    { id: 'ln', type: 'travel-lane', width: 20, direction: 'both' },
    { id: 'fs-r', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30, start: 15 }] },
    { id: 'sw-r', type: 'sidewalk', width: 6 },
  ] satisfies Segment[],
})

type B = [number, number, number, number]
const area = (id: string, type: SiteArea['type'], box: B, more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box, ...more })
const planted = (id: string, box: B, label?: string): SiteArea => area(id, 'planting', box, { radius: 2, ...(label ? { label, rank: 2 } : {}) })
const park = (id: string, x: number, y: number, count: number, facing: 'up' | 'down'): SiteRow => ({ id, type: 'parking', at: [x, y], count, facing, label: 'Parking', full: 0.65 })
const accessible = (x: number, y: number, facing: 'up' | 'down', label = 'Accessible spaces'): SiteRow[] => [
  { id: 'acc', type: 'accessible', at: [x, y], count: 1, facing, label, rank: 1 },
  { id: 'van', type: 'accessible', at: [x + 13, y], count: 1, pitch: 11, facing, label, rank: 1, full: [] },
]

/** Share of the paved lot under tree crowns, sampled every foot. */
function shade(paved: B[], notPaved: B[], trees: [number, number][], crown: number): number {
  const inBox = ([x, y, w, h]: B, px: number, py: number) => px >= x && px < x + w && py >= y && py < y + h
  let all = 0
  let under = 0
  for (let x = 0.5; x < 260; x++) {
    for (let y = 0.5; y < 240; y++) {
      if (!paved.some(b => inBox(b, x, y)) || notPaved.some(b => inBox(b, x, y)))
        continue
      all++
      if (trees.some(([tx, ty]) => Math.hypot(tx - x, ty - y) <= crown / 2))
        under++
    }
  }
  return under / all
}
const unpaved = (areas: SiteArea[]): B[] => areas.filter(a => a.type === 'planting' || a.type === 'walk').map(a => a.box as B)
// No label: a highlight ring round every crown would hide the lot.
const trees = (at: [number, number][], size: number): SiteThing => ({ id: 'tr', type: 'tree', at, size, seeThrough: true })

// ---- Behind the building

const CROWN = 40
const behindAreas: SiteArea[] = [
  area('lot', 'paving', [8, 8, 132, 138]),
  area('drive', 'paving', [140, 26, 24, 162]),
  planted('p-top', [0, 0, 172, 8]),
  planted('p-left', [0, 8, 8, 138]),
  planted('p-right', [164, 8, 8, 180]),
  planted('p-mid', [8, 68, 132, 10], 'Strips with shade trees'),
  planted('p-back-l', [8, 138, 60, 8]),
  planted('p-back-r', [105, 138, 35, 8]),
  planted('i-l', [8, 50, 6, 18]),
  planted('i-l2', [8, 78, 6, 18]),
  planted('i-r', [130, 50, 10, 18]),
  planted('i-r2', [130, 78, 10, 18]),
  area('x-top', 'marked', [68, 26, 8, 24]),
  area('x-low', 'marked', [68, 96, 8, 24], { label: 'Marked crossings' }),
  area('walk', 'walk', [68, 50, 8, 46], { label: 'Raised walkway', rank: 1 }),
  area('walk2', 'walk', [68, 120, 8, 26]),
  area('rear', 'walk', [8, 146, 132, 8]),
  area('walk3', 'walk', [76, 138, 29, 8]),
  area('side', 'walk', [132, 154, 8, 34]),
  area('shop', 'building', [8, 154, 124, 34], { label: 'Shops', sub: 'Doors on the street and the lot', moved: 'now at the sidewalk', rank: 1, doors: [{ at: [44, 188] }, { at: [72, 188] }, { at: [72, 154] }] }),
]
const behindTrees: [number, number][] = [
  [18, 4], [44, 4], [70, 4], [96, 4], [122, 4], [150, 4],
  [4, 34], [4, 108], [168, 30], [168, 60], [168, 90], [168, 120], [168, 150],
  [20, 73], [44, 73], [64, 73], [88, 73], [110, 73], [134, 73],
  [20, 142], [44, 142], [64, 142], [116, 142], [136, 142],
]
const behind: SiteConfig = {
  kind: 'site',
  size: [180, 232],
  streets: [street(188, [{ id: 'dw', type: 'driveway', at: 152, length: 24, side: 'left', label: 'Driveway' }])],
  areas: behindAreas,
  rows: [
    park('a', 14, 8, 13, 'up'),
    park('b1', 14, 50, 6, 'down'),
    park('b2', 76, 50, 6, 'down'),
    park('c1', 14, 78, 6, 'up'),
    park('c2', 76, 78, 6, 'up'),
    park('d1', 14, 120, 6, 'down'),
    ...accessible(76, 120, 'down'),
    park('d2', 105, 120, 3, 'down'),
  ],
  things: [trees(behindTrees, CROWN)],
  routes: [
    { id: 'far', by: 'walk', line: [[19, 28], [19, 38], [72, 38], [72, 153]], label: 'Farthest space to the door', measure: true },
    { id: 'r-acc', by: 'walk', line: [[86.5, 132], [86.5, 150], [76, 150], [73, 154]], label: 'Accessible space to the door' },
  ],
  spans: [{ id: 'aisle', from: [40, 26], to: [40, 50], label: 'Aisle', rank: 1 }],
}

// ---- Beside the building

const besideAreas: SiteArea[] = [
  area('lot', 'paving', [32, 42, 132, 138]),
  area('drive', 'paving', [8, 60, 24, 128]),
  planted('p-top', [0, 34, 172, 8]),
  planted('p-left', [0, 42, 8, 146]),
  planted('p-front', [32, 180, 132, 8]),
  planted('p-mid', [32, 102, 132, 10], 'Strips with shade trees'),
  planted('p-back', [32, 172, 97, 8]),
  planted('i-l', [32, 84, 6, 18]),
  planted('i-l2', [32, 112, 6, 18]),
  planted('i-r', [146, 84, 18, 18]),
  planted('i-r2', [146, 112, 18, 18]),
  area('walk', 'walk', [164, 34, 14, 154], { label: 'Raised walkway', rank: 1 }),
  area('walk2', 'walk', [129, 172, 35, 8]),
  area('shop', 'building', [178, 66, 70, 122], { label: 'Shops', sub: 'Doors on the street and the lot', moved: 'now at the sidewalk', rank: 1, doors: [{ at: [213, 188] }, { at: [178, 150] }] }),
]
const besideTrees: [number, number][] = [
  [20, 38], [46, 38], [72, 38], [98, 38], [124, 38], [150, 38],
  [4, 66], [4, 96], [4, 126], [4, 156], [171, 52], [171, 80], [171, 108], [171, 136],
  [42, 107], [66, 107], [90, 107], [114, 107], [138, 107], [155, 107],
  [42, 176], [66, 176], [90, 176], [114, 176], [150, 184],
]
const beside: SiteConfig = {
  kind: 'site',
  size: [256, 232],
  streets: [street(188, [{ id: 'dw', type: 'driveway', at: 20, length: 24, side: 'left', label: 'Driveway' }])],
  areas: besideAreas,
  rows: [
    park('a', 38, 42, 13, 'up'),
    park('b1', 38, 84, 12, 'down'),
    park('c1', 38, 112, 12, 'up'),
    park('d1', 38, 154, 9, 'down'),
    ...accessible(133, 154, 'down'),
  ],
  things: [trees(besideTrees, CROWN)],
  routes: [
    { id: 'far', by: 'walk', line: [[43, 62], [43, 72], [171, 72], [171, 150], [177, 150]], label: 'Farthest space to the door', measure: true },
    { id: 'r-acc', by: 'walk', line: [[143, 168], [143, 176], [171, 176], [171, 152], [177, 150]], label: 'Accessible space to the door' },
  ],
  spans: [{ id: 'aisle', from: [80, 60], to: [80, 84], label: 'Aisle', rank: 1 }],
}

// ---- Lot in front (typical)

const beforeAreas: SiteArea[] = [
  area('lot', 'paving', [10, 48, 178, 124]),
  area('front', 'walk', [30, 40, 140, 8]),
  planted('i1', [30, 90, 10, 36]),
  planted('i2', [148, 90, 10, 36]),
  planted('i3', [34, 150, 6, 18]),
  planted('i4', [148, 150, 6, 18]),
  area('shop', 'building', [30, 6, 140, 34], { label: 'Shops', moved: 'at the back', rank: 1, doors: [{ at: [68, 40] }] }),
]
const beforeTrees: [number, number][] = [[35, 108], [153, 108], [37, 159], [151, 159]]
const before: SiteConfig = {
  kind: 'site',
  size: [196, 216],
  streets: [street(172, [
    { id: 'dw', type: 'driveway', at: 22, length: 24, side: 'left', label: 'Driveway' },
    { id: 'dw2', type: 'driveway', at: 176, length: 24, side: 'left', label: 'Second driveway' },
  ])],
  areas: beforeAreas,
  rows: [
    ...accessible(40, 48, 'up'),
    park('a', 69, 48, 10, 'up'),
    park('b1', 40, 90, 12, 'down'),
    park('c1', 40, 108, 12, 'up'),
    park('d1', 40, 150, 12, 'down'),
  ],
  things: [trees(beforeTrees, 14)],
}

const pct = (n: number) => Math.round(n * 100)
const SHADE = {
  behind: pct(shade([[8, 8, 132, 138], [140, 26, 24, 120]], unpaved(behindAreas), behindTrees, CROWN)),
  beside: pct(shade([[32, 42, 132, 138], [8, 60, 24, 120]], unpaved(besideAreas), besideTrees, CROWN)),
  before: pct(shade([[10, 48, 178, 124]], unpaved(beforeAreas), beforeTrees, 14)),
}

const commonway = (place: 'behind' | 'beside') =>
  `The shops stand at the sidewalk with doors on the street. The parking lot is ${place} them. It has 48 spaces, each 9 by 18 ft, with 24 ft aisles. Two accessible spaces, one of them for vans, sit near a door. Their route stays clear of driving aisles and the backs of parked cars. A raised walkway leads to the door and the public sidewalk. Trees in planted strips shade about ${SHADE[place]}% of the pavement in this drawing. That is their size at 15 years, and it is a target. One driveway crosses the flat sidewalk. Building sizes, tree spread and the number of spaces are typical.`

const data: ViewerData = {
  id: 'FAC-SPL-04',
  views: [{ id: 'plan', label: 'Top down', kind: 'site-plan' }],
  facets: [{
    id: 'place',
    label: 'Where the lot goes',
    default: 'behind',
    options: [{ id: 'behind', label: 'Behind the building' }, { id: 'beside', label: 'Beside the building' }],
    why: { href: '#where-the-lot-goes', label: 'More on where a lot goes' },
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Lot in front',
      description: `A typical lot, not a standard. The parking lot lies between the street and the shops, so the shops sit far back from the sidewalk. It has the same 48 spaces as the other versions, two of them accessible. Two driveways cross the sidewalk. No walking route leads from the street or the parked cars to the door, so people walk through the driving aisles. A few small trees stand on islands at the ends of rows. They shade about ${SHADE.before}% of the pavement, leaving the rest open to the sun.`,
      config: before,
    },
    { id: 'commonway', when: { place: 'behind' }, description: commonway('behind'), cite: [3, 4, 5], config: behind },
    { id: 'commonway', when: { place: 'beside' }, description: commonway('beside'), cite: [3, 4, 5], config: beside },
  ],
}

export default data
