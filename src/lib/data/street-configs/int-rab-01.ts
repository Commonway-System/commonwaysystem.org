import collector from './col-def-01'
import type { CircleJunction } from '$lib/viewer/junction/types'
import type { ConfigId, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Roundabout, INT-RAB-01. Citation numbers are the page's References.
// Four legs, all the Default (Standard Collector) street, one-way bike lanes,
// no parking: each rung's strips are imported from col-def-01.ts, which that
// page sources. In town, yield on every entry.
//
// Baseline (Washington and Wisconsin, state guides): sourced: circle 80 to 150
//   ft, roadway 14 to 19, crosswalk 20 ft back [5]; apron 12 ft, islands about
//   100 ft long with a 6 ft cut-through [6]. Picks inside those are typical.
// NACTO: sourced: circle 65 to 120 ft, islands 6 ft wide at least [9].
// Complete Streets: Montgomery County's guide [23] (not reopened this round:
//   the file is too large to fetch): raised crossings, ladder bars, island,
//   lighting, circle under 200 ft. Path position and sizes typical.
// Commonway (docs/decisions.md): one lane, apron 12, island 8, raised
//   crossings, one-way 7 ft path outside, about 20 ft out, drivers yield.
// Dutch: CROW memo [12] (16 m radius at least, path up to 6 m out, one priority
//   rule for walking and biking); the 8 ft island is Flemish (Belgian)
//   guidance [13] (not reopened: too large to fetch).
// TYPICAL: every circle size picked inside a range, entry and exit radii,
//   splitter length where none is given, the lane widening at the crossings,
//   the NACTO and county apron and path position, Dutch roadway, apron, entry
//   and zebra widths.
//
// The drawing can't stop the raised table short of the bike crossing (county
// rung), or set the table's top to exactly 24 ft (bus and fire routes).

const PICK: Record<string, string> = { parking: 'none', bikeway: 'one-way', bikes: 'sidewalk' }
const street = (id: ConfigId): Segment[] => {
  const e = collector.configs.find(c => c.id === id && Object.entries(c.when ?? {}).every(([k, v]) => PICK[k] === v))!
  return (e.config as StreetConfig).segments.filter(s => s.width > 0)
}

interface Spec {
  lane: number
  diameter: number
  circulating: number
  apron: number
  splitter: number
  splitterLength: number
  enter: number
  exit: number
  marking: 'lines' | 'bars'
  width: number
  raised?: boolean
  setback?: number
  path?: number
  dutch?: boolean
  lights?: boolean
}

function junction(segs: Segment[], s: Spec): CircleJunction {
  // A light ahead of each crosswalk (Commonway), in the planted strips.
  const lit = s.lights ? segs.map(x => x.type === 'furnishing' ? { ...x, items: [...(x.items ?? []), { type: 'street-light' as const, start: 108 }] } : x) : segs
  const near = { widths: { 'ln-l': s.lane, 'ln-r': s.lane }, until: s.diameter / 2 + 36, taper: 30 }
  return {
    kind: 'intersection',
    form: 'circle',
    type: 'one-lane',
    main: lit,
    side: lit,
    names: { main: 'Collector, 30 mph', side: 'Collector, 30 mph' },
    diameter: s.diameter,
    circulating: s.circulating,
    apron: s.apron,
    splitter: s.splitter,
    splitterLength: s.splitterLength,
    entryRadius: s.enter,
    exitRadius: s.exit,
    crosswalk: { marking: s.marking, width: s.width, raised: !!s.raised, ...(s.setback ? { setback: s.setback } : {}) },
    ...(s.path ? { bikePath: { setback: s.path, width: 7, yields: 'drivers' as const } } : { bikePath: false as const }),
    ...(s.dutch ? { bikeCrossing: 'red' as const } : {}),
    legs: { N: { near }, E: { near }, S: { near }, W: { near } },
  }
}

// The slice across the west leg at its crosswalk: the splitter island parts the
// two lanes. Where there is a path round the circle, the crosswalk also crosses
// it, where the bike lane bends away into it; buffers there are plain strips.
function slice(segs: Segment[], s: Spec): StreetConfig {
  const side = (k: 'l' | 'r'): Segment[] => {
    const i = segs.findIndex(x => x.id === `ln-${k}`)
    const half = k === 'l' ? segs.slice(0, i) : segs.slice(i + 1).reverse()
    return half.map((x): Segment => {
      if (x.type === 'protected-bike-lane')
        return { ...x, variant: x.variant === 'cycle-track' ? x.variant : undefined }
      if (x.type === 'buffer')
        return { id: x.id, type: 'furnishing', width: x.width }
      return x.type === 'furnishing' ? { ...x, items: [{ type: 'tree', spacing: 30 }] } : x
    })
  }
  const lane = (k: 'l' | 'r'): Segment => ({ id: `ln-${k}`, type: 'travel-lane', width: s.lane, direction: k === 'l' ? 'inbound' : 'outbound' })
  return {
    kind: 'street',
    frontage: { left: 'lawn', right: 'lawn' },
    length: 120,
    segments: [
      ...side('l'),
      lane('l'),
      { id: 'isle', type: 'buffer', width: s.splitter, level: 'sidewalk', surface: 'pavers', label: 'Splitter island', shortLabel: 'Island' },
      lane('r'),
      ...side('r').reverse(),
    ],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
    features: [{ id: 'xw', type: s.raised ? 'raised-crosswalk' : 'crosswalk', at: 60, length: s.width, marking: s.marking, detectableWarnings: true, ...(s.raised ? { label: 'Raised crossing' } : {}) }],
  }
}

/** The sizes by version. Also used by rft-int-02.ts and rft-int-03.ts. */
export const specs: Record<'baseline' | 'nacto' | 'complete-streets' | 'commonway' | 'dutch', Spec> = {
  'baseline': { lane: 14, diameter: 120, circulating: 16, apron: 12, splitter: 6, splitterLength: 100, enter: 65, exit: 100, marking: 'lines', width: 10, setback: 20 },
  'nacto': { lane: 13, diameter: 100, circulating: 16, apron: 8, splitter: 6, splitterLength: 60, enter: 50, exit: 75, marking: 'lines', width: 10, setback: 20, path: 10 },
  'complete-streets': { lane: 14, diameter: 120, circulating: 16, apron: 12, splitter: 6, splitterLength: 60, enter: 65, exit: 100, marking: 'bars', width: 10, raised: true, setback: 20, path: 10 },
  'commonway': { lane: 14, diameter: 120, circulating: 16, apron: 12, splitter: 8, splitterLength: 100, enter: 65, exit: 100, marking: 'bars', width: 10, raised: true, path: 16, lights: true },
  'dutch': { lane: 11, diameter: 105, circulating: 18, apron: 5, splitter: 8, splitterLength: 60, enter: 40, exit: 50, marking: 'bars', width: 13, raised: true, path: 16, dutch: true },
}

const descriptions: Record<keyof typeof specs, { text: string, cite: number[] }> = {
  'baseline': {
    text: 'Four two-lane Collector streets meet at a one-lane roundabout, using state guidance from Washington and Wisconsin. Drivers slow to 15 to 25 mph, yield to cars in the circle, go around to the right and leave at their street. A person walks across one leg at a time: a painted crosswalk about 20 ft back from the circle, one lane, a 6 ft splitter island, then the other lane. There is no bike lane, so people biking share the lane through the circle. The circle is 120 ft across with a 16 ft roadway and a 12 ft truck apron, 3 in high. Islands run about 100 ft back. Who yields at the crosswalk follows state law. Sidewalks are 4 ft.',
    cite: [5, 6, 18],
  },
  'nacto': {
    text: 'A smaller one-lane roundabout, 100 ft across, where four Collectors meet. Drivers yield to cars in the circle. Each bike lane leaves the street and joins a 7 ft one-way path around the outside, so riders never enter the car lane. Riders go counterclockwise and cross each leg about 10 ft from the circle. A person walking crosses at a painted crosswalk 20 ft back: the bike path and a 2 ft strip, one lane, a 6 ft splitter island, the other lane, then the strip and path on the far side. Drivers yield to both, drawn as a typical choice. The roadway is 16 ft and the truck apron 8 ft. NACTO gives 65 to 120 ft across for one lane and protected bikeways; the path\'s position, apron and curves are typical. Sidewalks are 6 ft.',
    cite: [9, 18],
  },
  'complete-streets': {
    text: 'A county guide, not Complete Streets coalition policy: Montgomery County, Maryland. Four Collectors meet at a one-lane roundabout 120 ft across. Drivers slow to 15 mph or less and yield on the way in. A person walks to a raised crosswalk with high-visibility bars, 20 ft back, crosses the bike path and a 2 ft strip, one lane, waits on the island, then crosses the other lane, strip and path. A person biking leaves the street for a 7 ft one-way path around the circle, rides counterclockwise and crosses each leg about 10 ft out, on the same raised table. Drivers yield. The guide adds pedestrian lighting and a truck apron. The circle size, path position and island width are typical.',
    cite: [23],
  },
  'commonway': {
    text: 'Four Collectors meet at a one-lane roundabout with no signal. Drivers yield on the way in, and yield again to people walking and biking at every leg. A person biking leaves the street for a 7 ft one-way path, rides counterclockwise and crosses each leg about 20 ft from the circle. A person walking crosses just behind, on a 10 ft ladder crosswalk: the bike path, a 4 ft planted strip, one lane, an 8 ft splitter island, the other lane, strip and path. One raised table carries both crossings. The circle is 120 ft across with a 16 ft roadway and a 12 ft apron, 3 in high, for truck trailers. A light stands ahead of each crosswalk. No bike lane runs in the circle. Sidewalks are 6 ft, outside the path.',
    cite: [5, 6, 18],
  },
  'dutch': {
    text: 'A Dutch roundabout in town, about 105 ft across, with bike paths around it. Drivers yield to cars in the circle and, on the way in and out, to everyone crossing: the same rule applies to walking and biking. A person biking rides counterclockwise on a one-way 7 ft path about 16 ft outside the circle, crossing each leg on red paving. A person walking crosses a 13 ft zebra behind the bike crossing, on a raised table: the red path, a 4 ft verge, one lane, an 8 ft island, the other lane, verge and path. The 105 ft smallest size and the path position come from a CROW memo; the island width is Belgian guidance. Roadway, apron, curves and zebra width are typical.',
    cite: [12, 13],
  },
}

const data: ViewerData = {
  id: 'INT-RAB-01',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: (Object.keys(specs) as (keyof typeof specs)[]).map((id) => {
    const segs = street(id)
    return { id, description: descriptions[id].text, cite: descriptions[id].cite, config: junction(segs, specs[id]), section: slice(segs, specs[id]) }
  }),
}

export default data
