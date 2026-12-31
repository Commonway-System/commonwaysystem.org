import type { Point } from '$lib/viewer/junction/types'
import { formatDistance } from '$lib/viewer/state'
import type { ViewerData } from '$lib/viewer/types'
import { measureNetwork } from '$lib/viewer/network/compile'
import type { NetworkConfig, Way } from '$lib/viewer/network/types'

// Dendritic / Hierarchical, NET-DEN-02.
// Sourced or decided: the tree of dead ends, collectors and an arterial (this
// page's definition); a walking and biking link about every 330 ft where
// streets don't connect (docs/decisions.md; reference [3], Clackamas County,
// uses the same figure as Portland); paths that also reach the arterial and collectors where streets don't
// (decisions.md). Houten: cars go between neighborhoods by the ring road,
// bikes go straight across, two train stations (reference [4]).
// Only typical: every street's line, the block sizes, where home and school
// sit, the park, and all of the Houten version's geometry, which is a much
// simplified town with six neighborhoods, not a map of Houten.

const way = (id: string, kind: Way['kind'], points: Point[], more: Partial<Way> = {}): Way => ({ id, kind, points, ...more })
const curved = (id: string, points: Point[], more: Partial<Way> = {}): Way => way(id, 'local', points, { curve: true, deadEnd: 'end', ...more })

// ---- The subdivision. Cul-de-sacs about 330 ft apart, off two collectors.
const streets: Way[] = [
  way('art', 'arterial', [[-60, 1590], [2700, 1590]], { label: 'Arterial' }),
  way('cw', 'collector', [[540, 1590], [522, 1260], [500, 930], [540, 600], [512, 270], [525, -80]], { curve: true, label: 'Collector' }),
  way('ce', 'collector', [[2100, 1590], [2120, 1250], [2140, 940], [2095, 610], [2125, 250], [2110, -80]], { curve: true, label: 'Collector' }),
  // Toward the middle.
  curved('w1', [[512, 270], [720, 235], [930, 300], [1130, 280]]),
  curved('w2', [[540, 600], [720, 625], [900, 570], [1140, 600]]),
  curved('w3', [[500, 930], [700, 890], [900, 955], [1090, 920]]),
  curved('w4', [[522, 1260], [710, 1290], [930, 1240], [1150, 1260]]),
  curved('e1', [[2125, 250], [1930, 285], [1720, 235], [1510, 265]]),
  curved('e2', [[2095, 610], [1910, 575], [1740, 635], [1530, 605]]),
  curved('e3', [[2140, 940], [1950, 975], [1760, 915], [1580, 945]]),
  curved('e4', [[2120, 1250], [1900, 1215], [1710, 1280], [1490, 1255]]),
  // Away from the middle.
  curved('ow1', [[512, 270], [370, 300], [150, 255]]),
  curved('ow2', [[540, 600], [380, 560], [200, 610], [130, 590]]),
  curved('ow3', [[500, 930], [330, 965], [170, 930]]),
  curved('ow4', [[522, 1260], [350, 1220], [140, 1265]]),
  curved('oe1', [[2125, 250], [2310, 220], [2490, 265]]),
  curved('oe2', [[2095, 610], [2270, 640], [2510, 590]]),
  curved('oe3', [[2140, 940], [2320, 900], [2470, 945]]),
  curved('oe4', [[2120, 1250], [2300, 1290], [2500, 1245]]),
]

const subdivision: NetworkConfig = {
  kind: 'network',
  size: [2640, 1760],
  ways: streets,
  places: [
    { id: 'home', at: [1075, 550], kind: 'home', label: 'Home' },
    { id: 'school', at: [1600, 555], kind: 'school', label: 'School' },
  ],
  areas: [{ id: 'park', kind: 'park', points: [[1180, 20], [1440, 30], [1470, 170], [1340, 215], [1190, 180]], label: 'Park' }],
  trip: { from: 'home', to: 'school' },
}

// ---- Commonway: paths between the dead ends, and on to the arterial.
const path = (id: string, points: Point[], more: Partial<Way> = {}): Way => way(id, 'path', points, more)
const links: Way[] = [
  path('p1', [[1130, 280], [1510, 265]]),
  path('p2', [[1140, 600], [1530, 605]]),
  path('p3', [[1090, 920], [1580, 945]]),
  path('p4', [[1150, 1260], [1490, 1255]]),
  path('pm', [[1330, 215], [1330, 1590]]),
  path('pw', [[150, 255], [130, 590], [170, 930], [140, 1265], [160, 1590]]),
  path('pe', [[2490, 265], [2510, 590], [2470, 945], [2500, 1245], [2480, 1590]]),
]
const linked: NetworkConfig = {
  ...subdivision,
  ways: [...streets, ...links],
  spans: [{ id: 'every', from: [1220, 930], to: [1220, 1260], label: 'Links' }],
}

// ---- Houten, much simplified: a ring road, six neighborhoods, two stations.
const branch = (id: string, points: Point[]): Way => curved(id, points)
/** A neighborhood: one street in from the ring road, and dead ends off it. */
const hood = (id: string, trunk: Point[], branches: Point[][]): Way[] => [
  way(`${id}t`, 'collector', trunk, { curve: true }),
  ...branches.map((points, i) => branch(`${id}${i}`, points)),
]
const ringRoad = way('h-ring', 'arterial', [[1000, 1250], [2500, 560], [5280, 430], [8100, 580], [9650, 1350], [10050, 3500], [9700, 5650], [8150, 6500], [5280, 6650], [2450, 6480], [900, 5700], [520, 3500]], { curve: true, closed: true, over: ['h-rail'], label: 'Ring road' })

