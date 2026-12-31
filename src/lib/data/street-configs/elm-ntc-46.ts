import loc from './loc-def-01'
import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { CircleJunction, IntersectionConfig, LegsJunction } from '$lib/viewer/junction/types'
import type { ConfigId, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Neighborhood Traffic Circle / Mini-Roundabout, ELM-NTC-46. Citation numbers
// are this page's own References. Both streets are Default Local (loc-def-01):
// the mini-roundabout uses the Commonway 20 ft roadway, the circle an existing
// 30 ft corner (the NACTO rung's widths), as on INT-UNC-07.
//
// Sourced or decided: mini island fully drivable, 2 to 3 in high [3, 4]; 45 to
//   80 ft across in Washington [3]; yield on every entry [3]; crosswalks at
//   least 20 ft back [10]; 25 mph by preference, 30 at most, up to 15,000 a day
//   (docs/decisions.md). Circle: curb 4 in or less [2]; about 15 ft from the
//   street corner [5]; yield on all legs [7]; crosswalks at the corners [5];
//   off main fire routes; planting under 2 ft; no bike lane in either circle.
//   Crosswalks raised (docs/decisions.md, 2026-12-31) and at least 10 ft wide.
// TYPICAL, not sourced: 50 ft across and a 15 ft roadway for the mini, the
//   drawn 2.5 in and 4 in heights, curb radii, the 21 ft circle (worked out
//   from the 15 ft), the whole typical two-way stop.
//
// The circle is drawn as a planted island, not with `trafficCircle`, because
// that draws a tree on it. Yield signs on a Local corner follow the page.

const street = (id: ConfigId): Segment[] => (loc.configs.find(c => c.id === id)!.config as StreetConfig).segments
const small = street('commonway')
const older = street('nacto')

const clear = { N: { parkingClear: 20 }, E: { parkingClear: 20 }, S: { parkingClear: 20 }, W: { parkingClear: 20 } }
const base = (segs: Segment[], side: string, radius: number): LegsJunction => ({
  kind: 'intersection',
  form: 'legs',
  main: segs,
  side: segs,
  names: { main: 'Local street, 20 mph', side },
  control: 'two-way-stop',
  radius,
  crosswalk: { marking: 'bars', width: 10 },
  legs: clear,
})

const stop = (segs: Segment[], radius: number) => base(segs, 'Local street, 20 mph, stops', radius)

const RADIUS = 10.5
const circle: IntersectionConfig = {
  ...base(older, 'Local street, 20 mph', 10),
  control: 'yield',
  crosswalk: { marking: 'bars', width: 10, raised: true },
  legs: { N: { parkingClear: 20 }, E: { parkingClear: 20, control: 'yield' }, S: { parkingClear: 20 }, W: { parkingClear: 20, control: 'yield' } },
  islands: [{ id: 'trafficcircle', label: 'Traffic circle', fill: 'planted', radius: 0, points: Array.from({ length: 48 }, (_, k): [number, number] => [Math.round(RADIUS * Math.cos((k * Math.PI) / 24) * 100) / 100, Math.round(RADIUS * Math.sin((k * Math.PI) / 24) * 100) / 100]) }],
  moves: [{ id: 'left', label: 'A left turn goes round the circle', points: ['W.in', [-13, 8], [-4, 13.5], [8, 12], [13.5, 2], [11, -10], 'N.out'] }],
}

const mini: CircleJunction = {
  kind: 'intersection',
  form: 'circle',
  type: 'mini',
  main: small,
  side: small,
  names: { main: 'Local street, 20 mph', side: 'Local street, 20 mph' },
  diameter: 50,
  circulating: 15,
  crosswalk: { marking: 'bars', width: 10, setback: 20, raised: true },
  bikePath: false,
  legs: clear,
  add: [
    { who: 'cyclist', at: [0, 18], heading: 90 },
  ],
}

// Cut through the middle of the corner, where the cross street runs straight through.
const miniCut: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'ra', type: 'road', width: 15, z: 0, label: 'Circle roadway', shortLabel: 'Roadway' },
    { id: 'is', type: 'road', width: 20, z: 2.5 / 12, curb: { left: 'low', right: 'low' }, surface: 'brick', label: 'Drivable island', shortLabel: 'Island' },
    { id: 'rb', type: 'road', width: 15, z: 0, label: 'Circle roadway', shortLabel: 'Roadway' },
  ],
  things: [{ id: 'truck', type: 'truck', x: 25, on: 'is', label: 'Truck drives over' }],
  heights: [{ id: 'h', x: 34, from: 0, to: 2.5 / 12, label: 'Island height', rank: 1 }],
  detail: { x: 15.2, z: 0.1, radius: 0.9, label: 'The low edge', heights: [{ from: 0, to: 2.5 / 12, x: 15.6, label: 'Height' }] },
}
const circleCut: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'ra', type: 'road', width: 4.5, z: 0, label: 'Street' },
    { id: 'is', type: 'planting', width: RADIUS * 2, z: 4 / 12, label: 'Traffic circle' },
    { id: 'rb', type: 'road', width: 4.5, z: 0, label: 'Street' },
  ],
  things: [
    { id: 'g1', type: 'grasses', x: 10, on: 'is', size: 1.5, length: 5, label: 'Plants under 2 ft' },
    { id: 'g2', type: 'grasses', x: 20, on: 'is', size: 1.5, length: 5 },
  ],
  people: [{ who: 'cyclist', x: 2.2, on: 'ra' }],
  heights: [{ id: 'h', x: 15, from: 0, to: 4 / 12, label: 'Curb height', rank: 1 }],
  detail: { x: 4.7, z: 0.15, radius: 1, label: 'The curb', heights: [{ from: 0, to: 4 / 12, x: 5.1, label: 'Curb' }] },
}
const flat = (width: number): CutawayConfig => ({
  kind: 'cutaway',
  ground: [{ id: 'ra', type: 'road', width, z: 0, label: 'Street' }],
  things: [{ id: 'car', type: 'car', x: width - 6, on: 'ra' }],
  people: [{ who: 'cyclist', x: 6, on: 'ra' }],
})

