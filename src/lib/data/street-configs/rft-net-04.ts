import { capped, LEVEL_CHANGE, sunken } from '$lib/viewer/art/freeway'
import type { Point } from '$lib/viewer/junction/types'
import { measureNetwork } from '$lib/viewer/network/compile'
import type { NetworkConfig, Way } from '$lib/viewer/network/types'
import { formatDistance } from '$lib/viewer/state'
import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { builtUp, total, trees } from './fre-def-01'

// Freeway cap, RFT-NET-04.
// Sourced or decided: a cap is a very wide bridge, from a few hundred feet to
// a block or more long, carrying a park (reference [1], FHWA's report to
// Congress); the freeway under it is unchanged and never widened (this page,
// docs/decisions.md). The freeway's strips are the built-up version in
// fre-def-01.ts, with retaining walls instead of sound walls, set right beside
// the shoulders so that the grass stays at street level.
// Only typical: the street plan, every distance, how deep the freeway lies,
// how thick the cap is, its column, and how the park is laid out.

const way = (id: string, kind: Way['kind'], points: Point[], more: Partial<Way> = {}): Way => ({ id, kind, points, ...more })

const streets: Way[] = [
  way('fwy', 'freeway', [[-60, 840], [600, 880], [1700, 880], [2700, 830]], { curve: true, label: 'Freeway' }),
  way('art', 'arterial', [[2320, -60], [2320, 1820]], { over: ['fwy'], label: 'Arterial' }),
  // North side.
  way('n-col', 'collector', [[-60, 230], [2320, 230]], { label: 'Collector' }),
  way('n-elm', 'local', [[-60, 520], [900, 530], [2320, 510]], { curve: true }),
  way('n-a', 'local', [[260, -60], [265, 725]], { deadEnd: 'end' }),
  way('n-b', 'local', [[610, -60], [610, 740]], { deadEnd: 'end' }),
  way('n-c', 'local', [[1000, -60], [1000, 740]], { deadEnd: 'end' }),
  way('n-d', 'local', [[1400, -60], [1400, 740]], { deadEnd: 'end' }),
  way('n-e', 'local', [[1850, -60], [1850, 730]], { deadEnd: 'end' }),
  // South side.
  way('s-col', 'collector', [[-60, 1530], [2320, 1530]], { label: 'Collector' }),
  way('s-oak', 'local', [[-60, 1230], [1000, 1220], [2320, 1240]], { curve: true }),
  way('s-a', 'local', [[265, 1000], [260, 1530]], { deadEnd: 'start' }),
  way('s-b', 'local', [[610, 1020], [610, 1820]], { deadEnd: 'start' }),
  way('s-c', 'local', [[1000, 1020], [1000, 1820]], { deadEnd: 'start' }),
  way('s-d', 'local', [[1400, 1020], [1400, 1820]], { deadEnd: 'start' }),
  way('s-e', 'local', [[1850, 1010], [1850, 1530]], { deadEnd: 'start' }),
]

const before: NetworkConfig = {
  kind: 'network',
  size: [2640, 1760],
  ways: streets,
  places: [
    { id: 'home', at: [890, 380], kind: 'home', label: 'Home' },
    { id: 'school', at: [1510, 1380], kind: 'school', label: 'School' },
  ],
  trip: { from: 'home', to: 'school' },
}
/** The cap's two ends, ft along the map. */
const CAP: Point = [890, 1510]
const after: NetworkConfig = {
  ...before,
  areas: [{ id: 'cap', kind: 'cap', points: [[CAP[0], 800], [CAP[1], 800], [CAP[1], 960], [CAP[0], 960]] }],
  ways: [
    ...streets,
    way('p-c', 'path', [[1000, 740], [1000, 1020]], { over: ['fwy'] }),
    way('p-d', 'path', [[1400, 740], [1400, 1020]], { over: ['fwy'] }),
    way('p-park', 'path', [[1000, 858], [1400, 858]]),
  ],
}

