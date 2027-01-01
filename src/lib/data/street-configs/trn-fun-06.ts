import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import type { NetworkConfig } from '$lib/viewer/network/types'
import type { ViewerData } from '$lib/viewer/types'

// Funicular, TRN-FUN-06. Citation numbers are this page's own References.
//
// Sourced, all from the page: two cars on one cable, so one helps pull the
//   other, with a motor at one end, and a passing loop or two tracks [10].
//   The Commonway System's own rules: flat floors level with flat platforms, a
//   station at street level on a walking route with a shelter and a bus stop
//   close by, and a stair beside the track where the slope allows.
// TYPICAL, not sourced: every size and slope, the town on the map, and the
//   whole older version. The track is drawn far shorter than a real line.
// The side view has room for one track, so the passing loop is only in words.
// The kit draws a car on a slope with a stepped floor, so the level-floor cars
// stand at their stations, where the track is level.

const [LOW, HIGH] = [-1.9, 26.1]
const good: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'rl', type: 'road', width: 12, z: 0, label: 'Lower street', shortLabel: 'Street' },
    { id: 'pl', type: 'walk', width: 24, z: 0.5, label: 'Level platform', shortLabel: 'Platform' },
    { id: 'ta', type: 'track', along: true, width: 24, z: LOW - 0.02, zEnd: LOW },
    { id: 'tb', type: 'track', width: 50, z: LOW, zEnd: HIGH, label: 'Track' },
    { id: 'tc', type: 'track', along: true, width: 24, z: HIGH, zEnd: HIGH + 0.02 },
    { id: 'pu', type: 'walk', width: 24, z: HIGH + 2.4, label: 'Level platform', shortLabel: 'Platform' },
    { id: 'ru', type: 'road', width: 12, z: HIGH + 1.9, label: 'Upper street', shortLabel: 'Street' },
  ],
  levels: [{ id: 'mr', kind: 'box', x: 138, z: 14, height: 9, thick: 1.5, label: 'Motor room', ground: [{ id: 'fl', type: 'floor', width: 18, z: 0 }] }],
  cables: [{ id: 'rope', sag: 0, line: [[58, LOW + 0.9], [60, LOW + 0.9], [110, HIGH + 0.9], [134, HIGH + 0.9]], label: 'Cable joining the cars' }],
  things: [
    { id: 'c1', type: 'funicular', x: 47.6, on: 'ta', length: 22, label: 'Car at the bottom' },
    { id: 'c2', type: 'funicular', x: 122.4, on: 'tc', length: 22, label: 'Car at the top' },
    { id: 'b1', type: 'bus', x: 6.5, on: 'rl' },
    { id: 'b2', type: 'bus', x: 163.5, on: 'ru' },
    { id: 'sh', type: 'canopy', x: 26, on: 'pl', size: 14 },
    { id: 'sh2', type: 'canopy', x: 144, on: 'pu', size: 14 },
  ],
  people: [
    { who: 'wheelchair', x: 32, on: 'pl', facing: 'right' },
    { who: 'walker', x: 20, on: 'pl', facing: 'right' },
    { who: 'adult-child', x: 26.5, on: 'pl' },
    { who: 'stroller', x: 139, on: 'pu' },
    { who: 'cane', x: 152, on: 'pu', facing: 'right' },
  ],
}
const old: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'rl', type: 'road', width: 12, z: 0, label: 'Lower street', shortLabel: 'Street' },
    { id: 'pl', type: 'walk', width: 20, z: 0.5, label: 'Sidewalk' },
    { id: 'sl', type: 'stairs', width: 10, z: 0.5, zEnd: 5.5, label: 'Steps' },
    { id: 'tb', type: 'track', width: 84, z: 3.5, zEnd: 31.5, label: 'Track' },
    { id: 'su', type: 'stairs', width: 10, z: 33.5, zEnd: 28.5, label: 'Steps' },
    { id: 'pu', type: 'walk', width: 22, z: 28.5, label: 'Sidewalk' },
    { id: 'ru', type: 'road', width: 12, z: 28, label: 'Upper street', shortLabel: 'Street' },
  ],
  cables: [{ id: 'rope', sag: 0, line: [[66, 13.1 - 0.9], [126, 32.3]], label: 'Cable joining the cars' }],
  things: [
    { id: 'c1', type: 'funicular', x: 57, on: 'tb', length: 22, label: 'Car with a stepped floor' },
    { id: 'c2', type: 'funicular', x: 110, on: 'tb', length: 22 },
    { id: 'a1', type: 'car', x: 6.5, on: 'rl' },
    { id: 'a2', type: 'car', x: 163.5, on: 'ru' },
  ],
  people: [{ who: 'wheelchair', x: 28, on: 'pl', facing: 'right' }, { who: 'walker', x: 37, on: 'sl', facing: 'right' }, { who: 'walker-dress', x: 146, on: 'pu', facing: 'left' }],
}

