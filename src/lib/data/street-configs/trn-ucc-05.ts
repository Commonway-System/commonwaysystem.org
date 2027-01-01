import type { CutawayConfig, CutawayThing } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import type { NetworkConfig } from '$lib/viewer/network/types'
import type { ViewerData } from '$lib/viewer/types'

// Urban Cable Car, TRN-UCC-05. Citation numbers are this page's own References.
//
// Sourced, all from the page: gondola (many small cabins for 8 or 10 people
//   that slow to a crawl in stations) and aerial tram (two large cars going
//   back and forth) [1]; platforms often upstairs [1]; single tube towers [1].
//   The Commonway System's own rules: an elevator or ramp and a floor level
//   with the platform at every station, a start at rapid transit or a busy
//   center, one fare.
// TYPICAL, not sourced: every size, the river and hill, the town on the map and
//   the whole sightseeing version. The crossing is drawn far shorter and lower
//   than a real one, so that the cabins can be seen.

type Kind = 'gondola' | 'tram' | 'sights'
const UP = 14.5
const HILL = 40.5
/** Cabin floor under its cable: gondola 13.5 ft, tram 24 (the kit's own sizes). */
const side = (k: Kind): CutawayConfig => {
  const hang = k === 'tram' ? 24 : 13.5
  const [a, b] = [UP + hang, HILL + hang]
  const good = k !== 'sights'
  const cabins: CutawayThing[] = k === 'tram'
    ? [{ id: 'g0', type: 'tram', x: 91, on: 'rope', length: 18 }, { id: 'g2', type: 'tram', x: 121, on: 'rope', length: 18, label: 'Large cabin' }]
    : [
        { id: 'g0', type: 'gondola', x: 43, on: 'r0' },
        { id: 'g1', type: 'gondola', x: 83, on: 'rope', label: 'Small cabin' },
        { id: 'g2', type: 'gondola', x: 116, on: 'rope', label: 'Small cabin' },
        { id: 'g3', type: 'gondola', x: 176, on: 'r1' },
      ]
  const t1 = a + 14
  const t2 = b + 10
  return {
    kind: 'cutaway',
    kit: transitSide,
    ground: [
      { id: 'rd', type: good ? 'road' : 'parking', width: 12, z: 0, label: good ? 'Bus stop' : 'Parking', shortLabel: good ? 'Bus' : 'Cars' },
      { id: 'pz', type: 'walk', width: 42, z: 0.5, label: 'Lower station' },
      { id: 'gr', type: 'grass', width: 14, z: 0.5 },
      { id: 'rv', type: 'water', width: 44, z: -4, deep: 10, label: 'River' },
      { id: 'hl', type: 'grass', width: 42, z: 0.5, zEnd: HILL, label: 'Steep hill' },
      { id: 'tp', type: 'walk', width: 40, z: HILL, label: 'Upper station' },
    ],
    structures: [
      { id: 'lo', x: 14, width: 38, z: 0.5, roof: 'flat', walls: { left: 'open', right: 'open' }, floors: [{ id: 'g', use: 'open', height: 14 }, { id: 'p', use: 'open', height: hang + 4 }] },
      { id: 'up', x: 158, width: 34, z: HILL, roof: 'flat', walls: { left: 'open', right: 'open' }, floors: [{ id: 'p', use: 'open', height: hang + 4 }] },
    ],
    links: [
      ...good ? [{ id: 'el', kind: 'elevator' as const, x: 20, width: 7, stops: ['pz', 'lo/p'], label: 'Elevator' }] : [],
      { id: 'st', kind: 'stairs', from: { on: 'pz', x: good ? 48 : 46 }, to: { on: 'lo/p', x: good ? 25 : 21 }, label: good ? undefined : 'Stairs only' },
    ],
    cables: [{ id: 'r0', sag: 0, line: [[32, a], [52, a], [62, t1]] }, { id: 'r1', sag: 0, line: [[140, t2], [158, b], [184, b]] }, { id: 'rope', line: [[62, t1], [140, t2]], sag: 1.5, label: k === 'tram' ? 'Track cable' : 'Moving cable' }],
    things: [
      ...cabins,
      { id: 't1', type: 'tower', x: 62, on: 'gr', size: t1 - 0.5, label: 'Tower' },
      { id: 't2', type: 'tower', x: 140, on: 'hl', size: t2 - (0.5 + 40 * 28 / 42) },
      good ? { id: 'bus', type: 'bus', x: 6.5, on: 'rd' } : { id: 'car', type: 'car', x: 6.5, on: 'rd' },
    ],
    people: [
      { who: 'wheelchair', x: good ? 29 : 17, on: good ? 'lo/p' : 'pz', facing: 'right' },
      { who: 'walker', x: 35, on: 'lo/p', facing: 'right' },
      ...good ? [{ who: 'walker-dress' as const, x: 50.5, on: 'pz', facing: 'left' as const }] : [],
      { who: 'adult-child', x: 166, on: 'up/p' },
      { who: 'cane', x: 188, on: 'up/p', facing: 'right' },
    ],
  }
}

