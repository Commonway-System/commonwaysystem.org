import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Default (Standard Local Street), LOC-DEF-01.
// Citation numbers are this page's own References. Widths by rung.
//   baseline: New Jersey RSIS Table 4.3 and Illustration 2, residential access,
//     medium intensity [34]: 21 ft traveled way, one 7 ft parking lane, 4 ft
//     sidewalks (5:21-4.5(g)), 50 ft right of way. Worked out: 7 ft planting,
//     (50 - 28) / 2 - 4. Sidewalk set back from the curb is our pick.
//   nacto: the Neighborhood Street drawing [29]: 30 ft roadway in 50. Parking 7,
//     shared way 16 (30 - 14), sidewalk 6 [19]; 4 ft planting worked out.
//     Raised crosswalk [29] and hump [14].
//   complete-streets: Minneapolis city guide, Urban Neighborhood, Figure 2.3.1
//     [35], all sourced, 55 ft, 20 mph, no center line.
//   commonway (docs/decisions.md, 2026-12-29): 20 ft roadway, 6 ft clear
//     sidewalks, 6 ft planted strips (the size for large trees). Cites [2].
//   dutch: Utrecht's residential street with parking on private lots [30, PDF
//     p. 120]: 2.00, 5.00, 2.00 m. No trees in the public strip.
// Typical on every rung: tree spacing and where crossings and humps sit.

type Side = 'l' | 'r'
const walk = (s: Side, width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })
const trees = (s: Side, width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30, start: s === 'l' ? 0 : 15 }] })
const lawns = { left: 'lawn', right: 'lawn' } as const

const baseline: StreetConfig = {
  kind: 'street',
  length: 260,
  frontage: lawns,
  segments: [
    walk('l', 4), trees('l', 7), { id: 'pk-l', type: 'parking', width: 7, marking: 'none' },
    { id: 'ln', type: 'travel-lane', width: 21, direction: 'both', label: 'Traveled way' },
    trees('r', 7), walk('r', 4),
  ],
}

const nacto: StreetConfig = {
  kind: 'street',
  frontage: lawns,
  segments: [
    walk('l', 6), trees('l', 4), { id: 'pk-l', type: 'parking', width: 7, marking: 'none' },
    { id: 'ln', type: 'travel-lane', width: 16, direction: 'both', label: 'Shared travel way' },
    { id: 'pk-r', type: 'parking', width: 7, marking: 'none' },
    trees('r', 4), walk('r', 6),
  ],
  length: 260,
  features: [
    { id: 'hp', type: 'speed-hump', at: 100, across: ['ln'], elementId: 'ELM-VSC-06' },
    { id: 'xw', type: 'raised-crosswalk', at: 200, length: 12, detectableWarnings: true },
  ],
}

const city: StreetConfig = {
  kind: 'street',
  frontage: lawns,
  segments: [
    walk('l', 6), trees('l', 6.5), { id: 'pk-l', type: 'parking', width: 7, marking: 'none' },
    { id: 'ln', type: 'travel-lane', width: 16, direction: 'both', label: 'Shared roadway' },
    { id: 'pk-r', type: 'parking', width: 7, marking: 'none' },
    trees('r', 6.5), walk('r', 6),
  ],
  length: 260,
  overrides: [{ id: 'cx', type: 'curb-extension', from: 193, to: 207, taper: 5, widths: { 'pk-l': 0, 'fs-l': 13.5, 'pk-r': 0, 'fs-r': 13.5 }, label: 'Curb extension', elementId: 'ELM-CBE-02' }],
  features: [{ id: 'xw', type: 'raised-crosswalk', at: 200, length: 12, detectableWarnings: true }],
  sections: [{ id: 'midblock', label: 'Midblock', at: 100 }, { id: 'crossing', label: 'At the crossing', at: 200 }],
}

