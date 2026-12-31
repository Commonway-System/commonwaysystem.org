import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteSpan } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Street Tree, ELM-STT-28. Citation numbers are this page's own References.
// Also used by elm-tpt-29.ts and elm-lbs-30.ts (treeSide, treePlan).
//
// Sourced or decided:
//   soil per tree 600, 1,000 and 1,500 cubic ft, never under 500 [2]; about
//   2 cubic ft of soil for each square foot of crown [3], so crowns about 19,
//   25 and 30 ft; trunk 3.5 ft from the curb face (Seattle) [4]; trees beside
//   the roadway at 35 mph or less, at least 1.5 ft from traffic [11].
// TYPICAL, not sourced: the 3 ft soil depth (2.67 ft under 4 in of paving),
//   the 7 ft strip and 8 ft sidewalk, the lane width, tree spacing (30, 25 and
//   36 ft), tree heights, root spread, and the whole 4 by 4 ft pit version.
//   Soil under paving means loose soil under a sidewalk held up by cells or
//   posts, which counts in full; structural soil holds far less.

const PAVE = 0.33
const SOIL = 3

export interface Bed {
  /** Width of the open planting at the curb, ft (0: no planting). */
  strip: number
  /** The name of the opening: a strip or a pit. */
  name: string
  short?: string
  /** Sidewalk width, ft. */
  walk: number
  /** Loose soil under the sidewalk. */
  under: boolean
  /** Feet of soil along the street for each tree: what the volume counts. */
  along: number
  /** Crown diameter, ft (0: no tree). */
  crown: number
  /** Trunk from the curb face, ft. */
  trunk: number
  /** Distance between trunks, ft (default `along`). */
  apart?: number
  /** Low plants in the strip. */
  plants?: boolean
  /** Length of an opening along the street, ft (default 6). */
  open?: number
  /** How far the open planting sits below the sidewalk, ft. */
  sunk?: number
}

const LANE = 12

/** A cut across the street: its edge, the planting, the sidewalk, and the soil under them. */
export function treeSide(b: Bed): CutawayConfig {
  const h = b.crown / 0.68
  const x = LANE + b.trunk
  const top = 0.5 - (b.sunk ?? 0)
  const ground: GroundPiece[] = [
    { id: 'rd', type: 'road', width: LANE, z: 0, label: 'Street', layers: [{ id: 'a', what: 'asphalt', depth: 0.5 }, { id: 'g', what: 'gravel', depth: 0.7 }] },
    ...(b.strip
      ? [{ id: 'fs', type: 'planting' as const, width: b.strip, z: top, label: b.name, shortLabel: b.short, layers: [{ id: 'soil', what: 'soil' as const, depth: SOIL, label: 'Planting soil' }] }]
      : []),
    {
      id: 'sw', type: 'walk', width: b.walk, z: 0.5, label: 'Sidewalk', shortLabel: 'Walk',
      layers: b.under
        ? [{ id: 'c', what: 'concrete', depth: PAVE }, { id: 'u', what: 'soil-paved', depth: SOIL - PAVE, label: 'Soil under paving' }]
        : [{ id: 'c', what: 'concrete', depth: PAVE }, { id: 'g', what: 'gravel', depth: 0.7 }],
    },
    // Room past the sidewalk for a wide crown.
    { id: 'yd', type: 'grass', width: Math.max(2, Math.ceil(x + b.crown / 2 + 0.5 - LANE - b.strip - b.walk)), z: 0.5 },
  ]
  const soil = [...(b.strip ? ['fs/soil'] : []), ...(b.under ? ['sw/u'] : [])]
  const small = b.crown > 0 && b.crown < 10
  return {
    kind: 'cutaway',
    ground,
    things: [
      ...(b.crown
        ? [{
            id: 'tr', type: 'tree' as const, x, on: b.strip ? 'fs' : 'sw', size: h, label: 'Tree',
            roots: {
              left: Math.min(b.trunk - 0.2, b.crown / 2),
              right: b.under ? Math.min(b.strip - b.trunk + b.walk - 0.5, b.crown / 2) : Math.min(b.strip - b.trunk - 0.2, b.crown / 2),
              depth: small ? 1.6 : 2.5,
            },
          }]
        : []),
      { id: 'car', type: 'car' as const, x: 5.5, on: 'rd' },
      ...(b.plants ? [{ id: 'pl', type: 'grasses' as const, x: LANE + b.strip * (b.crown ? 0.8 : 0.5), on: 'fs', length: Math.min(2.4, b.strip * (b.crown ? 0.35 : 0.8)), size: 1.5 }] : []),
    ],
    people: [{ who: 'walker', x: LANE + b.strip + b.walk * (b.strip ? 0.6 : 0.3), on: 'sw' }],
    spans: [
      ...(b.crown ? [{ id: 'crown', from: x - b.crown / 2, to: x + b.crown / 2, z: h + 1.6, label: 'Crown', rank: 1 as const }] : []),
      ...(b.crown ? [{ id: 'trunk', from: LANE, to: x, z: small ? 9.5 : 4, label: 'Trunk to curb', rank: 1 as const }] : []),
    ],
    volumes: soil.length ? [{ id: 'v', of: soil, along: b.along, label: b.crown ? 'Soil per tree' : `Soil per ${b.along} ft` }] : [],
  }
}

