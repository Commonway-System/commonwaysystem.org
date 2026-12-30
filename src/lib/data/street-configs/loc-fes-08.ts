import type { ConfigEntry, Segment, SegmentItem, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import mainStreet from './loc-mst-05'

// Festival Street, LOC-FES-08.
// Citation numbers are this page's own References. Widths by rung.
//   baseline: Main Street's baseline (New Jersey and Pennsylvania's guidebook)
//     [13]: an ordinary main street, open to cars. A closure is a permit, so
//     nothing about an event is drawn. A substitute: no state standard for a
//     festival street was found. The widths sit inside the guidebook's ranges.
//   nacto: the Commercial Shared Street, 30 ft [14], with a 22 ft shared way; the
//     4 ft edges are worked out. A substitute. Not rechecked on nacto.org.
//   complete-streets: Montgomery County (Maryland) county guide, curbless
//     street [3, PDF p. 29]: 7 / 10 / 6 / 20 / 6 / 10 / 7, 66 ft. All sourced.
//   commonway (docs/decisions.md): the same 66 ft. 20 ft roadway, fire lane
//     during events; 10 ft stalls take the 6 ft furniture strip and 4 ft of the
//     walking path, leaving 6 ft. The 1 ft detectable edge sits inside the 6 ft
//     furniture strip. Typical: stall size (10 by 10 ft), trees, post places,
//     the break in the stalls and where the crossing sits.
//   dutch: Noord-Beveland's rules for street fairs [15]: 1.00 m behind stalls
//     and 3.50 m between awnings, both sourced. The 3.00 m stalls are typical.

const CITE = { montgomery: 3, njpa: 13, nactoShared: 14, fair: 15 } as const

type Day = 'event' | 'ordinary'
type Edges = 'curbless' | 'curbs'

const round = (n: number) => Math.round(n * 10) / 10
const rightOfWay = (c: StreetConfig) => `Right of way: ${round(c.segments.reduce((t, s) => t + s.width, 0))} ft.`
const buildings = { left: 'buildings', right: 'buildings' } as const
const sections = [
  { id: 'midblock', label: 'Midblock', at: 100 },
  { id: 'crossing', label: 'At the crossing', at: 190 },
]

const cafe = (s: 'l' | 'r'): Segment => ({ id: `fz-${s}`, type: 'frontage-zone', width: 7, variant: 'dining', label: 'Café tables', shortLabel: 'Cafés' })
const walk = (s: 'l' | 'r', width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width, label: 'Walking path', shortLabel: 'Walk' })
const furniture = (s: 'l' | 'r', width: number): Segment => ({ id: `fs-${s}`, type: 'buffer', width, level: 'sidewalk', surface: 'pavers', label: 'Furniture and trees', shortLabel: 'Trees', items: [{ type: 'tree', spacing: 30, start: 25 }] })

// Two stalls between each pair of trees, with a break at the crossing.
const STALLS = [95, 105, 125, 135, 155, 165, 215, 225, 245, 255, 275, 285]
const stallStrip = (s: 'l' | 'r', width: number): Segment => ({
  id: `fs-${s}`,
  type: 'sidewalk',
  width,
 
  surface: 'pavers',
  label: 'Event stalls',
  shortLabel: 'Stalls',
  items: [{ type: 'tree', spacing: 30, start: 25 }, ...STALLS.map((start): SegmentItem => ({ type: 'market-stall', start, offset: width / 2 }))],
})

