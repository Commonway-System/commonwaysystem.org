import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Bike Parking / Rack, ELM-BPR-40. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   upside-down U holding the frame at two points, at least 30 in tall (32 to
//   36 preferred) [2, 3]; no wave or grid racks [2]; 4 ft side by side, square
//   to the curb [3]; 3 ft from the back of the curb, 5 ft from a crosswalk
//   [2]; within 50 ft of the door [5]; 3 by 10 ft for a cargo bike [8]; never
//   into the clear walking width (docs/decisions.md).
// TYPICAL, not sourced: the 8 ft clear path, the 6 ft rack zone, the block
//   drawn, and the whole wave rack version. The top down view shows the wave
//   rack with the dock art, the closest shape the viewer has to a row of
//   front-wheel holders.

const side: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 7, z: 0, label: 'Street' },
    { id: 'rz', type: 'walk', width: 6, z: 0.5, surface: 'brick', label: 'Rack space', shortLabel: 'Racks' },
    { id: 'cl', type: 'walk', width: 8, z: 0.5, label: 'Clear path' },
  ],
  things: [{ id: 'u', type: 'bike-rack', x: 10, on: 'rz', label: 'Upside-down U' }],
  people: [{ who: 'wheelchair', x: 17.5, on: 'cl', facing: 'left' }],
  heights: [{ id: 'h', x: 14, from: 0.5, to: 3.5, label: 'Rack height', rank: 1 }],
  spans: [{ id: 'curb', from: 7, to: 10, z: 5, label: 'Curb to rack', rank: 1 }],
}

// The wave rack runs along the wall, so this cut runs along the wall too.
const sideTypical: CutawayConfig = {
  kind: 'cutaway',
  ground: [{ id: 'al', type: 'walk', width: 14, z: 0.5, label: 'Along the wall' }],
  things: [{ id: 'w', type: 'wave-rack', x: 7, on: 'al', length: 7, bikes: 4, label: 'Wave rack' }],
  people: [{ who: 'walker', x: 12.6, on: 'al' }],
}

const plan = (wave: boolean): SiteConfig => ({
  kind: 'site',
  size: [70, 42],
  streets: [{
    id: 'st', along: 'x', at: 8, cast: 'none',
    segments: [
      { id: 'sw', type: 'sidewalk', width: 14 },
      { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
      { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
    ],
    features: [{ id: 'xw', type: wave ? 'crosswalk' : 'raised-crosswalk', at: 66, length: 10, marking: { style: 'bars', bar: 2, clear: true }, label: wave ? 'Crosswalk' : 'Raised crosswalk', ...(wave ? {} : { warningDepth: 3 }) }],
  }],
  areas: [
    { id: 'shop', type: 'building', box: [0, 0, 56, 8], label: 'Shop', doors: [{ at: [34, 8], width: 4 }] },
    ...(wave ? [] : [{ id: 'cargo', type: 'marked' as const, box: [27, 17.5, 10, 3] as [number, number, number, number], label: 'Cargo bike space', rank: 1 as const }]),
  ],
  rows: wave
    ? [{ id: 'wave', type: 'dock', at: [40, 8], count: 6, facing: 'up', pitch: 1.7, full: 1, label: 'Wave rack', rank: 1 }]
    : [
        { id: 'u', type: 'rack', at: [41, 16], count: 4, facing: 'down', pitch: 4, full: 0.75, label: 'U racks', rank: 1 },
        { id: 'uc', type: 'rack', at: [27, 17.5], count: 1, facing: 'left', pitch: 3, depth: 10, full: [] },
      ],
  figures: [{ who: 'wheelchair', at: [wave ? 22 : 10, wave ? 16 : 12], turn: -90 }],
  spans: wave
    ? [{ id: 'clear', from: [52, 14], to: [52, 22], label: 'Left to walk', rank: 1 }]
    : [
        { id: 'apart', from: [43, 24], to: [47, 24], label: 'Apart', rank: 1 },
        { id: 'clear', from: [20, 8], to: [20, 16], label: 'Clear path', rank: 1 },
        { id: 'xing', from: [55, 26], to: [61, 26], label: 'Rack to crosswalk', rank: 1 },
        { id: 'len', from: [27, 25], to: [37, 25], label: 'Cargo space', rank: 2 },
        { id: 'door', from: [34, 8], to: [43, 19], label: 'To the door', rank: 2 },
      ],
})

const data: ViewerData = {
  id: 'ELM-BPR-40',
  views: [
    { id: 'close', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical wave rack',
      shortLabel: 'Typical',
      description: 'A typical wave rack against a shop wall. It holds each bike at one place, by a wheel, so bikes lean and tangle, and a wheel can be bent. The frame is hard to lock to it. Washington, DC\'s bike design guide rules out wave and grid racks because they can damage bikes. Parked square to the wall, the bikes take about 6 ft of the sidewalk beside the shop front. The rack, the wall and the sidewalk widths drawn are typical.',
      cite: [2],
      config: plan(true),
      cutaway: sideTypical,
    },
    {
      id: 'commonway',
      description: 'Upside-down U racks hold each bike frame at two points. They stand 4 ft apart, square to the curb, 3 ft from the back of it, and at least 30 in tall. The nearest is within 50 ft of the shop door and at least 5 ft from the crosswalk. One space 3 ft by 10 ft, along the curb, takes a cargo bike or a trailer. The racks and their bikes never cut into the clear walking path, drawn 8 ft wide. That width and the 6 ft rack space are typical.',
      cite: [2, 3, 5, 8],
      config: plan(false),
      cutaway: side,
    },
  ],
}

export default data
