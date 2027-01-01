import type { CutawayConfig, CutawayThing, GroundPiece } from '$lib/viewer/cutaway/types'
import type { Area, NetworkConfig, Way } from '$lib/viewer/network/types'
import type { ViewerData } from '$lib/viewer/types'
import { transitSide } from '$lib/viewer/cutaway/transit'

// On-Demand and Disability Transit, TRN-ODT-07. Citation numbers are this page's References.
//
// Sourced or decided:
//   paratransit must serve 3/4 mile each side of every bus route [3], drawn here
//   from the routes themselves, round at their ends; it goes with the routes, so
//   cutting one shrinks it; never cut a busy route to pay for on-demand service,
//   book by phone too, keep zones small, every vehicle accessible, the door for
//   riders who need it and a marked, lit pick-up point for others (this page).
// TYPICAL, not sourced: the town, its two routes, the villages and both zones;
//   the small bus, its floor (14 in) and its ramp; every width in the side view.

const MI = 5280
type P = [number, number]
const mi = (...pts: P[]): P[] => pts.map(([x, y]) => [x * MI, y * MI])

const A = mi([1.1, 4.1], [2.6, 3.9], [4.2, 3.6], [6.7, 3.5])
const B = mi([4.7, 1.05], [4.45, 2.3], [4.2, 3.6], [3.9, 6])
const HUB = A[2]
const REACH = 0.75 * MI

const away = (p: P, line: P[]) => Math.min(...line.slice(1).map((b, i) => {
  const a = line[i]
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)))
  return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t)
}))
/** The edge of everything within 3/4 mile of these routes, looked for outward from the point where they meet. */
const within = (routes: P[][]): P[] => Array.from({ length: 180 }, (_, i): P => {
  const [c, s] = [Math.cos(i * Math.PI / 90), Math.sin(i * Math.PI / 90)]
  let r = 6 * MI
  while (!routes.some(l => away([HUB[0] + c * r, HUB[1] + s * r], l) <= REACH)) r -= 40
  return [Math.round(HUB[0] + c * r), Math.round(HUB[1] + s * r)]
})

// The streets under both lines stay whichever lines run.
const roads: Way[] = [
  { id: 'ra', kind: 'local', points: [...mi([-0.2, 4.3]), ...A] },
  { id: 'rb', kind: 'local', points: [...mi([4.95, -0.2]), ...B, ...mi([3.8, 7.2])] },
  { id: 'r1', kind: 'local', points: mi([6.7, 3.5], [8.5, 2.1], [10.8, 1.5]) },
  { id: 'r2', kind: 'local', points: mi([6.7, 3.5], [8.8, 5], [10.8, 5.5]) },
  { id: 'r3', kind: 'local', points: mi([8.5, 2.1], [8.8, 5]) },
  { id: 't1', kind: 'local', points: mi([4.58, 1.65], [5.1, 1.75], [5.2, 2.9], [5.15, 3.56]) },
  { id: 't2', kind: 'local', points: mi([4.354, 2.8], [3.4, 2.95], [3, 3.83], [3.3, 4.8], [4.05, 4.8]) },
]
const towns: Area[] = [
  { id: 'town', kind: 'town', curve: true, points: mi([2, 3.5], [3.2, 2.6], [3.9, 2.2], [4.2, 1], [5.3, 1.1], [5.5, 2.6], [6.5, 3], [6.6, 4], [5.1, 4.5], [4.5, 5.9], [3.4, 5.8], [2.9, 4.9], [2, 4.5]) },
  { id: 'v1', kind: 'town', curve: true, points: mi([8.15, 1.85], [8.8, 1.75], [8.9, 2.3], [8.25, 2.4]), label: 'Village' },
  { id: 'v2', kind: 'town', curve: true, points: mi([8.45, 4.75], [9.1, 4.7], [9.2, 5.3], [8.5, 5.3]), label: 'Village' },
]
const zone = (points: P[]): Area => ({ id: 'zone', kind: 'park', curve: true, points, label: 'On-demand zone' })
const map = (routes: ('a' | 'b')[], area: Area): NetworkConfig => ({
  kind: 'network',
  size: [10.5 * MI, 7 * MI],
  buildings: 'none',
  areas: [area, ...towns, { id: 'para', kind: 'cell', points: within(routes.map(r => r === 'a' ? A : B)), label: 'Paratransit area' }],
  ways: [
    ...roads,
    ...(routes.includes('a') ? [{ id: 'a', kind: 'metro', label: 'Bus line 1', points: A } satisfies Way] : []),
    ...(routes.includes('b') ? [{ id: 'b', kind: 'metro', label: 'Bus line 2', points: B } satisfies Way] : []),
  ],
  stops: [
    ...(routes.length > 1 ? [{ id: 'hub', at: HUB, label: 'Center', kind: 'transfer' as const }] : []),
    { id: 'east', at: A[3], label: 'East End', kind: 'transfer', note: 'Rides meet the bus' },
  ],
  places: [
    { id: 'home', at: [5.1 * MI, 1.75 * MI], kind: 'home', label: 'Disabled rider\'s home' },
  ],
  // 'line:metro|' and 'halt:transfer' are the legend's own keys for a line without a letter and a stop where lines meet.
  legend: { 'local': 'Road', 'town': 'Built-up area', 'cell': 'Paratransit required within 3/4 mile', 'park': 'On-demand zone, open to anyone', 'line:metro|': 'Bus line', 'halt:transfer': 'Change here' } as NetworkConfig['legend'],
})

