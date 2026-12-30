import type { ConfigEntry, Segment, ShapeOverride, StreetConfig, ViewerData } from '$lib/viewer/types'

// Scenic Highway / Byway, ART-SCB-03. Curbless.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline (stitched): 11 ft lanes and 3 ft shoulders, National Park Service
//     park road table, 1,000 to 4,000 a day [12]; 9 ft ditch from Clackamas
//     County's collector [14]; 66 ft in all, Minnesota's minimum [13]. Worked
//     out: 10 ft of trees each side.
//   NACTO: the baseline unchanged (its guides are for city streets).
//   Complete Streets (a county guide): Boulder County's Minor Arterial [15]:
//     10 / 5 / 11 / 11 / 5 / 8 buffer (the guide allows 0 to 8) / 8 path / 10.
//   Commonway System: 11 ft lanes at 45, 12 at 55 (docs/decisions.md); 7 ft
//     shoulders, FHWA Table 3-1's minor arterial figure, which is for 55 mph [5];
//     10 ft verge: Washington's 17 ft clear zone at 45 mph less the shoulder [6];
//     100 ft in all, North Carolina's typical range [17]. At 55: 8 ft shoulders,
//     16.5 ft to the path (locked distance table).
//   Dutch: the Waaldijk [16].
// Typical, not sourced: the 22 ft of kept trees, all overlook dimensions (worked
// out from vehicle widths), dike slopes, tree and sign places.

const trees = [{ type: 'tree' as const, spacing: 30, start: 15 }]
const street = (segments: Segment[], extra: Partial<StreetConfig> = {}): StreetConfig => ({
  kind: 'street',
  curbless: true,
  frontage: { left: 'woods', right: 'woods' },
  segments,
  sections: [{ id: 'road', label: 'Along the road', at: 60 }],
  ...extra,
})
const total = (c: StreetConfig, skip: string[] = []) =>
  Math.round(c.segments.reduce((t, s) => t + (skip.includes(s.id) ? 0 : s.width), 0) * 10) / 10

const lane = (s: 'l' | 'r', width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: s === 'l' ? 'inbound' : 'outbound' })
const shoulder = (s: 'l' | 'r', width: number, extra: Partial<Segment> = {}): Segment => ({ id: `sh-${s}`, type: 'shoulder', width, mix: [], label: 'Paved shoulder', shortLabel: 'Shoulder', ...extra })
const wood = (s: 'l' | 'r', width: number): Segment => ({ id: `tr-${s}`, type: 'verge', width, items: trees, label: 'Kept trees', shortLabel: 'Trees' })
const ditch = (s: 'l' | 'r', width = 9, label = 'Ditch'): Segment => ({ id: `dt-${s}`, type: 'ditch', width, label })

const baseline = street([
  wood('l', 10), ditch('l'), shoulder('l', 3), lane('l', 11),
  lane('r', 11), shoulder('r', 3), ditch('r'), wood('r', 10),
])

const boulder = street([
  ditch('l', 10, 'Drainage'), shoulder('l', 5, { mix: ['cyclist'] }), lane('l', 11),
  lane('r', 11), shoulder('r', 5, { mix: ['cyclist'] }),
  { id: 'bf', type: 'verge', width: 8, label: 'Grass buffer', shortLabel: 'Buffer' },
  { id: 'pt', type: 'path', width: 8, mix: ['walker', 'walker-dress'], label: 'Shared use path', shortLabel: 'Path' },
  ditch('r', 10, 'Drainage'),
])

// The overlook pull-out: four strips of no width that an override opens.
const overlookStrips = (walk: Segment['width'] = 0): Segment[] => [
  { id: 'ov-is', type: 'verge', width: 0, label: 'Planted island', shortLabel: 'Island' },
  { id: 'ov-ln', type: 'travel-lane', width: 0, direction: 'outbound', marking: 'none', label: 'Pull-out lane', shortLabel: 'Pull-out' },
  { id: 'ov-pk', type: 'parking', width: 0, bays: [{ use: 'accessible', at: 140, length: 20 }, { use: 'parking', at: 182, length: 44 }], betweenBays: 'street' },
  { id: 'ov-wk', type: 'sidewalk', width: walk, label: 'Walk with low wall', shortLabel: 'Walk', people: ['wheelchair'] },
]
const overlook = (widths: Record<string, number>): ShapeOverride =>
  ({ id: 'ov', type: 'passing-place', from: 112, to: 208, taper: 12, widths, label: 'Overlook pull-out' })
