import type { Point } from '$lib/viewer/junction/types'
import { formatDistance } from '$lib/viewer/state'
import type { ViewerData } from '$lib/viewer/types'
import { measureNetwork } from '$lib/viewer/network/compile'
import type { NetworkConfig, Way } from '$lib/viewer/network/types'

// Barrier-crossing / network reconnection retrofit, RFT-NET-03.
// Sourced or decided: a freeway cuts a neighborhood and the only crossing is
// far off; the retrofit adds one walking and biking underpass and one path
// joining two dead ends (the network maps brief; this page's Overview and
// reference [1], FHWA on cul-de-sac connectivity and barrier crossings).
// Only typical: the whole street plan and every distance.

const way = (id: string, kind: Way['kind'], points: Point[], more: Partial<Way> = {}): Way => ({ id, kind, points, ...more })

const streets: Way[] = [
  way('fwy', 'freeway', [[-60, 790], [700, 740], [1500, 760], [2120, 800], [2700, 790]], { curve: true, label: 'Freeway' }),
  way('art', 'arterial', [[2320, -60], [2320, 1820]], { over: ['fwy'], label: 'Arterial' }),
  // North side.
  way('n-col', 'collector', [[-60, 190], [2320, 190]], { label: 'Collector' }),
  way('n-elm', 'local', [[-60, 470], [800, 460], [1600, 485], [2320, 470]], { curve: true }),
  way('n-a', 'local', [[320, -60], [325, 610]], { deadEnd: 'end' }),
  way('n-b', 'local', [[700, -60], [690, 600]], { deadEnd: 'end' }),
  way('n-c', 'local', [[1060, -60], [1070, 610]], { deadEnd: 'end' }),
  way('n-d', 'local', [[1470, -60], [1460, 620]], { deadEnd: 'end' }),
  way('n-e', 'local', [[1890, -60], [1900, 640]], { deadEnd: 'end' }),
  // South side.
  way('s-col', 'collector', [[-60, 1560], [2320, 1560]], { label: 'Collector' }),
  way('s-a', 'local', [[340, 920], [330, 1560]], { deadEnd: 'start' }),
  way('s-b', 'local', [[700, 910], [710, 1560]], { deadEnd: 'start' }),
  way('s-c', 'local', [[1070, 930], [1060, 1560]], { deadEnd: 'start' }),
  way('s-oak', 'local', [[-60, 1140], [330, 1150], [700, 1130]], { curve: true }),
  way('s-e', 'local', [[1900, 940], [1895, 1560]], { deadEnd: 'start' }),
  // Two cul-de-sacs whose ends nearly meet.
  way('cul-w', 'local', [[1062, 1250], [1160, 1220], [1300, 1245]], { curve: true, deadEnd: 'end' }),
  way('cul-e', 'local', [[1898, 1250], [1760, 1280], [1540, 1250]], { curve: true, deadEnd: 'end' }),
]

const before: NetworkConfig = {
  kind: 'network',
  size: [2640, 1760],
  ways: streets,
  places: [
    { id: 'home', at: [750, 390], kind: 'home', label: 'Home' },
    { id: 'school', at: [1660, 1210], kind: 'school', label: 'School' },
  ],
  areas: [{ id: 'park', kind: 'park', points: [[1330, 940], [1720, 950], [1710, 1130], [1340, 1120]], label: 'Park' }],
  trip: { from: 'home', to: 'school' },
}
const after: NetworkConfig = {
  ...before,
  ways: [
    ...streets,
    way('under', 'path', [[1070, 610], [1070, 930]], { under: ['fwy'], label: 'Underpass' }),
    way('join', 'path', [[1300, 1245], [1540, 1250]], { label: 'New path' }),
  ],
}

const ft = (feet: number | undefined) => formatDistance(feet ?? 0, 'ft')
const [cut, joined] = [before, after].map(measureNetwork)

const data: ViewerData = {
  id: 'RFT-NET-03',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  configs: [
    {
      id: 'before',
      description: `An example drawing, not a study result. A freeway cuts a neighborhood in two. Local streets on both sides stop at it, and the only way across is an arterial bridge at the east edge. South of the freeway, two dead ends stop a short way from each other. Home is north of the freeway and the school is south, ${ft(cut.straight)} apart in a straight line. By car the trip is ${ft(cut.car)}. Walking or biking it is ${ft(cut.walkBike)}, over the same bridge.`,
      cite: [1],
      config: before,
    },
    {
      id: 'after',
      description: `The same neighborhood with two new walking and biking links. An underpass takes people under the freeway between two streets that used to stop there. A short path joins the two dead ends. Cars gain nothing, so the car trip from home to school is still ${ft(joined.car)}. Walking or biking is now ${ft(joined.walkBike)}, through the underpass and along the new path. The freeway itself does not change. Where the links go, and the distances, come from this example drawing.`,
      cite: [1],
      config: after,
    },
  ],
}

export default data
