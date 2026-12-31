import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Drinking Fountain, ELM-DRF-33. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   low spout 36 in at most [2] [3]; spout for people standing 38 to 43 in
//   [2]; 30 by 48 in in front, approached head on, with knee and toe room
//   [2] [3]; a bottle filler and a fountain clear of the walking path
//   (Commonway); expected at trailheads in hot climates (Commonway's own).
// Drawn: spouts at 36 and 41 in.
// TYPICAL, not sourced: the trailhead, the 10 ft path, the paved pad, the
//   bench, and the typical version with one high spout in the grass. The
//   shared art does not show the knee and toe room.

const LOW = 3
const HIGH = 41 / 12

const side = (now: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'gr', type: 'grass', width: 3, z: 0 },
    now ? { id: 'pad', type: 'walk', width: 9, z: 0, label: 'Paved space', shortLabel: 'Paved' } : { id: 'lawn', type: 'grass', width: 9, z: 0, label: 'Grass' },
    { id: 'path', type: 'walk', width: 10, z: 0, label: 'Path' },
  ],
  things: [
    now
      ? { id: 'df', type: 'fountain', x: 5.5, on: 'pad', spouts: [LOW, HIGH], bottle: true, facing: 'left', label: 'Fountain' }
      : { id: 'df', type: 'fountain', x: 5.5, on: 'lawn', spouts: [HIGH], label: 'Fountain' },
  ],
  people: now
    ? [{ who: 'wheelchair', x: 10.4, on: 'pad', facing: 'left' }, { who: 'walker', x: 17, on: 'path', facing: 'left' }]
    : [{ who: 'wheelchair', x: 15, on: 'path', facing: 'left' }],
  heights: now
    ? [
        { id: 'low', x: 7.7, from: 0, to: LOW, label: 'Low spout', rank: 1, inches: true },
        { id: 'high', x: 2.6, from: 0, to: HIGH, label: 'Standing', rank: 1, inches: true },
      ]
    : [{ id: 'high', x: 2.6, from: 0, to: HIGH, label: 'Only spout', rank: 1, inches: true }],
  top: 9,
})

const street = (now: boolean): SiteConfig => ({
  kind: 'site',
  size: [42, 30],
  areas: [
    { id: 'path', type: 'paving', box: [0, 18, 42, 10], label: 'Trail' },
    ...(now ? [{ id: 'pad', type: 'walk' as const, box: [12, 8, 18, 10] as [number, number, number, number], label: 'Paved space' }] : []),
  ],
  things: [
    { id: 'df', type: 'fountain', at: [18, 12], label: 'Fountain', rank: 1 },
    { id: 'bench', type: 'bench', at: [26, 11], facing: 'down', label: 'Bench' },
    { id: 'tree', type: 'tree', at: [[6, 8], [37, 8]], size: 9 },
  ],
  figures: [
    { who: 'wheelchair', at: now ? [18, 15.3] : [18, 21], turn: 180 },
    { who: 'cyclist', at: [33, 25], turn: 90 },
    { who: 'walker', at: [8, 22], turn: 270 },
  ],
  spans: now
    ? [
        { id: 'wide', from: [16.75, 19.5], to: [19.25, 19.5], label: 'Wide', inches: true, rank: 1 },
        { id: 'deep', from: [13.6, 13.3], to: [13.6, 17.3], label: 'Deep', inches: true, rank: 1 },
      ]
    : [],
})

const data: ViewerData = {
  id: 'ELM-DRF-33',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'street', label: 'At a trailhead', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, one spout',
      shortLabel: 'Typical',
      description: 'A typical older fountain beside a trail: one spout, set for people standing, about 41 in up. It stands in the grass with no paved way to it and no bottle filler. A person using a wheelchair stays on the path, unable to reach the water. Children and many shorter people may struggle too. The first view shows the heights from the side, and the second shows the spot from above, with a bench nearby. This is only one typical example, and many newer fountains do better. The heights and layout drawn are typical.',
      cite: [2],
      cutaway: side(false),
      config: street(false),
    },
    {
      id: 'commonway',
      description: 'A fountain at a trailhead, on paving beside the path and out of the way of people passing. The low spout is 36 in high, the most allowed, and the spout for people standing is about 41 in, within 38 to 43 in. A bottle filler is included. In front is a clear space of 30 by 48 in, for a wheelchair to approach head on; knee and toe room is needed too, and is not drawn. Lead-free parts and water tests are needed, and a self-draining type or winter shut-off where it freezes. The layout drawn is typical.',
      cite: [2, 3],
      cutaway: side(true),
      config: street(true),
    },
  ],
}

export default data
