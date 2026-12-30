import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// School Street, LOC-SCH-11. The school is on the left.
// Citation numbers are this page's own References. Widths by rung.
//   baseline: New Jersey RSIS residential access street, Table 4.3 [13]: 4 ft
//     sidewalks, one 7 ft parking lane, 21 ft traveled way, 50 ft. Worked out:
//     7 ft planting. Drawn open all day. Crosswalk position is typical.
//   nacto: the baseline, closed. NACTO's pandemic-era guide [15] gives no widths:
//     separation at each entrance, planters can serve.
//   complete-streets: Seattle city guides: Neighborhood Yield [17], 6, 6 (of 6
//     to 8), 7, 11, 7, 6, 6 = 49; closure from the School Streets program [16].
//     Barrier shape and the 5 ft gap are typical.
//   commonway (docs/decisions.md): Default Local's 44 ft. Gap 5 ft where bikes
//     pass. Typical: raised crosswalk at the school door, barrier and sign spots.
//   dutch: Utrecht residential street, parking one side [18, PDF p. 123]:
//     2.70, 2.00, 3.50 to 5.00 (drawn 5.00), 2.00 m. Closure as in Amsterdam
//     and Rotterdam [4][5].

type Side = 'l' | 'r'
const walk = (s: Side, width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width, people: ['adult-child', 'walker'] })
const trees = (s: Side, width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30, start: 15 }] })
const open = (width: number, extra: Partial<Segment> = {}): Segment => ({ id: 'ln', type: 'travel-lane', width, direction: 'both', label: 'Traveled way', ...extra })
const shared = (width: number, extra: Partial<Segment> = {}): Segment => ({ id: 'ln', type: 'shared-zone', width, surface: 'asphalt', mix: ['adult-child', 'child-cyclist', 'walker', 'cyclist'], label: 'Closed to cars', shortLabel: 'Closed', ...extra })
const parking = (width: number, s: Side = 'l'): Segment => ({ id: `pk-${s}`, type: 'parking', width, marking: 'none' })
const frontage = { left: 'buildings', right: 'lawn' } as const
const LENGTH = 260
const barriers = (across: string[]): StreetFeature[] => [65, 225].map((at, k) => ({ id: `cl-${k}`, type: 'closure', at, across, gap: 5, label: 'Barrier' }))
const crosswalk: StreetFeature = { id: 'xw', type: 'crosswalk', at: 145, length: 10, detectableWarnings: true }

const nj = (middle: Segment[]): Segment[] => [walk('l', 4), trees('l', 7), ...middle, trees('r', 7), walk('r', 4)]

const baseline: StreetConfig = { kind: 'street', frontage, length: LENGTH, segments: nj([parking(7), open(21)]), features: [crosswalk] }

const nacto: StreetConfig = {
  kind: 'street',
  frontage,
  length: LENGTH,
  segments: nj([
    { id: 'pk-l', type: 'shared-zone', width: 7, surface: 'asphalt', mix: [], label: 'No parking' },
    shared(21),
  ]),
  features: [
    ...[65, 225].map((at, k): StreetFeature => ({ id: `pl-${k}`, type: 'modal-filter', at, across: ['pk-l', 'ln'], label: 'Planters' })),
    crosswalk,
  ],
}

const city: StreetConfig = {
  kind: 'street',
  frontage,
  length: LENGTH,
  segments: [walk('l', 6), trees('l', 6), parking(7), shared(11), parking(7, 'r'), trees('r', 6), walk('r', 6)],
  features: [...barriers(['ln']), crosswalk],
}

function commonway(closed: boolean): StreetConfig {
  return {
    kind: 'street',
    frontage,
    length: LENGTH,
    segments: [
      walk('l', 6), trees('l', 6),
      closed ? shared(20) : open(20, { label: 'Shared travel lane' }),
      { id: 'fs-r', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30, start: 15 }, { type: 'sign', spacing: 160, start: 65 }] },
      walk('r', 6),
    ],
    features: [
      ...(closed ? barriers(['ln']) : []),
      { id: 'xw', type: 'raised-crosswalk', at: 145, length: 12, across: ['ln'], detectableWarnings: true },
    ],
  }
}

