import type { Segment, StreetConfig, Turnaround, ViewerData } from '$lib/viewer/types'

// Cul-de-sac, LOC-CDS-03.
// Citation numbers are this page's own References. Widths by rung.
//   baseline: New Jersey RSIS, low intensity stem, Table 4.3 and Illustration 1
//     [13]: one 4 ft sidewalk, one 7 ft parking lane, 21 ft traveled way, no
//     curb, 50 ft. Worked out: 7 ft left on the sidewalk side, 11 ft graded
//     area. Circle: 40 ft radius of paving, 8 ft ring to the property line.
//   nacto: no design found; repeats the baseline.
//   complete-streets: Seattle city guide, Figure F [14]: 32 ft roadway, 35 ft
//     bulb radius. The 6 ft sidewalk is typical. The figure's curved entry to
//     the bulb is not drawn.
//   commonway (docs/decisions.md, 2026-12-30): Default Local's stem. Hammerhead
//     120 by 20, corner radius 20 (model fire code [1]); or a 96 ft circle [1]
//     with a 40 ft island (inside turning radius 20 ft, lane 20 ft [17]).
//     10 ft path, no posts.
//   dutch: Brabant fire regions [15]: stem 4.50 m, at most 80 m, with a turning
//     place; circle radius 10 m outside, ring 4.50 m, so a 20 m circle and an
//     11 m island (our reading of the radii). Sidewalks 2.00 m, from Utrecht [16].
// Typical: tree spacing, the hump, and how long the stem is drawn.

type Side = 'l' | 'r'
const walk = (s: Side, width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })
const trees = (s: Side, width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30, start: 15 }] })
const lawns = { left: 'lawn', right: 'lawn' } as const
const LENGTH = 300
const cuts = (at: number) => [{ id: 'stem', label: 'On the street', at: 60 }, { id: 'turn', label: 'At the turnaround', at }]
/** The widths a cross-section through the turnaround gets. */
const at = (ft: number, widths: Record<string, number>) => [{ id: 'tc', type: 'turnaround' as const, from: ft - 1, to: ft + 1, widths }]

const baseline: StreetConfig = {
  kind: 'street',
  curbless: true,
  frontage: lawns,
  length: LENGTH,
  segments: [
    walk('l', 4), trees('l', 7), { id: 'pk-l', type: 'parking', width: 7, marking: 'none' },
    { id: 'ln', type: 'travel-lane', width: 21, direction: 'both', label: 'Traveled way' },
    { id: 'gr-r', type: 'verge', width: 11, label: 'Graded area' },
  ],
  overrides: at(180, { 'sw-l': 0, 'fs-l': 8, 'pk-l': 0, 'ln': 80, 'gr-r': 8 }),
  turnaround: { at: 180, diameter: 80 },
  sections: cuts(180),
}

const city: StreetConfig = {
  kind: 'street',
  frontage: lawns,
  length: LENGTH,
  segments: [walk('l', 6), { id: 'ln', type: 'travel-lane', width: 32, direction: 'both', label: 'Roadway' }, walk('r', 6)],
  overrides: at(180, { ln: 70 }),
  turnaround: { at: 180, diameter: 70, walk: 6 },
  sections: cuts(180),
}

/** Default Local's stem. The zero-width strips open up where a cut crosses the island. */
function commonway(turnaround: Turnaround, widths: Record<string, number>): StreetConfig {
  return {
    kind: 'street',
    frontage: lawns,
    length: LENGTH,
    segments: [
      walk('l', 6), trees('l', 6),
      { id: 'ln', type: 'travel-lane', width: 20, direction: 'both', label: 'Roadway' },
      { id: 'is', type: 'median', width: 0, label: 'Planted island', shortLabel: 'Island' },
      { id: 'ln-r', type: 'travel-lane', width: 0, direction: 'outbound', marking: 'none', label: 'Ring roadway' },
      trees('r', 6), walk('r', 6),
    ],
    features: [{ id: 'hp', type: 'speed-hump', at: 115, across: ['ln'], elementId: 'ELM-VSC-06' }],
    overrides: at(turnaround.at, widths),
    turnaround,
    sections: [{ id: 'stem', label: 'On the street', at: 90 }, { id: 'turn', label: 'At the turnaround', at: turnaround.at }],
  }
}
const hammerhead = commonway({ at: 180, diameter: 120, bar: 20, corner: 20, walk: 6, link: 10 }, { 'fs-l': 0, 'fs-r': 0, 'ln': 120 })
const circle = commonway({ at: 200, diameter: 96, island: 40, walk: 6, link: 10 }, { 'fs-l': 0, 'fs-r': 0, 'ln': 28, 'is': 40, 'ln-r': 28 })

