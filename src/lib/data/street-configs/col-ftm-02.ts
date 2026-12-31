import type { ConfigEntry, Segment, ShapeOverride, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Rural Collector / Farm-to-Market Road, COL-FTM-02. Curbless.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: 11 ft lanes and 4 ft shoulders from Iowa's AASHTO-based table [17];
//     9 ft ditch, Clackamas County [18]; 66 ft in all, Minnesota's four-rod
//     minimum [19]. Worked out: the 9 ft field edge. Typical: gravel surface.
//   NACTO: the baseline unchanged (its guides are for city streets).
//   Complete Streets (a county guide): Boulder County's Collector drawing [20]:
//     10 drainage, 4 shoulder, 11, 11, 4 shoulder, 6 walkway, 10 drainage.
//   Commonway System (docs/decisions.md): 11 ft lanes; paved shoulders 5 ft up to
//     1,100 vehicles a day and 6.5 ft above (FHWA Table 3-1 [3]). Ditch 9 and
//     gravel shoulder 5.5 inside Clackamas's ranges [18]. Path version: path gap
//     of 8 ft at least (13 drawn) and no rumble strips except there, 6 in wide,
//     12 ft gaps [3]. Edge lane road: 6 ft edges, 16 ft middle [3].
//   Dutch: Medemblik's standard section for a 60 km/h road with a path [22];
//     the bike lane choice is Alphen aan den Rijn's Ziendeweg [23].
// Typical, not sourced: ditch width on the Dutch road, field driveway, mailbox,
// utility pole and tree places, boundary strip, path clearance.

const FIELD_AT = 60
const sections = [
  { id: 'midblock', label: 'Midblock', at: 100 },
  { id: 'field', label: 'At a field driveway', at: FIELD_AT },
]
const fieldDriveway: ShapeOverride = { id: 'fd-o', type: 'passing-place', from: 52, to: 68, taper: 4, widths: { 'dt-l': 0, 'fd': 9 }, label: 'Field driveway' }

const street = (segments: Segment[], extra: Partial<StreetConfig> = {}): StreetConfig => ({
  kind: 'street',
  curbless: true,
  frontage: { left: 'field', right: 'field' },
  segments,
  sections: [sections[0]],
  ...extra,
})
const total = (c: StreetConfig, skip: string[] = []) =>
  Math.round(c.segments.reduce((t, s) => t + (skip.includes(s.type) ? 0 : s.width), 0) * 10) / 10

const ditch = (s: 'l' | 'r', width = 9, label = 'Ditch'): Segment => ({ id: `dt-${s}`, type: 'ditch', width, label })
const gravel = (s: 'l' | 'r', width: number): Segment => ({ id: `gs-${s}`, type: 'verge', surface: 'gravel', width, label: 'Gravel shoulder', shortLabel: 'Gravel' })
const paved = (s: 'l' | 'r', width: number, mix: Segment['mix'] = []): Segment => ({ id: `sh-${s}`, type: 'shoulder', width, mix, label: 'Paved shoulder', shortLabel: 'Shoulder' })
const lane = (s: 'l' | 'r', width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: s === 'l' ? 'inbound' : 'outbound' })
const edge = (s: 'l' | 'r', width: number): Segment => ({ id: `bd-${s}`, type: 'verge', width, label: 'Field edge', shortLabel: 'Edge', items: s === 'l' ? [{ type: 'utility-pole', spacing: 120, start: 30 }] : [{ type: 'fence' }] })

const baseline = street([
  edge('l', 9), ditch('l'), gravel('l', 4), lane('l', 11),
  lane('r', 11), gravel('r', 4), ditch('r'), edge('r', 9),
])

const boulder = street([
  ditch('l', 10, 'Drainage'),
  paved('l', 4, ['cyclist']),
  lane('l', 11),
  lane('r', 11),
  paved('r', 4, ['cyclist']),
  { id: 'wk', type: 'sidewalk', width: 6, surface: 'gravel', label: 'Walkway', people: ['walker-dress'] },
  ditch('r', 10, 'Drainage'),
])

