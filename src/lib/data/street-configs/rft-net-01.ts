import { measureNetwork } from '$lib/viewer/network/compile'
import type { Filter, NetworkConfig, Way } from '$lib/viewer/network/types'
import type { Point } from '$lib/viewer/junction/types'
import { formatDistance } from '$lib/viewer/state'
import type { ViewerData } from '$lib/viewer/types'

// Modal filtering / Low Traffic Neighborhood retrofit, RFT-NET-01. An example
// neighborhood, not a study result.
//
// Sourced or decided: point closures that stop through driving, leave every
// address reachable by car and stay open to people walking and biking (the
// page's own text; its ref 2 defines modal filter and filtered permeability).
// TYPICAL (not sourced): everything about the layout, including the street
// sizes (about 440 by 380 ft), the name Mill Road, and where the seven filters
// sit. No street changes except at the filters.

const [W, H] = [2640, 1760]
const [WEST, EAST, NORTH, SOUTH] = [240, 2400, 130, 1630]
/**
 * Where the local streets cross: [column][row]. A little uneven, but the
 * slants all sit on pieces the filters close, so turning a corner inside saves
 * a driver nothing and the car keeps to the bigger streets.
 */
const AT: Point[][] = [
  [[650, 505], [650, 880], [690, 1250]],
  [[1100, 505], [1100, 880], [1070, 1250]],
  [[1525, 490], [1565, 855], [1565, 1275]],
  [[2010, 490], [1970, 855], [1970, 1275]],
]
const mid = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

const ways: Way[] = [
  { id: 'north', kind: 'arterial', points: [[-100, NORTH], [W + 100, NORTH]], label: 'Arterial' },
  { id: 'south', kind: 'arterial', points: [[-100, SOUTH], [W + 100, SOUTH]], label: 'Arterial' },
  { id: 'west', kind: 'collector', points: [[WEST, -100], [WEST, H + 100]], label: 'Collector' },
  { id: 'east', kind: 'collector', points: [[EAST, -100], [EAST, H + 100]], label: 'Collector' },
  ...AT.map((col, i): Way => ({ id: `v${i}`, kind: 'local', points: [[col[0][0], NORTH], ...col, [col[2][0], SOUTH]] })),
  ...[0, 1, 2].map((j): Way => ({ id: `h${j}`, kind: 'local', points: [[WEST, AT[0][j][1]], ...AT.map(col => col[j]), [EAST, AT[3][j][1]]], label: j === 1 ? 'Mill Road' : undefined })),
]

const before: NetworkConfig = {
  kind: 'network',
  size: [W, H],
  ways,
  places: [
    { id: 'home', at: [90, 880], kind: 'home', label: 'Home' },
    { id: 'shop', at: [2550, 855], kind: 'shop', label: 'Shop' },
  ],
  trip: { from: 'home', to: 'shop' },
}

// Three across the middle, then two low on the west side and two high on the
// east side: no car can get from one side of the area to the opposite side.
const filters: Filter[] = [
  ...[0, 1, 2].map((j): Filter => ({ id: `f-h${j}`, at: mid(AT[1][j], AT[2][j]) })),
  ...[0, 1].map((i): Filter => ({ id: `f-v${i}`, at: mid(AT[i][1], AT[i][2]) })),
  ...[2, 3].map((i): Filter => ({ id: `f-v${i}`, at: mid(AT[i][0], AT[i][1]) })),
]
const after: NetworkConfig = { ...before, filters }

const [a, b] = [before, after].map((c) => {
  const m = measureNetwork(c)
  return { car: formatDistance(m.car!, 'ft'), walk: formatDistance(m.walkBike!, 'ft') }
})

const data: ViewerData = {
  id: 'RFT-NET-01',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  configs: [
    {
      id: 'before',
      description: `An example neighborhood, not a study result. A slightly uneven grid of local streets sits between two Arterials, north and south, and two Collectors, west and east. Mill Road runs straight across the middle. The sample trip starts west of the neighborhood, at a home, and ends east of it, at a shop, so a driver making it is only passing through. It is ${a.car} by car and ${a.walk} walking or biking, both along Mill Road. Nothing keeps through traffic on the bigger streets. The layout and the places are typical, not taken from a source.`,
      config: before,
    },
    {
      id: 'after',
      description: `The same streets with seven filters, points closed to cars but open to people walking and biking. Three run in a line from north to south down the middle. Two more sit low on the west side and two high on the east side. Every address can still be reached by car. A car can turn a corner through the neighborhood, but can't get from one side to the opposite side. The sample trip is now ${b.car} by car, around on the bigger streets, and still ${b.walk} walking or biking along Mill Road. Deliveries and emergency services keep access. Agree which filters open for fire trucks with the fire department.`,
      cite: [2],
      config: after,
    },
  ],
}

export default data
