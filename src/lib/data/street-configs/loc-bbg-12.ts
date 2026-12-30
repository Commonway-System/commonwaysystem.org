import type { ConfigEntry, Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Bicycle Boulevard, LOC-BBG-12.
// Citation numbers are this page's own References. Widths:
//   Baseline: a substitute, sourced whole. Oregon's 20 ft street with no parking
//     [11, p. 19]: sidewalk 6, planting strip 7, roadway 20, 7, 6.
//   NACTO: the baseline's widths; only what NACTO's Bike Boulevards page says
//     changes [3, 5]: no center line, sharrows, humps every 150 to 300 ft (drawn
//     210 apart), a diverter. NACTO gives no street widths.
//   Complete Streets: a CITY GUIDE, Minneapolis Figure 2.3.1 [12] with its
//     bicycle boulevard page [6]: 6, 6.5, parking 7, shared 16, 7, 6.5, 6.
//     Drawn as typical: the markings (sharrows) and where the crossing sits.
//   Commonway System (docs/decisions.md, 2026-12-29): 20 ft roadway (worked out
//     from the Default), sharrows, slowing features every 200 to 250 ft (drawn
//     210 apart), a block on through cars above 2,000 a day. The 6 ft sidewalks
//     and planted strips are Default Local's.
//   Dutch: Aalsmeer's 2024 standards [13], one town's: sidewalk 2.00 m, brick
//     edge 0.50, red asphalt 4.00, brick edge 0.50, sidewalk 2.00.
// Drawn as typical on every rung: tree and light spacing, and where the humps,
// posts and crossing sit. Bigger-street crossings aren't drawn: the viewer has
// no intersections yet.

type Side = 'l' | 'r'
type Through = 'slowed' | 'blocked'

const verge = (s: Side, planting: number, lights = false): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 6 },
  {
    id: `fs-${s}`,
    type: 'furnishing',
    width: planting,
    items: [
      { type: 'tree', spacing: 30 },
      // Left side: 10, 70, 130, so one stands by the posts.
      ...(lights ? [{ type: 'street-light' as const, spacing: 60, start: s === 'l' ? 10 : 40 }] : []),
    ],
  },
]
const shared = (width: number, marking: 'sharrow' | 'none' = 'sharrow'): Segment => ({ id: 'ln', type: 'travel-lane', width, direction: 'both', marking, label: 'Shared roadway', shortLabel: 'Shared' })
const street = (segments: Segment[], features: StreetFeature[] = []): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'lawn', right: 'lawn' },
  segments,
  features,
  length: 260,
  sections: [{ id: 'midblock', label: 'Midblock', at: 105 }],
})
const plain = (planting: number, marking: 'sharrow' | 'none', lights = false): Segment[] => [...verge('l', planting, lights), shared(20, marking), ...verge('r', planting, lights).reverse()]

const humpsAndPosts = (blocked: boolean): StreetFeature[] => [
  { id: 'h1', type: 'speed-hump', at: 25, elementId: 'ELM-VSC-06' },
  ...(blocked ? [{ id: 'mf', type: 'modal-filter' as const, at: 130, label: 'Posts that block cars', elementId: 'ELM-MFP-44' as const }] : []),
  { id: 'h2', type: 'speed-hump', at: 235, elementId: 'ELM-VSC-06' },
]

function commonway(through: Through): ConfigEntry {
  const blocked = through === 'blocked'
  return {
    id: 'commonway',
    description: `A quiet Local street set up as a main bike route, at 20 mph. From one side: a 6 ft sidewalk, a 6 ft planted strip with trees and street lights about every 60 ft, a 20 ft shared roadway with sharrows and no center line, then the same strip and sidewalk. Speed humps 210 ft apart hold the speed down. ${blocked
      ? 'Between them, a line of posts blocks cars from driving through, with 5 ft gaps for bikes and wheelchairs and a light nearby. The posts need the fire department\'s written agreement.'
      : 'Nothing blocks through cars here, so this version is only for a street that already stays near its target of 1,000 vehicles a day.'} Safe crossings of bigger streets are required but not drawn. Right of way: 44 ft.`,
    cite: [3],
    config: street(plain(6, 'sharrow', true), humpsAndPosts(blocked)),
    when: { through },
  }
}

