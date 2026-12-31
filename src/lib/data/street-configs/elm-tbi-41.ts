import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Transit Boarding Island, ELM-TBI-41. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   full island with the bike lane behind it, 10 ft wide [2, docs/decisions.md];
//   at least 45 ft long midblock for a 40 ft bus [1]; raised crossings over the
//   bike lane near each end, bikes yield [1], yield markings [4], warning
//   strips on both sides [5]; guiding strips [1]; clear space 8 ft deep by 5 ft
//   along the curb at the front door [3]; bike lane 6 ft beside the island
//   (5 ft least), 7 ft before and after; shelter at least 10 ft back from the
//   near side of a crossing [1].
// TYPICAL, not sourced: the drawn 52 ft length, 8 ft crossing width, travel
//   lanes, sidewalk and planting widths, the 6 in island height, the shelter's
//   size and the guiding strip's place. The whole typical version.
//
// The bike lane and sidewalk are their own "street" so the raised crossings
// pave only the bike lane.

const lane = (id: string, direction: 'inbound' | 'outbound', width: number, label?: string): Segment => ({ id, type: 'travel-lane', width, direction, label })
const bikes = (width: number): Segment => ({ id: 'bk', type: 'bike-lane', width, direction: 'outbound' })
const walk: Segment = { id: 'sw-r', type: 'sidewalk', width: 8 }
const far: Segment[] = [{ id: 'sw-l', type: 'sidewalk', width: 6 }, lane('ln', 'inbound', 10), lane('lb', 'outbound', 11, 'Bus lane')]

// The bus runs toward the high end of x, so its doors are on the island side.
const BUS = { who: 'bus' as const, at: [55, 30 - 0.2 - 4.25] as [number, number], turn: 270 }

/** Moves a whole site down, leaving grass above and below for the names. */
const DY = 9
function roomy(c: SiteConfig): SiteConfig {
  const at = ([x, y]: [number, number]): [number, number] => [x, y + DY]
  return {
    ...c,
    size: [c.size[0], c.size[1] + 2 * DY],
    streets: c.streets!.map(s => ({ ...s, at: s.at + DY })),
    areas: c.areas?.map(a => ({ ...a, ...(a.box ? { box: [a.box[0], a.box[1] + DY, a.box[2], a.box[3]] as [number, number, number, number] } : {}), ...(a.points ? { points: a.points.map(at) } : {}) })),
    things: c.things?.map(t => ({ ...t, at: at(t.at as [number, number]) })),
    figures: c.figures?.map(q => ({ ...q, at: at(q.at) })),
    routes: c.routes?.map(r => ({ ...r, line: r.line.map(at) })),
    spans: c.spans?.map(s => ({ ...s, from: at(s.from), to: at(s.to) })),
  }
}

function island(): SiteConfig {
  const landing = (id: string, x: number): SiteArea => ({ id, type: 'walk', box: [x, 36, 8, 4], warning: ['down'] })
  return {
    kind: 'site',
    size: [110, 57],
    streets: [
      { id: 'st', along: 'x', at: 3, cast: 'none', segments: [...far, { id: 'fs', type: 'furnishing', width: 9 }] },
      {
        id: 'back', along: 'x', at: 39, cast: 'none', segments: [bikes(7), walk],
        features: [
          { id: 'xa', type: 'raised-crosswalk', at: 38, length: 8, label: 'Raised crossing', warningDepth: 2 },
          { id: 'xb', type: 'raised-crosswalk', at: 78, length: 8, label: 'Raised crossing', warningDepth: 2 },
        ],
      },
    ],
    areas: [
      { id: 'is', type: 'walk', points: [[30, 30], [82, 30], [82, 39], [78, 40], [34, 40], [30, 39]], label: 'Boarding island', rank: 1 },
      landing('wa', 34),
      landing('wb', 74),
      { id: 'guide', type: 'marked', box: [42, 36.5, 25.5, 1] },
      { id: 'door', type: 'marked', box: [67.5, 30, 5, 8], label: 'Front door space', rank: 1 },
    ],
    things: [
      { id: 'sh', type: 'shelter', at: [57.5, 33.2], facing: 'up', size: 11, depth: 5, label: 'Shelter' },
      { id: 'sign', type: 'sign', at: [77, 31.5] },
    ],
    figures: [
      BUS,
      { who: 'wheelchair', at: [70, 34.5], turn: 180 },
      { who: 'walker', at: [55, 33.5], turn: 180 },
      { who: 'cane', at: [38, 43] },
      { who: 'cyclist', at: [22, 42.5], turn: 270 },
    ],
    routes: [{ id: 'way', by: 'walk', line: [[73, 34], [78, 37], [78, 50]], label: 'Way to the sidewalk' }],
    spans: [
      { id: 'w', from: [33, 30], to: [33, 40], label: 'Island width', rank: 1 },
      { id: 'len', from: [30, 50], to: [82, 50], label: 'Island length', rank: 2 },
      { id: 'beside', from: [61, 40], to: [61, 46], label: 'Bike lane beside it', rank: 1 },
      { id: 'out', from: [96, 39], to: [96, 46], label: 'Bike lane beyond', rank: 2 },
    ],
  }
}

