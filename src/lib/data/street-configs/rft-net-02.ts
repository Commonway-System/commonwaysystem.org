import { measureNetwork } from '$lib/viewer/network/compile'
import { formatDistance } from '$lib/viewer/state'
import type { ViewerData } from '$lib/viewer/types'
import { plainGrid, superblockGrid } from './net-grd-01'

// Superblock retrofit, RFT-NET-02. The same example grid as the Grid page
// (net-grd-01.ts, which lists what is typical), before and after. The
// superblock model is the page's ref 1; living streets inside are one of the
// two target patterns the page names. The streets around the edge are drawn
// unchanged.

const [a, b] = [plainGrid, superblockGrid].map((c) => {
  const m = measureNetwork(c)
  return { car: formatDistance(m.car!, 'ft'), walk: formatDistance(m.walkBike!, 'ft') }
})

const data: ViewerData = {
  id: 'RFT-NET-02',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  configs: [
    {
      id: 'before',
      description: `An example neighborhood, not a study result. A grid of streets 530 ft apart one way and 330 ft the other. Four Collectors frame a block of nine in the middle, three blocks by three, and the streets inside are ordinary local streets. A car can drive straight across those blocks on any of them. The sample trip runs from a home on the west side of the nine blocks to a shop on the east side. It is ${a.car} by car and ${a.walk} walking or biking. The Collectors, block sizes and places are typical, not taken from a source.`,
      config: plainGrid,
    },
    {
      id: 'after',
      description: `The nine blocks become one superblock. Filters close four streets to cars, halfway along each side of the middle block, and people walking and biking pass through. The four streets inside become living streets. Through traffic stays on the Collectors around the edge. Cars can still reach every block and turn one corner inside, which saves no distance, but can't cross. The sample trip is now ${b.car} by car, going around the middle, and still ${b.walk} walking or biking. Which filters open for fire trucks is agreed with the fire department.`,
      cite: [1],
      config: superblockGrid,
    },
  ],
}

export default data
