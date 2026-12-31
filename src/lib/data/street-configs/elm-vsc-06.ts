import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig, SiteStreet } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'

// Vertical Speed Control, ELM-VSC-06. Citation numbers are this page's own References.
//
// Sourced or decided:
//   smooth (sinusoidal) hump 3 in high, 12 to 14 ft long, full width, round-
//   topped the fallback [3] (drawn 12 ft); speed table 3 to 3.5 in, 22 ft [5]
//   (drawn 3 in); cushions about 7 ft wide, 4 ft gaps [3]; raised crosswalk
//   ramps at least 6 ft, 4 to 8.3% [6]; long flat table on bus routes, top at
//   least 24 ft (docs/decisions.md, not drawn); 36 in warning strips suggested
//   on raised crossings (docs/decisions.md).
//   Street: Default Local (LOC-DEF-01), 6 ft walk, 6 ft planting, 20 ft roadway.
// TYPICAL, not sourced: the 6 ft table ramps (so a 10 ft flat top), cushion
//   length (10 ft) and height (3 in), the 10 ft wide crosswalk, the 6 in height
//   of the raised crosswalk (level with the sidewalk), and every "typical"
//   version: the round-topped hump's size, the flat street, the full-width hump
//   on a bus route and the flat crosswalk.

const IN = 1 / 12

// ---- Up close: cut along the street.

type Hump = NonNullable<CutawayConfig['ground'][number]['hump']>

/**
 * A raised piece in the middle of a stretch of street (30 ft, or `total`). `start` magnifies the edge a wheel
 * meets first. `bus` puts a 40 ft bus there instead of the car, `x` its middle.
 */
const along = (hump: Hump | undefined, length: number, label: string, o: { x?: number, start?: boolean, bus?: boolean, total?: number } = {}): CutawayConfig => {
  const total = o.total ?? 30
  const lead = (total - length) / 2
  return {
    kind: 'cutaway',
    ground: hump
      ? [
          { id: 'a', type: 'road', width: lead, z: 0 },
          { id: 'hp', type: 'road', width: length, z: 0, hump, label },
          { id: 'b', type: 'road', width: lead, z: 0 },
        ]
      : [{ id: 'a', type: 'road', width: total, z: 0 }],
    things: [{ id: o.bus ? 'bus' : 'car', type: o.bus ? 'bus' : 'car', side: true, x: o.x ?? 10.5, on: hump && (o.x ?? 10.5) >= lead ? 'hp' : 'a' }],
    heights: hump ? [{ id: 'h', from: 0, to: hump.height, x: total / 2, label: 'Height', rank: 1 }] : [],
    spans: hump ? [{ id: 'l', from: lead, to: lead + length, z: o.bus ? 12 : 5.8, label: 'Length', rank: 1 }] : [],
    slopes: hump?.shape === 'table' ? [{ id: 's', on: 'hp', label: 'Ramp', rank: 1 }] : [],
    detail: o.start ? { x: lead + 0.3, z: 0.05, radius: 0.8, label: 'Where it starts' } : undefined,
  }
}

/** The crosswalk, cut along the street: the car waits short of it. */
const crossing = (raised: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'a', type: 'road', width: 18, z: 0 },
    { id: 'hp', type: 'road', width: raised ? 22 : 10, z: 0, hump: raised ? { shape: 'table', height: 6 * IN, ramp: 6 } : undefined, label: raised ? 'Raised crosswalk' : 'Crosswalk' },
    { id: 'b', type: 'road', width: raised ? 8 : 20, z: 0 },
  ],
  things: [{ id: 'car', type: 'car', side: true, x: raised ? 9 : 9.5, on: 'a' }],
  people: [{ who: 'walker', x: raised ? 29 : 23, on: 'hp' }],
  heights: raised ? [{ id: 'h', from: 0, to: 6 * IN, x: 32, label: 'Height', rank: 1 }] : [],
  slopes: raised ? [{ id: 's', on: 'hp', label: 'Ramp', rank: 1 }] : [],
})

// ---- On the street: a Default Local street from above.

type Feature = NonNullable<SiteStreet['features']>[number]

