import type { CutawayConfig, GroundPiece, Structure } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import type { NetworkConfig, Stop, Time, Way } from '$lib/viewer/network/types'
import type { ViewerData } from '$lib/viewer/types'

// Metro Line, TRN-MET-01. Citation numbers are this page's own References.
//
// Sourced or decided, all from the page: nothing crosses the tracks at their
//   level [1]; the order rail corridor, viaduct, tunnel, and a walking and
//   biking link about every 330 ft over ground-level tracks (the Commonway
//   System's own); a train every 3 minutes on a shared section and every 6 on
//   each of two branches, as on Vancouver's Canada Line [3]; 6 minutes at most
//   by day on every branch (the Commonway System's own target); a change
//   across one platform. In the typical map, 12 minutes on each line is
//   Washington, DC's daytime minimum [2]; three such lines on one section work
//   out to a train every 4 minutes there.
// Decided (docs/decisions.md): the middle of a freeway is discouraged; 7 ft
//   bike lanes next to the sidewalk.
// TYPICAL, not sourced: every other size (tracks 15 ft apart, the trench 20 ft
//   deep, the 31 ft viaduct and its 20 ft of clear height, the tunnel's depth,
//   the streets, buildings and freeway), and the whole imaginary town on the
//   map, its stations and the distances between them.

// ---- Side view: a cut across the tracks.
type Where = 'corridor' | 'viaduct' | 'tunnel'

const building = (id: string, x: number, width: number, side: 'left' | 'right', shop: boolean): Structure => ({
  id,
  x,
  width,
  z: 0.5,
  walls: { left: shop && side === 'right' ? 'glass' : 'solid', right: shop && side === 'left' ? 'glass' : 'solid' },
  roof: 'flat',
  floors: [{ id: 'g', height: 12, use: shop ? 'shop' : 'home' }, { id: 'h1', height: 10, use: 'home' }, { id: 'h2', height: 10, use: 'home' }],
})
const piece = (id: string, type: GroundPiece['type'], width: number, z: number, label?: string, shortLabel?: string): GroundPiece => ({ id, type, width, z, ...(label && { label }), ...(shortLabel && { shortLabel }) })
const TRAIN = { type: 'train' as const, floor: 3.25 }

const corridor: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    piece('bl', 'floor', 24, 0.5),
    piece('pl', 'walk', 14, 0.5, 'Walking and biking path', 'Path'),
    piece('gl', 'grass', 8, 0.5),
    piece('ta', 'track', 16, -20),
    piece('tb', 'track', 16, -20),
    piece('gr', 'grass', 8, 0.5),
    piece('pr', 'walk', 14, 0.5, 'Walking and biking path', 'Path'),
    piece('br', 'floor', 24, 0.5),
  ],
  structures: [building('hl', 0, 24, 'left', false), building('hr', 100, 24, 'right', false)],
  levels: [{ id: 'link', kind: 'bridge', x: 38, z: 0.5, thick: 3, piers: [], level: true, label: 'Walking and biking bridge', ground: [{ ...piece('dk', 'walk', 48, 0), handrail: true }] }],
  things: [
    { id: 'm1', ...TRAIN, x: 54, on: 'ta', facing: 'left', label: 'Metro train' },
    { id: 'm2', ...TRAIN, x: 70, on: 'tb', facing: 'right' },
  ],
  people: [
    { who: 'cane', x: 29, on: 'pl', facing: 'right' },
    { who: 'wheelchair', x: 46, on: 'link/dk', facing: 'right' },
    { who: 'adult-child', x: 58, on: 'link/dk' },
    { who: 'walker', x: 74, on: 'link/dk', facing: 'left' },
    { who: 'cyclist', x: 92, on: 'pr' },
  ],
  heights: [{ id: 'deep', x: 83, from: 0.5, to: -20, label: 'Trench depth' }],
  top: 34,
}