const dutch: StreetConfig = {
  kind: 'street',
  frontage,
  length: LENGTH,
  segments: [
    walk('l', 8.9), parking(6.6),
    shared(16.4, { surface: 'brick' }),
    { id: 'fs-r', type: 'verge', width: 6.6, label: 'Grass verge', shortLabel: 'Verge', items: [{ type: 'tree', spacing: 40, start: 20 }] },
  ],
  features: barriers(['ln']),
}

const data: ViewerData = {
  id: 'LOC-SCH-11',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    { id: 'time', label: 'Time of day', options: [{ id: 'closed', label: 'Arrival and dismissal' }, { id: 'open', label: 'Rest of the day' }] },
  ],
  configs: [
    {
      id: 'baseline',
      description: 'No state standard draws a school street, so this is the ordinary street that would be there, open all day: New Jersey\'s residential access street, with the school on the left. From one side to the other: a 4 ft sidewalk, 7 ft of planting, 7 ft of parking, a 21 ft two-way traveled way, 7 ft of planting and a 4 ft sidewalk. The planting widths are worked out. A painted crosswalk, placed for illustration, serves the school door. New Jersey designs the street for 25 mph. Right of way: 50 ft.',
      cite: [13, 14],
      config: baseline,
    },
    {
      id: 'nacto',
      description: 'The baseline street during a closure, changed only where NACTO\'s pandemic-era street guide says so. From one side to the other: a 4 ft sidewalk, 7 ft of planting, the 7 ft parking lane and the 21 ft traveled way, both closed to cars and open to children, 7 ft of planting and a 4 ft sidewalk. Large planters at each end of the block separate it from traffic. The guide also suggests paint for play and drop-off, not drawn, and gives no widths or closure hours. Right of way: 50 ft.',
      cite: [13, 15],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: 'City guides, not Complete Streets coalition policy: Seattle\'s Neighborhood Yield street, closed under Seattle\'s School Streets program. From one side to the other: a 6 ft sidewalk, 6 ft of planting, 7 ft of parking, an 11 ft lane closed to through cars, 7 ft of parking, 6 ft of planting and a 6 ft sidewalk. Barriers, drawn as typical, stand at each end with a 5 ft gap. Residents, school buses, pupils with mobility needs, deliveries, waste pickup and emergency vehicles may still drive in. Temporary closures generally run 7 a.m. to 5 p.m. on school days. Right of way: 49 ft.',
      cite: [16, 17],
      config: city,
    },
    {
      id: 'commonway',
      when: { time: 'closed' },
      description: 'Arrival and dismissal on school days. From one side to the other: a 6 ft sidewalk, a 6 ft planted strip, a 20 ft roadway closed to cars, a 6 ft planted strip and a 6 ft sidewalk. Children, parents and bikes use the roadway. A movable barrier at each end leaves a 5 ft gap at each side of the street, and all 20 ft opens when the barriers are moved aside. A person at each barrier lets through emergency vehicles, residents, disabled people and listed school transport, at walking speed. Signs give the hours, and a raised crosswalk marks the school door. Right of way: 44 ft.',
      cite: [6],
      config: commonway(true),
    },
    {
      id: 'commonway',
      when: { time: 'open' },
      description: 'The rest of the day this is an ordinary Local street at 20 mph. From one side to the other: a 6 ft sidewalk, a 6 ft planted strip with trees, a 20 ft two-way roadway with no center line, a 6 ft planted strip and a 6 ft sidewalk. The barriers are put away. The raised crosswalk at the school door stays and slows cars all day. Signs in the planted strip at each end give the closure hours. No parking is drawn. Right of way: 44 ft.',
      cite: [6],
      config: commonway(false),
    },
    {
      id: 'dutch',
      description: 'No Dutch school street drawing was found. This is the closest: Utrecht\'s ordinary residential street with parking on one side, closed the way Amsterdam and Rotterdam close theirs. From one side to the other: an 8.9 ft (2.70 m) sidewalk, 6.6 ft (2.00 m) of parking, a 16.4 ft (5.00 m) brick roadway closed to cars, and a 6.6 ft (2.00 m) grass verge. A barrier or folding post, put out by school staff, stands at each end, with a sign giving the hours. Outside those hours the limit is 30 km/h (19 mph). Right of way: 38.5 ft (11.70 m).',
      cite: [4, 5, 18],
      config: dutch,
    },
  ],
}

export default data
