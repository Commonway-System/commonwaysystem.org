import { transitSide } from '$lib/viewer/cutaway/transit'
import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { NetworkConfig, Stop } from '$lib/viewer/network/types'
import type { ViewerData } from '$lib/viewer/types'

// Intercity and High-Speed Rail, TRN-IHR-02. Citation numbers are this page's References.
//
// Sourced or decided:
//   big cities about 125 to 310 miles apart (the page, from [2]); trains that
//   meet at hubs and leave together, at the same minutes past every hour [5];
//   stops in the walkable center; no new street-level crossings, and none left
//   above 110 mph; underpass 14 ft wide with 10 ft of headroom (docs/decisions.md);
//   overhead wires on any busy passenger line (the page).
// TYPICAL, not sourced: the whole map (an invented region), the :00 and :30,
//   bank and tunnel depths, 19 ft wire height, mast spacing, train lengths, and
//   everything in the typical US version, where the stops at the edge of town
//   and the street-level crossing are the point.
// No travel times are written on the map: the page gives none for a place like this.

const mi = 5280
type M = [number, number]
const at = (...p: M[]): M[] => p.map(([x, y]) => [x * mi, y * mi])
const town = (id: string, x: number, y: number, r: number) => ({
  id,
  kind: 'town' as const,
  curve: true,
  points: at([x - r, y - 0.3 * r], [x - 0.3 * r, y - 0.9 * r], [x + 0.6 * r, y - 0.8 * r], [x + r, y + 0.2 * r], [x + 0.4 * r, y + 0.9 * r], [x - 0.6 * r, y + 0.8 * r]),
})
const P = { west: [26, 104], harlow: [80, 74], mid: [130, 84], ash: [184, 60], east: [236, 88], nor: [112, 18], sou: [146, 148] } satisfies Record<string, M>

type Version = 'typical' | 'upgraded' | 'new'
const map = (v: Version): NetworkConfig => {
  const good = v !== 'typical'
  const stop = (id: keyof typeof P, label: string, more: Partial<Stop> = {}): Stop => ({ id, at: at(P[id])[0], label, ...more })
  return {
    kind: 'network',
    size: [262 * mi, 166 * mi],
    buildings: 'none',
    areas: [town('a-west', ...P.west, 13), town('a-harlow', ...P.harlow, 8), town('a-mid', ...P.mid, 14), town('a-ash', ...P.ash, 8), town('a-east', ...P.east, 13), town('a-nor', ...P.nor, 8), town('a-sou', ...P.sou, 8)],
    ways: [
      { id: 'ew', kind: 'train', curve: true, label: v === 'upgraded' ? 'Upgraded line' : 'Old line', points: at(P.west, [52, 84], P.harlow, [95, 76], P.mid, [158, 76], P.ash, [199, 64], P.east) },
      { id: 'ns', kind: 'train', curve: true, label: 'Regional line', points: at(P.nor, [124, 50], P.mid, [132, 118], P.sou) },
      ...v === 'new' ? [{ id: 'hs', kind: 'highspeed' as const, curve: true, label: 'New high-speed line', points: at(P.west, [62, 104], [100, 98], P.mid, [165, 92], [202, 96], P.east) }] : [],
    ],
    stops: [
      stop('west', 'Weston', good ? { kind: 'hub' } : {}),
      good ? stop('harlow', 'Harlow') : { ...stop('harlow', 'Harlow'), at: at([94, 75.8])[0], note: 'Station outside town' },
      stop('mid', 'Midtown', good ? { kind: 'hub', note: 'Trains meet at :00 and :30' } : { kind: 'transfer', note: 'Trains not timed to meet' }),
      good ? stop('ash', 'Ashford') : { ...stop('ash', 'Ashford'), at: at([198, 63.6])[0], note: 'Station outside town' },
      stop('east', 'Eastport', good ? { kind: 'hub' } : {}),
      stop('nor', 'Norwood'),
      stop('sou', 'Southfield'),
    ],
  }
}