function commonway(day: Day, edges: Edges): ConfigEntry {
  const curbs = edges === 'curbs'
  const event = day === 'event'
  const edge = (s: 'l' | 'r'): Segment => curbs
    ? { id: `de-${s}`, type: 'curb', width: 1, label: 'Curb' }
    : { id: `de-${s}`, type: 'curb', width: 1, variant: 'detectable-edge', label: 'Detectable edge', shortLabel: 'Edge' }
  const lane = (s: 'l' | 'r'): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width: 10, direction: s === 'l' ? 'inbound' : 'outbound', marking: 'none', surface: curbs ? 'asphalt' : 'pavers' })
  const side = (s: 'l' | 'r'): Segment[] => event
    ? [cafe(s), walk(s, 6), stallStrip(s, 10)]
    : [cafe(s), walk(s, 10), furniture(s, 5), edge(s)]
  const way: Segment[] = event
    ? [{ id: 'way', type: 'shared-zone', variant: 'walking', width: 20, level: curbs ? 'road' : 'sidewalk', surface: curbs ? 'asphalt' : 'pavers', label: 'Fire lane, kept clear', shortLabel: 'Fire lane', mix: ['walker', 'adult-child', 'stroller', 'walker-dress', 'wheelchair', 'walker', 'dog-walker', 'adult-child'] }]
    : [lane('l'), lane('r')]

  const crossing: StreetFeature = { id: 'xw', type: 'crosswalk', at: 190, length: 10, across: event ? ['way'] : ['ln-l', 'ln-r'], detectableWarnings: true }
  const posts: StreetFeature[] = [70, 300].map(at => ({ id: `po-${at}`, type: 'modal-filter', at, across: ['sw-l', 'fs-l', 'way', 'fs-r', 'sw-r'], gap: 4, label: 'Posts' }))

  const config: StreetConfig = {
    kind: 'street',
    length: 320,
    curbless: !curbs,
    frontage: buildings,
    segments: [...side('l'), ...way, ...side('r').reverse()],
    features: event ? [crossing, ...posts] : [crossing],
    sections,
  }
  const kind = curbs ? 'A festival street with curbs, 20 mph when open.' : 'A curbless festival street, 15 mph when open.'
  const text = event
    ? [
        kind,
        'On an event day, from one side to the other: a 7 ft café zone, a 6 ft clear walking path, 10 ft stalls that take the 6 ft furniture strip and 4 ft of the path, a 20 ft fire lane kept clear, then the same in reverse.',
        curbs ? 'The stalls stand wholly on the raised sides.' : 'The stalls cover the detectable edge, so blind people follow the stall backs or the building line and nothing may stand in the path.',
        'Posts close both ends, removable across the fire lane and fixed beside it. A post stops a vehicle only if it is crash-rated. The stalls break at a marked crossing.',
      ]
    : [
        kind,
        `On an ordinary day, from one side to the other: a 7 ft café zone, a 10 ft walking path, a 5 ft strip for furniture and trees, a 1 ft ${curbs ? 'curb' : 'detectable edge'}, two 10 ft lanes with no center line, then the same in reverse.`,
        curbs ? 'People cross at a marked crossing with warning strips.' : 'It is not a shared street: people walk in their own space and cross at a marked crossing with warning strips.',
        'The posts are out; only their sockets remain.',
      ]
  return {
    id: 'commonway',
    description: [...text, rightOfWay(config)].join(' '),
    cite: [CITE.montgomery],
    config,
    when: { day, edges },
  }
}

// Main Street's baseline: an ordinary street that closes by permit.
const baseline = mainStreet.configs.find(c => c.id === 'baseline')!.config as StreetConfig

const nactoEdge = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 4, label: 'Edge' })
const nacto: StreetConfig = {
  kind: 'street',
  curbless: true,
  frontage: buildings,
  segments: [
    nactoEdge('l'),
    { id: 'way', type: 'shared-zone', width: 22, mix: ['adult-child', 'cyclist', 'sedan', 'walker', 'wheelchair'] },
    nactoEdge('r'),
  ],
}

const county: StreetConfig = {
  kind: 'street',
  curbless: true,
  frontage: buildings,
  segments: [
    cafe('l'), walk('l', 10), furniture('l', 6),
    { id: 'way', type: 'shared-zone', width: 20, label: 'Shared travel way', shortLabel: 'Shared', mix: ['cyclist', 'sedan', 'walker'] },
    furniture('r', 6), walk('r', 10), cafe('r'),
  ],
}

