import type { Point } from '$lib/viewer/junction/types'
import { formatDistance } from '$lib/viewer/state'
import type { ViewerData } from '$lib/viewer/types'
import { measureNetwork } from '$lib/viewer/network/compile'
import type { Area, NetworkConfig, Place, Span, Station, Way } from '$lib/viewer/network/types'

// Transit Alignment Corridor, CDR-TAC-06.
// Sourced or decided: transit in the street with a signal crossing at every
// station, all stations placed as one sequence, and lanes that carry through
// (this page's text; the harm of a gap is the Commonway System's own
// judgment). Bus stations half a mile apart, the upper end of NACTO's range
// (page reference [4]); light rail one mile apart, the Minneapolis-Saint Paul
// average outside downtowns, never under half a mile (reference [1]). Denser
// homes and jobs near stations (references [5] and [6]); side streets and
// paths leading to each station (reference [7] and this page's text).
// Only typical: every street, path and place; where the baseline stations and
// the lane gap sit; how big the denser areas are (no figure is drawn from a
// source); how many stations are shown; and the walking distances, which are
// measured from this drawing. Only some side streets are drawn.

interface Plan {
  mode: 'bus' | 'train'
  size: Point
  /** The main road's height on the map. */
  y: number
  /** Station positions along it: planned as one line, and placed a block at a time. */
  good: number[]
  bad: number[]
  /** Side streets: the first one's position and the spacing between them. */
  first: number
  every: number
  /** How far the side streets stop short of the main road, and the two cross streets on each side. */
  tip: number
  back: [number, number]
  /** Which side streets carry on to the main road (collectors), counted from the first. */
  collectors: number[]
  /** The lane gap: from and to along the main road. */
  gap: [number, number]
  home: Point
  places: Place[]
  /** Half the size of a denser area: along and across the road. */
  dense: Point
  /** Which side streets on each side of a station get a path to it: 1 is the nearest. */
  reach: number[]
}

const way = (id: string, kind: Way['kind'], points: Point[], more: Partial<Way> = {}): Way => ({ id, kind, points, ...more })
const LETTERS = 'abcd'

function corridor(p: Plan) {
  const [W, H] = p.size
  const sides = Array.from({ length: Math.ceil((W - p.first) / p.every) }, (_, i) => p.first + i * p.every)
  // The two cross streets on each side.
  const streets: Way[] = [-p.back[1], -p.back[0], p.back[0], p.back[1]].map((dy, i) => way(`r${i}`, 'local', [[-60, p.y + dy], [W + 60, p.y + dy]]))
  sides.forEach((x, i) => {
    if (p.collectors.includes(i)) {
      streets.push(way(`c${i}`, 'collector', [[x, -60], [x, H + 60]], { label: 'Collector' }))
      return
    }
    // Side streets stop short of the main road.
    streets.push(way(`n${i}`, 'local', [[x, p.y - p.back[1]], [x, p.y - p.tip]]))
    streets.push(way(`s${i}`, 'local', [[x, p.y + p.tip], [x, p.y + p.back[1]]]))
  })
  // In three pieces, so the gap can be told apart.
  const main = (through: boolean): Way[] => {
    const [g0, g1] = p.gap
    return ([['m1', -60, g0], ['m2', g0, g1], ['m3', g1, W + 60]] as const).map(([id, x0, x1]) => way(id, 'arterial', [[x0, p.y], [x1, p.y]], {
      inStreet: id === 'm2' && !through ? `${p.mode}-shared` : p.mode,
      label: id === 'm3' ? 'Main road' : undefined,
    }))
  }
  const stations = (at: number[], signal: boolean): Station[] => at.map((x, i) => ({ id: LETTERS[i], name: LETTERS[i].toUpperCase(), at: [x, p.y], signal }))
  const dy = -(p.back[0] + p.back[1]) / 2
  const spans = (at: number[]): Span[] => at.slice(1).map((x, i) => ({ id: `gap${i}`, from: [at[i], p.y + dy], to: [x, p.y + dy] }))
  const paths: Way[] = p.good.flatMap((x, i) => sides.flatMap((sx, j) => {
    const nth = Math.round(Math.abs(sx - x) / p.every + 0.5)
    if (!p.reach.includes(nth))
      return []
    return [-1, 1].map(s => way(`p${LETTERS[i]}${j}${s < 0 ? 'n' : 's'}`, 'path', [[x, p.y], [sx, p.y + s * p.tip]]))
  }))
  const [dx, dh] = p.dense
  const dense: Area[] = p.good.map((x, i) => ({
    id: `d${LETTERS[i]}`,
    kind: 'dense',
    points: [[x - dx, p.y - dh], [x + dx, p.y - dh], [x + dx, p.y + dh], [x - dx, p.y + dh]],
  }))
  const shared = {
    kind: 'network' as const,
    size: p.size,
    places: [{ id: 'home', at: p.home, kind: 'home' as const, label: 'Home' }, ...p.places],
    trip: { from: 'home', to: 'b', walkOnly: true },
  }
  const before: NetworkConfig = {
    ...shared,
    ways: [...streets, ...main(false)],
    stations: stations(p.bad, false),
    spans: [...spans(p.bad), { id: 'lane', from: [p.gap[0], p.y - p.tip * 0.8], to: [p.gap[1], p.y - p.tip * 0.8], label: 'Gap' }],
  }
  const after: NetworkConfig = {
    ...shared,
    ways: [...streets, ...main(true), ...paths],
    stations: stations(p.good, true),
    areas: dense,
    spans: spans(p.good),
  }
  return { before, after }
}

