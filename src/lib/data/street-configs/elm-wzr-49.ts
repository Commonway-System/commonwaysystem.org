import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import type { SiteArea, SiteConfig, SiteFigure, SiteStreet } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Work Zone Walking and Biking Route, ELM-WZR-49. Citation numbers are this
// page's own References.
//
// Sourced or decided, all from the page: keep the sidewalk open first, then a
//   walkway in the parking lane, and keep a protected bike lane (the Commonway
//   System's order); at least 5 ft wanted, never under 4; edging whose top is
//   32 in or higher [5] and which a long cane can follow, tape doesn't count
//   [1]; 8 ft of headroom under a covered walkway [3]; a cane-findable barrier
//   across the whole closed sidewalk [1]; ramps at each curb [1] [5].
// The bike lane is 7 ft (docs/decisions.md).
// TYPICAL, not sourced: the street (10 ft sidewalks, 3 ft buffers, 8 ft
//   parking, 10 ft lanes), the building site, the 6 ft and 8 ft walkways, the
//   length of the detour, the barrier, and the whole typical version.
// Not drawn: taking a car lane, and sending people across the street, which
//   the page ranks third and last.

type Way = 'covered' | 'street' | 'closed'
const LONG = 200
const [A, B] = [55, 145]

const side = (s: 'l' | 'r', walk: string[]): Segment[] => {
  const list: Segment[] = [
    { id: `sw-${s}`, type: 'sidewalk', width: 10, people: walk as Segment['people'] },
    { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: s === 'l' ? 'inbound' : 'outbound' },
    { id: `bf-${s}`, type: 'buffer', width: 3, items: [{ type: 'barrier' }] },
  ]
  return s === 'l' ? list : list.reverse()
}
const open = (id: string, width: number): Segment => ({ id, type: 'buffer', width, surface: 'asphalt', marking: 'none' })
const lanes: Segment[] = [
  { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound' },
  { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound' },
  ...side('r', ['walker', 'stroller']),
]
const ends = [...side('l', ['walker-dress']), open('pk', 8), ...lanes]
const parked: Segment[] = [...side('l', ['cane', 'wheelchair', 'adult-child']), { id: 'pk', type: 'parking', width: 8 }, ...lanes]

const streets = (way: Way): SiteStreet[] => {
  const [a, b] = way === 'street' ? [22, 178] : [62, 138]
  const piece = (id: string, from: number, to: number, segments: Segment[], crossing?: number): SiteStreet => ({
    id, along: 'x', at: segments === lanes ? 58 : 30, from, to, segments, cast: 'none',
    features: crossing ? [{ id: `x-${id}`, type: 'crosswalk', at: crossing }] : [],
  })
  if (way === 'street') {
    const moved: Segment[] = [open('gap', 1), open('way', 6), open('eg', 2), { id: 'bkm', type: 'bike-lane', width: 7, direction: 'inbound', surface: 'green', label: 'Bike lane, moved over' }, open('br', 2), ...lanes]
    return [piece('w', 0, a, ends, 15), piece('m1', a, 38, lanes), { ...piece('m', 38, 156, moved), at: 40 }, piece('m2', 156, b, lanes), piece('e', b, LONG, ends, 185)]
  }
  return [piece('w', 0, a, ends, 15), piece('m', a, b, parked), piece('e', b, LONG, ends, 185)]
}

const WHO: Record<Way, SiteFigure[]> = {
  closed: [
    { who: 'sedan', at: [132, 63], turn: 90 },
    { who: 'cyclist', at: [108, 63], turn: 90 },
    { who: 'wheelchair', at: [162, 33.5], turn: 90 },
    { who: 'cane', at: [120, 91], turn: 90 },
    { who: 'adult-child', at: [50, 91], turn: 90 },
  ],
  covered: [
    { who: 'sedan', at: [152, 63], turn: 90 },
    { who: 'cyclist', at: [84, 43.5], turn: 90 },
    { who: 'cane', at: [80, 33.5], turn: 90 },
    { who: 'wheelchair', at: [128, 33.5], turn: 90 },
    { who: 'adult-child', at: [30, 34], turn: 90 },
    { who: 'walker', at: [84, 93], turn: 90 },
  ],
  street: [
    { who: 'sedan', at: [140, 63], turn: 90 },
    { who: 'cyclist', at: [84, 52.5], turn: 90 },
    { who: 'cane', at: [76, 43.5], turn: 90 },
    { who: 'wheelchair', at: [108, 43.5], turn: 90 },
    { who: 'adult-child', at: [28, 34], turn: 90 },
    { who: 'walker', at: [84, 93], turn: 90 },
  ],
}

const site = (way: Way): SiteConfig => {
  const deep = way === 'covered' ? 30 : way === 'street' ? 40 : 47
  const areas: SiteArea[] = [
    { id: 'b1', type: 'building', box: [0, 0, 50, 30], doors: [{ at: [28, 30] }] },
    { id: 'b2', type: 'building', box: [150, 0, 50, 30], doors: [{ at: [172, 30] }] },
    { id: 'work', type: 'work-area', box: [A, 0.5, B - A, deep - 0.5], label: 'Fenced work area', rank: 2 },
    { id: 'new', type: 'building', box: [A + 8, 5, B - A - 16, 17] },
  ]
  if (way === 'covered')
    areas.push({ id: 'roof', type: 'canopy', box: [A, 30, B - A, 10], label: 'Covered walkway', rank: 1 })
  if (way === 'street') {
    areas.push(
      { id: 'sw', type: 'walk', box: [22, 30, 156, 10] },
      { id: 'room1', type: 'paving', box: [22, 40, 16, 18] },
      { id: 'room2', type: 'paving', box: [156, 40, 22, 18] },
      { id: 'bike1', type: 'paving', surface: 'green', points: [[22, 40], [38, 49], [38, 56], [22, 47]] },
      { id: 'bike2', type: 'paving', surface: 'green', points: [[156, 49], [162, 49], [178, 40], [178, 47], [162, 56], [156, 56]] },
      { id: 'walkway', type: 'detour', box: [40, 41, 120, 6], label: 'Temporary walkway', rank: 1 },
    )
  }
  return {
    kind: 'site',
    kit: transitTop,
    size: [LONG, 98],
    streets: streets(way),
    areas,
    ramps: way === 'street'
      ? [46, 154].map((x, i) => ({ id: `rp${i}`, shape: 'straight' as const, at: [x, 40] as [number, number], up: 'up' as const, width: 5, length: 6, landing: 4, sides: 'curb' as const, ...(i === 0 && { label: 'Ramp', rank: 3 as const }) }))
      : [],
    things: [
      ...(way === 'street' ? [{ id: 'edge', type: 'barricade' as const, at: [100, 48] as [number, number], size: 120, facing: 'down' as const, label: 'Edging a cane can follow', rank: 3 as const }] : []),
      ...(way === 'closed' ? [{ id: 'cones', type: 'cone' as const, at: [[168, 48], [160, 48], [152, 48]] as [number, number][] }] : []),
      ...(way === 'street' ? [{ id: 'bar', type: 'barrier-block' as const, at: [100, 57] as [number, number], size: 156 }, { id: 'sym', type: 'bike-symbol' as const, at: [[120, 52.5], [66, 52.5]] as [number, number][], facing: 'left' as const }] : []),
      ...(way === 'closed'
        ? [{ id: 'sg', type: 'sign' as const, at: [149, 35] as [number, number], facing: 'right' as const, label: '“Sidewalk closed” sign', rank: 1 as const }, { id: 'sg2', type: 'sign' as const, at: [156, 43.5] as [number, number], facing: 'right' as const, label: '“Share the road” sign', rank: 1 as const }]
        : []),
    ],
    figures: [
      { who: 'sedan', at: [40, 73], turn: 270 },
      { who: 'suv', at: [128, 73], turn: 270 },
      { who: 'cyclist', at: [62, 84.5], turn: 270 },
      ...WHO[way],
    ],
    routes: way === 'closed'
      ? [
          { id: 'past', by: 'walk', line: [[197, 37], [185, 37], [185, 95], [15, 95], [15, 37], [3, 37]], label: 'Walking past the work', measure: true },
          { id: 'ride', by: 'bike', line: [[197, 45], [172, 45], [153, 60], [75, 60], [47, 60], [28, 45], [3, 45]], label: 'Biking in traffic' },
        ]
      : [{ id: 'past', by: 'walk', line: way === 'street' ? [[197, 37], [154, 37], [154, 46], [46, 46], [46, 37], [3, 37]] : [[197, 37.5], [176, 37.5], [30, 37.5], [3, 37.5]], label: 'Walking past the work', measure: true }],
    spans: way === 'closed'
      ? []
      : way === 'street'
        ? [{ id: 'wd', from: [132, 41], to: [132, 47], label: 'Wide', rank: 1 }]
        : [{ id: 'wd', from: [112, 31], to: [112, 39], label: 'Walkway', rank: 1 }],
  }
}

const p = (id: string, type: GroundPiece['type'], width: number, z: number, label?: string, shortLabel?: string): GroundPiece => ({ id, type, width, z, ...(label && { label }), ...(shortLabel && { shortLabel }) })
const cut = (way: Way): CutawayConfig => {
  const base = {
    kind: 'cutaway' as const,
    kit: transitSide,
    top: 18,
    structures: [{ id: 'new', x: 0.5, width: 7.5, floors: [{ id: 'f1', height: 11, use: 'open' as const, label: 'New building' }, { id: 'f2', height: 3, use: 'open' as const }], walls: { left: 'open' as const, right: 'open' as const }, roof: 'none' as const }],
  }
  if (way === 'covered') {
    return {
      ...base,
      ground: [p('site', 'floor', 10, 0.5, 'Work area', 'Work'), p('sw', 'walk', 10, 0.5, 'Sidewalk, kept open', 'Sidewalk'), p('bk', 'bike-lane', 7, 0, 'Bike lane', 'Bike'), p('bf', 'road', 3, 0), p('pk', 'parking', 8, 0, 'Parking'), p('ln', 'road', 10, 0, 'Car lane')],
      things: [
        { id: 'fence', type: 'railing', x: 9.5, on: 'site', size: 8, label: 'Fence' },
        { id: 'cw', type: 'covered-walkway', x: 15, on: 'sw', size: 8, label: 'Covered walkway' },
        { id: 'car', type: 'car', x: 34, on: 'pk' }, { id: 'car2', type: 'car', x: 43, on: 'ln' },
      ],
      people: [{ who: 'cane', x: 12.3, on: 'sw' }, { who: 'wheelchair', x: 15.4, on: 'sw' }, { who: 'cyclist', x: 23.5, on: 'bk' }],
      heights: [{ id: 'head', x: 18, from: 0.5, to: 8.5, label: 'Headroom', rank: 1 }],
    }
  }
  if (way === 'street') {
    return {
      ...base,
      ground: [p('site', 'floor', 10, 0.5), p('sw', 'floor', 10, 0.5, 'Work area, over the sidewalk', 'Work area'), p('gap', 'road', 1, 0), p('way', 'road', 6, 0, 'Temporary walkway', 'Walkway'), p('eg', 'road', 2, 0), p('bk', 'bike-lane', 7, 0, 'Bike lane', 'Bike'), p('br', 'road', 2, 0), p('ln', 'road', 10, 0, 'Car lane')],
      things: [
        { id: 'fence', type: 'railing', x: 19.5, on: 'sw', size: 8, label: 'Fence' },
        { id: 'edge', type: 'barricade', x: 28, on: 'eg', label: 'Edging a cane can follow' },
        { id: 'bar', type: 'concrete-barrier', x: 37, on: 'br', label: 'Traffic barrier' },
        { id: 'car2', type: 'car', x: 43, on: 'ln' },
      ],
      people: [{ who: 'wheelchair', x: 24, on: 'way' }, { who: 'cyclist', x: 32.5, on: 'bk' }],
      heights: [{ id: 'top', x: 28, from: 0, to: 3.5, label: 'Height', rank: 1, inches: true }],
    }
  }
  return {
    ...base,
    ground: [p('site', 'floor', 10, 0.5), p('sw', 'floor', 10, 0.5, 'Work area, over the sidewalk', 'Work area'), p('bk', 'road', 7, 0, 'Bike lane, closed', 'Closed'), p('bf', 'road', 3, 0), p('pk', 'parking', 8, 0, 'Parking'), p('ln', 'road', 10, 0, 'Car lane')],
    things: [
      { id: 'fence', type: 'railing', x: 26.3, on: 'bk', size: 8, label: 'Fence' },
      { id: 'car', type: 'car', x: 34, on: 'pk' },
    ],
    people: [{ who: 'cyclist', x: 41, on: 'ln' }],
  }
}

const data: ViewerData = {
  id: 'ELM-WZR-49',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'route',
    label: 'Walking route',
    default: 'covered',
    options: [
      { id: 'covered', label: '1. Sidewalk stays open', advice: 'preferred' },
      { id: 'street', label: '2. Walkway in the parking lane' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, sidewalk closed',
      shortLabel: 'Typical',
      description: 'A typical poor setup, not a standard. A building site has fenced off the sidewalk and the bike lane, and nothing replaces them. A “sidewalk closed” sign sends people walking across the street, along the far sidewalk and back, which adds two crossings to a short walk. A person using a wheelchair has reached the sign and has to turn back. A second sign, telling drivers to share the road, stands in the bike lane. People biking are pushed out into the car lane with traffic behind them. Some walkers will not double back and will try to get past the work anyway. Parked cars keep their space. The street, its widths and the length of the detour are typical.',
      cite: [1],
      config: site('closed'),
      cutaway: cut('closed'),
    },
    {
      id: 'commonway',
      when: { route: 'covered' },
      description: 'The first choice: the sidewalk stays open beside the building site. A fence holds the work back, and a roof over the sidewalk protects people where things may fall. The walkway under it is 8 ft wide between its posts, with 8 ft of headroom, the height Seattle requires. It is flat, has no steps or lips, and is lit from dusk to dawn. A person with a white cane, a person using a wheelchair and a person biking all carry on without a detour. The bike lane keeps its 7 ft and its barrier. Signs and sandbags stay out of the walking space. The Commonway System asks for at least 5 ft of walking width, and never under 4 ft. The street and the 8 ft walkway width are typical.',
      cite: [3, 5],
      config: site('covered'),
      cutaway: cut('covered'),
    },
    {
      id: 'commonway',
      when: { route: 'street' },
      description: 'The second choice, where the work needs the sidewalk itself. A temporary walkway and the bike lane move out together into the space of the old bike lane and the parking lane, so walkers and riders never cross each other. A ramp at each end brings people down from the sidewalk and back up. The walkway is 6 ft wide, more than the 5 ft the Commonway System asks for. The work fence runs along one edge, and solid edging about 42 in high along the other, unbroken from near the ground up, so a long cane can follow it. Tape, rope or chain would not count. The bike lane stays 7 ft wide, behind a barrier that separates it from cars. Both car lanes stay open. The street, the barrier and the walkway width are typical.',
      cite: [1, 5],
      config: site('street'),
      cutaway: cut('street'),
    },
  ],
}

export default data
