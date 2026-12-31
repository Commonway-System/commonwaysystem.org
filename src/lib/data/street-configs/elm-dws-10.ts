import type { SiteConfig, SiteSpan } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'
import { straightCorner } from './elm-crp-03'

// Detectable Warning Surface, ELM-DWS-10. Citation numbers are this page's own
// References. The corner is elm-crp-03.ts's.
//
// Sourced or decided:
//   on curb ramps, raised crossings and both edges of a cut-through island [1];
//   at least 24 in deep, full width of the ramp or opening; domes 0.2 in high,
//   1.6 to 2.4 in apart [1]; strong contrast, no single color [5]; 36 in
//   suggested where there is no curb (Commonway's own); 8 ft island, 20 ft
//   local roadway (loc-def-01), 10 ft lanes (col-def-01).
// TYPICAL, not sourced: the yellow drawn; 4 ft ramp and 10 ft openings and
//   crossings; sidewalk and planting widths; the whole "No strip" version.

type Place = 'ramp' | 'island' | 'raised'

const lane = (id: string, width: number, direction: 'inbound' | 'outbound' | 'both'): Segment => ({ id, type: 'travel-lane', width, direction })
const inches = (id: string, x: number, from: number, to: number, label: string): SiteSpan => ({ id, from: [x, from], to: [x, to], label, inches: true, rank: 1 })

// ---- Up close: a few feet across, so the domes are true size.

const rampClose = (strip: boolean): SiteConfig => ({
  kind: 'site',
  size: [16, 16],
  streets: [{ id: 'st', along: 'x', at: 0, segments: [lane('ln', 4, 'both'), { id: 'sw', type: 'sidewalk', width: 12 }], cast: 'none' }],
  ramps: [{ id: 'r', shape: 'straight', at: [8, 4], up: 'down', warning: strip ? 2 : 0, sides: 'flared', label: strip ? 'Ramp with warning strip' : 'Curb ramp' }],
  figures: [{ who: 'cane', at: [8, 9], turn: 180 }],
  spans: strip ? [{ id: 'd', from: [11.4, 4], to: [11.4, 6], inches: true, rank: 1 }, { id: 'w', from: [6, 3], to: [10, 3], label: 'Width', rank: 2 }] : [],
})

const islandClose = (strip: boolean): SiteConfig => ({
  kind: 'site',
  size: [18, 14],
  streets: [{ id: 'st', along: 'x', at: 0, segments: [lane('l1', 3, 'inbound'), { id: 'md', type: 'buffer', width: 8, surface: 'asphalt', marking: 'none' }, lane('l2', 3, 'outbound')], cast: 'none' }],
  areas: [{ id: 'is', type: 'island', box: [0, 3, 18, 8], cut: [4, 14], warningDepth: strip ? 2 : 0, label: strip ? 'Island with warning strips' : 'Island' }],
  figures: [{ who: 'cane', at: [9, 7] }],
  spans: strip
    ? [inches('a', 15, 3, 5, 'Strip'), { ...inches('g', 15, 5, 9, 'Plain'), rank: 2 }, inches('b', 15, 9, 11, 'Strip'), { id: 'w', from: [4, 12.3], to: [14, 12.3], label: 'Width', rank: 2 }]
    : [],
})

// Wide enough to show the curb beside the crossing; the strip is only the crossing's own 10 ft.
const raisedClose = (strip: boolean): SiteConfig => ({
  kind: 'site',
  size: [28, 14],
  ground: 'paving',
  areas: [
    { id: 'sw', type: 'walk', box: [0, 0, 28, 8], label: 'Sidewalk' },
    ...(strip ? [{ id: 'dws', type: 'walk' as const, box: [9, 5, 10, 3] as [number, number, number, number], warning: ['down' as const], warningDepth: 3 }] : []),
  ],
  streets: [{ id: 'st', along: 'x', at: 8, segments: [lane('ln', 6, 'both')], features: [{ id: 'xw', type: 'raised-crosswalk', at: 14, length: 10, label: strip ? 'Raised crossing with warning strip' : 'Raised crossing' }], cast: 'none' }],
  figures: [{ who: 'cane', at: [12, 2.5] }],
  spans: strip ? [inches('d', 19.7, 5, 8, 'Depth'), { id: 'w', from: [9, 4], to: [19, 4], label: 'Width', rank: 2 }] : [],
})

// ---- On the street.

const islandStreet = (strip: boolean): SiteConfig => ({
  kind: 'site',
  size: [100, 60],
  streets: [{
    id: 'st',
    along: 'x',
    at: 4,
    segments: [
      { id: 'sw-l', type: 'sidewalk', width: 6 },
      { id: 'fs-l', type: 'furnishing', width: 6 },
      lane('l1', 10, 'inbound'),
      { id: 'md', type: 'buffer', width: 8, surface: 'asphalt', marking: 'none' },
      lane('l2', 10, 'outbound'),
      { id: 'fs-r', type: 'furnishing', width: 6 },
      { id: 'sw-r', type: 'sidewalk', width: 6 },
    ],
    features: [{ id: 'xw', type: 'crosswalk', at: 50, length: 10, label: 'Crosswalk' }],
    cast: 'none',
  }],
  areas: [{ id: 'is', type: 'island', box: [30, 26, 40, 8], cut: [45, 55], warningDepth: strip ? 2 : 0, label: strip ? 'Island with warning strips' : 'Refuge island', rank: 1 }],
  ramps: [
    { id: 'a', shape: 'straight', at: [50, 16], up: 'up', width: 8, sides: 'curb', landing: 5, warning: strip ? 2 : 0 },
    { id: 'b', shape: 'straight', at: [50, 44], up: 'down', width: 8, sides: 'curb', landing: 5, warning: strip ? 2 : 0, label: strip ? 'Ramp with warning strip' : 'Curb ramp' },
  ],
  figures: [{ who: 'walker', at: [50, 30] }],
})