const atOverlook = [{ id: 'road', label: 'Along the road', at: 60 }, { id: 'overlook', label: 'At the overlook', at: 182 }]

const rumble = { gap: 12, every: 60 }
const verge = (s: 'l' | 'r', width: number, big = false): Segment => ({ id: `vg-${s}`, type: 'verge', width, label: 'Grass verge and swale', shortLabel: 'Verge', items: big ? [{ type: 'tree', start: 20 }] : s === 'r' ? [{ type: 'sign', start: 85, label: 'Byway sign' }] : [] })

const byway = (pull: boolean): StreetConfig => {
  const segments: Segment[] = [
    wood('l', 22), verge('l', 10, true), shoulder('l', 7, { mix: ['cyclist'], rumble }), lane('l', 11),
    lane('r', 11), shoulder('r', 7, { mix: pull ? ['walker'] : ['sedan'], rumble, label: pull ? 'Paved shoulder' : 'Shoulder used for stopping' }),
    verge('r', 10), ...(pull ? overlookStrips() : []), wood('r', 22),
  ]
  return street(segments, pull
    ? { overrides: [overlook({ 'vg-r': 0, 'tr-r': 0, 'ov-is': 6, 'ov-ln': 12, 'ov-pk': 8, 'ov-wk': 6 })], sections: atOverlook }
    : {})
}
// At 55 mph the path takes the right side, so the pull-out sits on the left.
const fast = (pull: boolean): StreetConfig => {
  const left: Segment[] = pull
    ? [
        { id: 'ov-wk', type: 'sidewalk', width: 0, label: 'Walk with low wall', shortLabel: 'Walk', people: ['wheelchair'] },
        { id: 'ov-pk', type: 'parking', width: 0, bays: [{ use: 'accessible', at: 140, length: 20 }, { use: 'parking', at: 182, length: 44 }], betweenBays: 'street' },
        { id: 'ov-ln', type: 'travel-lane', width: 0, direction: 'inbound', marking: 'none', label: 'Pull-out lane', shortLabel: 'Pull-out' },
        { id: 'ov-is', type: 'verge', width: 0, label: 'Planted island', shortLabel: 'Island' },
      ]
    : []
  const segments: Segment[] = [
    wood('l', 10), ...left, verge('l', 16.5), shoulder('l', 8, { mix: pull ? [] : ['sedan'], rumble, label: pull ? 'Paved shoulder' : 'Shoulder used for stopping' }), lane('l', 12),
    lane('r', 12), shoulder('r', 8, { rumble }), verge('r', 16.5),
    { id: 'pt', type: 'path', width: 10, mix: ['cyclist', 'walker'], label: 'Shared use path', shortLabel: 'Path' },
    { id: 'clr', type: 'verge', width: 2, label: 'Clear space', shortLabel: 'Clear' },
    wood('r', 10),
  ]
  return street(segments, pull
    ? { overrides: [overlook({ 'tr-l': 0, 'vg-l': 0, 'ov-wk': 4.5, 'ov-pk': 8, 'ov-ln': 12, 'ov-is': 2 })], sections: atOverlook }
    : {})
}

const waal = street([
  { id: 'sl-l', type: 'verge', width: 8, label: 'Dike slope', shortLabel: 'Slope' },
  { id: 'vg-l', type: 'verge', width: 4.9, label: 'Clear verge', shortLabel: 'Verge' },
  { id: 'bd-l', type: 'divider', width: 1.3, surface: 'concrete', label: 'Concrete band', shortLabel: 'Band' },
  { id: 'sz', type: 'shared-zone', width: 13.8, surface: 'asphalt', mix: ['cyclist', 'sedan', 'walker'], label: 'Shared road', shortLabel: 'Road' },
  { id: 'bd-r', type: 'divider', width: 1.3, surface: 'pavers', label: 'Grass-concrete strip', shortLabel: 'Strip' },
  { id: 'vg-r', type: 'verge', width: 4.9, label: 'Clear verge', shortLabel: 'Verge' },
  { id: 'sl-r', type: 'verge', width: 8, label: 'Dike slope', shortLabel: 'Slope' },
], { frontage: { left: 'field', right: 'field' } })

const commonway = (speed: string, over: string, config: StreetConfig, description: string): ConfigEntry =>
  ({ id: 'commonway', when: { speed, overlook: over }, config, description: `${description} Right of way: ${total(config)} ft.`, cite: [5, 6, 17] })