const map = (good: boolean): NetworkConfig => ({
  kind: 'network',
  size: [10560, 7040],
  buildings: 'none',
    areas: [
    { id: 'slope', kind: 'hill', curve: true, points: [[5200, -500], [11200, -500], [11200, 5200], [8600, 4700], [6000, 2900]] },
    { id: 'rv', kind: 'water', curve: true, points: [[3500, -300], [4000, 1800], [4300, 3600], [5600, 5300], [7800, 6300], [11200, 6500], [11200, 7000], [7600, 6900], [5100, 5900], [3700, 4000], [3300, 1900], [2900, -300]], label: 'River' },
    { id: 'homes', kind: 'dense', points: [[7700, 700], [9900, 700], [9900, 2300], [7700, 2300]], label: 'Hilltop homes' },
    { id: 'down', kind: 'dense', points: [[700, 2900], [2700, 2900], [2700, 5000], [700, 5000]] },
  ],
  ways: [
    { id: 'm', kind: 'metro', line: 'A', label: 'Metro line A', points: [[1700, 7200], [1700, -100]] },
    { id: 'road', kind: 'collector', curve: true, points: [[-60, 6200], [2600, 6250], [5000, 6560], [7300, 7100]] },
    { id: 'wind', kind: 'local', curve: true, points: [[6600, 6990], [6900, 5300], [9700, 4700], [8000, 3700], [9900, 3000], [8800, 1500]], label: 'Road up the hill' },
    { id: 'c', kind: 'cable', label: 'Cable car', points: good ? [[1700, 3900], [5700, 2600], [8800, 1500]] : [[2850, 5600], [6150, 4200]] },
  ],
  stops: [
    { id: 'n', at: [1700, 1500], label: 'Northside' },
    { id: 'met', at: [1700, 3900], label: 'Central metro station', kind: 'transfer' },
    ...good
      ? [{ id: 'mid', at: [5700, 2600] as [number, number], label: 'Hillside' }, { id: 'top', at: [8800, 1500] as [number, number], label: 'Hilltop', walk: 1320 }]
      : [{ id: 'mid', at: [2850, 5600] as [number, number], label: 'Riverfront' }, { id: 'top', at: [6150, 4200] as [number, number], label: 'Viewpoint' }],
  ],
})

const PLACE = 'On the map, the line starts at a metro station, stops partway up, and ends among the hilltop homes, where the road up is long and winding.'
const END = 'Sizes and town are made up to show the idea, and the crossing is drawn far shorter and lower than a real one.'
const DOOR = 'Both stations are step-free. At the lower one, a bus stops outside and an elevator and stairs lead up to the platform, which is level with the cabin floor, so wheelchairs roll in.'

const data: ViewerData = {
  id: 'TRN-UCC-05',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'map', label: 'In the town', kind: 'network-map' },
  ],
  facets: [{ id: 'kind', label: 'Kind', view: 'side', options: [{ id: 'gondola', label: 'Gondola' }, { id: 'tram', label: 'Aerial tram' }] }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical sightseeing line',
      shortLabel: 'Typical',
      description: 'A typical sightseeing cable car, not a standard. Small cabins hang from a moving cable and cross a river to a steep hill. The lower station stands by a parking space, with no bus stop. Only stairs lead up to its platform, so someone using a wheelchair is left at the bottom. On the map, the line starts on the riverfront, away from the metro station, and ends at a viewpoint partway up the hill. It misses the homes at the top, so few people could use it for daily trips. Sizes and town are made up to show the idea, and the crossing is drawn far shorter and lower than a real one.',
      cutaway: side('sights'),
      config: map(false),
    },
    { id: 'commonway', when: { kind: 'gondola' }, description: `A gondola crosses a river and climbs a steep hill. Many small cabins, for 8 or 10 people each, hang from a moving cable held up by towers. They keep coming, so nobody waits long, and they slow to a crawl in the stations. ${DOOR} ${PLACE} ${END}`, cite: [1], cutaway: side('gondola'), config: map(true) },
    { id: 'commonway', when: { kind: 'tram' }, description: `An aerial tram crosses a river and climbs a steep hill. It has two large cabins that go back and forth, one up as the other comes down, so people wait for the next trip. The longer the line, the fewer people it can carry. ${DOOR} ${PLACE} ${END}`, cite: [1], cutaway: side('tram'), config: map(true) },
  ],
}

export default data
