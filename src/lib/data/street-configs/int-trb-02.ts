import arterial from './art-def-01'
import type { CircleJunction } from '$lib/viewer/junction/types'
import type { ConfigId, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Turbo-Roundabout, INT-TRB-02. Citation numbers are the page's References.
// Four legs, all the Default Arterial drawing (art-def-01.ts) at Suburban,
// 45 mph, two lanes each way; E and W are the bigger road.
//
// The circle (all rungs): FHWA's turbo primer [1]: radii of 50 ft (center
// island), 67 and 68 (inner lane and divider) and 84 (outer lane), inside its
// ranges; 1 ft divider; spiral halves; entry radius 39 to 50; crossings 20 ft
// back at least. Where each number sits in its range is typical.
// Lane arrows: left, or left and through, from the left lane on the bigger
// road; through and right from the right lane; on the smaller road left and
// through, and right only. Worked out from the spiral. E and W exits have two
// lanes, N and S one (the second is added again past the drawing).
// Baseline: the primer's turbo with bike lanes ending before the circle [1].
// Commonway (docs/decisions.md): raised crossing, flashing beacon and refuge on
// every leg; underpass (14 ft wide, 10 ft headroom) first, or a one-way 7 ft
// path at street level, drivers yielding.
// Dutch: separate paths outside the circle, as the primer reports [1]. No Dutch
// guide was read. Riders yield, zebra, 10 ft island, 16 ft apron, radii: typical.
// TYPICAL: apron 12, exit radius, island widths where none is set.
//
// The drawing can't show: the offset (chicane) cut-through in the Dutch
// islands, the bike lanes ending and ramping up (farther out than the drawing
// reaches), the road rising over the underpass, or arrows with a U-turn.

type Id = 'baseline' | 'commonway' | 'dutch'

const street = (id: ConfigId): Segment[] => {
  const e = arterial.configs.find(c => c.id === id && (!c.when || (c.when.place === 'suburban' && c.when.lanes === 'two')))!
  return (e.config as StreetConfig).segments.filter(s => s.width > 0)
}

// Baseline: bike lanes have ramped up to the sidewalk before the area drawn.
function baselineStreet(): Segment[] {
  const segs = street('baseline')
  return segs.flatMap(s => s.type === 'bike-lane' || s.type === 'buffer' ? [] : s.type === 'furnishing' ? [{ ...s, width: s.width + 7 }] : [s])
}

// Utrecht's built-up side (sidewalk, bike path, paved verge) on both sides of
// every leg, with two 9.8 ft lanes each way. Utrecht's other side runs beside
// water and has no sidewalk. The paths are red, as Dutch designs show them.
function dutchStreet(): Segment[] {
  const segs = street('dutch')
  const lane = segs.find(s => s.id === 'ln-l')!
  const left = segs.slice(0, segs.indexOf(lane)).map((s): Segment => s.type === 'protected-bike-lane' ? { ...s, surface: 'red' } : s)
  const right = [...left].reverse().map((s): Segment => ({ ...s, id: s.id.replace(/-l$/, '-r'), ...(s.direction ? { direction: 'outbound' } : {}) }))
  const other = segs.find(s => s.id === 'ln-r')!
  return [...left, { ...lane, id: 'lx-l' }, lane, { id: 'md', type: 'median', width: 9.8, label: 'Median' }, other, { ...other, id: 'lx-r' }, ...right]
}

interface Spec {
  apron: number
  splitter: number
  enter: number
  exit: number
  raised?: boolean
  beacon?: boolean
  width: number
  marking: 'lines' | 'bars'
}

const specs: Record<Id, Spec> = {
  baseline: { apron: 12, splitter: 8, enter: 45, exit: 60, width: 10, marking: 'lines' },
  commonway: { apron: 12, splitter: 8, enter: 45, exit: 60, width: 10, marking: 'bars', raised: true, beacon: true },
  dutch: { apron: 16, splitter: 10, enter: 40, exit: 50, width: 13, marking: 'bars' },
}

function junction(segs: Segment[], s: Spec, bikes: 'none' | 'under' | 'path', yields: 'drivers' | 'riders' = 'drivers'): CircleJunction {
  // The wide median narrows to the island at the circle.
  const island = { widths: { md: s.splitter }, until: 160, taper: 60 }
  // One exit lane on the smaller road. Looking out, N keeps lx-r and S lx-l.
  const oneExit = (id: string) => ({ widths: { [id]: 0 }, until: 160, taper: 60 })
  return {
    kind: 'intersection',
    form: 'circle',
    type: 'turbo',
    main: segs,
    side: segs,
    names: { main: 'Arterial, 45 mph', side: 'Arterial, 45 mph' },
    apron: s.apron,
    splitter: s.splitter,
    splitterLength: 100,
    entryRadius: s.enter,
    exitRadius: s.exit,
    crosswalk: { marking: s.marking, width: s.width, raised: !!s.raised, ...(bikes === 'path' ? {} : { setback: 20 }), ...(s.beacon ? { beacon: 'rrfb' as const } : {}) },
    ...(bikes === 'under' ? { underpass: 'both' as const } : bikes === 'path' ? { bikePath: { setback: 16, width: 7, yields } } : { bikePath: false as const }),
    ...(yields === 'riders' ? { bikeCrossing: 'red' as const } : {}),
    legs: {
      E: { near: island, arrows: { 'ln-l': 'left-through', 'lx-l': 'through-right' } },
      W: { near: island, arrows: { 'ln-r': 'left-through', 'lx-r': 'through-right' } },
      N: { near: [island, oneExit('lx-r')], arrows: { 'ln-l': 'left-through', 'lx-l': 'right' } },
      S: { near: [island, oneExit('lx-l')], arrows: { 'ln-r': 'left-through', 'lx-r': 'right' } },
    },
    ...(bikes === 'none' ? { notes: [{ id: 'bikeend', at: [-132, 46] as [number, number], text: 'Bike lanes end farther back' }] } : {}),
  }
}

// The slice across the west leg at its crosswalk. With a path round the circle
// the crosswalk crosses it too; otherwise that room is planting.
function slice(segs: Segment[], s: Spec, path: boolean): StreetConfig {
  const half = segs.slice(0, segs.findIndex(x => x.type === 'travel-lane'))
  const walk = half.find(x => x.type === 'sidewalk')!
  const rest = half.filter(x => x !== walk)
  const strips: Segment[] = path
    ? rest.map(x => x.type === 'buffer' ? { ...x, items: undefined } : x)
    : [{ id: 'fs-l', type: 'furnishing', width: Math.round(rest.reduce((t, x) => t + x.width, 0) * 10) / 10 }]
  const side = (k: 'l' | 'r'): Segment[] => [walk, ...strips].map(x => ({
    ...x,
    id: x.id.replace(/-l$/, `-${k}`),
    ...(x.direction ? { direction: k === 'l' ? 'inbound' as const : 'outbound' as const } : {}),
  }))
  const lanes = segs.filter(x => x.type === 'travel-lane').map(x => ({ ...x, vehicle: undefined }))
  return {
    kind: 'street',
    frontage: { left: 'lawn', right: 'lawn' },
    length: 120,
    segments: [
      ...side('l'),
      ...lanes.slice(0, 2),
      { id: 'isle', type: 'buffer', width: s.splitter, level: 'sidewalk', surface: 'pavers', label: 'Refuge island', shortLabel: 'Island' },
      ...lanes.slice(2),
      ...side('r').reverse(),
    ],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
    features: [
      { id: 'xw', type: s.raised ? 'raised-crosswalk' : 'crosswalk', at: 60, length: s.width, marking: s.marking, detectableWarnings: true, ...(s.raised ? { label: 'Raised crossing' } : {}) },
      ...(s.beacon ? [{ id: 'rrfb', type: 'rrfb' as const, at: 60, label: 'Flashing beacon' }] : []),
    ],
  }
}

const baseline = baselineStreet()
const commonway = street('commonway')
const dutch = dutchStreet()

const LANES = 'Drivers choose a lane before entering: the left lane for left or through, the right lane for through or right on the bigger road and right only on the smaller one. Low dividers hold each lane as it spirals outward, so nobody changes lanes in the circle.'

const data: ViewerData = {
  id: 'INT-TRB-02',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [
    {
      id: 'bikes',
      label: 'Biking',
      default: 'under',
      options: [
        { id: 'under', label: 'Underpass', advice: 'preferred' },
        { id: 'street', label: 'Path at street level' },
      ],
      why: { href: '#walking-and-biking', label: 'More on walking and biking' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `FHWA's turbo-roundabout where two 45 mph Arterials meet, about 186 ft across. ${LANES} The left lane also serves U-turns from the bigger road. Bike lanes end before the circle and ramp up to the sidewalk, farther back than drawn. A person walking or biking on the sidewalk crosses one leg at a time: a painted crosswalk at least 20 ft from the circle, two lanes, an 8 ft island, two more lanes (one where a smaller road's exit is single). The center island and 12 ft truck apron have a 50 ft radius; the inner lane is 17 ft, the divider 1 ft, the outer lane 16 ft. Where each number sits in FHWA's range is typical.`,
      cite: [1],
      config: junction(baseline, specs.baseline, 'none'),
      section: slice(baseline, specs.baseline, false),
    },
    {
      id: 'commonway',
      when: { bikes: 'under' },
      description: `A turbo-roundabout where two 45 mph Arterials meet, with no signal. ${LANES} People biking never meet the cars: a path dips under each leg, at least 14 ft wide with 10 ft of headroom, while the road rises over it (the rise is not drawn). A person walking crosses a raised ladder crosswalk 20 ft from the circle with a flashing beacon: two lanes, an 8 ft refuge island, then the other side. Drivers yield. The circle is about 186 ft across, with a 12 ft apron, 3 in high, raised lane dividers and two exit lanes on the bigger road, one on the smaller.`,
      cite: [1, 5, 7],
      config: junction(commonway, specs.commonway, 'under'),
      section: slice(commonway, specs.commonway, false),
    },
    {
      id: 'commonway',
      when: { bikes: 'street' },
      description: `The same turbo-roundabout with biking at street level, for where an underpass or bridge won't fit. ${LANES} A person biking leaves the street for a one-way 7 ft path outside the circle, rides counterclockwise and crosses one direction of traffic at a time, waiting on the 8 ft refuge island. A person walking crosses beside them on the same raised table, with the same flashing beacon: the 7 ft path, an 8 ft strip, two 11 ft lanes, the island, two more lanes, the strip and path. Drivers yield to both. Never a red light, and never a bike lane in the circle. The path runs about 20 ft outside the circle.`,
      cite: [1, 5, 7],
      config: junction(commonway, specs.commonway, 'path'),
      section: slice(commonway, specs.commonway, true),
    },
    {
      id: 'dutch',
      description: `A turbo-roundabout with Dutch-style separate bike paths, as FHWA reports them; no Dutch guide was read. ${LANES} A person biking rides counterclockwise on a one-way path outside the circle, yields at each leg, crosses on red paving to a 10 ft island and on to the far side, one direction at a time. A person walking uses a zebra crossing beside it: the red path, a 9.8 ft paved verge, two 9.8 ft lanes, the island, two lanes, verge and path. Dutch islands often offset the two halves of the bike crossing, which is not drawn. Who yields, the island, apron, curves and crossing widths are typical choices. The circle is about 186 ft across.`,
      cite: [1],
      config: junction(dutch, specs.dutch, 'path', 'riders'),
      section: slice(dutch, specs.dutch, true),
    },
  ],
}

export default data