// The Commonway road, by what people walking and biking get.
const withDriveway = (segments: Segment[]): StreetConfig => street(
  segments.flatMap(s => s.id === 'dt-l' ? [s, { id: 'fd', type: 'verge', surface: 'gravel', width: 0, label: 'Field driveway' } as Segment] : [s]),
  { overrides: [fieldDriveway], sections },
)
const mailbox = (s: Segment): Segment => ({ ...s, items: [{ type: 'sign', start: 95, label: 'Mailbox' }] })
const shoulders = withDriveway([
  edge('l', 1), ditch('l'), gravel('l', 5.5), paved('l', 6.5, ['cyclist']), lane('l', 11),
  lane('r', 11), paved('r', 6.5, ['walker']), mailbox(gravel('r', 5.5)), ditch('r'), edge('r', 1),
])
const rumbled = (s: Segment): Segment => ({ ...s, rumble: { gap: 12, every: 60 } })
const path = withDriveway([
  edge('l', 1), ditch('l'), gravel('l', 4), rumbled(paved('l', 5)), lane('l', 11),
  lane('r', 11), rumbled(paved('r', 5)),
  { id: 'sep', type: 'ditch', width: 13, label: 'Grass and ditch', shortLabel: 'Ditch' },
  { id: 'pt', type: 'path', width: 10, mix: ['cyclist', 'walker'], label: 'Two-way path', shortLabel: 'Path' },
  { id: 'clr', type: 'verge', width: 2, label: 'Clear space', shortLabel: 'Clear' },
  edge('r', 1),
])
const roadside = (s: 'l' | 'r', width: number): Segment => ({ id: `gs-${s}`, type: 'verge', width, label: 'Grass roadside', shortLabel: 'Grass' })
const edgeLane = (s: 'l' | 'r'): Segment => ({ id: `sh-${s}`, type: 'shoulder', width: 6, line: 'dashed', mix: s === 'l' ? ['cyclist'] : ['walker'], label: 'Edge lane' })
const edgeRoad = withDriveway([
  edge('l', 1), ditch('l'), roadside('l', 9), edgeLane('l'),
  { id: 'ln-l', type: 'travel-lane', width: 16, direction: 'both', marking: 'none', label: 'Shared middle lane', shortLabel: 'Middle' },
  edgeLane('r'), roadside('r', 9), ditch('r'), edge('r', 1),
])
/** Also the road before and after depaving in rft-cdr-10.ts. */
export const bare = withDriveway([
  edge('l', 1), ditch('l'), roadside('l', 13), lane('l', 10),
  lane('r', 10), roadside('r', 13), ditch('r'), edge('r', 1),
])

const trees = [{ type: 'tree' as const, spacing: 30, start: 15 }]
const dutchEnd = (id: string): Segment => ({ id, type: 'ditch', width: 9, label: 'Ditch' })
const dutchPath = street([
  dutchEnd('dt-l'),
  { id: 'bd-l', type: 'verge', width: 8.2, label: 'Grass verge', shortLabel: 'Verge' },
  { id: 'sh-l', type: 'shoulder', width: 1.6, line: 'dashed', label: 'Paved edge', shortLabel: 'Edge' },
  { id: 'ln-l', type: 'travel-lane', width: 14.8, direction: 'both', marking: 'none', label: 'Shared roadway', shortLabel: 'Roadway' },
  { id: 'sh-r', type: 'shoulder', width: 1.6, line: 'dashed', label: 'Paved edge', shortLabel: 'Edge' },
  { id: 'sep', type: 'verge', width: 8.2, label: 'Verge with trees', shortLabel: 'Trees', items: trees },
  { id: 'pt', type: 'path', width: 13.1, surface: 'red', marking: 'path-center-white', mix: ['cyclist', 'cyclist'], label: 'Two-way bike path', shortLabel: 'Bike path' },
  { id: 'bd-r', type: 'verge', width: 3.3, label: 'Grass verge', shortLabel: 'Verge' },
  dutchEnd('dt-r'),
])
const redLane = (s: 'l' | 'r'): Segment => ({ id: `sh-${s}`, type: 'bike-lane', width: 5.6, surface: 'red', line: 'dashed', direction: s === 'l' ? 'inbound' : 'outbound' })
const dutchLanes = street([
  dutchEnd('dt-l'),
  { id: 'bd-l', type: 'verge', width: 3.3, label: 'Grass verge', shortLabel: 'Verge' },
  redLane('l'),
  { id: 'ln-l', type: 'travel-lane', width: 7.2, direction: 'both', marking: 'none', label: 'Shared middle lane', shortLabel: 'Middle' },
  redLane('r'),
  { id: 'bd-r', type: 'verge', width: 3.3, label: 'Grass verge', shortLabel: 'Verge' },
  dutchEnd('dt-r'),
])

const commonway = (space: string, config: StreetConfig, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { space }, config, description: `${description} Right of way: ${total(config)} ft.`, cite })

