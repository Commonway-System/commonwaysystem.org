import { measureNetwork } from '$lib/viewer/network/compile'
import type { Filter, NetworkConfig, Way } from '$lib/viewer/network/types'
import { formatDistance } from '$lib/viewer/state'
import type { ViewerData } from '$lib/viewer/types'

// Grid, NET-GRD-01. An example neighborhood, not a study result. Also drawn
// by the Superblock retrofit (rft-net-02.ts).
//
// Sourced or decided: streets no more than about 530 ft apart and links about
// every 330 ft where streets don't connect (Portland, Oregon, the page's
// ref 3; here streets are 530 ft apart one way and 330 ft the other); a
// superblock of 3 blocks by 3 (Barcelona's Poblenou, ref 4, whose block sizes
// differ); filters, living streets inside and fire access agreed with the
// fire department (the page's superblock section).
// TYPICAL (not sourced): the Collectors around the middle blocks, the street
// names, the places, and where the four filters sit (mid-block on the four
// pieces around the middle block).

const XS = [265, 795, 1325, 1855, 2385]
const YS = [55, 385, 715, 1045, 1375, 1705]
const [W, H] = [2640, 1760]

const way = (id: string, kind: Way['kind'], points: Way['points'], label?: string): Way => ({ id, kind, points, label })

// The four streets through the middle are cut where they enter the block of
// nine, so only the part inside can change. Same ids in both versions.
const streets = (inside: Way['kind']): Way[] => [
  way('v0', 'collector', [[XS[0], -100], [XS[0], H + 100]], 'Collector'),
  way('v3', 'collector', [[XS[3], -100], [XS[3], H + 100]], 'Collector'),
  way('h1', 'collector', [[-100, YS[1]], [W + 100, YS[1]]], 'Collector'),
  way('h4', 'collector', [[-100, YS[4]], [W + 100, YS[4]]], 'Collector'),
  way('v4', 'local', [[XS[4], -100], [XS[4], H + 100]]),
  way('h0', 'local', [[-100, YS[0]], [W + 100, YS[0]]]),
  way('h5', 'local', [[-100, YS[5]], [W + 100, YS[5]]]),
  ...[1, 2].flatMap(i => [
    way(`v${i}n`, 'local', [[XS[i], -100], [XS[i], YS[1]]]),
    way(`v${i}`, inside, [[XS[i], YS[1]], [XS[i], YS[4]]]),
    way(`v${i}s`, 'local', [[XS[i], YS[4]], [XS[i], H + 100]]),
  ]),
  ...[2, 3].flatMap(j => [
    way(`h${j}w`, 'local', [[-100, YS[j]], [XS[0], YS[j]]]),
    way(`h${j}`, inside, [[XS[0], YS[j]], [XS[3], YS[j]]], j === 2 ? 'Oak Street' : 'Elm Street'),
    way(`h${j}e`, 'local', [[XS[3], YS[j]], [W + 100, YS[j]]]),
  ]),
]

export const plainGrid: NetworkConfig = {
  kind: 'network',
  size: [W, H],
  ways: streets('local'),
  places: [
    { id: 'home', at: [480, 670], kind: 'home', label: 'Home' },
    { id: 'shop', at: [1640, 1000], kind: 'shop', label: 'Shop' },
  ],
  spans: [
    { id: 'wide', from: [XS[1], 1540], to: [XS[2], 1540] },
    { id: 'deep', from: [2120, YS[2]], to: [2120, YS[3]] },
  ],
  trip: { from: 'home', to: 'shop' },
}

const filters: Filter[] = [
  { id: 'north', at: [1060, YS[2]] },
  { id: 'south', at: [1060, YS[3]] },
  { id: 'west', at: [XS[1], 880] },
  { id: 'east', at: [XS[2], 880] },
]

export const superblockGrid: NetworkConfig = {
  ...plainGrid,
  ways: streets('living'),
  filters,
  areas: [{ id: 'superblock', kind: 'cell', points: [[XS[0], YS[1]], [XS[3], YS[1]], [XS[3], YS[4]], [XS[0], YS[4]]], label: 'Superblock' }],
}

const trip = (c: NetworkConfig) => {
  const m = measureNetwork(c)
  return { car: formatDistance(m.car!, 'ft'), walk: formatDistance(m.walkBike!, 'ft') }
}
const [plain, block] = [trip(plainGrid), trip(superblockGrid)]

const data: ViewerData = {
  id: 'NET-GRD-01',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  configs: [
    {
      id: 'baseline',
      label: 'Plain grid',
      shortLabel: 'Plain',
      description: `An example neighborhood, not a study result. Streets cross at right angles, 530 ft apart one way and 330 ft the other. That is within Portland, Oregon's figures: streets no more than about 530 ft apart, and walking and biking links about every 330 ft where streets don't connect. Four Collectors frame a block of nine in the middle, three blocks by three. The other streets are local streets. The sample trip runs from a home on the west side of those nine blocks to a shop on the east side. It is ${plain.car} by car and ${plain.walk} walking or biking. Nothing stops a driver going somewhere else from cutting straight through.`,
      cite: [3],
      config: plainGrid,
    },
    {
      id: 'commonway',
      description: `The same streets, with the middle nine blocks made into a superblock, an idea drawn from Barcelona (these blocks aren't Barcelona's size). Filters close four streets to cars, halfway along each side of the middle block. People walking and biking pass through. The streets inside become living streets. Cars can still reach every block and turn one corner inside, which saves no distance, but can't cut across. The sample trip is now ${block.car} by car, going around the middle, and still ${block.walk} walking or biking, straight through. Agree the fire routes, and which filters open, with the fire department.`,
      cite: [3, 4],
      config: superblockGrid,
    },
  ],
}

export default data