const both = map(['a', 'b'], zone(mi([6.5, 3.2], [7.6, 1.4], [9.3, 1], [10, 2.6], [10, 5.2], [9, 6.1], [7.8, 5.5], [6.5, 3.9])))
const cut = map(['a'], zone(mi([0.5, 2.6], [2.5, 1], [5, 0.35], [8, 0.5], [10, 1.2], [10.2, 3.5], [9.9, 5.8], [7, 6.5], [3.8, 6.65], [1, 5.8])))

// ---- The pick-up, cut across the street. `x` is the bus's left side; its floor is a level of its own so that the ramp has something to rest on.
const street: GroundPiece = { id: 'ln', type: 'parking', width: 12, z: 0, label: 'Street' }
const scene = (ground: GroundPiece[], more: Partial<CutawayConfig> & { things?: CutawayThing[] }): CutawayConfig => {
  const x = ground.reduce((sum, g) => sum + g.width, 0) + 0.4
  return {
    kind: 'cutaway',
    kit: transitSide,
    ...more,
    ground: [...ground, street],
    things: [...more.things ?? [], { id: 'bus', type: 'bus', x: x + 4.25, on: 'ln', floor: 1.17, label: 'Small accessible bus' }],
    levels: [{ id: 'in', kind: 'bridge', x: x + 0.4, z: 1.17, thick: 0.2, piers: [], ground: [{ id: 'fl', type: 'floor', width: 7.6, z: 0 }] }],
    links: [{ id: 'ramp', kind: 'ramp', from: { on: 'sw', x: x - 4.4 }, to: { on: 'in/fl', x: x + 0.5 }, label: 'Ramp' }],
  }
}
const door = scene([
  { id: 'hm', type: 'floor', width: 12, z: 0.5, label: 'Home' },
  { id: 'path', type: 'walk', width: 8, z: 0.5, label: 'Path, no step', shortLabel: 'Path' },
  { id: 'sw', type: 'walk', width: 12, z: 0.5, label: 'Sidewalk' },
], {
  structures: [{ id: 'house', x: 0, width: 12, floors: [{ id: 'g', height: 9, use: 'home' }], walls: { right: 'glass' } }],
  people: [{ who: 'wheelchair', x: 24.5, on: 'sw', facing: 'right' }, { who: 'walker', x: 20.6, on: 'sw', facing: 'right' }],
})
const point = scene([
  { id: 'pt', type: 'planting', width: 4, z: 0.5, label: 'Planting', shortLabel: 'Plants' },
  { id: 'sw', type: 'walk', width: 20, z: 0.5, label: 'Sidewalk' },
], {
  things: [
    { id: 'light', type: 'street-light', x: 1.6, on: 'pt', size: 14, label: 'Light' },
    { id: 'seat', type: 'bench', x: 6.2, on: 'sw', label: 'Seat' },
    { id: 'sign', type: 'sign', x: 12.4, on: 'sw', label: 'Pick-up sign' },
  ],
  people: [{ who: 'cane', x: 9.4, on: 'sw', facing: 'right' }, { who: 'adult-child', x: 16.4, on: 'sw' }],
})
const roadside: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'gr', type: 'grass', width: 14, z: 0, label: 'Grass' },
    { id: 'sh', type: 'road', width: 4, z: 0, surface: 'gravel', label: 'Shoulder' },
    street,
  ],
  things: [{ id: 'car', type: 'car', x: 23.4, on: 'ln', label: 'Car with no ramp' }],
  people: [{ who: 'wheelchair', x: 9, on: 'gr', facing: 'right' }, { who: 'cane', x: 4.5, on: 'gr', facing: 'right' }],
}

const MAP = 'A town with two bus lines that cross at its center. Around both, 3/4 mile to each side, is the area where federal law requires paratransit: rides for disabled people who can\'t use the bus. The disabled rider\'s home on the map is inside it. Beyond the last stop lie two villages, too thinly settled for a bus. A small on-demand zone covers them. Anyone there can book a ride, by phone or by app, to the last stop, where it meets the bus.'

const data: ViewerData = {
  id: 'TRN-ODT-07',
  views: [
    { id: 'map', label: 'Map', kind: 'network-map' },
    { id: 'side', label: 'The pick-up', kind: 'cutaway' },
  ],
  facets: [{
    id: 'where',
    label: 'Pick-up',
    default: 'door',
    view: 'side',
    options: [{ id: 'door', label: 'At the door' }, { id: 'point', label: 'At a pick-up point' }],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'App rides instead of a bus',
      shortLabel: 'App only',
      description: 'A typical mistake, drawn as an example. To pay for app-booked rides across the whole area, the town has cut one of its two bus lines. Its riders must now book and wait. Across the US, a booked ride costs an agency about six times what a bus trip does, on average. The area where paratransit is required, 3/4 mile each side of a bus line, goes with the line. The disabled rider\'s home on the map is now outside it. At the pick-up there is no sidewalk, sign, light or seat, only grass and a gravel shoulder. The car that comes has no ramp, so the wheelchair user can\'t board. Someone without a smartphone can\'t book at all.',
      cite: [3, 8],
      config: cut,
      cutaway: roadside,
    },
    {
      id: 'commonway',
      when: { where: 'door' },
      description: `${MAP} At the pick-up, a small accessible bus stops outside a disabled rider's home. The path from the door has no step, and a ramp bridges the curb to the bus floor. The town, the bus and the widths are only examples.`,
      cite: [3],
      config: both,
      cutaway: door,
    },
    {
      id: 'commonway',
      when: { where: 'point' },
      description: `${MAP} At the pick-up point, people who can walk a little meet the bus on a sidewalk, with a sign, a light and a seat. The bus here has a ramp too. The town, the bus and the widths are only examples.`,
      cite: [3],
      config: both,
      cutaway: point,
    },
  ],
}

export default data
