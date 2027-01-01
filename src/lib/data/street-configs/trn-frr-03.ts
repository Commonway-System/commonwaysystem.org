import { transitSide } from '$lib/viewer/cutaway/transit'
import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import { upDown } from '$lib/viewer/site/plan'
import { transitTop } from '$lib/viewer/site/transit'
import type { SiteConfig, SiteStreet } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Freight Railroad, TRN-FRR-03. Citation numbers are this page's References.
//
// Sourced or decided:
//   new homes start 98 ft from the railroad's property line on a main line, 49 ft
//   on a branch; earth berm about 8 ft high, or 6.5 ft on a branch [1], with sides
//   no steeper than 2.5 to 1 (the page's notes, same guideline); streets, parking
//   and yards may use the space between [1]; waiting trains kept clear of streets, and a way
//   under the tracks (the page). Street: Default Local (loc-def-01), 20 ft roadway,
//   6 ft sidewalks.
// TYPICAL, not sourced: track spacing 15 ft, the railroad's land beside the track,
//   container cars stacked two high, house sizes, the path and yards in the
//   98 ft, and everything in the typical US version (homes 15 ft from the line).
// A yard's 985 ft doesn't fit a drawing at this scale, so it is only described.

const house = (x: number) => ({ id: 'home', x, width: 28, z: 0.5, label: 'New homes', floors: [{ id: 'g', height: 10, use: 'home' as const }, { id: 'u', height: 9, use: 'home' as const }] })

const side = (v: 'typical' | 'main' | 'branch'): CutawayConfig => {
  const tracks = v === 'branch' ? 1 : 2
  const tall = v === 'branch' ? 6.5 : 8
  const slope = tall * 2.5
  const before = 4 + 15 * tracks + 10
  const setback = v === 'typical' ? 15 : v === 'main' ? 98 : 49
  const berm: GroundPiece[] = [
    { id: 'b1', type: 'grass', width: slope, z: 0, zEnd: tall },
    { id: 'b2', type: 'grass', width: 4, z: tall },
    { id: 'b3', type: 'grass', width: slope, z: tall, zEnd: 0 },
  ]
  const gap: GroundPiece[] = v === 'typical'
    ? [{ id: 'yd', type: 'grass', width: 15, z: 0, label: 'Back yard', shortLabel: 'Yard' }]
    : v === 'main'
      ? [...berm, { id: 'g1', type: 'grass', width: 6, z: 0 }, { id: 'sw', type: 'walk', width: 8, z: 0, label: 'Path' }, { id: 'yd', type: 'grass', width: 40, z: 0, label: 'Back yard', shortLabel: 'Yard' }]
      : [...berm, { id: 'yd', type: 'grass', width: 49 - 2 * slope - 4, z: 0, label: 'Back yard', shortLabel: 'Yard' }]
  return {
    kind: 'cutaway',
    kit: transitSide,
    top: 29,
    ground: [
      { id: 'e0', type: 'grass', width: 4, z: 0 },
      { id: 'ta', type: 'track', width: 15, z: 1, label: tracks === 2 ? 'Track' : 'Branch track', shortLabel: 'Track' },
      ...tracks === 2 ? [{ id: 'tb', type: 'track' as const, width: 15, z: 1, label: 'Track' }] : [],
      { id: 'rr', type: 'grass', width: 10, z: 0 },
      ...gap,
      { id: 'hf', type: 'floor', width: 28, z: 0.5 },
      { id: 'e1', type: 'grass', width: 4, z: 0 },
    ],
    structures: [house(before + setback)],
    things: [
      { id: 'fr', type: 'train', stock: v === 'branch' ? 'boxcar' : 'container-car', x: v === 'branch' ? 11.5 : 26.5, on: v === 'branch' ? 'ta' : 'tb', label: 'Freight train' },
      { id: 'fn', type: 'railing', size: 6, x: before, on: 'rr', label: 'Fence' },
      ...v === 'main' ? [{ id: 't1', type: 'tree' as const, x: before + 69, on: 'yd', size: 18 }, { id: 'tb', type: 'table' as const, x: before + 88, on: 'yd' }] : [],
    ],
    people: v === 'main' ? [{ who: 'walker', x: before + 52, on: 'sw' }, { who: 'cane', x: before + 55.5, on: 'sw' }, { who: 'adult-child', x: before + 79, on: 'yd' }] : v === 'branch' ? [{ who: 'adult-child', x: before + 43, on: 'yd' }] : [{ who: 'adult-child', x: before + 8, on: 'yd' }],
    heights: v === 'typical' ? [] : [{ id: 'bh', x: before + slope + 2, from: 0, to: tall, label: 'Earth berm', rank: 1 }],
    spans: [{ id: 'sb', from: before, to: before + setback, z: v === 'typical' ? 9 : 24, label: 'Homes set back', rank: 1 }],
  }
}