const viaduct: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    piece('bl', 'floor', 18, 0.5),
    piece('pl', 'walk', 10, 0.5, 'Sidewalk', 'Walk'),
    piece('kl', 'bike-lane', 7, 0.25, 'Bike lane', 'Bike'),
    piece('sl', 'planting', 6, 0.5),
    piece('rl', 'road', 14, 0, 'Street'),
    piece('md', 'planting', 30, 0.5, 'Planted median'),
    piece('rr', 'road', 14, 0, 'Street'),
    piece('sr', 'planting', 6, 0.5),
    piece('kr', 'bike-lane', 7, 0.25, 'Bike lane', 'Bike'),
    piece('pr', 'walk', 10, 0.5, 'Sidewalk', 'Walk'),
    piece('br', 'floor', 18, 0.5),
  ],
  structures: [building('hl', 0, 18, 'left', true), building('hr', 122, 18, 'right', true)],
  levels: [{ id: 'via', kind: 'bridge', x: 54.5, z: 25, thick: 5, parapet: 3.5, label: 'Concrete viaduct', ground: [piece('ta', 'track', 15.5, 0), piece('tb', 'track', 15.5, 0)] }],
  things: [
    { id: 'm1', ...TRAIN, x: 62.5, on: 'via/ta', facing: 'left', label: 'Metro train' },
    { id: 'm2', ...TRAIN, x: 77.5, on: 'via/tb', facing: 'right' },
    { id: 'tl', type: 'tree', x: 38, on: 'sl', size: 22 },
    { id: 'tr', type: 'tree', x: 102, on: 'sr', size: 22 },
    { id: 'c1', type: 'car', x: 49, on: 'rl' },
    { id: 'c2', type: 'bus', x: 91, on: 'rr' },
  ],
  people: [
    { who: 'adult-child', x: 23, on: 'pl' },
    { who: 'cyclist', x: 31.5, on: 'kl' },
    { who: 'cyclist', x: 108.5, on: 'kr' },
    { who: 'wheelchair', x: 117, on: 'pr', facing: 'left' },
  ],
  heights: [{ id: 'clear', x: 57.5, from: 0, to: 20, label: 'Clear height' }],
  top: 40,
}

const tunnel: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    piece('bl', 'floor', 26, 0.5),
    piece('pl', 'walk', 12, 0.5, 'Sidewalk'),
    piece('sl', 'planting', 6, 0.5),
    piece('rl', 'road', 20, 0, 'Street'),
    piece('sr', 'planting', 6, 0.5),
    piece('pr', 'walk', 12, 0.5, 'Sidewalk'),
    piece('br', 'floor', 26, 0.5),
  ],
  structures: [building('hl', 0, 26, 'left', true), building('hr', 82, 26, 'right', true)],
  // A piece as high as the room is a wall between the tracks.
  levels: [{ id: 'tun', kind: 'box', x: 38.5, z: -23, height: 15, label: 'Shallow tunnel', ground: [piece('ta', 'track', 15, 0), piece('wall', 'floor', 1, 15), piece('tb', 'track', 15, 0)] }],
  things: [
    { id: 'm1', ...TRAIN, x: 46, on: 'tun/ta', facing: 'left', label: 'Metro train' },
    { id: 'm2', ...TRAIN, x: 62.5, on: 'tun/tb', facing: 'right' },
    { id: 'tl', type: 'tree', x: 41, on: 'sl', size: 22 },
    { id: 'tr', type: 'tree', x: 67, on: 'sr', size: 22 },
    { id: 'c1', type: 'car', x: 49, on: 'rl', facing: 'left' },
    { id: 'c2', type: 'bus', x: 59, on: 'rl' },
  ],
  people: [
    { who: 'walker-dress', x: 29, on: 'pl', facing: 'right' },
    { who: 'adult-child', x: 35, on: 'pl' },
    { who: 'wheelchair', x: 74, on: 'pr', facing: 'left' },
    { who: 'cane', x: 78, on: 'pr', facing: 'left' },
  ],
  heights: [{ id: 'deep', x: 93, from: 0, to: -23, label: 'Depth' }],
  top: 36,
}

