import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteFilter } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Modal Filter / Point Closure, ELM-MFP-44. Citation numbers are this page's
// own References.
//
// Sourced or decided:
//   5 ft clear gaps where bikes pass [4, 5, 6], 4 ft where only people on foot
//   do [7]; reflective posts; 20 ft clear for fire trucks with the removable
//   posts out, unless the fire department agrees otherwise, and its agreement
//   first (page, docs/decisions.md); the sidewalk continues past, level [5];
//   planters or curb extensions are allowed forms (page).
// TYPICAL, not sourced: the existing 30 ft street, 6 ft sidewalk and planting
//   strips, the planted extensions that leave a 22.1 ft opening (chosen so
//   three 0.7 ft posts give 5 ft gaps), that all three posts lift out, post
//   height 3 ft. The whole typical version.
//
// Each post is its own filter, so all three get the lift-out ring.

const POST = 0.7
const GAP = 5
const TOP = 3 + 12
const ROAD = 30
const OPEN = 3 * POST + 4 * GAP
const EXT = (ROAD - OPEN) / 2
const AT = 40

const posts: SiteFilter[] = [0, 1, 2].map((k) => {
  const y = TOP + EXT + GAP + POST / 2 + k * (GAP + POST)
  return { id: `p${k}`, from: [AT, y - POST / 2 - GAP], to: [AT, y + POST / 2 + GAP], count: 1, size: POST, removable: 0, measure: k === 1 ? 'Gap for bikes' : false, ...(k === 0 ? { label: 'Lift-out posts', rank: 1 as const } : {}) }
})

const extension = (id: string, edge: number, way: 1 | -1, label?: string): SiteArea => ({
  id, type: 'planting', label, rank: 2,
  points: [[AT - 9, edge], [AT + 9, edge], [AT + 5, edge + way * EXT], [AT - 5, edge + way * EXT]],
})

const street = (closed: boolean): SiteConfig => ({
  kind: 'site',
  size: [80, 60],
  streets: [{
    id: 'st', along: 'x', at: 3, cast: 'none',
    segments: [
      { id: 'sw-l', type: 'sidewalk', width: 6, label: 'Sidewalk' },
      { id: 'fs-l', type: 'furnishing', width: 6 },
      { id: 'ln', type: 'travel-lane', width: ROAD, direction: 'both', marking: 'none' },
      { id: 'fs-r', type: 'furnishing', width: 6 },
      { id: 'sw-r', type: 'sidewalk', width: 6 },
    ],
  }],
  areas: closed ? [extension('ea', TOP, 1, 'Planted curb extension'), extension('eb', TOP + ROAD, -1)] : [],
  filters: closed ? posts : [],
  figures: closed
    ? [
        { who: 'cyclist', at: [49, TOP + EXT + GAP / 2], turn: 90 },
        { who: 'cyclist', at: [33, TOP + ROAD - EXT - GAP / 2], turn: 270 },
        { who: 'walker', at: [46, 6], turn: 90 },
        { who: 'sedan', at: [14, TOP + ROAD - 8], turn: 270 },
      ]
    : [
        { who: 'sedan', at: [24, TOP + ROAD - 8], turn: 270 },
        { who: 'suv', at: [58, TOP + 8], turn: 90 },
        { who: 'walker', at: [46, 6], turn: 90 },
      ],
  spans: closed ? [{ id: 'open', from: [52, TOP + EXT], to: [52, TOP + ROAD - EXT], label: 'Opening with posts out', rank: 1 }] : [],
})

// Cut across the street along the row of posts.
const PLANT = 6 + EXT
const cut = (closed: boolean): CutawayConfig => {
  const road = closed ? OPEN : ROAD
  const plant = closed ? PLANT : 6
  const left = 6 + plant
  return {
    kind: 'cutaway',
    ground: [
      { id: 'sw-l', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk', shortLabel: 'Walk' },
      { id: 'fs-l', type: 'planting', width: plant, z: 0.5, label: 'Planting' },
      { id: 'ln', type: 'road', width: road, z: 0, label: 'Roadway' },
      { id: 'fs-r', type: 'planting', width: plant, z: 0.5, label: 'Planting' },
      { id: 'sw-r', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk', shortLabel: 'Walk' },
    ],
    things: closed
      ? [0, 1, 2].map(k => ({ id: `p${k}`, type: 'bollard' as const, x: left + GAP + POST / 2 + k * (GAP + POST), on: 'ln', size: 3, ...(k === 0 ? { label: 'Posts' } : {}) }))
      : [{ id: 'car', type: 'car' as const, x: left + 8, on: 'ln' }],
    people: [
      { who: 'walker', x: 3, on: 'sw-l' },
      ...(closed
        ? [{ who: 'cyclist' as const, x: left + GAP / 2, on: 'ln' }, { who: 'wheelchair' as const, x: left + 2 * (GAP + POST) + GAP / 2, on: 'ln' }]
        : []),
    ],
    spans: closed ? [{ id: 'gap', from: left + GAP + POST, to: left + 2 * GAP + POST, z: 5.5, label: 'Gap', rank: 1 }] : [],
  }
}

const data: ViewerData = {
  id: 'ELM-MFP-44',
  views: [
    { id: 'street', label: 'On the street', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, open street',
      shortLabel: 'Typical',
      description: 'A typical existing local street, 30 ft curb to curb, open to through traffic. Drivers can use it as a shortcut, so cars pass the homes on their way somewhere else. A sign saying local traffic only usually fails to stop them. People biking share the roadway with that traffic, and people walking cross it wherever they need to. A sidewalk and a planting strip run along each side, and nothing on the street itself marks it as a place for homes. The widths drawn are typical.',
      cite: [1],
      config: street(false),
      cutaway: cut(false),
    },
    {
      id: 'commonway',
      description: 'An existing local street, 30 ft curb to curb, closed to through cars at one point. Planted curb extensions narrow it to 22.1 ft, and three reflective posts stand in the opening with 5 ft clear gaps, enough for cargo bikes and mobility scooters but not cars. People walking and biking go straight through, the sidewalks carry on level, and every address stays reachable by car from one end or the other. The posts lift out for fire trucks, leaving more than the 20 ft needed. The fire department has to agree first. Where only people on foot pass, gaps can be 4 ft. The street width, extensions and post height are typical.',
      cite: [1, 4, 5, 7],
      config: street(true),
      cutaway: cut(true),
    },
  ],
}

export default data
