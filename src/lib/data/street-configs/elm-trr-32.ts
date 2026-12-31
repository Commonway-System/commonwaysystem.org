import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Trash / Recycling Receptacle, ELM-TRR-32. Citation numbers are this page's
// own References.
//
// Sourced or decided:
//   where people pause, such as a bus stop; never in the walking path; at
//   least 4 ft clear [2]; toward the building edge, the same way along a
//   street [3]; opening 30 to 35 in up [3] (drawn 32 in).
// The bin is 51 in tall, as UK guidance asks [3]; the typical one is the
//   default 41 in.
// TYPICAL, not sourced: the lane, the 6 ft stop strip and walking path, the
//   shelter, the building, and the typical version with the bin in the path.

const side = (now: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 8, z: 0, label: 'Street' },
    { id: 'stop', type: 'walk', width: 5, z: 0.5, label: 'Bus stop', shortLabel: 'Stop' },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Walking path', shortLabel: 'Path' },
    { id: 'edge', type: 'walk', width: 3, z: 0.5 },
  ],
  things: [
    { id: 'sign', type: 'sign', panel: 'tall', x: 9.5, on: 'stop', mount: 7, label: 'Bus stop sign' },
    { id: 'bin', type: 'bin', size: now ? 51 / 12 : undefined, x: now ? 20.5 : 16, on: now ? 'edge' : 'sw', label: now ? 'Bin at the back' : 'Bin in the path' },
  ],
  people: [{ who: 'cane', x: now ? 14.5 : 13, on: 'sw', facing: 'right' }],
  heights: now ? [{ id: 'open', x: 18.3, from: 0.5, to: 3.17, label: 'Opening', rank: 1, inches: true }] : [],
})

const street = (now: boolean): SiteConfig => ({
  kind: 'site',
  size: [60, 36],
  streets: [{
    id: 'st', along: 'x', at: 0, cast: 'none',
    segments: [
      { id: 'l1', type: 'travel-lane', width: 11, direction: 'outbound' },
      { id: 'stop', type: 'furnishing', width: 6 },
      { id: 'sw', type: 'sidewalk', width: 9, },
    ],
  }],
  areas: [
    { id: 'pad', type: 'walk', box: [8, 11, 36, 6] },
    { id: 'shop', type: 'building', box: [0, 26, 60, 10], label: 'Shops', doors: [{ at: [46, 26] }] },
  ],
  things: [
    { id: 'shelter', type: 'shelter', at: [20, 14], size: 11, depth: 5, facing: 'up', label: 'Bus shelter' },
    { id: 'sign', type: 'sign', at: [38, 12.5], label: 'Bus stop sign' },
    { id: 'bin', type: 'bin', at: now ? [29, 24.8] : [31, 20.5], label: now ? 'Bin at the back' : 'Bin in the path', rank: 1 },
  ],
  figures: [{ who: 'walker', at: [34, 15] }, { who: 'wheelchair', at: [now ? 14 : 16, 20.5], turn: 270 }],
  spans: now ? [{ id: 'clear', from: [5, 17], to: [5, 23], label: 'Clear path', rank: 1 }] : [],
})

const data: ViewerData = {
  id: 'ELM-TRR-32',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, in the path',
      shortLabel: 'Typical',
      description: 'A typical poor placement at a bus stop: the trash bin stands in the middle of the walking path. A person with a cane or a wheelchair has to find it and steer around it. The side view cuts across the street, the bus stop sign by the curb. The second view shows the stop from above, with a shelter, the sign and shops behind the sidewalk. A bin is never in the walking path. The federal accessibility guideline asks for at least 4 ft of clear width, though it does not name bins. The widths and the bin shape drawn are typical.',
      cite: [2],
      cutaway: side(false),
      config: street(false),
    },
    {
      id: 'commonway',
      description: 'The bin stands where people pause, at a bus stop, and out of the walking path. It sits toward the building edge. Placing bins the same way along a street helps people who cannot see them. The walking path is drawn 6 ft wide and clear; the federal accessibility guideline asks for at least 4 ft. The opening is about 32 in up, within the 30 to 35 in that UK guidance asks for. The bin is about 51 in tall, as that guidance asks, with its base near the ground so a cane finds it.',
      cite: [2, 3],
      cutaway: side(true),
      config: street(true),
    },
  ],
}

export default data