const dutch: StreetConfig = {
  kind: 'street',
  frontage: lawns,
  length: LENGTH,
  segments: [
    walk('l', 6.6),
    { id: 'ln', type: 'travel-lane', width: 14.8, direction: 'both', marking: 'none', surface: 'brick', label: 'Roadway' },
    { id: 'is', type: 'median', width: 0, label: 'Center island', shortLabel: 'Island' },
    { id: 'ln-r', type: 'travel-lane', width: 0, direction: 'outbound', marking: 'none', surface: 'brick', label: 'Ring roadway' },
    walk('r', 6.6),
  ],
  overrides: at(180, { 'ln': 14.8, 'is': 36, 'ln-r': 14.8 }),
  turnaround: { at: 180, diameter: 65.6, island: 36, walk: 6.6 },
  sections: cuts(180),
}

const BASE = 'From one side to the other on the street: a 4 ft sidewalk, 7 ft of grass, 7 ft of parking on one side, a 21 ft two-way traveled way and an 11 ft graded area, with no curbs. The turning circle has 80 ft of paving, and the property line runs 8 ft beyond it, 96 ft across. There is no planted island or path through the end. New Jersey designs for 25 mph. Fire codes often ask for 96 ft of paving. Right of way on the street: 50 ft.'
const THROUGH = 'A 10 ft walking and biking path, with no posts, runs straight on from the end of the street.'

const data: ViewerData = {
  id: 'LOC-CDS-03',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    { id: 'turnaround', label: 'Turnaround', options: [{ id: 'hammerhead', label: 'Hammerhead' }, { id: 'circle', label: 'Circle' }] },
  ],
  configs: [
    {
      id: 'baseline',
      description: `New Jersey's state standard for a dead-end street among low-density homes. ${BASE}`,
      cite: [1, 13],
      config: baseline,
    },
    {
      id: 'nacto',
      description: 'NACTO gives no design for a dead-end street or its turnaround, so this drawing repeats the baseline, New Jersey\'s standard. On the street, from one side to the other: a 4 ft sidewalk, 7 ft of grass, 7 ft of parking, a 21 ft traveled way and an 11 ft graded area, with no curbs. The turning circle has 80 ft of paving inside a 96 ft property line. No island or path through is shown. Right of way on the street: 50 ft.',
      cite: [13],
      config: baseline,
    },
    {
      id: 'complete-streets',
      description: 'A city guide, not Complete Streets coalition policy: Seattle\'s turnaround for a new street. From one side to the other on the street: a 6 ft sidewalk, a 32 ft two-way roadway and a 6 ft sidewalk. The paved circle is 70 ft across. The sidewalk widths are typical, since the figure gives only the paving, and its curved approach is not drawn. It shows no island or path through the end. Seattle notes that the fire department may ask for more. Width drawn on the street: 44 ft.',
      cite: [14],
      config: city,
    },
    {
      id: 'commonway',
      when: { turnaround: 'hammerhead' },
      description: `A 20 mph street that ends in a T-shaped hammerhead. From one side to the other on the street: a 6 ft sidewalk, a 6 ft planted strip, a 20 ft two-way roadway, a 6 ft planted strip and a 6 ft sidewalk. The bar of the T is 120 ft long and 20 ft wide, with 20 ft corner radii. The 6 ft walk runs directly beside the paving around it. Trucks back up once to turn, and nobody parks there. ${THROUGH} Right of way on the street: 44 ft. A real street may be up to 500 ft long.`,
      cite: [1, 17],
      config: hammerhead,
    },
    {
      id: 'commonway',
      when: { turnaround: 'circle' },
      description: `The same 20 mph street with a turning circle. From one side to the other on the street: a 6 ft sidewalk, a 6 ft planted strip, a 20 ft two-way roadway, a 6 ft planted strip and a 6 ft sidewalk. The circle is 96 ft across, with a low planted island 40 ft across and a 28 ft ring of paving, so fire and garbage trucks can drive around. The 6 ft walk runs directly beside the paving. It takes much more pavement than the hammerhead. ${THROUGH} Right of way on the street: 44 ft.`,
      cite: [1, 17],
      config: circle,
    },
    {
      id: 'dutch',
      description: 'No Dutch drawing of a cul-de-sac was found. This is worked out from the access rules of the three Brabant fire regions: from one side to the other, a 6.6 ft (2.00 m) sidewalk, a 14.8 ft (4.50 m) brick roadway and a 6.6 ft (2.00 m) sidewalk. Such a street is at most 262 ft (80 m) long. The circle is 65.6 ft (20 m) across, with a 14.8 ft (4.50 m) ring around a 36 ft (11 m) island. Reading their turning radii as a circle is ours, and the sidewalk width is borrowed from Utrecht. Right of way on the street: 28 ft (8.50 m).',
      cite: [15, 16],
      config: dutch,
    },
  ],
}

export default data
