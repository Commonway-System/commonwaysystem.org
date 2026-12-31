import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteRamp, SiteThing } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Curb Cut / Driveway Apron, ELM-CCA-04. Citation numbers are this page's own References.
//
// Sourced or decided:
//   no dip on new or rebuilt streets (Commonway's own rule, docs/decisions.md);
//   three shapes in order: slope in the planting strip [2], in the outer part
//   of a wide sidewalk [2], sidewalk bent back [2]; the flat path keeps the
//   street's clear walking width (6 ft, Default Local, LOC-DEF-01) in all
//   three; sideways slope 2.1% at most [3] (drawn flat); slope change at homes
//   about 10% (Texas) [4], so the drawn 8.3% is inside it.
// TYPICAL, not sourced: the 6 in curb, 6 ft long apron, 12 ft driveway, 12 ft
//   "wide sidewalk", the shape of the bend, the house, the car, the trees and
//   the whole "Sidewalk dips" version.

const IN = 1 / 12
const CURB = 6 * IN

// ---- Up close: cut along the driveway, from the street to the property.

const side = (dips: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Street' },
    ...(dips
      ? [
          { id: 'sw', type: 'walk' as const, width: 6, z: 0, label: 'Sidewalk' },
          { id: 'ap', type: 'walk' as const, width: 6, z: 0, zEnd: CURB, label: 'Apron' },
        ]
      : [
          { id: 'ap', type: 'walk' as const, width: 6, z: 0, zEnd: CURB, label: 'Apron' },
          { id: 'sw', type: 'walk' as const, width: 6, z: CURB, label: 'Flat path', shortLabel: 'Path' },
        ]),
    { id: 'dw', type: 'road', width: 18, z: CURB, surface: 'concrete', label: 'Driveway' },
  ],
  things: [{ id: 'car', type: 'car', side: true, x: 31.5, on: 'dw', facing: 'left' }],
  people: [{ who: 'walker', x: dips ? 13 : 19, on: 'sw' }],
  heights: dips ? [{ id: 'dip', from: 0, to: CURB, x: 14.9, label: 'Dip', rank: 1 }] : [],
  slopes: [{ id: 's', on: 'ap', label: 'Slope', rank: 1 }],
})

// ---- On the street: the driveway across the sidewalk.

type Shape = 'strip' | 'outer' | 'bent' | 'dip'

const plan = (shape: Shape): SiteConfig => {
  const lane: Segment = { id: 'ln', type: 'travel-lane', width: 20, direction: 'both' }
  const segments: Segment[] = shape === 'strip'
    ? [lane, { id: 'fs', type: 'furnishing', width: 6 }, { id: 'sw', type: 'sidewalk', width: 6, label: 'Sidewalk' }]
    : shape === 'outer'
      ? [lane, { id: 'sw', type: 'sidewalk', width: 12, label: 'Wide sidewalk' }]
      : shape === 'dip'
        ? [lane, { id: 'sw', type: 'sidewalk', width: 6, label: 'Sidewalk' }]
        : [lane]
  const lot = shape === 'bent' || shape === 'dip' ? 26 : 32
  const areas: SiteArea[] = [
    { id: 'dw', type: 'paving', box: [29, lot, 12, 48 - lot], surface: 'concrete' },
    { id: 'home', type: 'building', box: [19, 48, 32, 12], label: 'Home' },
  ]
  if (shape === 'bent') {
    areas.push({
      id: 'sw',
      type: 'walk',
      points: [[0, 20], [13, 20], [22, 26], [48, 26], [57, 20], [70, 20], [70, 26], [59, 26], [50, 32], [20, 32], [11, 26], [0, 26]],
      label: 'Sidewalk bent back',
    })
  }
  const ramps: SiteRamp[] = shape === 'dip'
    ? [{ id: 'dip', by: 'cars', shape: 'along', at: [35, 20], up: 'down', width: 12, length: 6, landing: 6, label: 'Sidewalk dips' }]
    : [{ id: 'ap', by: 'cars', shape: 'straight', at: [35, 20], up: 'down', width: 12, length: 6, label: 'Apron' }]
  const things: SiteThing[] = shape === 'strip' ? [{ id: 'tr', type: 'tree', at: [[8, 23], [63, 23]], size: 12 }] : []
  const path = shape === 'dip' ? 20 : 26
  // On the other side of the driveway from where its words would cover the walker on a phone.
  const measureAt = shape === 'dip' ? 47 : 24
  return {
    kind: 'site',
    size: [70, 60],
    streets: [{ id: 'st', along: 'x', at: 0, segments, cast: 'none' }],
    areas,
    ramps,
    things,
    figures: [
      { who: 'walker', at: [35, shape === 'dip' ? 23 : shape === 'bent' ? 30.3 : 29], turn: -90 },
      { who: 'sedan', at: [35, 40], turn: 180 },
    ],
    spans: [{ id: 'path', from: [measureAt, path], to: [measureAt, path + 6], label: shape === 'dip' ? 'Sidewalk' : 'Flat path', rank: 1 }],
  }
}