const dutch: StreetConfig = {
  kind: 'street',
  length: 260,
  frontage: lawns,
  segments: [
    walk('l', 6.6),
    { id: 'ln', type: 'travel-lane', width: 16.4, direction: 'both', marking: 'none', surface: 'brick', label: 'Shared roadway' },
    walk('r', 6.6),
  ],
}

const data: ViewerData = {
  id: 'LOC-DEF-01',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'baseline',
      description: 'New Jersey\'s state standard for a small residential access street, a regulation. From one side to the other: a 4 ft sidewalk, 7 ft of planting and utilities, 7 ft of parking on one side only, a 21 ft two-way traveled way, 7 ft of planting and a 4 ft sidewalk. Curb to curb is 28 ft. The planting widths are worked out from the right of way, and putting the sidewalk back from the curb is our choice. New Jersey designs these streets for 25 mph. The standard shows no crossing or slowing feature. Right of way: 50 ft.',
      cite: [9, 34],
      config: baseline,
    },
    {
      id: 'nacto',
      description: 'The baseline street, changed where NACTO\'s guides say so. From one side to the other: a 6 ft sidewalk, 4 ft of planting, 7 ft of parking, a 16 ft shared travel way with no center line, 7 ft of parking, 4 ft of planting and a 6 ft sidewalk. NACTO\'s Neighborhood Street drawing has a 30 ft roadway in a 50 ft right of way; the planting and travel way widths are worked out from it. A speed hump and a raised crosswalk slow cars, placed for illustration. NACTO recommends 20 mph in neighborhood zones. Right of way: 50 ft.',
      cite: [14, 19, 28, 29],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: 'A city guide, not Complete Streets coalition policy: Minneapolis\'s Urban Neighborhood street, at 20 mph. From one side to the other: a 6 ft sidewalk, 6.5 ft of planting, 7 ft of parking, a 16 ft shared roadway with no center line, 7 ft of parking, 6.5 ft of planting and a 6 ft sidewalk. Parking and lane widths include the gutters. The guide\'s drawing shows a raised crossing with curb extensions, and it says to put parking on both sides only where demand is high. Right of way: 55 ft.',
      cite: [35],
      config: city,
    },
    {
      id: 'commonway',
      description: 'A 6 ft clear sidewalk and a 6 ft planted strip on each side, and one shared 20 ft roadway for both directions, with no center line. Something slows drivers every 200 to 250 ft to hold it to 20 mph: here a smooth speed hump, 3 in high and 14 ft long, and a raised crossing 220 ft further on.',
      cite: [2],
      config: {
        kind: 'street',
        frontage: { left: 'lawn', right: 'lawn' },
        segments: [
          { id: 'sw-l', type: 'sidewalk', width: 6 },
          { id: 'fs-l', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
          { id: 'ln', type: 'travel-lane', width: 20, direction: 'both', label: 'Shared travel lane' },
          { id: 'fs-r', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30, start: 15 }] },
          { id: 'sw-r', type: 'sidewalk', width: 6 },
        ],
        length: 350,
        features: [
          { id: 'hp', type: 'speed-hump', at: 95, length: 14, across: ['ln'], elementId: 'ELM-VSC-06' },
          { id: 'xw', type: 'raised-crosswalk', at: 315, length: 12, detectableWarnings: true },
        ],
      },
    },
    {
      id: 'dutch',
      description: 'The municipality of Utrecht\'s published profile for a residential street where all parking is on private lots, used in the Langerak and Parkwijk neighborhoods. From one side to the other: a 6.6 ft (2.00 m) concrete tile sidewalk with the street lights, a 16.4 ft (5.00 m) two-way roadway of paving bricks shared with bikes, with no center line, and a 6.6 ft (2.00 m) sidewalk. Front gardens at least 19.7 ft (6.00 m) deep lie outside the street. The drawing shows no trees, crossing or slowing feature. Dutch access streets have a 30 km/h (19 mph) limit. Right of way: 29.6 ft (9.00 m).',
      cite: [25, 30],
      config: dutch,
    },
  ],
}

export default data
