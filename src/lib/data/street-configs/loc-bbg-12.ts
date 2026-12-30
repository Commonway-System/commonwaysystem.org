import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Bicycle Boulevard, LOC-BBG-12.
// Citation numbers are this page's own References. Sourced:
//   Baseline: FHWA's small-town guide [2], a shared roadway of 12 to 22 ft (drawn
//     at 22) with no center line and sharrows in the center of the lane.
//   Commonway System (docs/decisions.md, 2026-12-29): 20 ft roadway, sharrows
//     every 100 to 250 ft [3], slowing features every 200 to 250 ft (drawn 210 ft
//     apart), something that blocks through cars above 2,000 vehicles a day.
//   Dutch: Amsterdam's bicycle street [4], two tracks of 2.25 to 2.75 m in red
//     asphalt (drawn at 2.5 m, 8.2 ft).
// The 6 ft sidewalk and planted strip are Default Local's. Not sourced, drawn as
// typical: the Dutch sidewalks, strips and 1 ft edge strips, the humps' and
// filter's places, and tree spacing.
// No NACTO or Complete Streets rung: their cells give no street widths.
// Bigger-street crossings aren't drawn: the viewer has no intersections yet.

type Side = 'l' | 'r'
type Through = 'slowed' | 'blocked'

const verge = (s: Side): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 6 },
  { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
]
const shared = (width: number): Segment => ({ id: 'ln', type: 'travel-lane', width, direction: 'both', marking: 'sharrow', label: 'Shared roadway', shortLabel: 'Shared' })
const street = (width: number, extra: Partial<StreetConfig> = {}): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'lawn', right: 'lawn' },
  segments: [...verge('l'), shared(width), ...verge('r').reverse()],
  length: 260,
  sections: [{ id: 'midblock', label: 'Midblock', at: 105 }],
  ...extra,
})

function commonway(through: Through): ConfigEntry {
  const blocked = through === 'blocked'
  return {
    id: 'commonway',
    description: `A quiet Local street set up as a main bike route, at 20 mph. The roadway is 20 ft wide with no center line, and people biking share it with a few cars. Sharrows mark the route. Speed humps 210 ft apart hold the speed down. ${blocked
      ? 'Between them, a line of posts blocks cars from driving through. The gaps between posts are 5 ft wide, so bikes and wheelchairs pass, and fire trucks get through once posts are removed. Homes on both sides can still be reached by car.'
      : 'Nothing blocks through cars here, so this version is only for a street that already stays near its target of 1,000 vehicles a day.'} On each side are a 6 ft planted strip with trees and a 6 ft sidewalk. Safe crossings of bigger streets are a required part of this pattern but are not drawn. Right of way: 44 ft.`,
    cite: [3],
    config: street(20, {
      features: [
        { id: 'h1', type: 'speed-hump', at: 25, elementId: 'ELM-VSC-06' },
        ...(blocked ? [{ id: 'mf', type: 'modal-filter' as const, at: 130, label: 'Posts that block cars', elementId: 'ELM-MFP-44' }] : []),
        { id: 'h2', type: 'speed-hump', at: 235, elementId: 'ELM-VSC-06' },
      ],
    }),
    when: { through },
  }
}

const dutchHalf = (s: Side): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 6.6 },
  { id: `fs-${s}`, type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
  { id: `es-${s}`, type: 'curb', width: 1, level: 'road', surface: 'brick', label: 'Edge strip', shortLabel: 'Edge' },
  { id: `tr-${s}`, type: 'travel-lane', width: 8.2, direction: s === 'l' ? 'inbound' : 'outbound', marking: 'none', surface: 'red', label: 'Red track, shared', shortLabel: 'Track' },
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
      description: 'A shared street from FHWA\'s small-town guide. The roadway is 22 ft wide, the wide end of its 12 to 22 ft, with no center line and with sharrows. The guide also calls for slowing features, no more than 300 to 400 ft apart, too far apart to fit in this drawing. The 6 ft planted strips and sidewalks are the Default Local widths, not the guide\'s. Right of way: 46 ft.',
      cite: [2],
      config: street(22),
    },
    commonway('blocked'),
    commonway('slowed'),
    {
      id: 'dutch',
      description: 'A bicycle street from Amsterdam\'s guidance. Two tracks in red asphalt, 2.5 m (8.2 ft) wide each, inside its 2.25 to 2.75 m, carry bikes and a few cars. A paved edge strip runs along each side. Amsterdam prefers parking on one side at most; none is drawn. The edge strips, planted strips and sidewalks are typical widths, not sourced. Right of way: 43.6 ft.',
      cite: [4],
      config: {
        kind: 'street',
        frontage: { left: 'buildings', right: 'buildings' },
        segments: [...dutchHalf('l'), ...dutchHalf('r').reverse()],
        length: 260,
        sections: [{ id: 'midblock', label: 'Midblock', at: 105 }],
      },
    },
  ],
}

export default data