const data: ViewerData = {
  id: 'ELM-CCA-04',
  views: [
    { id: 'close', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'shape',
    label: 'Where the slope goes',
    default: 'strip',
    options: [
      { id: 'strip', label: 'Planting strip', advice: 'preferred', note: 'The first choice where there is a planting strip.' },
      { id: 'outer', label: 'Wide sidewalk' },
      { id: 'bent', label: 'Sidewalk bent back' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Sidewalk dips',
      description: 'A typical older driveway. The sidewalk runs right beside the curb and drops to street level where vehicles cross it, so everyone walking goes down a slope, across and back up. Behind the sidewalk the driveway climbs to the house. The Commonway System does not allow this on new or rebuilt streets. On an existing street it is a last resort that needs a written reason. Washington State calls it the least desirable shape. No study was found comparing how safe or usable these shapes are. The sizes drawn are typical: a 6 ft sidewalk, a 6 in curb and a 12 ft driveway.',
      cite: [2],
      config: plan('dip'),
      cutaway: side(true),
    },
    {
      id: 'commonway',
      when: { shape: 'strip' },
      description: 'The slope is in the planting strip, between the curb and the sidewalk. A short ramp called an apron climbs from the street there, so the sidewalk stays flat across the driveway. The flat path keeps the street\'s full 6 ft clear walking width and tilts sideways no more than 2.1%. It carries on in the sidewalk\'s own material. Washington State prefers this shape. The apron is only as wide as the usual vehicles need. Drawn here: a 6 ft apron rising 6 in, a slope of 8.3%, and a 12 ft driveway to a house. Those sizes are typical.',
      cite: [1, 2, 3],
      config: plan('strip'),
      cutaway: side(false),
    },
    {
      id: 'commonway',
      when: { shape: 'outer' },
      description: 'Where there is no planting strip but the sidewalk is wide, the slope goes in the outer part of the sidewalk, next to the curb. A full, flat walking path stays behind it. The path keeps the street\'s full 6 ft clear walking width and tilts sideways no more than 2.1%. It carries on in the sidewalk\'s own material. This is the second choice, after a slope in the planting strip. Drawn here: a 12 ft sidewalk, a 6 ft apron rising 6 in, a slope of 8.3%, and a 12 ft driveway to a house. Those sizes are typical.',
      cite: [1, 2, 3],
      config: plan('outer'),
      cutaway: side(false),
    },
    {
      id: 'commonway',
      when: { shape: 'bent' },
      description: 'On a narrow sidewalk, the walking path bends back, away from the curb, and passes behind the slope. The slope takes the space in front of it. The path stays flat, keeps the street\'s full 6 ft clear walking width and tilts sideways no more than 2.1%. It carries on in the sidewalk\'s own material. It works where the sidewalk is narrow, but it makes the walk less direct, so it is the third choice. It needs some room behind the usual sidewalk. Drawn here: a 6 ft apron rising 6 in, a slope of 8.3%, and a 12 ft driveway. Those sizes are typical.',
      cite: [1, 2, 3],
      config: plan('bent'),
      cutaway: side(false),
    },
  ],
}

export default data
