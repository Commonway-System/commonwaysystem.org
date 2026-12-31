import type { Box, SiteArea, SiteConfig, SiteCorner, SiteFigure, SiteThing } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Bike Box, ELM-BKB-42. Citation numbers are this page's own References.
//
// Sourced or decided:
//   at signals only, with a bike lane leading in [1, 2]; 10 ft deep at least
//   [1], as wide as the car lane [2]; 4 ft to the crosswalk (DC's figure [3];
//   Washington State's least is 1 ft [2]); no turn on red from that lane [1];
//   at least one bike symbol, green over the whole box [1, 4]; a Commonway
//   signal is a protected intersection, which can take its place [3];
//   Situational (docs/decisions.md).
// TYPICAL, not sourced: 11 ft lanes, 6 ft bike lane, corner radius, the
//   painted bike lane (accepted only on existing streets, as a step) and the
//   whole typical version.

const road = (id: string, label?: boolean): Segment[] => [
  { id: `${id}b1`, type: 'bike-lane', width: 6, direction: 'inbound', surface: 'asphalt' },
  { id: `${id}1`, type: 'travel-lane', width: 11, direction: 'inbound' },
  { id: `${id}2`, type: 'travel-lane', width: 11, direction: 'outbound' },
  { id: `${id}b2`, type: 'bike-lane', width: 6, direction: 'outbound', surface: 'asphalt', label: label ? 'Bike lane' : undefined },
]
const land = (id: string, at: [number, number], l: SiteCorner['land']): SiteCorner => ({ id, at, land: l, radius: 12, walk: [8, 8] })
const stopLine = (x: number, y: number, moved?: string): SiteArea => ({ id: 'sl', type: 'marked', box: [x - 0.8, y, 0.8, 11], solid: true, label: 'Stop line', moved, rank: 2 })
const box = (b: Box): SiteArea => ({ id: 'bb', type: 'bike-box', box: b, facing: 'right', label: 'Bike box', rank: 1 })

// The corner: riders head toward increasing x, in the lower half of the street.
const corner = (boxed: boolean): SiteConfig => ({
  kind: 'site',
  size: [120, 110],
  ground: 'paving',
  streets: [
    { id: 'x1', along: 'x', at: 38, to: 48, segments: road('x', !boxed), cast: 'none', features: [{ id: 'a', type: 'crosswalk', at: 42, length: 10, label: 'Crosswalk' }] },
    { id: 'x2', along: 'x', at: 38, from: 106, segments: road('xx'), cast: 'none', features: [{ id: 'b', type: 'crosswalk', at: 112, length: 10 }] },
    { id: 'y1', along: 'y', at: 60, to: 26, segments: [...road('y')].reverse(), cast: 'none', features: [{ id: 'c', type: 'crosswalk', at: 19, length: 10 }] },
    { id: 'y2', along: 'y', at: 60, from: 84, segments: [...road('yy')].reverse(), cast: 'none', features: [{ id: 'd', type: 'crosswalk', at: 91, length: 10 }] },
  ],
  corners: [land('nw', [60, 38], 'up-left'), land('ne', [94, 38], 'up-right'), land('sw', [60, 72], 'down-left'), land('se', [94, 72], 'down-right')],
  areas: boxed ? [stopLine(23, 55, 'moved back to make room'), box([23, 55, 10, 17])] : [stopLine(33, 55)],
  things: [
    { id: 'sig', type: 'signal', at: [97, 76], label: 'Signal' },
    ...(boxed ? [{ id: 'nrt', type: 'sign', at: [1.8, 77.5], label: 'No turn on red sign', rank: 1 } satisfies SiteThing] : []),
  ],
  figures: (boxed
    ? [{ who: 'cyclist', at: [29, 57.5], turn: 270 }, { who: 'sedan', at: [14, 60.5], turn: 270 }, { who: 'cyclist', at: [8, 69], turn: 270 }]
    : [{ who: 'sedan', at: [24, 60.5], turn: 270 }, { who: 'cyclist', at: [27, 69], turn: 270 }]) satisfies SiteFigure[],
  spans: boxed ? [{ id: 'depth', from: [23, 75], to: [33, 75], label: 'Depth', rank: 1 }] : [],
})

const close = (boxed: boolean): SiteConfig => ({
  kind: 'site',
  size: [42, 36],
  streets: [{
    id: 'st', along: 'x', at: 0, cast: 'none',
    segments: [
      { id: 'l1', type: 'travel-lane', width: 11, direction: 'inbound' },
      { id: 'l2', type: 'travel-lane', width: 11, direction: 'outbound' },
      { id: 'b', type: 'bike-lane', width: 6, direction: 'outbound', surface: 'asphalt', label: 'Bike lane' },
      { id: 'sw', type: 'sidewalk', width: 8 },
    ],
    features: [{ id: 'a', type: 'crosswalk', at: 30, length: 10, label: 'Crosswalk' }],
  }],
  areas: boxed ? [stopLine(11, 11, 'moved back to make room'), box([11, 11, 10, 17])] : [stopLine(21, 11)],
  figures: (boxed
    ? [{ who: 'cyclist', at: [17, 13.5], turn: 270 }, { who: 'sedan', at: [2, 16.5], turn: 270 }]
    : [{ who: 'sedan', at: [12, 16.5], turn: 270 }, { who: 'cyclist', at: [15, 25], turn: 270 }]) satisfies SiteFigure[],
  spans: boxed
    ? [
        { id: 'depth', from: [11, 33], to: [21, 33], label: 'Depth', rank: 1 },
        { id: 'gap', from: [21, 33], to: [25, 33], label: 'Gap to crosswalk', rank: 2 },
        { id: 'w', from: [23, 11], to: [23, 28], label: 'Width', rank: 1 },
      ]
    : [],
})

const data: ViewerData = {
  id: 'ELM-BKB-42',
  views: [
    { id: 'street', label: 'At the corner', kind: 'site-plan' },
    { id: 'close', label: 'Up close', kind: 'site-close' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, no box',
      shortLabel: 'Typical',
      description: 'A typical, not sourced, signal with no box. A painted bike lane runs up to the drivers\' stop line, just before the crosswalk. A person biking waits at the curb beside the first car, where the driver can easily miss them. If the driver turns right when the light changes, their path crosses the rider\'s. Turning on red is usually allowed. The box this compares with is only one tool: where turning cars conflict with bikes going through, a separate signal phase may be needed.',
      cite: [1],
      config: corner(false),
      close: close(false),
    },
    {
      id: 'commonway',
      description: 'For an existing signal where a box is used: a green box with a bike symbol, between the drivers\' stop line and the crosswalk. It is 10 ft deep, covers the car lane and the bike lane, and stops 4 ft short of the crosswalk. Riders wait in front of cars, where drivers see them. No turning on red from this lane. It helps only while the light is red, and except in rare cases it is not a way to turn left. The better answer at a signal the Commonway System keeps or builds is a protected intersection, which can take its place.',
      cite: [1, 2, 3, 4],
      config: corner(true),
      close: close(true),
    },
  ],
}

export default data