const houten: NetworkConfig = {
  kind: 'network',
  size: [10560, 7040],
  ways: [
    way('h-rail', 'rail', [[5280, -100], [5280, 7140]], { label: 'Railway' }),
    ringRoad,
    ...hood('h-nw', [[2500, 560], [2750, 1250], [2950, 1900]], [
      [[2750, 1250], [2100, 1300], [1650, 1750]],
      [[2750, 1250], [3500, 1150], [4350, 1450]],
      [[2950, 1900], [2300, 2250], [1600, 2350]],
      [[2950, 1900], [3600, 2350], [4450, 2350]],
    ]),
    ...hood('h-w', [[520, 3500], [1500, 3420], [2600, 3550], [3700, 3500]], [
      [[1500, 3420], [1500, 2950], [2350, 2850]],
      [[1500, 3420], [1650, 4050], [2300, 4150]],
      [[2600, 3550], [2900, 2950], [3900, 2950]],
      [[2600, 3550], [2850, 4100], [4200, 4050]],
    ]),
    ...hood('h-sw', [[2450, 6480], [2750, 5800], [2950, 5150]], [
      [[2750, 5800], [2000, 5700], [1500, 5200]],
      [[2750, 5800], [3600, 5950], [4450, 5700]],
      [[2950, 5150], [2300, 4750], [1550, 4700]],
      [[2950, 5150], [3650, 4700], [4500, 4700]],
    ]),
    ...hood('h-ne', [[8100, 580], [7850, 1250], [7650, 1900]], [
      [[7850, 1250], [8500, 1350], [8950, 1750]],
      [[7850, 1250], [7050, 1150], [6200, 1450]],
      [[7650, 1900], [8300, 2250], [9000, 2350]],
      [[7650, 1900], [6950, 2350], [6100, 2350]],
    ]),
    ...hood('h-e', [[10050, 3500], [9050, 3580], [7950, 3450], [6850, 3500]], [
      [[9050, 3580], [9100, 3000], [8200, 2900]],
      [[9050, 3580], [8950, 4100], [8300, 4200]],
      [[7950, 3450], [7700, 2950], [6650, 2950]],
      [[7950, 3450], [7700, 4100], [6350, 4050]],
    ]),
    ...hood('h-se', [[8150, 6500], [7850, 5800], [7650, 5150]], [
      [[7850, 5800], [8600, 5700], [9100, 5200]],
      [[7850, 5800], [7000, 5950], [6150, 5700]],
      [[7650, 5150], [8300, 4750], [9100, 4700]],
      [[7650, 5150], [6950, 4700], [6100, 4700]],
    ]),
    // Bike paths, straight across.
    path('h-p1', [[2950, 1900], [5280, 1880], [7650, 1900]], { under: ['h-rail'] }),
    path('h-p2', [[2600, 3550], [3700, 3500], [5280, 3500], [6850, 3500], [7950, 3450]], { under: ['h-rail'], label: 'Bike path' }),
    path('h-p3', [[2950, 5150], [5280, 5170], [7650, 5150]], { under: ['h-rail'] }),
    path('h-pw', [[2950, 1900], [3300, 2700], [3200, 3500], [3300, 4400], [2950, 5150]], { curve: true }),
    path('h-pe', [[7650, 1900], [7300, 2700], [7400, 3500], [7300, 4400], [7650, 5150]], { curve: true }),
  ],
  places: [
    { id: 'home', at: [2250, 2760], kind: 'home', label: 'Home' },
    { id: 'school', at: [8350, 4290], kind: 'school', label: 'School' },
    { id: 'st1', at: [5520, 3300], kind: 'station', label: 'Station' },
    { id: 'st2', at: [5520, 5380], kind: 'station', label: 'Station' },
  ],
  trip: { from: 'home', to: 'school' },
}

const ft = (feet: number | undefined) => formatDistance(feet ?? 0, 'ft')
const [tree, path330, town] = [subdivision, linked, houten].map(measureNetwork)

const data: ViewerData = {
  id: 'NET-DEN-02',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  defaultConfig: 'commonway',
  configs: [
    {
      id: 'baseline',
      label: 'Dead ends, no links',
      shortLabel: 'No links',
      description: `An example drawing, not a study result. Short dead-end streets feed two collectors, which feed one arterial. Home and school sit ${ft(tree.straight)} apart in a straight line, but their two dead ends don't meet. By car the trip is ${ft(tree.car)}: out to a collector, down to the arterial, along it and back up. Walking or biking it is ${ft(tree.walkBike)}, because there is no other way through. Every car going from one side to the other uses the arterial. The street lines and block sizes are typical, not taken from a real place.`,
      cite: [1, 2],
      config: subdivision,
    },
    {
      id: 'commonway',
      description: `The same streets, with walking and biking paths added. Paths join the facing dead ends about every 330 ft, the spacing Clackamas County, Oregon, uses. Another path runs down the middle to the arterial, and one along each outer edge does the same. Cars gain no new way through. The car trip from home to school is still ${ft(path330.car)}. Walking or biking is now ${ft(path330.walkBike)}, straight across on a new path. A tree layout is acceptable only with links like these. This is an example drawing, not a study result.`,
      cite: [3],
      config: linked,
    },
    {
      id: 'dutch',
      label: 'Houten',
      shortLabel: 'Houten',
      description: `A much simplified version of Houten, a Dutch town, drawn at a far larger scale than the other two maps. A ring road circles the town. Each of six neighborhoods is reached by car from the ring road by its own streets, with no car route to its neighbors. Bike paths run straight across, under the railway, past two stations. From home to school the car trip is ${ft(town.car)} around the ring. Walking or biking it is ${ft(town.walkBike)}. The neighborhoods, streets and distances are drawn as an example. They are not a map of Houten or a study result.`,
      cite: [4],
      config: houten,
    },
  ],
}

export default data