const data: ViewerData = {
  id: 'COL-FTM-02',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'space',
      label: 'Walking and biking space',
      options: [
        { id: 'shoulders', label: 'Paved shoulders', advice: 'preferred' },
        { id: 'path', label: 'Separate path (45 mph)', advice: 'preferred' },
        { id: 'edge', label: 'Edge lane road', advice: 'discouraged', note: 'Experimental in the US and needs federal approval.' },
        { id: 'none', label: 'No shoulders', advice: 'highly-discouraged', note: 'Leaves nowhere to walk or ride but in the travel lane.' },
      ],
    },
    {
      id: 'layout',
      label: 'Dutch layout',
      options: [{ id: 'path', label: 'Separate path' }, { id: 'lanes', label: 'Bike lanes' }],
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A country road as state and county figures allow. From left to right: a 9 ft field edge with utility poles, a 9 ft ditch, a 4 ft gravel shoulder, two 11 ft lanes, then a 4 ft gravel shoulder, a 9 ft ditch and a fenced 9 ft field edge. The lane and shoulder widths are from Iowa's table, the ditch from Clackamas County, Oregon, and the total from Minnesota's minimum. The gravel surface and field edges are typical. No curbs, no walking or biking space, and no marked crossing. Right of way: ${total(baseline)} ft.`,
      cite: [17, 18, 19],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO's guides are for city streets and give no design for this road, so this repeats the baseline. From left to right: a 9 ft field edge, a 9 ft ditch, a 4 ft gravel shoulder, two 11 ft lanes, a 4 ft gravel shoulder, a 9 ft ditch and a 9 ft field edge. It has no paved space for walking or biking and no marked crossing. Right of way: ${total(baseline)} ft.`,
      config: baseline,
    },
    {
      id: 'complete-streets',
      description: `A county standard, not Complete Streets coalition policy: Boulder County, Colorado's collector. From left to right: 10 ft for drainage, a 4 ft paved shoulder, two 11 ft lanes, a 4 ft paved shoulder, a 6 ft walkway on one side and 10 ft for drainage. The drawing shows the walkway as unpaved. No speed or crossing is drawn. The county shows 70 ft of right of way where there is a left turn lane. The strips drawn add to ${total(boulder)} ft.`,
      cite: [20],
      config: boulder,
    },
    commonway('shoulders', shoulders, 'A 35 mph farm road with paved shoulders, drawn for more than 1,100 vehicles a day. From left to right: a 1 ft edge with utility poles, a 9 ft ditch, a 5.5 ft gravel shoulder, a 6.5 ft paved shoulder, two 11 ft lanes, a 6.5 ft paved shoulder, a 5.5 ft gravel shoulder, a 9 ft ditch and a fenced 1 ft edge. Up to 1,100 a day, paved shoulders are 5 ft. People bike and walk on the shoulders. No rumble strips and no marked crossing. A field driveway and a mailbox are shown.', [3, 18]),
    commonway('path', path, 'The 45 mph road, with a two-way path on one side. From left to right: a 1 ft edge, a 9 ft ditch, a 4 ft gravel shoulder, a 5 ft paved shoulder, two 11 ft lanes, a 5 ft paved shoulder, 13 ft of grass and ditch, a 10 ft path for walking and biking, 2 ft of clear space and a 1 ft edge. Rumble strips on the edge lines leave 4.5 ft of smooth shoulder, with a 12 ft gap after each 48 ft. The path needs a planned crossing at each end, not shown. A field driveway is shown.', [3]),
    commonway('edge', edgeRoad, 'An edge lane road, discouraged here because it is experimental in the US and needs federal approval. From left to right: a 1 ft edge, a 9 ft ditch, 9 ft of grass, a 6 ft edge lane, a 16 ft middle lane that traffic in both directions shares, a 6 ft edge lane, 9 ft of grass, a 9 ft ditch and a 1 ft edge. Dashed lines mark the edge lanes, and there is no center line. People walk and bike in the edge lanes; drivers move into them to pass each other. A field driveway is shown.', [3]),
    commonway('none', bare, 'A road with no shoulders, highly discouraged. From left to right: a 1 ft edge, a 9 ft ditch, 13 ft of grass, two 10 ft lanes, 13 ft of grass, a 9 ft ditch and a 1 ft edge. There is no paved space beside the lanes, so people walking and biking share them with cars, trucks and farm machines. A field driveway is shown.', []),
    {
      id: 'dutch',
      when: { layout: 'path' },
      description: `Medemblik's standard 60 km/h (37 mph) rural access road with a separate path. From ditch to ditch: an 8.2 ft (2.50 m) grass verge, a 1.6 ft (0.50 m) paved edge, a 14.8 ft (4.50 m) roadway shared both ways with no center line, another 1.6 ft edge, an 8.2 ft verge with trees, a 13.1 ft (4.00 m) two-way bike path and a 3.3 ft (1.00 m) verge. People walking use the roadway. Ditch widths are typical. No crossing is drawn. Between the ditches: ${total(dutchPath, ['ditch'])} ft.`,
      cite: [22],
      config: dutchPath,
    },
    {
      id: 'dutch',
      when: { layout: 'lanes' },
      description: `A preliminary design for the Ziendeweg in Alphen aan den Rijn, a narrow road between water. From left to right: a ditch, a 3.3 ft (1.00 m) grass verge, a 5.6 ft (1.70 m) red bike lane, a 7.2 ft (2.20 m) middle lane that cars in both directions share, a 5.6 ft red bike lane, a 3.3 ft verge and water. There is no center line. Ditch widths are typical, and the canal is drawn as a ditch. No speed or crossing is drawn. Between the water: ${total(dutchLanes, ['ditch'])} ft.`,
      cite: [23],
      config: dutchLanes,
    },
  ],
}

export default data
