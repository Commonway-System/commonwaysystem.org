import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig, SiteRow } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'

// Secure Bike Parking / Bike Station, FAC-SBP-10. Citation numbers are this
// page's own References.
//
// Sourced or decided:
//   two-level racks that help lift, lockers at 22 sq ft each (3.4 by 6.5 ft)
//   and 41 sq ft for a block of four [1]; 5 to 10% of station spaces for cargo
//   and other odd-sized bikes (4 of 52) [4]; first day free at stations, lockers
//   may charge by the hour (docs/decisions.md, "Secure bike parking"); 8 ft
//   aisle between racks, from the appendix of [1] (the page doesn't state it).
// TYPICAL, not sourced: how many bikes (52, 26, 8), room sizes, where the desk
//   and door sit, the homes above the cage, the lockers' place on a sidewalk,
//   the whole "Open racks" comparison. No Dutch version: ref 4 gives no layout.

type Kind = 'station' | 'cage' | 'lockers'

// ---- Side view: cut across the aisle, or across the sidewalk at a locker.

const room = (kind: 'station' | 'cage'): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 8, z: 0.5, label: 'Sidewalk' },
    { id: 'fl', type: 'walk', width: 24, z: 0.5, label: kind === 'station' ? 'Bike station' : 'Bike cage' },
  ],
  structures: [{
    id: 'rm',
    x: 8,
    width: 24,
    floors: kind === 'station'
      ? [{ id: 'f', height: 12, use: 'bikes' }]
      : [{ id: 'f', height: 11, use: 'bikes' }, { id: 'h', height: 10, use: 'home', label: 'Homes above' }],
    walls: { left: 'solid', right: 'solid' },
  }],
  things: [
    { id: 'a', type: 'two-tier', x: 12.2, on: 'rm/f', facing: 'left', label: 'Two-level racks' },
    { id: 'b', type: 'two-tier', x: 27.4, on: 'rm/f', label: 'Two-level racks' },
  ],
  people: [{ who: 'cyclist', x: 3.5, on: 'sw' }, { who: 'walker', x: 19.8, on: 'rm/f' }],
  spans: [{ id: 'aisle', from: 15.8, to: 23.8, z: 9.6, label: 'Aisle' }],
})

const openRoom: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 8, z: 0.5, label: 'Sidewalk' },
    { id: 'fl', type: 'walk', width: 24, z: 0.5, label: 'Open racks' },
  ],
  things: [
    { id: 'r1', type: 'bike-rack', x: 12.2, on: 'fl', label: 'Open racks' },
    { id: 'r2', type: 'bike-rack', x: 20, on: 'fl', label: 'Open racks' },
    { id: 'r3', type: 'bike-rack', x: 27.8, on: 'fl', label: 'Open racks' },
  ],
  people: [{ who: 'walker', x: 3.5, on: 'sw' }],
}

const lockerSide = (locked: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'pad', type: 'walk', width: 9, z: 0.5, label: locked ? 'Lockers' : 'Open racks', shortLabel: locked ? 'Lockers' : 'Racks' },
    { id: 'sw', type: 'walk', width: 10, z: 0.5, label: 'Sidewalk' },
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Street' },
  ],
  things: [
    locked
      ? { id: 'lk', type: 'locker', x: 4.5, on: 'pad', facing: 'left', label: 'Locker' }
      : { id: 'r1', type: 'bike-rack', x: 4.5, on: 'pad', label: 'Open racks' },
    { id: 'car', type: 'car', x: 24, on: 'ln' },
  ],
  people: [{ who: 'walker-dress', x: 11, on: 'sw', facing: 'left' }],
})

// ---- Top down.

const open = (id: string, at: [number, number], count: number, facing: 'up' | 'down'): SiteRow =>
  ({ id, type: 'rack', at, count, pitch: 3, facing, label: 'Open racks', rank: 1 })