const data: ViewerData = {
  id: 'ELM-NTC-46',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'kind',
    label: 'Kind of circle',
    default: 'mini',
    options: [
      { id: 'mini', label: 'Mini-roundabout', advice: 'preferred', note: 'Recommended: for streets of 25 mph or less (30 at most), up to 15,000 vehicles a day, without many heavy trucks.' },
      { id: 'circle', label: 'Traffic circle', advice: 'discouraged', note: 'The Commonway System discourages traffic circles except as a low-cost fix for an existing corner, off main fire routes.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      when: { kind: 'mini' },
      label: 'Typical, two-way stop',
      shortLabel: 'Typical',
      description: 'A typical corner where two local streets cross, with stop signs on one of them. Drivers on the other street have nothing to slow them, so they can cross the corner at full speed. A person walking crosses at marked crosswalks in line with the sidewalks. A person biking shares the road with drivers passing straight through. Each street has a 20 ft roadway, 6 ft planting strips and 6 ft sidewalks. The curb radius and crosswalk places drawn are typical.',
      config: stop(small, 8),
      cutaway: flat(20),
    },
    {
      id: 'commonway',
      when: { kind: 'mini' },
      description: 'A mini-roundabout at the corner of two local streets: a round island 20 ft across, raised about 2 to 3 in, that drivers go around to the right. Trucks and buses may drive over it. It is 50 ft across outside, with a 15 ft roadway, within Washington\'s 45 to 80 ft. Drivers yield on every entry. A person walking crosses on a raised crosswalk at least 20 ft back from the circle. A person biking shares the lane, and no bike lane runs in the circle. It suits streets of 25 mph or less, 30 at most, up to 15,000 vehicles a day. The drawn sizes and island height are typical.',
      cite: [3, 4, 10],
      config: mini,
      cutaway: miniCut,
    },
    {
      id: 'baseline',
      when: { kind: 'circle' },
      label: 'Typical, two-way stop',
      shortLabel: 'Typical',
      description: 'A typical existing corner where two wide local streets cross, with stop signs on one of them. Drivers on the other street have nothing to slow them, so they can cross the corner at full speed. A person walking crosses a 30 ft roadway on a marked crosswalk. A person biking shares the road. Each street has 7 ft parking lanes beside a 16 ft travel way, 4 ft planting strips and 6 ft sidewalks. The widths drawn are typical of this kind of street.',
      config: stop(older, 10),
      cutaway: flat(30),
    },
    {
      id: 'commonway',
      when: { kind: 'circle' },
      description: 'A traffic circle added to an existing corner: a raised planted island about 21 ft across, leaving about 15 ft from each street corner to the circle. Its curb is 4 in or less, so fire engines can mount it, and plants stay under 2 ft. Drivers yield on all four legs and go around to the right, left turns included. A person walking crosses on a raised crosswalk at the corner, about 31 ft of roadway. A person biking shares the road. Keep it off main fire routes. The Commonway System uses it only as a low-cost fix: crash evidence is weak. The circle size and radius are typical.',
      cite: [2, 5, 7, 9],
      config: circle,
      cutaway: circleCut,
    },
  ],
}

export default data