const WIDE = 110
const rails = (v: 'upgraded' | 'new'): CutawayConfig => {
  const bank = v === 'new' ? 13 : 0.5
  const floor = bank - 13
  return {
    kind: 'cutaway',
    kit: transitSide,
    top: bank + 25,
    ground: [{ id: 'tr', type: 'track', along: true, width: WIDE, z: bank }],
    levels: [{ id: 'up', kind: 'box', x: 48, z: floor, height: 10, ground: [{ id: 'path', type: 'walk', width: 14, z: 0 }] }],
    cables: [{ id: 'w', kind: 'wire', line: [[0, bank + 19], [WIDE, bank + 19]], sag: 0, label: 'Overhead wire' }],
    things: [
      { id: 'tn', type: 'train', stock: v === 'new' ? 'high-speed' : 'intercity', cars: 1, side: true, x: 55, on: 'tr', label: v === 'new' ? 'High-speed train' : 'Electric intercity train' },
      ...[7, 103].map((x, i) => ({ id: `m${i}`, type: 'wire-mast' as const, x, on: 'tr', arm: 0, mount: 19 })),
    ],
    people: [{ who: 'walker', x: 51, on: 'up/path' }, { who: 'wheelchair', x: 54.6, on: 'up/path' }, { who: 'cyclist', x: 59, on: 'up/path' }],
    heights: [
      { id: 'hr', x: 68, from: floor, to: floor + 10, label: 'Path headroom', rank: 1 },
      ...v === 'new' ? [{ id: 'bk', x: 22, from: 0, to: bank, label: 'Bank' }] : [],
    ],
  }
}
const crossing: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  top: 25.5,
  ground: [
    { id: 'tr', type: 'track', along: true, width: 122, z: 0.5 },
    { id: 'sw', type: 'walk', width: 6, z: 0.5 },
    { id: 'rd', type: 'road', width: 22, z: 0.5, label: 'Street across the track', shortLabel: 'Street' },
    { id: 'sw2', type: 'walk', width: 6, z: 0.5 },
    { id: 'tr2', type: 'track', along: true, width: 8, z: 0.5 },
  ],
  things: [
    { id: 'tn', type: 'train', stock: 'locomotive', side: true, x: 80.5, on: 'tr', label: 'Diesel passenger train' },
    { id: 'tc', type: 'train', stock: 'intercity', side: true, x: 0.5, on: 'tr' },
    { id: 'sg', type: 'signal', head: 'flashing', x: 125, on: 'sw', mount: 7, label: 'Crossing lights' },
  ],
  people: [{ who: 'walker', x: 151.4, on: 'sw2' }, { who: 'wheelchair', x: 154.4, on: 'sw2' }],
}

const data: ViewerData = {
  id: 'TRN-IHR-02',
  views: [
    { id: 'map', label: 'On the map', kind: 'network-map' },
    { id: 'side', label: 'Along the track', kind: 'cutaway' },
  ],
  facets: [{ id: 'line', label: 'Line', options: [{ id: 'upgraded', label: 'Upgraded old line' }, { id: 'new', label: 'New line' }] }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical US line',
      description: 'A typical US line, not a standard, on an invented map. One old line joins two big cities about 210 miles apart and passes two towns. The stations of both towns sit outside them, where most people arrive by car. In Midtown, riders can change to a regional line, but the trains aren\'t timed to meet, so a change can mean a long wait. Along the track, passenger and freight trains share one track, and the passenger train runs on diesel. Streets cross the track at street level, with flashing lights to warn people. Outside the Northeast, many Amtrak routes run on tracks that freight railroads own. In the last quarter of fiscal 2024, only 10 of 43 Amtrak routes met the on-time standard.',
      cite: [15],
      config: map('typical'),
      cutaway: crossing,
    },
    {
      id: 'commonway',
      when: { line: 'upgraded' },
      description: 'The old line between two big cities, about 210 miles apart, is upgraded. Every station sits in the middle of its town, within a walk of homes, shops and work. Trains leave at the same minutes past every hour. In Midtown, a hub, trains from all directions arrive together, wait a few minutes and leave together, here at :00 and :30, so changing is quick. Along the track, an electric train runs under overhead wires. Nobody crosses at street level where trains run faster than 110 mph. The path for walking and biking dips under the track, 14 ft wide with 10 ft of headroom. The map is invented, and the times, wire height and depths are typical. The Commonway System checks an upgrade like this before a new line.',
      cite: [5],
      config: map('upgraded'),
      cutaway: rails('upgraded'),
    },
    {
      id: 'commonway',
      when: { line: 'new' },
      description: 'A new high-speed line joins two big cities, about 210 miles apart, by way of Midtown. It runs into the center of each one. The old line stays and serves the smaller towns in between, each with a station in its center. In Midtown, a hub, fast trains and regional trains arrive together, wait a few minutes and leave together, here at :00 and :30. Along the track, an electric high-speed train runs under overhead wires on a raised bank, with no street-level crossings anywhere. A path for walking and biking, 14 ft wide with 10 ft of headroom, passes through the bank and stays level. A new line makes sense where the old one is full, or where the time saved is large and many people will ride. The map is invented, and the times, wire height and bank height are typical.',
      cite: [2, 5],
      config: map('new'),
      cutaway: rails('new'),
    },
  ],
}

export default data