const station = (locked: boolean): SiteConfig => ({
  kind: 'site',
  size: [87, 46],
  ground: 'walk',
  areas: [
    { id: 'sta', type: 'building', box: [0, 0, 18, 36], label: 'Station', doors: [{ at: [18, 17], width: 8 }] },
    ...(locked
      ? [
          { id: 'room', type: 'room' as const, box: [26, 3, 57, 24] as [number, number, number, number], doors: [{ at: [26, 15] as [number, number], width: 6 }], label: 'Bike station', rank: 1 as const },
          { id: 'desk', type: 'walk' as const, box: [27, 4, 4, 7] as [number, number, number, number], surface: 'brick' as const, label: 'Staffed desk' },
        ]
      : []),
  ],
  rows: locked
    ? [
        { id: 'a', type: 'two-tier', at: [32, 4.5], count: 24, facing: 'up', label: 'Two-level racks', rank: 1 },
        { id: 'b', type: 'two-tier', at: [32, 19], count: 24, facing: 'down', label: 'Two-level racks' },
        { id: 'cargo', type: 'rack', at: [70, 4.5], count: 2, pitch: 5.5, facing: 'up', label: 'Spaces for cargo bikes', full: 1 },
      ]
    : [open('o1', [30, 6], 13, 'up'), open('o2', [30, 24], 13, 'down')],
  figures: locked
    ? [{ who: 'walker', at: [29, 8], turn: -90 }, { who: 'walker', at: [48, 15], turn: 90 }]
    : [{ who: 'walker', at: [25, 18], turn: -90 }, { who: 'adult-child', at: [50, 40], turn: 90 }],
  routes: locked
    ? [
        { id: 'in', by: 'bike', line: [[6, 42], [22, 42], [22, 13], [30, 13]], label: 'Walk the bike in' },
        { id: 'out', by: 'walk', line: [[30, 17.5], [19, 17.5]], label: 'To trains' },
      ]
    : [],
  spans: locked ? [{ id: 'aisle', from: [64, 11], to: [64, 19], label: 'Aisle', rank: 1 }] : [],
})

const cage = (locked: boolean): SiteConfig => ({
  kind: 'site',
  size: [58, 38],
  ground: 'walk',
  areas: [
    { id: 'homes', type: 'building', box: [0, 0, 14, 34], label: 'Homes', doors: [{ at: [14, 17] }] },
    ...(locked ? [{ id: 'room', type: 'room' as const, box: [22, 3, 34, 24] as [number, number, number, number], doors: [{ at: [22, 15] as [number, number], width: 5, label: 'Card door' }], label: 'Bike cage', rank: 1 as const }] : []),
  ],
  rows: locked
    ? [
        { id: 'a', type: 'two-tier', at: [27, 4.5], count: 12, facing: 'up', label: 'Two-level racks', rank: 1 },
        { id: 'b', type: 'two-tier', at: [27, 19], count: 12, facing: 'down', label: 'Two-level racks' },
        { id: 'cargo', type: 'rack', at: [48, 4.5], count: 1, pitch: 5, facing: 'up', label: 'Spaces for cargo bikes', full: 1 },
      ]
    : [open('o1', [28, 6], 7, 'up'), open('o2', [29.5, 22], 6, 'down')],
  figures: [{ who: 'walker', at: [18, 17], turn: -90 }],
  spans: locked ? [{ id: 'aisle', from: [49, 11], to: [49, 19], label: 'Aisle', rank: 1 }] : [],
})