const noIsland: SiteConfig = {
  kind: 'site',
  size: [110, 57],
  streets: [
    { id: 'st', along: 'x', at: 3, cast: 'none', segments: far },
    { id: 'back', along: 'x', at: 30, cast: 'none', segments: [bikes(6), { id: 'fs', type: 'furnishing', width: 10 }, walk] },
  ],
  things: [{ id: 'sign', type: 'sign', at: [77, 38] }],
  figures: [
    BUS,
    { who: 'walker', at: [70, 33] },
    { who: 'walker', at: [72, 42] },
    { who: 'cyclist', at: [50, 33], turn: 270 },
  ],
  routes: [{ id: 'way', by: 'walk', line: [[70, 31], [70, 50]], label: 'Off the bus, into bikes' }],
  spans: [{ id: 'beside', from: [96, 30], to: [96, 36], label: 'Bike lane', rank: 1 }],
}

// Cut across the street at the bus's front door.
const BUS_FLOOR = 1
const side: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 8, z: 0.5, label: 'Sidewalk' },
    { id: 'bk', type: 'bike-lane', width: 6, z: 0.2, label: 'Bike lane' },
    { id: 'is', type: 'platform', width: 10, z: 0.5, warning: 'left', label: 'Island' },
    { id: 'lb', type: 'road', width: 11, z: 0, label: 'Bus lane' },
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Other lane' },
    { id: 'sl', type: 'walk', width: 6, z: 0.5 },
  ],
  things: [
    { id: 'bus', type: 'bus', x: 24 + 0.2 + 4.25, on: 'lb', floor: BUS_FLOOR, label: 'Bus' },
  ],
  people: [
    { who: 'walker', x: 3, on: 'sw' },
    { who: 'cyclist', x: 11, on: 'bk' },
    { who: 'wheelchair', x: 20, on: 'is', facing: 'right' },
  ],
  spans: [{ id: 'clear', from: 16, to: 24, z: 6, label: 'Front door space', rank: 1 }],
}

const curbside: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 8, z: 0.5, label: 'Sidewalk' },
    { id: 'fs', type: 'grass', width: 10, z: 0.5, label: 'Planting' },
    { id: 'bk', type: 'bike-lane', width: 6, z: 0, label: 'Bike lane' },
    { id: 'lb', type: 'road', width: 11, z: 0, label: 'Bus lane' },
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Other lane' },
    { id: 'sl', type: 'walk', width: 6, z: 0.5 },
  ],
  things: [
    { id: 'bus', type: 'bus', x: 24 + 0.2 + 4.25, on: 'lb', floor: BUS_FLOOR, label: 'Bus' },
  ],
  people: [
    { who: 'cyclist', x: 19.3, on: 'bk' },
    { who: 'walker', x: 22.6, on: 'bk', facing: 'left' },
  ],
}

const data: ViewerData = {
  id: 'ELM-TBI-41',
  views: [
    { id: 'street', label: 'On the street', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, no island',
      shortLabel: 'Typical',
      description: 'A typical bus stop beside a bike lane, with no island. The bus stops in its lane, and the bike lane runs between it and the planting strip. Riders step off the bus straight into the bike lane, where someone may be riding past, and cross it to reach the sidewalk. Riders waiting to board have to step into the bike lane too. There is no level place to wait at the bus door and no raised crossing. The Commonway System discourages this kind of stop, and England has asked local authorities to pause new ones. The widths drawn are typical.',
      cite: [1, 6],
      config: roomy(noIsland),
      cutaway: curbside,
    },
    {
      id: 'commonway',
      description: 'A raised island 10 ft wide sits between the bus lane and the bike lane, so the bus stays in its lane. Riders cross the bike lane on two raised crossings, one near each end, where people biking yield. Warning strips mark both sides of each crossing, and a guiding strip leads to the front door. There, a clear space 8 ft deep and 5 ft along the curb gives room to board. The bike lane narrows from 7 ft to 6 ft beside the island only. The shelter stands 10 ft or more back from a crossing. The island drawn is 52 ft long, above the 45 ft midblock minimum for a 40 ft bus. Its height and the other widths are typical.',
      cite: [1, 2, 3, 4, 5],
      config: roomy(island()),
      cutaway: side,
    },
  ],
}

export default data