const lanes = (s: string): GroundPiece[] => [piece(`s${s}1`, 'road', 10, 0), piece(`f${s}`, 'road', 36, 0, 'Freeway lanes', 'Freeway'), piece(`s${s}2`, 'road', 8, 0)]
const freeway: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [piece('gl', 'grass', 8, 0), ...lanes('l'), piece('ta', 'track', 16, 0), piece('tb', 'track', 16, 0), ...lanes('r').reverse(), piece('gr', 'grass', 8, 0)],
  levels: [{ id: 'long', kind: 'bridge', x: 0, z: 22, thick: 4, piers: [5, 151], label: 'Long bridge to walk across', ground: [{ ...piece('dk', 'walk', 156, 0), handrail: true }] }],
  things: [
    { id: 'm1', ...TRAIN, x: 70, on: 'ta', facing: 'left', label: 'Metro train' },
    { id: 'm2', ...TRAIN, x: 86, on: 'tb', facing: 'right' },
    { id: 'w1', type: 'concrete-barrier', x: 60, on: 'sl2' },
    { id: 'w2', type: 'concrete-barrier', x: 96, on: 'sr2' },
    ...([[24, 'truck'], [36, 'car'], [48, 'car']] as const).map(([x, type], i) => ({ id: `l${i}`, type, x, on: 'fl', facing: 'left' as const })),
    ...([[108, 'car'], [120, 'car'], [132, 'truck']] as const).map(([x, type], i) => ({ id: `r${i}`, type, x, on: 'fr' })),
  ],
  people: [{ who: 'walker', x: 40, on: 'long/dk', facing: 'right' }, { who: 'cane', x: 112, on: 'long/dk', facing: 'left' }],
  top: 30,
}
const SIDE: Record<Where, CutawayConfig> = { corridor, viaduct, tunnel }

// ---- Line map: an imaginary town 8 miles across.
const AREAS: NetworkConfig['areas'] = [
  { id: 'river', kind: 'water', curve: true, points: [[-900, 20300], [9000, 19300], [19000, 21800], [30000, 20600], [43500, 23300], [43500, 25800], [30000, 23100], [19000, 24400], [9000, 21900], [-900, 23000]], label: 'River' },
  { id: 'core', kind: 'dense', points: [[13200, 11200], [25600, 11200], [25600, 17600], [13200, 17600]], label: 'City center' },
]
const BRANCH: [number, number] = [29600, 13100]
const line = (good: boolean): Way[] => [
  { id: 'a', kind: 'metro', line: 'A', label: 'Line A', curve: true, points: [[2600, 14000], [21120, 14000], [25000, 13900], BRANCH, [34000, 11000], [39600, 7600]] },
  { id: 'a2', kind: 'metro', line: 'A', label: 'Line A', curve: true, points: [BRANCH, [33200, 14300], [36800, 17000], [40000, 17600]] },
  ...(good
    ? [{ id: 'b', kind: 'metro', line: 'B', label: 'Line B', alt: true, curve: true, points: [[16500, 1900], [16900, 7600], [17600, 12200], [19600, 14420], [23600, 14420], [26300, 16800], [25800, 20400], [23600, 26300]] } satisfies Way]
    : [
        { id: 'b', kind: 'metro', line: 'B', label: 'Line B', alt: true, curve: true, points: [[16500, 1900], [16900, 7600], [17600, 11800]] } satisfies Way,
        { id: 'a3', kind: 'metro', line: 'A', label: 'Third branch', curve: true, points: [[21120, 14000], [25400, 15900], [25800, 20400], [23600, 26300]] } satisfies Way,
      ]),
]
const WALK = 2640
const stops = (good: boolean): Stop[] => [
  { id: 'west', at: [2600, 14000], label: 'West End', walk: WALK },
  { id: 'market', at: [15000, 14000], label: 'Market', walk: WALK },
  { id: 'central', at: [21120, 14000], label: 'Central', walk: WALK, ...(good && { kind: 'transfer' as const, note: 'Same-platform change' }) },
  { id: 'junction', at: BRANCH, label: 'Junction', walk: WALK },
  { id: 'hill', at: [39600, 7600], label: 'Hillside', walk: WALK },
  { id: 'port', at: [40000, 17600], label: 'Port', walk: WALK },
  { id: 'north', at: [16500, 1900], label: 'North Park', walk: WALK },
  { id: 'univ', at: [16900, 7600], label: 'University', walk: WALK },
  ...(good ? [] : [{ id: 'court', at: [17600, 11800], label: 'Court', walk: WALK } satisfies Stop]),
  { id: 'south', at: [23600, 26300], label: 'Southgate', walk: WALK },
]
const every = (id: string, from: string, to: string, n: number, on?: string): Time => ({ id, from, to, text: `every ${n} min`, ...(on && { on }) })
const map = (good: boolean): NetworkConfig => ({
  kind: 'network',
  size: [42240, 28160],
  buildings: 'none',
  areas: AREAS,
  ways: line(good),
  stops: stops(good),
  times: [
    every('t-trunk', 'west', 'market', good ? 3 : 4, 'a'),
    every('t-hill', 'junction', 'hill', good ? 6 : 12, 'a'),
    every('t-port', 'junction', 'port', good ? 6 : 12, 'a2'),
    every('t-north', 'north', 'univ', good ? 6 : 12, 'b'),
    every('t-south', 'central', 'south', good ? 6 : 12, good ? 'b' : 'a3'),
  ],
  legend: { metro: 'Metro line' },
})

