import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Bench, ELM-BCH-31. Citation numbers are this page's own References.
//
// Sourced or decided:
//   seat about 18 in high [3], with a back; 3 ft from the walking path, joined
//   by paving [2]; 30 by 48 in of wheelchair space at the end of the bench [4];
//   about every 160 ft on main walking streets and routes to transit [1];
//   shade where possible [2].
// TYPICAL, not sourced: the 6 ft walking path, the planted strip, the tree,
//   the bench's length, the lane, and the typical version with no seat.

const side = (now: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 8, z: 0, label: 'Street' },
    { id: 'fs', type: 'planting', width: 4, z: 0.5, label: 'Planting' },
    { id: 'bp', type: 'walk', width: 2, z: 0.5 },
    { id: 'gap', type: 'walk', width: 3, z: 0.5 },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Walking path', shortLabel: 'Path' },
  ],
  things: [
    { id: 'tree', type: 'tree', x: 9.8, on: 'fs', size: 13, label: 'Shade tree' },
    ...(now ? [{ id: 'bench', type: 'bench' as const, x: 13, on: 'bp', facing: 'right' as const, label: 'Bench' }] : []),
  ],
  people: now
    ? [{ who: 'seated', x: 13.1, on: 'bp', facing: 'right' }, { who: 'walker', x: 20.5, on: 'sw', facing: 'left' }]
    : [{ who: 'cane', x: 20, on: 'sw', facing: 'left' }],
  heights: now ? [{ id: 'seat', x: 11.2, from: 0.5, to: 2, label: 'Seat', rank: 1 }] : [],
  spans: now ? [{ id: 'back', from: 14, to: 17, z: 5.6, label: 'To path', rank: 1 }] : [],
})

const street = (now: boolean): SiteConfig => ({
  kind: 'site',
  size: [42, 30],
  streets: [{
    id: 'st', along: 'x', at: 0, cast: 'none',
    segments: [
      { id: 'l1', type: 'travel-lane', width: 9, direction: 'outbound' },
      { id: 'fs', type: 'furnishing', width: 10 },
      { id: 'sw', type: 'sidewalk', width: 6, label: 'Walking path' },
    ],
  }],
  areas: now ? [{ id: 'pad', type: 'walk', box: [15, 12, 13, 7] }] : [],
  things: [
    { id: 'tree', type: 'tree', at: [11, 13], size: 14, seeThrough: true, label: 'Shade tree' },
    ...(now ? [{ id: 'bench', type: 'bench' as const, at: [20, 15.2] as [number, number], facing: 'down' as const, label: 'Bench', rank: 1 as const }] : []),
  ],
  figures: now
    ? [{ who: 'wheelchair', at: [24.6, 15] }, { who: 'walker', at: [34, 22], turn: 90 }]
    : [{ who: 'walker', at: [21, 22], turn: 90 }],
  spans: now
    ? [
        { id: 'wide', from: [23.35, 21], to: [25.85, 21], label: 'Wide', inches: true, rank: 1 },
        { id: 'deep', from: [29.5, 13], to: [29.5, 17], label: 'Deep', inches: true, rank: 1 },
        { id: 'back', from: [16.3, 16], to: [16.3, 19], label: 'To path', rank: 2 },
      ]
    : [],
})

const data: ViewerData = {
  id: 'ELM-BCH-31',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, no seat',
      shortLabel: 'Typical',
      description: 'A typical sidewalk with no seat. A person with a cane walks on a 6 ft path beside a planted strip with a shade tree. There is nowhere to sit and rest along the way. The side view cuts across the street, and the second view shows the same spot from above. For many people, a street without seats is a street they cannot use. In a London study quoted in UK guidance, about 30% of people with an impairment who could walk at all managed no more than 164 ft without stopping or severe discomfort. The widths drawn are typical.',
      cite: [1],
      cutaway: side(false),
      config: street(false),
    },
    {
      id: 'commonway',
      description: 'A bench with a back stands beside the walking path, never in it, shaded by a tree. Its seat is about 18 in high. It sits 3 ft back from the path, joined to it by paving. At one end is a clear space for a wheelchair, 30 by 48 in, so a wheelchair user can sit alongside a friend. On main walking streets and routes to transit, benches come about every 160 ft, a spacing from UK guidance. The side view cuts across the street, and the second view shows the bench from above. The path and lane widths drawn are typical.',
      cite: [1, 2, 3, 4],
      cutaway: side(true),
      config: street(true),
    },
  ],
}

export default data