const slow = 'A 45 mph scenic road with kept trees and paved shoulders. From left to right: 22 ft of trees and old walls, a 10 ft grass verge with one big old tree, a 7 ft paved shoulder, two 11 ft lanes, a 7 ft paved shoulder, a 10 ft verge and 22 ft of trees. A solid double yellow line marks the center. Rumble strips on the edge lines have 12 ft gaps for bikes; near homes, use the quieter wavy type.'
const quick = 'The 55 mph version, discouraged on a scenic road because it needs cleared sides. From left to right: 10 ft of trees, a 16.5 ft verge, an 8 ft paved shoulder, two 12 ft lanes, an 8 ft shoulder, a 16.5 ft verge, a 10 ft walking and biking path, 2 ft of clear space and 10 ft of trees. Rumble strips on the edge lines have 12 ft gaps.'

const data: ViewerData = {
  id: 'ART-SCB-03',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'speed',
      label: 'Speed',
      options: [
        { id: '45', label: '45 mph', advice: 'preferred' },
        { id: '55', label: '55 mph with a path', advice: 'discouraged', note: 'It needs cleared roadsides, and the trees are what is being kept.' },
      ],
    },
    {
      id: 'overlook',
      label: 'Overlook',
      options: [
        { id: 'pullout', label: 'Pull-out', advice: 'preferred' },
        { id: 'none', label: 'None', advice: 'discouraged', note: 'Drivers stop on the shoulder and block people walking and biking.' },
      ],
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `No state standard for a whole scenic road was used, so this combines park, county and state figures. From left to right: 10 ft of trees, a 9 ft ditch, a 3 ft paved shoulder, two 11 ft lanes, a 3 ft shoulder, a 9 ft ditch and 10 ft of trees. Lane and shoulder widths are the National Park Service's for 1,000 to 4,000 vehicles a day. The total matches Minnesota's minimum road width. The 3 ft shoulders are too narrow to walk or bike on comfortably, and get no rumble strips. No crossing or overlook. Right of way: ${total(baseline)} ft.`,
      cite: [12, 13, 14],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO's guides are for city streets and give no design for this road, so this repeats the baseline. From left to right: 10 ft of trees, a 9 ft ditch, a 3 ft paved shoulder, two 11 ft lanes, a 3 ft shoulder, a 9 ft ditch and 10 ft of trees. It has no walking or biking path, crossing or overlook. Right of way: ${total(baseline)} ft.`,
      config: baseline,
    },
    {
      id: 'complete-streets',
      description: `The closest match found is a county standard for a rural arterial, not a scenic road and not Complete Streets coalition policy: Boulder County, Colorado's Minor Arterial. From left to right: 10 ft for drainage, a 5 ft paved shoulder, two 11 ft lanes, a 5 ft shoulder, an 8 ft grass buffer (the county allows 0 to 8), an 8 ft shared use path and 10 ft for drainage. No speed, crossing or overlook is drawn. The county shows 90 ft of right of way with a median and left turn lane. The strips drawn add to ${total(boulder)} ft.`,
      cite: [15],
      config: boulder,
    },
    commonway('45', 'pullout', byway(true), `${slow} On the right, a pull-out clear of the shoulder: a 6 ft planted island, a 12 ft one-way lane, 8 ft of parking with an accessible space, and a 6 ft walk with a low wall.`),
    commonway('45', 'none', byway(false), `${slow} With no overlook, drivers stop on the shoulder, where people walk and bike.`),
    commonway('55', 'pullout', fast(true), `${quick} A pull-out on the left replaces the trees and verge: a 4.5 ft walk with a low wall, 8 ft of parking with an accessible space, a 12 ft lane and a 2 ft island.`),
    commonway('55', 'none', fast(false), `${quick} With no overlook, drivers stop on the shoulder.`),
    {
      id: 'dutch',
      description: `The Netherlands has no byway class. The closest match is the Waaldijk, a road on a river dike laid out as one scenic route, at 37 mph (60 km/h) outside villages. From the river: a grass dike slope, a 4.9 ft (1.50 m) clear verge, a 1.3 ft (0.40 m) concrete band, 13.8 ft (4.20 m) of asphalt shared by cars, bikes and walkers, a 1.3 ft grass-concrete strip, a 4.9 ft verge and the slope. No center line, crossing or overlook is drawn. Verges may be narrower in places. Slope widths are typical. Without the slopes: ${total(waal, ['sl-l', 'sl-r'])} ft.`,
      cite: [16],
      config: waal,
    },
  ],
}

export default data