const parking = (s: Side): Segment => ({ id: `pk-${s}`, type: 'parking', width: 7 })

const dutchHalf = (s: Side): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 6.6 },
  { id: `es-${s}`, type: 'curb', width: 1.6, level: 'road', surface: 'brick', label: 'Brick edge', shortLabel: 'Edge' },
]

const data: ViewerData = {
  id: 'LOC-BBG-12',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'through',
      label: 'Through cars',
      default: 'blocked',
      options: [
        { id: 'blocked', label: 'Blocked by posts', advice: 'preferred' },
        { id: 'slowed', label: 'Slowed only' },
      ],
      why: { href: '#traffic', label: 'More on traffic' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: 'No state guide read draws a bicycle boulevard. This is the closest: Oregon\'s ordinary 20 ft street with no parking, which a town could sign as a bike route. From one side: a 6 ft sidewalk, a 7 ft planted strip, a 20 ft roadway with no markings, a 7 ft planted strip and a 6 ft sidewalk. FHWA\'s small-town guide allows a shared roadway of 12 to 22 ft, and asks for shared lane markings and slowing points no more than 300 to 400 ft apart. Neither is drawn. Right of way: 46 ft.',
      cite: [11, 2],
      config: street(plain(7, 'none')),
    },
    {
      id: 'nacto',
      description: 'The Oregon street changed only as NACTO\'s Bike Boulevards guidance says. From one side: a 6 ft sidewalk, a 7 ft planted strip, a 20 ft shared roadway, a 7 ft planted strip and a 6 ft sidewalk. There is no center line, sharrows mark the route, the target speed is 20 mph, and speed humps sit 210 ft apart, within NACTO\'s typical 150 to 300 ft. Posts that block through cars stand in for the diverters it describes. It also calls for crossing islands or similar help at bigger streets, not drawn. NACTO gives no widths, so these are Oregon\'s. Right of way: 46 ft.',
      cite: [3, 5, 11],
      config: street(plain(7, 'sharrow'), humpsAndPosts(true)),
    },
    {
      id: 'complete-streets',
      label: 'Complete Streets (city guide: Minneapolis)',
      shortLabel: 'Complete Streets',
      description: 'A city guide, not the Complete Streets coalition\'s. Minneapolis builds a bicycle boulevard on its neighborhood street. From one side: a 6 ft sidewalk, a 6.5 ft planted strip, a 7 ft parking lane, a 16 ft shared roadway for both directions at 20 mph, a 7 ft parking lane, a 6.5 ft planted strip and a 6 ft sidewalk. A raised crossing marks the busier street, and boulevard markings are drawn as sharrows. The city also names traffic circles, humps and diverters, without a spacing; none are drawn. Right of way: 55 ft.',
      cite: [12, 6],
      config: street(
        [...verge('l', 6.5), parking('l'), shared(16), parking('r'), ...verge('r', 6.5).reverse()],
        [{ id: 'rc', type: 'raised-crosswalk', at: 225, detectableWarnings: true }],
      ),
    },
    commonway('blocked'),
    commonway('slowed'),
    {
      id: 'dutch',
      description: 'A bicycle street from the Dutch town of Aalsmeer\'s 2024 standards, one town\'s own. From one side: a 6.6 ft (2.00 m) sidewalk, a 1.6 ft (0.50 m) brick edge, 13.1 ft (4.00 m) of red asphalt that bikes and a few cars share both ways, another 1.6 ft brick edge and a 6.6 ft sidewalk. There is no center line. Amsterdam instead draws two red tracks of 7.4 to 9.0 ft (2.25 to 2.75 m) each. Both set this kind of street at 19 mph (30 km/h). No slowing features or parking are drawn. Right of way: 29.5 ft.',
      cite: [13, 4],
      config: {
        kind: 'street',
        frontage: { left: 'buildings', right: 'buildings' },
        segments: [
          ...dutchHalf('l'),
          { id: 'ln', type: 'travel-lane', width: 13.1, direction: 'both', marking: 'none', variant: 'bike-street', surface: 'red', label: 'Red asphalt, shared', shortLabel: 'Shared' },
          ...dutchHalf('r').reverse(),
        ],
        length: 260,
        sections: [{ id: 'midblock', label: 'Midblock', at: 105 }],
      },
    },
  ],
}

export default data