const local: Segment[] = [
  { id: 'sw-l', type: 'sidewalk', width: 6 },
  { id: 'fs-l', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
  { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound' },
  { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound' },
  { id: 'fs-r', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
  { id: 'sw-r', type: 'sidewalk', width: 6 },
]
const W = 400
const H = 236
const SX = 250
const RAIL: [number, number] = [56, 86]
const homes = (y: number, xs: number[]) => xs.map((x, i) => ({ id: `h${i}`, type: 'building' as const, box: [x, y, 38, 30] as [number, number, number, number], label: 'New homes', rank: 1 as const }))

const plan = (good: boolean): SiteConfig => {
  const line = RAIL[1] + 10
  const streets: SiteStreet[] = good
    ? [{ id: 'n', along: 'y', at: SX, to: RAIL[0], segments: upDown(local) }, { id: 's', along: 'y', at: SX, from: RAIL[1], segments: upDown(local) }]
    : [{ id: 'n', along: 'y', at: SX, to: RAIL[0], segments: upDown(local), cast: 'none' }, { id: 's', along: 'y', at: SX, from: RAIL[1], segments: upDown(local), cast: 'none' }]
  return {
    kind: 'site',
    kit: transitTop,
    size: [W, H],
    streets,
    areas: [
      { id: 'rl', type: 'track', box: [0, RAIL[0], W, 30], tracks: 2 },
      { id: 'rx', type: 'track', box: [SX - 2, RAIL[0], 48, 30], tracks: 2, label: good ? 'Tracks on a bridge over the street' : 'Tracks at street level', rank: 2 },
      ...good
        ? [{ id: 'berm1', type: 'planting' as const, box: [0, line, 240, 44] as [number, number, number, number], radius: 10, label: 'Planted earth berm', rank: 1 as const }, { id: 'berm2', type: 'planting' as const, box: [304, line, 96, 44] as [number, number, number, number], radius: 10 }, { id: 'pt', type: 'walk' as const, box: [0, line + 50, SX, 8] as [number, number, number, number] }, { id: 'pt2', type: 'walk' as const, box: [SX + 44, line + 50, W - SX - 44, 8] as [number, number, number, number] }]
        : [],
      ...good ? homes(line + 98, [14, 70, 126, 182, 312, 358]) : homes(line + 15, [14, 70, 126, 182, 312, 358]),
    ],
    things: [
      { id: 'tn', type: 'train', stock: 'container-car', cars: 5, at: [good ? 56 : 130, RAIL[1] - 7.5], facing: 'right', label: good ? 'Waiting train, clear of the street' : 'Stopped train blocks the street', rank: 1 },
      { id: 'f1', type: 'fence', at: [120, line], facing: 'right', size: 240 },
      { id: 'f2', type: 'fence', at: [352, line], facing: 'right', size: 96 },
      ...good ? [{ id: 'tr', type: 'tree' as const, size: 20, at: [[30, 120], [72, 116], [116, 124], [160, 116], [206, 122], [330, 118], [376, 124]] as [number, number][] }, { id: 'ty', type: 'tree' as const, size: 18, at: [[100, 178], [190, 178], [352, 176]] as [number, number][] }] : [],
    ],
    figures: good
      ? [{ who: 'adult-child', at: [60, 176] }, { who: 'walker', at: [206, 150], turn: 90 }, { who: 'cane', at: [110, 150], turn: -90 }, { who: 'cyclist', at: [340, 150], turn: 90 }]
      : [{ who: 'sedan', at: [SX + 27, 104], turn: 180 }, { who: 'suv', at: [SX + 27, 126], turn: 180 }, { who: 'sedan', at: [SX + 17, 40] }, { who: 'walker', at: [SX + 41, 104], turn: 180 }, { who: 'stroller', at: [SX + 41, 112], turn: 180 }, { who: 'adult-child', at: [60, 104] }],
    spans: [{ id: 'sb', from: [166, line], to: [166, line + (good ? 98 : 15)], label: 'Homes set back', rank: 1 }],
  }
}

const data: ViewerData = {
  id: 'TRN-FRR-03',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
  ],
  facets: [{ id: 'track', label: 'Beside', view: 'side', options: [{ id: 'main', label: 'Main line' }, { id: 'branch', label: 'Branch line' }] }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical US edge',
      description: 'A typical US setting, not a standard. New homes back right up to a busy freight line, with a small yard and a fence between them and the railroad\'s land. Nothing else softens the noise and shaking. Seen from above, a local street crosses the tracks at street level. A long freight train has stopped across it. A driver, a walker and a parent with a stroller have to wait, and if this is the only crossing for miles, so do fire trucks and ambulances. No federal law limits how long a train may block a crossing. The distances here are typical, not measured.',
      cite: [10],
      config: plan(false),
      cutaway: side('typical'),
    },
    ...(['main', 'branch'] as const).map(track => ({
      id: 'commonway' as const,
      when: { track },
      description: track === 'main'
        ? 'New homes start at least 98 ft from the railroad\'s property line, beside a main line with two tracks. An earth berm about 8 ft high stands between, with a fence at the line. The space isn\'t wasted: a walking path and deep back yards fit in it, and streets or parking could. Seen from above, a long freight train waits on one track, clear of the street. The street passes under the tracks, so a stopped train never blocks people walking, biking or driving. The distance and berm height come from Canada\'s guideline, which the Commonway System uses as a starting point for new homes. Homes near a freight yard start at 985 ft, too far to draw here. The fence, track spacing, the train and the houses are typical.'
        : 'New homes start at least 49 ft from the railroad\'s property line, beside a branch line with one track. An earth berm about 6.5 ft high stands between, with a fence at the line and a yard behind it. The distance and berm height come from Canada\'s guideline, which the Commonway System uses as a starting point for new homes. The view from above shows a main line, where homes start at 98 ft. There, a long freight train waits clear of the street, and the street passes under the tracks, so a stopped train never blocks people walking, biking or driving. The fence, track spacing, the train and the houses are typical.',
      cite: [1],
      config: plan(true),
      cutaway: side(track),
    })),
  ],
}

export default data