// ---- Buses: stations half a mile (2,640 ft) apart.
const bus = corridor({
  mode: 'bus',
  size: [9600, 5600],
  y: 2800,
  good: [840, 3480, 6120, 8760],
  bad: [1750, 2500, 5150, 7300],
  first: 510,
  every: 660,
  tip: 450,
  back: [1200, 2300],
  collectors: [1, 5, 11],
  gap: [3850, 4950],
  home: [3150, 2000],
  places: [
    { id: 'shops', at: [3480, 3550], kind: 'shop', label: 'Shops' },
    { id: 'school', at: [6120, 2050], kind: 'school', label: 'School' },
    { id: 'offices', at: [8760, 3550], kind: 'center', label: 'Offices' },
  ],
  dense: [660, 700],
  reach: [1],
})

// ---- Light rail: stations one mile (5,280 ft) apart.
const rail = corridor({
  mode: 'train',
  size: [13200, 8000],
  y: 4000,
  good: [1320, 6600, 11880],
  bad: [3000, 4600, 9600],
  first: 880,
  every: 880,
  tip: 650,
  back: [1700, 3100],
  collectors: [1, 7, 11],
  gap: [7100, 8500],
  home: [6160, 2900],
  places: [
    { id: 'school', at: [1320, 2900], kind: 'school', label: 'School' },
    { id: 'shops', at: [6600, 5100], kind: 'shop', label: 'Shops' },
    { id: 'offices', at: [11880, 5100], kind: 'center', label: 'Offices' },
  ],
  dense: [1320, 1150],
  reach: [1, 2],
})

const ft = (c: NetworkConfig) => formatDistance(measureNetwork(c).walkBike ?? 0, 'ft')

const data: ViewerData = {
  id: 'CDR-TAC-06',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  facets: [{ id: 'transit', label: 'Transit', options: [{ id: 'bus', label: 'Buses' }, { id: 'rail', label: 'Light rail' }] }],
  defaultConfig: 'commonway',
  configs: [
    {
      id: 'baseline',
      label: 'A block at a time',
      shortLabel: 'Block by block',
      when: { transit: 'bus' },
      description: `An example drawing, not a study result. A main road runs left to right with bus lanes in its middle. The lanes stop just past a busy crossing near the middle, and buses share with cars. Four stations, A to D, sit unevenly, away from the shops, school and offices. None has a signal crossing. Side streets stop short of the main road, so the walk from the home to station B goes around by a collector: ${ft(bus.before)}. That planning block by block fails this way is the Commonway System's own judgment. No study measuring the harm was found.`,
      config: bus.before,
    },
    {
      id: 'commonway',
      when: { transit: 'bus' },
      description: `The same road and side streets, planned as one line. Bus lanes now run the whole way, with no gap. Stations A to D are half a mile apart, the upper end of the range the Commonway System and NACTO both use, beside the shops, school and offices. Each has a crossing with a traffic signal. More homes and jobs stand in the blocks closest to each station. Walking and biking paths lead straight from the side streets to the stations. The walk from the home to station B is now ${ft(bus.after)}. Streets, places and distances are drawn as an example, and only some side streets are shown.`,
      cite: [4, 5, 7],
      config: bus.after,
    },
    {
      id: 'baseline',
      label: 'A block at a time',
      shortLabel: 'Block by block',
      when: { transit: 'rail' },
      description: `An example drawing, not a study result, at a smaller scale than the bus map. A main road runs left to right with light rail tracks in its middle. Just past a busy crossing near the middle, the trains leave their own tracks and share lanes with cars. Three stations, A to C, sit unevenly, the first two less than half a mile apart, away from the school, shops and offices. None has a signal crossing. The walk from the home to station B goes around by a collector: ${ft(rail.before)}. That planning block by block fails this way is the Commonway System's own judgment.`,
      config: rail.before,
    },
    {
      id: 'commonway',
      when: { transit: 'rail' },
      description: `The same road and side streets, planned as one line. Tracks of their own now run the whole way. Stations A to C are one mile apart, the average in Minneapolis–Saint Paul's guidelines outside the two downtowns, beside the school, shops and offices. Each has a crossing with a traffic signal. More homes and jobs stand around each station. Walking and biking paths lead from the side streets to the stations. The walk from the home to station B is now ${ft(rail.after)}. The Commonway System sets no rail spacing number. Streets and distances are drawn as an example.`,
      cite: [1, 5, 7],
      config: rail.after,
    },
  ],
}

export default data