const street = (o: Partial<SiteConfig> = {}, features: Feature[] = []): SiteConfig => ({
  kind: 'site',
  size: [90, 60],
  streets: [{
    id: 'st',
    along: 'x',
    at: 8,
    cast: 'none',
    segments: [
      { id: 'sw-l', type: 'sidewalk', width: 6, label: 'Sidewalk' },
      { id: 'fs-l', type: 'furnishing', width: 6 },
      { id: 'ln', type: 'travel-lane', width: 20, direction: 'both' },
      { id: 'fs-r', type: 'furnishing', width: 6 },
      { id: 'sw-r', type: 'sidewalk', width: 6 },
    ],
    features,
  }],
  ...o,
})

const bus = [{ who: 'bus' as const, at: [19, 35] as [number, number], turn: -90 }]
const car = [{ who: 'sedan' as const, at: [20, 35] as [number, number], turn: -90 }]

const hump = (label: string, figures: SiteConfig['figures']) => street({
  things: [{ id: 'h', type: 'speed-hump', at: [45, 30], size: 20, depth: 12, facing: 'right', label, rank: 1 }],
  figures,
})

const flat = street({ figures: car })

const table = street({
  things: [{ id: 'h', type: 'speed-table', at: [45, 30], size: 20, depth: 22, ramp: 6, facing: 'right', label: 'Speed table', rank: 1 }],
  figures: [{ who: 'sedan', at: [20, 35], turn: -90 }],
})

const cushion = street({
  things: [{ id: 'h', type: 'speed-cushion', at: [[45, 24.5], [45, 35.5]], size: 7, depth: 10, facing: 'right', label: 'Speed cushions', rank: 1 }],
  spans: [{ id: 'g', from: [45, 28], to: [45, 32], label: 'Gap', rank: 1 }],
  figures: bus,
})

const raised = street(
  { figures: [...car, { who: 'walker', at: [45, 27] }] },
  [{ id: 'xw', type: 'raised-crosswalk', at: 45, length: 10, label: 'Raised crosswalk', warningDepth: 3 }],
)

const level = street(
  {
    ramps: [
      { id: 'r1', shape: 'straight', at: [45, 20], up: 'up', width: 8, sides: 'curb', landing: 5, label: 'Curb ramp' },
      { id: 'r2', shape: 'straight', at: [45, 40], up: 'down', width: 8, sides: 'curb', landing: 5 },
    ],
    figures: [...car, { who: 'walker', at: [45, 27] }],
  },
  [{ id: 'xw', type: 'crosswalk', at: 45, length: 10, label: 'Crosswalk' }],
)

const entry = (id: 'baseline' | 'commonway', kind: string, config: SiteConfig, cutaway: CutawayConfig, description: string, cite: number[], label?: string): ConfigEntry =>
  ({ id, when: { kind }, label, config, cutaway, description, cite })