const MAP_TEXT = 'On the map, two lines cross an imaginary town. Line A has a train every 3 minutes on its shared section and every 6 on each of its two branches, as on Vancouver’s Canada Line at peak. Line B has one every 6 minutes. Where they meet, people change trains by walking across one platform.'
const WHERE: Record<Where, string> = {
  corridor: 'A metro in an existing rail corridor, the first place to look. Two tracks run in an open trench between homes, and trains have them to themselves. People walking, biking and using wheelchairs pass over on a level bridge, with one about every 330 ft where possible.',
  viaduct: 'A metro raised on a slim concrete viaduct, the second choice, along a wide street. Trains run above everything and nobody waits for them. Light reaches the planted median below, which is not a parking lot, and the sidewalks, bike lanes, trees and shops carry on at both sides.',
  tunnel: 'A metro in a shallow tunnel, the choice where streets are narrow and buildings close. Two tracks run just under the street, and the sidewalks, trees, shops and homes above are untouched. A tunnel costs 4 to 6 times as much as tracks on the ground.',
}

const data: ViewerData = {
  id: 'TRN-MET-01',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'map', label: 'Line map', kind: 'network-map' },
  ],
  facets: [{
    id: 'tracks',
    label: 'Where the tracks run',
    view: 'side',
    options: [{ id: 'corridor', label: 'Rail corridor' }, { id: 'viaduct', label: 'Viaduct' }, { id: 'tunnel', label: 'Shallow tunnel' }],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, in a freeway',
      shortLabel: 'Typical',
      description: 'A typical US metro line, not a standard. The tracks run in the middle of a freeway, between six lanes of traffic. Nothing crosses them, but no homes or shops are close by either, and the only way over is a long bridge. On the map, one line splits into three long branches. Each branch gets a train only every 12 minutes, although the section they share has one every 4. A second line stops short of the first, so changing trains means going up to the street and walking to another station. Twelve minutes is the longest wait Washington, DC allows on each line by day. All sizes, and the town on the map, are typical.',
      cite: [2],
      config: map(false),
      cutaway: freeway,
    },
    ...(Object.keys(SIDE) as Where[]).map(w => ({
      id: 'commonway' as const,
      when: { tracks: w },
      description: `${WHERE[w]} ${MAP_TEXT} Sizes and the town are typical.`,
      cite: w === 'tunnel' ? [3, 5] : [3],
      config: map(true),
      cutaway: SIDE[w],
    })),
  ],
}

export default data
