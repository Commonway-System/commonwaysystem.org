import type { SiteConfig, SiteCorner } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Two-Stage Turn Queue Box, ELM-TSQ-43. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   ride straight across on green, wait, then cross again on the next green
//   [1]; out of moving traffic, between the through movement and the parallel
//   crosswalk; bike symbol and arrow, solid white line all round; green fills
//   it where used; turns on red from the cross street banned where they would
//   pass through [3]; at least 4 by 4 ft (DC [2]); a protected intersection's
//   corner does the same job [2]; Situational (docs/decisions.md).
// TYPICAL, not sourced: 11 ft lanes, 6 ft painted bike lanes, corner radius,
//   the 10 by 8.5 ft box, and the whole typical version.
//
// The rider comes from the lower left heading right and wants to go up the
// drawing (their left). The box is at the far side, in the cross street, ahead
// of the cross street's stopped cars.

const road = (id: string): Segment[] => [
  { id: `${id}b1`, type: 'bike-lane', width: 6, direction: 'inbound', surface: 'asphalt' },
  { id: `${id}1`, type: 'travel-lane', width: 11, direction: 'inbound' },
  { id: `${id}2`, type: 'travel-lane', width: 11, direction: 'outbound' },
  { id: `${id}b2`, type: 'bike-lane', width: 6, direction: 'outbound', surface: 'asphalt' },
]
const land = (id: string, at: [number, number], l: SiteCorner['land']): SiteCorner => ({ id, at, land: l, radius: 12, walk: [8, 8] })

const junction = (boxed: boolean): SiteConfig => ({
  kind: 'site',
  size: [110, 112],
  ground: 'paving',
  streets: [
    { id: 'x1', along: 'x', at: 38, to: 26, segments: road('x'), cast: 'none', features: [{ id: 'a', type: 'crosswalk', at: 19, length: 10 }] },
    { id: 'x2', along: 'x', at: 38, from: 84, segments: road('xx'), cast: 'none', features: [{ id: 'b', type: 'crosswalk', at: 91, length: 10 }] },
    { id: 'y1', along: 'y', at: 38, to: 26, segments: [...road('y')].reverse(), cast: 'none', features: [{ id: 'c', type: 'crosswalk', at: 19, length: 10 }] },
    { id: 'y2', along: 'y', at: 38, from: 84, segments: [...road('yy')].reverse(), cast: 'none', features: [{ id: 'd', type: 'crosswalk', at: 91, length: 10 }] },
  ],
  corners: [land('nw', [38, 38], 'up-left'), land('ne', [72, 38], 'up-right'), land('sw', [38, 72], 'down-left'), land('se', [72, 72], 'down-right')],
  areas: boxed ? [{ id: 'tb', type: 'turn-box', box: [56, 74, 10, 8.5], facing: 'right', turn: 'left', label: 'Turn box', rank: 1 }] : [],
  things: [
    { id: 'sig', type: 'signal', at: [[76, 76], [76, 34]], label: 'Signals', rank: 2 },
    ...(boxed ? [{ id: 'nrt', type: 'sign' as const, at: [76, 93] as [number, number], label: 'No turn on red sign', rank: 1 as const }] : []),
  ],
  figures: [
    { who: 'cyclist', at: [7, 69], turn: 270 },
    ...(boxed ? [{ who: 'cyclist' as const, at: [61.2, 79.2] as [number, number], turn: 180 }] : []),
    { who: 'sedan', at: [61, 106], turn: 180 },
    { who: 'suv', at: [4, 60.5], turn: 270 },
  ],
  routes: boxed
    ? [
        { id: 'one', by: 'bike', line: [[10, 69], [51, 69], [57, 75]], label: 'Cross on green, stop in the box' },
        { id: 'two', by: 'bike', line: [[63, 73], [63, 66], [69, 56], [69, 5]], label: 'On the cross street\'s green, go' },
      ]
    : [{ id: 'merge', by: 'bike', line: [[10, 69], [22, 69], [34, 57.5], [48, 57.5], [58, 52], [61, 40], [69, 28], [69, 5]], label: 'Merge across the car lane, then turn left' }],
})

const data: ViewerData = {
  id: 'ELM-TSQ-43',
  views: [{ id: 'street', label: 'At the corner', kind: 'site-plan' }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, merge and turn',
      shortLabel: 'Typical',
      description: 'A typical, not sourced, way to turn left with no box. A person biking leaves the bike lane before the signal, merges across the car lane to the left side, turns left through the intersection with the cars, then moves back to the bike lane on the new street. Numbered arrow 1 shows this path. It asks a rider to find a gap in moving traffic, which is hard or impossible from a buffered or protected lane. Some riders use the crosswalks instead.',
      cite: [1, 5],
      config: junction(false),
    },
    {
      id: 'commonway',
      description: 'For an existing signal where the left turn would cross through traffic: a green box with a bike symbol and arrow, at the far side. The rider crosses straight ahead on green (arrow 1), waits in the box facing left, then goes on the cross street\'s green (arrow 2). The box sits clear of through bikes and the crosswalk. Turning on red from the cross street is banned, so no car turns through it. It costs a second wait, and many riders may not use it. A Commonway signal is a protected intersection, where the corner does this job.',
      cite: [1, 2, 3, 5],
      config: junction(true),
    },
  ],
}

export default data