const data: ViewerData = {
  id: 'ELM-VSC-06',
  views: [
    { id: 'close', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'kind',
    label: 'Kind of feature',
    default: 'hump',
    options: [
      { id: 'hump', label: 'Speed hump' },
      { id: 'table', label: 'Speed table' },
      { id: 'cushion', label: 'Speed cushion' },
      { id: 'crossing', label: 'Raised crosswalk' },
    ],
  }],
  configs: [
    entry('baseline', 'hump', hump('Hump', car), along({ shape: 'round', height: 3 * IN }, 12, 'Hump', { start: true }),
      'A typical round-topped hump on a 20 ft roadway, shaped like part of a circle. It is drawn 3 in high and 12 ft long, the same size as the smooth hump it is compared with. Look closely at where it starts: the road turns up at once, so wheels meet a small kink. The smooth, wave-shaped hump starts gently instead, and people biking find it a little more comfortable. The Commonway System keeps the round-topped hump as a fallback. A warning sign, not drawn, should go before a hump. The size drawn is typical.',
      [3, 4, 11], 'Round-topped hump'),
    entry('commonway', 'hump', hump('Hump', car), along({ shape: 'smooth', height: 3 * IN }, 12, 'Hump', { start: true }),
      'The normal hump on a 20 mph street: smooth, shaped like a gentle wave, 3 in high and 12 to 14 ft long (drawn 12 ft). It runs across the whole 20 ft roadway. The side view shows its true shape, with no stretching, and it starts gently. Drivers cross a 3 in hump at about 13 to 15 mph. On a straight 20 mph Local street, slowing features come every 200 to 250 ft. No rows of full-width humps like this go on a bus route. A warning sign, not drawn, should go before it.',
      [3, 4, 11]),
    entry('baseline', 'table', flat, along(undefined, 22, 'Street'),
      'A typical stretch of the same street with nothing raised. The roadway is a flat 20 ft wide between planted strips and sidewalks, so nothing in the road itself makes a driver ease off. A speed table would add a flat-topped rise here, long enough that a car can have both axles on top. Posted limits and signs depend on drivers choosing to obey them, while a raised section is felt by anyone who goes too fast. The flat street drawn here is a typical one.',
      [], 'Flat street'),
    entry('commonway', 'table', table, along({ shape: 'table', height: 3 * IN, ramp: 6 }, 22, 'Speed table', { x: 13 }),
      'A speed table is a hump with a flat top. It is 3 to 3.5 in high and 22 ft long, drawn 3 in high across the 20 ft roadway. A car can have both axles on the top at once. Each ramp is drawn 6 ft long, a typical size, which leaves 10 ft of flat top and a gentle 4.2% slope. On a bus route a longer flat table is used instead, with a flat top at least 24 ft long, not drawn here. A warning sign, not drawn, should go before a table.',
      [5, 11]),
    entry('baseline', 'cushion', hump('Full-width hump', bus), along({ shape: 'smooth', height: 3 * IN }, 12, 'Hump', { bus: true, total: 66, x: 20.5 }),
      'A typical full-width hump on a street that carries buses. Every wheel of a bus must climb it, front and back, and a Dutch transit agency finds an ordinary hump comfortable in a bus only at about 6 to 9 mph. Fire engines lose time too: Portland, Oregon, measured up to about 11 seconds per hump. The Commonway System allows no rows of full-width humps on a bus route. The 3 in by 12 ft hump drawn here is a typical size.',
      [8, 9], 'Full-width hump'),
    entry('commonway', 'cushion', cushion, along({ shape: 'smooth', height: 3 * IN }, 10, 'Cushion', { bus: true, total: 66, x: 32 }),
      'A speed cushion is a hump cut into pieces, so a wide vehicle can put a wheel on each side. These are about 7 ft wide with 4 ft gaps. British bus route trials used narrower ones, 5.2 to 5.6 ft. The side view shows a bus standing level, one cushion between its front and back wheels. A car is narrower and climbs at least some of each cushion. Parked cars are kept clear so buses can line up with the gaps. Main fire routes get cushions only if the fire department agrees. No study was found showing that cushions alone hold 20 mph on a bus route. The 3 in height and 10 ft length are typical.',
      [3, 4]),
    entry('baseline', 'crossing', level, crossing(false),
      'A typical flat crosswalk on the same street, 10 ft wide, with a curb ramp at each end. People step or roll down to the roadway, cross at road level and climb back up. Nothing about the crossing itself slows a driver, who has to choose to stop. A raised crosswalk lifts the roadway to meet the sidewalk instead. Raising a crossing does not by itself make drivers yield, but one review gives raised crosswalks on two-lane local streets about 45% fewer injury crashes involving people walking. The crosswalk drawn is typical.',
      [12, 13], 'Flat crosswalk'),
    entry('commonway', 'crossing', raised, crossing(true),
      'A raised crosswalk is a speed table that carries people across, level with the sidewalk. Each ramp is at least 6 ft long and sloped 4 to 8.3%. Drawn here, 6 ft ramps rise 6 in, which is 8.3%, up to a 10 ft crossing. Warning strips at each end tell blind people where the roadway starts, drawn 3 ft deep as the Commonway System suggests. Raised crosswalks go on streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day. They need crosswalk markings. The height and crossing width are typical.',
      [6, 10, 11]),
  ],
}

export default data