const map = (better: boolean): NetworkConfig => ({
  kind: 'network',
  size: [3960, 2640],
  // The legend's own key for an unlettered line on a cable.
  legend: { 'line:cable|': 'Funicular', ...better ? { path: 'Public stair' } : {} } as NetworkConfig['legend'],
  areas: [{ id: 'slope', kind: 'hill', points: [[-60, 1000], [4020, 1000], [4020, 1640], [-60, 1640]], label: 'Steep hillside' }],
  ways: [
    { id: 'rail', kind: 'train', label: 'Railroad', points: [[-60, 2380], [4020, 2380]] },
    { id: 'low', kind: 'collector', points: [[-60, 1960], [4020, 1960]], label: 'Lower street', transit: better },
    { id: 'high', kind: 'collector', points: [[-60, 640], [4020, 640]], label: 'Upper street', transit: better },
    { id: 'wind', kind: 'local', curve: true, points: [[3300, 1960], [3500, 1560], [2500, 1480], [2480, 1230], [3500, 1140], [3400, 640]], label: 'Road up the hill' },
    { id: 'n1', kind: 'local', points: [[700, -60], [700, 640]] },
    { id: 'n2', kind: 'local', points: [[1500, -60], [1500, 640]] },
    { id: 'n3', kind: 'local', points: [[2500, -60], [2500, 640]] },
    { id: 's1', kind: 'local', points: [[600, 1960], [600, 2260]] },
    { id: 's2', kind: 'local', points: [[1700, 1960], [1700, 2260]] },
    { id: 's3', kind: 'local', points: [[2700, 1960], [2700, 2260]] },
    { id: 'fun', kind: 'cable', points: [[1700, 1900], [1700, 700]], label: 'Funicular' },
    ...better ? [{ id: 'stair', kind: 'path' as const, points: [[1560, 1960], [1560, 640]] as [number, number][], label: 'Public stair' }] : [],
  ],
  stops: [
    { id: 'lo', at: [1700, 1900], label: 'Lower station', kind: better ? 'transfer' : 'stop' },
    { id: 'up', at: [1700, 700], label: 'Upper station', kind: better ? 'transfer' : 'stop' },
    { id: 'train', at: [1700, 2380], label: 'Train station' },
  ],
})

const data: ViewerData = {
  id: 'TRN-FUN-06',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'map', label: 'In the town', kind: 'network-map' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical older line',
      shortLabel: 'Typical',
      description: 'A typical older funicular, not a standard. Two cars share one cable on a steep track, so the one going down helps pull the other up. Each car is built in steps to match the slope, and riders climb more steps at each end to reach a door. Someone using a wheelchair waits on the lower sidewalk and can\'t get on. On the map, the line links a lower and an upper street across a steep hillside, near a train station. No bus runs along either street, and there is no stair beside the track, so a stopped line leaves only the long road up the hill. Sizes, slope and town are made up to show the idea, and the track is drawn far shorter than a real one.',
      cutaway: old,
      config: map(false),
    },
    {
      id: 'commonway',
      description: 'A funicular joins two streets across a steep hillside. Two cars share one cable, turned by a motor in a room at the top, so the one going down helps pull the other up. They pass halfway, on a short loop or on two tracks. Here one car waits at each end. Each car\'s floor is flat and level with a flat platform, so people using wheelchairs and strollers roll straight on from the street. The platforms have a roof for waiting, and buses stop beside them. On the map, buses run along both streets, a train station is close to the lower end, and a public stair beside the track gives a second way up when the line is closed. Sizes, slope and town are made up to show the idea, and the track is drawn far shorter than a real one.',
      cite: [10],
      cutaway: good,
      config: map(true),
    },
  ],
}

export default data