const behind = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 3.28, label: 'Clear strip', shortLabel: 'Clear' })
const fairStalls = (s: 'l' | 'r'): Segment => ({ id: `fs-${s}`, type: 'sidewalk', width: 9.84, surface: 'pavers', label: 'Stalls', items: [60, 70, 80, 90, 100, 130, 140, 150, 160, 170].map((start): SegmentItem => ({ type: 'market-stall', start })) })
const dutch: StreetConfig = {
  kind: 'street',
  curbless: true,
  frontage: buildings,
  segments: [
    behind('l'), fairStalls('l'),
    { id: 'way', type: 'shared-zone', variant: 'walking', width: 11.48, label: 'Lane between awnings', shortLabel: 'Lane', mix: ['walker', 'adult-child', 'walker-dress', 'stroller'] },
    fairStalls('r'), behind('r'),
  ],
}

const data: ViewerData = {
  id: 'LOC-FES-08',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'day',
      label: 'Day',
      default: 'event',
      options: [
        { id: 'event', label: 'Event' },
        { id: 'ordinary', label: 'Ordinary day' },
      ],
    },
    {
      id: 'edges',
      label: 'Edges',
      default: 'curbless',
      options: [
        { id: 'curbless', label: 'No curbs, 15 mph', advice: 'preferred' },
        { id: 'curbs', label: 'Curbs, 20 mph' },
      ],
      why: { href: '#with-or-without-curbs', label: 'More on curbs' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `An ordinary main street, which a town can close by permit. No state standard for a festival street was found, so this is New Jersey and Pennsylvania's main street guidance, drawn within its ranges and open to cars. From one side to the other: 2 ft beside the buildings, a 6 ft sidewalk, a 4 ft strip for trees and lights, an 8 ft parking lane, two 11 ft lanes, then the same in reverse. The guidebook calls 25 mph best. A marked crossing is drawn. A closure needs an approved temporary traffic plan that keeps walking routes accessible; it is not drawn. ${rightOfWay(baseline)}`,
      cite: [CITE.njpa],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO has no festival street drawing. This is the closest: its Commercial Shared Street, open to cars every day, not only closed on a schedule. From one side to the other: a 4 ft edge, a 22 ft shared way for people walking, biking and driving, and a 4 ft edge. The edge widths are worked out from the 30 ft total. NACTO puts shared spaces typically at 10 mph or less and asks for a removable barrier for closures. No event layout or stall size is given. ${rightOfWay(nacto)}`,
      cite: [CITE.nactoShared],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A county guide, not Complete Streets coalition policy: Montgomery County, Maryland's curbless street, which it says can serve as a festival street. Drawn open, with cars. From one side to the other: a 7 ft frontage zone with café tables, a 10 ft walking path, a 6 ft furniture and tree strip, a 20 ft shared travel way, then the same in reverse. The guide limits speeds to 15 mph or less and spaces crossings no more than 400 ft apart. Its optional parking lane is not drawn. ${rightOfWay(county)}`,
      cite: [CITE.montgomery],
      config: county,
    },
    ...(['event', 'ordinary'] as Day[]).flatMap(d => (['curbless', 'curbs'] as Edges[]).map(e => commonway(d, e))),
    {
      id: 'dutch',
      description: `No Dutch event street with widths was found. This is the closest: Noord-Beveland's fire rules for street fairs, drawn for an event day. They are minimums, not a comfortable street. From one side to the other: at least 3.3 ft (1.00 m) clear behind the stalls, a 9.8 ft (3.00 m) stall, at least 11.5 ft (3.50 m) between the awnings, kept clear for emergency crews, a stall, and a 3.3 ft (1.00 m) strip. The stall depth is a typical size, not part of the rules. No speed or ordinary day layout is given. ${rightOfWay(dutch)}`,
      cite: [CITE.fair],
      config: dutch,
    },
  ],
}

export default data