const raisedStreet = (strip: boolean): SiteConfig => ({
  kind: 'site',
  size: [84, 52],
  streets: [{
    id: 'st',
    along: 'x',
    at: 4,
    segments: [
      { id: 'sw-l', type: 'sidewalk', width: 6, label: 'Sidewalk' },
      { id: 'fs-l', type: 'furnishing', width: 6 },
      lane('ln', 20, 'both'),
      { id: 'fs-r', type: 'furnishing', width: 6 },
      { id: 'sw-r', type: 'sidewalk', width: 6 },
    ],
    features: [{ id: 'xw', type: 'raised-crosswalk', at: 42, length: 10, label: strip ? 'With warning strips' : 'Raised crosswalk', warningDepth: strip ? 3 : undefined }],
    cast: 'none',
  }],
  figures: [{ who: 'cane', at: [42, 14.5] }, { who: 'walker', at: [42, 37.5], turn: 180 }],
})

const corner = (strip: boolean): SiteConfig => {
  const c = straightCorner({ warning: strip ? 2 : 0 }, 'cane')
  return strip ? { ...c, ramps: c.ramps!.map(r => r.label ? { ...r, label: 'Ramp with warning strip' } : r) } : c
}

const at = { ramp: [corner, rampClose], island: [islandStreet, islandClose], raised: [raisedStreet, raisedClose] } as const
const entry = (id: 'baseline' | 'commonway', place: Place, description: string, cite?: number[]): ConfigEntry => {
  const strip = id === 'commonway'
  const [street, close] = at[place]
  return { id, when: { place }, ...(strip ? {} : { label: 'No strip' }), description, cite, config: street(strip), close: close(strip) }
}

const data: ViewerData = {
  id: 'ELM-DWS-10',
  views: [
    { id: 'close', label: 'Up close', kind: 'site-close' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'place',
    label: 'Where it goes',
    default: 'ramp',
    options: [
      { id: 'ramp', label: 'Curb ramp' },
      { id: 'island', label: 'Island' },
      { id: 'raised', label: 'Raised crossing' },
    ],
  }],
  configs: [
    entry('baseline', 'ramp', 'Curb ramps with no warning strip, shown for comparison. A curb tells a blind person where the sidewalk ends. A ramp takes that edge away, so someone using a cane can walk down the slope and into the street without knowing it. Up close, the ramp runs straight from the sidewalk into the roadway. On the street, this is a corner with two ramps at each curve. Federal accessibility guidelines ask for a warning strip here, though the rule for ordinary streets is less clear than the practice.', [1, 2]),
    entry('commonway', 'ramp', 'A curb ramp with a strip of small raised domes across its bottom, at the back of the curb. The strip is 2 ft (24 in) deep, the way people walk, and covers the full width of the ramp, 4 ft here. The domes are 0.2 in high and 1.6 to 2.4 in apart, center to center. The color contrasts strongly with the paving around it. No single color is required; yellow is drawn. A person using a cane or feeling underfoot knows the street starts here. On the street, every ramp at the corner has one. The ramp width is typical.', [1, 5]),
    entry('baseline', 'island', 'A crossing through a refuge island with no warning strips, shown for comparison. The path through the island is at street level, so a blind person gets no signal that they have left one half of the roadway and reached a refuge, or that the next half starts. Up close, the plain path runs straight through. On the street, the ramps at both sidewalks have no strips either. Federal accessibility guidelines ask for strips at both edges of a cut-through island.', [1]),
    entry('commonway', 'island', 'A refuge island 8 ft wide with a path cut through it at street level. A strip of small raised domes runs along each edge of the path where it meets the roadway. Each strip is 2 ft (24 in) deep and covers the full width of the opening, 10 ft here, leaving 4 ft of plain path between them. The plain space lets a person tell one edge from the other. The domes are 0.2 in high, in a color that contrasts with the paving. On the street, the ramps at both sidewalks have strips too. The opening width is typical.', [1]),
    entry('baseline', 'raised', 'A raised crosswalk with no warning strips, shown for comparison. The crossing is level with the sidewalk, so there is no curb and no slope to tell a blind person where the sidewalk ends. Up close, the sidewalk runs straight onto the crossing. On the street, this is a 20 ft local roadway with a raised crosswalk, sidewalks and planting on each side. Someone using a cane could walk into the path of cars. Federal accessibility guidelines ask for a warning strip at raised crossings.', [1]),
    entry('commonway', 'raised', 'A raised crosswalk on a 20 ft local roadway, level with the sidewalk. With no curb and little else to mark the edge, a strip of small raised domes marks where the sidewalk ends and the roadway begins, on both sides. Each strip is drawn 3 ft (36 in) deep, which the Commonway System suggests here as its own advice. The federal minimum is 24 in. In a 1994 test, 24 in let blind people stop in time on 90% of approaches, and 36 in on 95%. The strip is as wide as the crossing, 10 ft here, and the curb carries on beside it. The domes are 0.2 in high, in a contrasting color. The crossing width is typical.', [1, 7]),
  ],
}

export default data