/** The same piece of street from above, 100 ft of it. `soil` marks the soil hidden under paving. */
export function treePlan(b: Bed): SiteConfig {
  const apart = b.apart ?? b.along
  const curb = 4 + b.strip + b.walk
  // A narrow opening cut into the sidewalk, or one planted strip all the way along.
  const pits = b.name !== 'Planted strip' && b.strip > 0
  const xs: number[] = []
  for (let x = apart / 2; x < 100; x += apart)
    xs.push(x)
  const soil: SiteArea[] = []
  if (b.under) {
    if (b.along < apart) {
      xs.forEach((x, i) => soil.push({ id: `soil${i}`, type: 'marked', box: [x - b.along / 2, 4, b.along, b.walk], label: 'Soil under paving' }))
    }
    else {
      soil.push({ id: 'soil0', type: 'marked', box: [0, 4, 100, b.walk], label: 'Soil under paving' })
    }
  }
  const mid = xs[Math.min(1, xs.length - 1)]
  const spans: SiteSpan[] = [
    { id: 'walk', from: [9, 4], to: [9, 4 + b.walk], label: 'Sidewalk', rank: 1 },
    ...(b.crown && xs.length > 1 ? [{ id: 'apart', from: [xs[0], curb + 3] as [number, number], to: [xs[1], curb + 3] as [number, number], label: 'Trees apart', rank: 1 as const }] : []),
    ...(b.strip ? [{ id: 'strip', from: [91, curb - b.strip] as [number, number], to: [91, curb] as [number, number], label: pits ? 'Opening' : 'Planted strip', rank: 1 as const }] : []),
    ...(b.under && b.along < apart ? [{ id: 'long', from: [mid - b.along / 2, 2] as [number, number], to: [mid + b.along / 2, 2] as [number, number], label: 'Soil length', rank: 1 as const }] : []),
  ]
  return {
    kind: 'site',
    size: [100, curb + 20],
    streets: [{
      id: 'st', along: 'x', at: 4, cast: 'none',
      segments: [
        ...(pits || !b.strip
          ? [{ id: 'sw', type: 'sidewalk' as const, width: b.walk + b.strip }]
          : [{ id: 'sw', type: 'sidewalk' as const, width: b.walk }, { id: 'fs', type: 'furnishing' as const, width: b.strip }]),
        { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
        { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
      ],
    }],
    areas: [
      ...soil,
      ...(pits ? xs.map((x, i): SiteArea => ({ id: `pit${i}`, type: 'planting', box: [x - (b.open ?? 6) / 2, curb - b.strip, b.open ?? 6, b.strip], label: b.name })) : []),
    ],
    things: b.crown ? [{ id: 'tr', type: 'tree', at: xs.map(x => [x, curb - b.trunk] as [number, number]), size: b.crown, seeThrough: true, label: 'Tree' }] : [],
    figures: [
      { who: 'walker', at: [xs[0] + apart * 0.5, 4 + b.walk / 2], turn: -90 },
      { who: 'sedan', at: [72, curb + 5], turn: 90 },
    ],
    spans,
  }
}

type Size = 'small' | 'medium' | 'large'
const BEDS: Record<Size, Bed> = {
  small: { strip: 7, name: 'Planted strip', short: 'Strip', walk: 8, under: false, along: 30, crown: 19, trunk: 3.5, plants: true },
  medium: { strip: 7, name: 'Planted strip', short: 'Strip', walk: 8, under: true, along: 25, crown: 25, trunk: 3.5, plants: true },
  large: { strip: 7, name: 'Planted strip', short: 'Strip', walk: 8, under: true, along: 36, crown: 30, trunk: 3.5, plants: true },
}

/** A small single pit, as often built: 4 by 4 ft, with packed ground all round. */
export const SMALL_PIT: Bed = { strip: 4, name: 'Tree pit', short: 'Pit', walk: 11, under: false, along: 4, crown: 5.4, trunk: 2, apart: 25, open: 4 }

const data: ViewerData = {
  id: 'ELM-STT-28',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'size',
    label: 'Tree size',
    default: 'medium',
    options: [
      { id: 'small', label: 'Small' },
      { id: 'medium', label: 'Medium' },
      { id: 'large', label: 'Large' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical small pit',
      shortLabel: 'Typical',
      description: 'A typical tree pit, 4 by 4 ft, cut into a 15 ft sidewalk with packed ground all round it. Drawn with 3 ft of soil, it holds 48 cubic ft. That is far under the 500 cubic ft that any street tree needs at the least. By a widely used formula, about 2 cubic ft of soil for each square foot of crown, it can water a crown only about 5 ft across. So the tree stays small and gives little shade. The pit, the depth and the sidewalk drawn are typical.',
      cite: [2, 3],
      config: treePlan(SMALL_PIT),
      cutaway: treeSide(SMALL_PIT),
    },
    {
      id: 'commonway',
      when: { size: 'small' },
      description: 'A small street tree with a 19 ft crown stands in a planted strip 7 ft wide, between the street and an 8 ft sidewalk. Its trunk is 3.5 ft from the curb, as Seattle sets it. With 3 ft of soil and trees 30 ft apart, each gets 630 cubic ft from the open strip alone, above the 600 a small tree needs. Trees close to the road like this are for streets posted at 35 mph or less. The widths, depth and spacing drawn are typical.',
      cite: [2, 4, 11],
      config: treePlan(BEDS.small),
      cutaway: treeSide(BEDS.small),
    },
    {
      id: 'commonway',
      when: { size: 'medium' },
      description: 'A medium street tree with a 25 ft crown stands in a 7 ft planted strip, its trunk 3.5 ft from the curb. A medium tree needs about 1,000 cubic ft of soil, more than the strip holds. So loose soil carries on under the 8 ft sidewalk, which is held up over it. With trees 25 ft apart and soil 3 ft deep, each gets about 1,060 cubic ft. Trees close to the road like this are for streets posted at 35 mph or less. The widths, depth and spacing drawn are typical.',
      cite: [2, 3, 4, 11],
      config: treePlan(BEDS.medium),
      cutaway: treeSide(BEDS.medium),
    },
    {
      id: 'commonway',
      when: { size: 'large' },
      description: 'A large street tree with a 30 ft crown stands in a 7 ft planted strip, its trunk 3.5 ft from the curb. A large tree needs about 1,500 cubic ft of soil. The strip alone cannot hold that, so loose soil carries on under the whole 8 ft sidewalk, which is held up over it. With trees 36 ft apart and soil 3 ft deep, each gets about 1,520 cubic ft. If the soil will not fit, plant a smaller tree or none. The widths, depth and spacing drawn are typical.',
      cite: [2, 3, 4],
      config: treePlan(BEDS.large),
      cutaway: treeSide(BEDS.large),
    },
  ],
}

export default data