const lockerPlan = (locked: boolean): SiteConfig => ({
  kind: 'site',
  size: [48, 29],
  ground: 'walk',
  streets: [{
    id: 'st',
    along: 'x',
    at: 9,
    cast: 'none',
    segments: [
      { id: 'sw', type: 'sidewalk', width: 10, label: 'Sidewalk' },
      { id: 'ln', type: 'travel-lane', width: 10, direction: 'both', label: 'Street' },
    ],
  }],
  rows: [locked
    ? { id: 'lockers', type: 'locker', at: [10, 1.5], count: 8, pitch: 3.4, facing: 'up', label: 'Bike lockers', rank: 1 }
    : { id: 'o1', type: 'rack', at: [17, 2], count: 4, pitch: 3.5, facing: 'up', label: 'Open racks', rank: 1, full: 1 }],
  figures: [{ who: 'walker', at: [22, 13], turn: 180 }, { who: 'sedan', at: [30, 24], turn: -90 }],
  spans: locked ? [{ id: 'deep', from: [40, 1.5], to: [40, 8], label: 'Locker depth', rank: 1 }] : [],
})

const entry = (id: 'baseline' | 'commonway', kind: Kind, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id, ...(id === 'baseline' ? { label: 'Open racks' } : {}), when: { kind }, config, cutaway, description, cite })

const data: ViewerData = {
  id: 'FAC-SBP-10',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'kind',
    label: 'Kind of parking',
    default: 'station',
    options: [
      { id: 'station', label: 'Bike station' },
      { id: 'cage', label: 'Cage or bike room' },
      { id: 'lockers', label: 'Lockers' },
    ],
  }],
  configs: [
    entry('baseline', 'station', station(false), openRoom, 'Typical open racks outside a train station. The same 52 bikes are locked at U-shaped racks on the pavement, with no roof, door or staff. Anyone can walk up to them. A bike left here all day is open to theft and rain, and racks like these fill with bikes that may not move for weeks. There is no room set aside for cargo bikes or other large ones. The number of bikes and the layout are typical examples, not a standard.', []),
    entry('baseline', 'cage', cage(false), openRoom, 'Typical open racks beside homes. The same 26 bikes are locked at U-shaped racks outdoors, with no roof, door or lock on the space. Anyone can walk up to them. Bikes kept here overnight are open to theft and weather. Cargo bikes and other large bikes have no space of their own and take up more than one place at a rack. The number of bikes and the layout are typical examples, not a standard. Racks like these suit short stops.', []),
    entry('baseline', 'lockers', lockerPlan(false), lockerSide(false), 'Typical open racks on a sidewalk beside a street. Eight bikes, as many as the lockers would hold, are locked to U-shaped racks with no cover. Anyone can reach them. A bike left here all day is open to theft of the whole bike or its parts, and to rain and sun. Short stops work well at racks like these, but long stays call for something locked. The number of bikes, their place and the layout are only typical examples.', []),
    entry('commonway', 'station', station(true), room('station'), 'A watched bike station beside a train station entrance. Two-level racks help lift bikes to the upper level, with an 8 ft aisle between them. Some spaces at ground level hold cargo bikes and other odd-sized bikes. A Dutch station guideline sets aside 5 to 10% of spaces for them. A staffed desk by the door keeps watch. Riders walk their bikes in, then go on to the trains. The first day is free, with a small charge after that, the Commonway System\'s rule drawn from Dutch practice. The 52 bikes and room size are typical.', [1, 4]),
    entry('commonway', 'cage', cage(true), room('cage'), 'A locked bike cage, or bike room, in a garage or beside homes. A key, keypad or card opens the door, and cameras often watch the room. Two-level racks help lift bikes to the upper level, with an 8 ft aisle between them. A space at ground level holds cargo bikes and other large bikes. Membership works best where the people using it share a building or an employer. It suits places where bikes stay for many hours. The 26 bikes, room size and homes above are typical examples.', [1]),
    entry('commonway', 'lockers', lockerPlan(true), lockerSide(true), 'A row of bike lockers on a sidewalk. Each locker holds one bike behind its own door, out of the rain and out of reach. Lockers can also go in plazas, garages and stations, and can be shared on demand. One locker takes about 22 sq ft. A block of four built to fit together can take about 41 sq ft, less than this row. Lockers may charge a small hourly fee from the start. The eight lockers drawn and where they stand are typical examples.', [1]),
  ],
}

export default data