// ---- The cross-section.
const WALLS: [string, string] = ['wl-l', 'wl-r']
/** The built-up freeway of fre-def-01 in a trench: each wall beside the shoulder, the grass above it. Also used by Freeway removal (RFT-NET-05). */
export function trenchStrips(): Segment[] {
  const out = builtUp(2).map((s): Segment => WALLS.includes(s.id)
    ? { ...s, label: 'Retaining wall', shortLabel: 'Wall', items: [] }
    : s.id.startsWith('gr-') ? { ...s, label: 'Grass', shortLabel: 'Grass' } : s)
  // The order at each end is planting, wall, grass: swap the last two.
  for (const [a, b] of [[1, 2], [out.length - 3, out.length - 2]]) [out[a], out[b]] = [out[b], out[a]]
  return out
}
const street = (open: boolean): StreetConfig => ({
  kind: 'street',
  curbless: true,
  length: 300,
  frontage: { left: 'buildings', right: 'buildings' },
  sections: [{ id: 'm', label: open ? 'Between bridges' : 'Through the cap', at: 50 }],
  segments: trenchStrips(),
})
const CAP_PART = 'cap with a park and paths'
const lawn = (id: string): Segment => ({ id, type: 'verge', width: 36, items: trees, label: 'Lawn with trees', shortLabel: 'Lawn', partOf: CAP_PART })
const park: Segment[] = [
  lawn('cap-l'),
  { id: 'cap-pa', type: 'path', width: 12, label: 'Walking and biking path', shortLabel: 'Path', partOf: CAP_PART },
  { id: 'cap-pz', type: 'sidewalk', width: 18, surface: 'pavers', items: [{ type: 'bench', spacing: 40, start: 20 }], label: 'Paved plaza', shortLabel: 'Plaza', partOf: CAP_PART },
  lawn('cap-r'),
]
const open: StreetConfig = { ...street(true), structure: sunken(WALLS) }
const covered: StreetConfig = { ...street(false), structure: capped(WALLS, { segments: park, title: 'On the cap', column: 'md', path: { at: 60, width: 12 } }) }
const capWidth = park.reduce((t, s) => t + s.width, 0)

const ft = (feet: number | undefined) => formatDistance(feet ?? 0, 'ft')
const [cut, joined] = [before, after].map(measureNetwork)

const data: ViewerData = {
  id: 'RFT-NET-04',
  views: [
    { id: 'map', label: 'Map', kind: 'network-map' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'before',
      description: `An example drawing, not a real place. A freeway runs in an open trench through a neighborhood. Local streets on both sides stop at it, and the only way across is one arterial bridge. Home and school are ${ft(cut.straight)} apart in a straight line, but ${ft(cut.walkBike)} on foot or by bike, and ${ft(cut.car)} by car. The cross-section shows the road about ${LEVEL_CHANGE} ft down between two walls: two lanes each way, with shoulders and a concrete barrier. On each side, at street level, are grass and a row of trees. The depth and widths are typical. The freeway's land is ${total(open)} ft wide.`,
      config: before,
      section: open,
    },
    {
      id: 'after',
      description: `The same place with a cap over the trench, ${ft(CAP[1] - CAP[0])} long in this drawing. It carries a park: lawns with trees, a paved plaza and a path along the middle. Two more paths cross it at street level and join streets that used to stop at the freeway. Walking or biking from home to school is now ${ft(joined.walkBike)}. Cars still use the bridge, ${ft(joined.car)}. The cross-section shows the cap, ${capWidth} ft from wall to wall, resting on the walls and a row of columns. The freeway below keeps the same lanes and gets no wider. The cap's thickness and the park's layout are typical. The freeway's land is still ${total(covered)} ft wide.`,
      cite: [1],
      config: after,
      section: covered,
    },
  ],
}

export default data
