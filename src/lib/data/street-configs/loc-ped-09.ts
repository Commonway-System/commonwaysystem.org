import type { ConfigEntry, Segment, SegmentItem, StreetConfig, StreetFeature, StripUser, ViewerData } from '$lib/viewer/types'
import mainStreet from './loc-mst-05'

// Pedestrian Street, LOC-PED-09.
// Citation numbers are this page's own References. Widths by rung.
//   baseline: Main Street's baseline (New Jersey and Pennsylvania's guidebook)
//     [20], an ordinary street with cars. A substitute: no federal or state
//     standard for a car-free street was found.
//   nacto: the Commercial Shared Street's 30 ft [1] with cars removed. A
//     substitute. Not rechecked on nacto.org.
//   complete-streets: stitched from two city guides, since no whole section was
//     found: Seattle's curbless bands, 6 ft walking and 12 ft landscape (the low
//     end of 12 to 24) [21], around San Francisco's 14 ft clear path [22].
//   commonway: 20 ft clear way (locked), 8 ft walking paths (Main Street's
//     minimum), 10 ft bands including a 1 ft detectable edge (worked out). The
//     2 ft doorway zone, trees, seats and post places are typical.
//   dutch: Utrecht's display rules [23]: 4.00 m clear path, 0.50 m display zone
//     on each side. The narrowest street the rules allow.

const CITE = { nactoShared: 1, sanDiego: 12, njpa: 20, seattle: 21, sanFrancisco: 22, utrecht: 23 } as const

const round = (n: number) => Math.round(n * 10) / 10
const rightOfWay = (c: StreetConfig) => `Right of way: ${round(c.segments.reduce((t, s) => t + s.width, 0))} ft.`
const buildings = { left: 'buildings', right: 'buildings' } as const

const posts = (across: string[]): StreetFeature[] => [70, 300].map(at => ({ id: `po-${at}`, type: 'modal-filter', at, across, gap: 5, label: 'Posts' }))

const WALKERS: StripUser[] = ['walker', 'adult-child', 'walker-dress', 'stroller', 'wheelchair', 'dog-walker', 'walker', 'cane']
const clearWay = (width: number, mix: StripUser[], label = 'Clear way'): Segment => ({ id: 'way', type: 'shared-zone', variant: 'walking', width, label, mix })

type Time = 'busy' | 'morning'

function commonway(time: Time): ConfigEntry {
  const morning = time === 'morning'
  const door = (s: 'l' | 'r'): Segment => ({ id: `fz-${s}`, type: 'frontage-zone', width: 2, label: 'Doorway zone', shortLabel: 'Door' })
  const walk = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 8, label: 'Walking path', shortLabel: 'Walk' })
  const edge = (s: 'l' | 'r'): Segment => ({ id: `de-${s}`, type: 'curb', width: 1, variant: 'detectable-edge', label: 'Detectable edge', shortLabel: 'Edge' })
  const trees: SegmentItem = { type: 'tree', spacing: 30, start: 25 }
  // Bike hours are posted at each entrance.
  const signs: SegmentItem[] = [78, 292].map(start => ({ type: 'sign', start }))
  const seats: Segment = { id: 'fs-l', type: 'sidewalk', width: 9, surface: 'pavers', label: 'Trees and seats', shortLabel: 'Seats', items: [trees, { type: 'bench', spacing: 60, start: 100 }, ...signs] }
  const tables: Segment = { id: 'fs-r', type: 'frontage-zone', variant: 'dining', width: 9, label: 'Trees and café tables', shortLabel: 'Cafés', items: [trees] }
  const mix: StripUser[] = morning
    ? ['truck', 'walker', 'cyclist', 'walker', 'walker-dress', 'walker', 'adult-child', 'walker', 'dog-walker', 'walker', 'stroller', 'walker', 'walker-dress', 'walker', 'cane', 'walker', 'adult-child', 'walker']
    : WALKERS
  const config: StreetConfig = {
    kind: 'street',
    length: 320,
    curbless: true,
    frontage: buildings,
    segments: [door('l'), walk('l'), seats, edge('l'), clearWay(20, mix), edge('r'), tables, walk('r'), door('r')],
    features: posts(['sw-l', 'fs-l', 'de-l', 'way', 'de-r', 'fs-r', 'sw-r']),
    sections: [{ id: 'midblock', label: 'Midblock', at: 130 }],
  }
  return {
    id: 'commonway',
    description: [
      morning ? 'A car-free street early in the morning.' : 'A car-free street at a busy hour.',
      'From one side to the other: a 2 ft doorway zone, an 8 ft walking path, a 9 ft band with trees and benches, a 1 ft detectable edge, a 20 ft clear way for walking, deliveries and fire trucks, a matching edge, a 9 ft band with trees and café tables, an 8 ft walking path and a 2 ft doorway zone.',
      morning ? 'A delivery truck passes at walking pace and one person rides slowly.' : 'No vehicles are let in, and people walk their bikes.',
      'Removable posts close both ends, and bike hours are posted there. There are no curbs, lanes or speed limit sign.',
      rightOfWay(config),
    ].join(' '),
    cite: [CITE.sanDiego],
    config,
    when: { time },
  }
}

const baseline = mainStreet.configs.find(c => c.id === 'baseline')!.config as StreetConfig

const nacto: StreetConfig = {
  kind: 'street',
  length: 320,
  curbless: true,
  frontage: buildings,
  segments: [clearWay(30, WALKERS, 'One flush surface')],
  features: posts(['way']),
}

const cityWalk = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 6, label: 'Walking path', shortLabel: 'Walk' })
const cityBand = (s: 'l' | 'r'): Segment => ({ id: `fs-${s}`, type: 'sidewalk', width: 12, surface: 'pavers', label: 'Trees, seats and dining', shortLabel: 'Seats', items: [{ type: 'tree', spacing: 30, start: 25 }, { type: 'bench', spacing: 60, start: s === 'l' ? 100 : 130 }] })
const city: StreetConfig = {
  kind: 'street',
  length: 320,
  curbless: true,
  frontage: buildings,
  segments: [cityWalk('l'), cityBand('l'), clearWay(14, WALKERS, 'Clear path'), cityBand('r'), cityWalk('r')],
  features: posts(['sw-l', 'fs-l', 'way', 'fs-r', 'sw-r']),
}

const displays = (s: 'l' | 'r'): Segment => ({ id: `fz-${s}`, type: 'frontage-zone', width: 1.64, label: 'Shop displays', shortLabel: 'Displays' })
const dutch: StreetConfig = {
  kind: 'street',
  curbless: true,
  frontage: buildings,
  segments: [displays('l'), clearWay(13.12, ['walker', 'adult-child', 'walker-dress', 'wheelchair', 'walker'], 'Clear path'), displays('r')],
}

const data: ViewerData = {
  id: 'LOC-PED-09',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'time',
      label: 'Time of day',
      default: 'busy',
      options: [
        { id: 'busy', label: 'Busy hours' },
        { id: 'morning', label: 'Early morning' },
      ],
      why: { href: '#deliveries-and-access', label: 'More on deliveries' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `An ordinary main street, open to cars. No federal or state standard for a car-free street was found, so this is the street a town would start from: New Jersey and Pennsylvania's main street guidance, drawn within its ranges. From one side to the other: 2 ft beside the buildings, a 6 ft sidewalk, a 4 ft strip for trees and lights, an 8 ft parking lane, two 11 ft lanes, then the same in reverse. The guidebook calls 25 mph best. A marked crossing is drawn, and there are no slowing features. ${rightOfWay(baseline)}`,
      cite: [CITE.njpa],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `No NACTO pedestrian street with widths was found. This is the closest: the 30 ft of its Commercial Shared Street with the cars taken out, one flush surface from building to building. NACTO gives no clear width or seating band for a car-free street. A removable barrier belongs at each end, drawn as posts. No speed limit applies. NACTO warns that many American pedestrian malls built from the 1960s to the 1980s failed. ${rightOfWay(nacto)}`,
      cite: [CITE.nactoShared],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `City guides, not Complete Streets coalition policy. No whole city cross-section was found, so this joins two: Seattle's curbless street bands around San Francisco's clear path. From one side to the other: a 6 ft walking path, a 12 ft band for trees, seats and dining (Seattle allows 12 to 24 ft), a 14 ft clear path for fire trucks and deliveries, which San Francisco says may bend, a 12 ft band and a 6 ft walking path. Posts close each end. One flush surface, with no lanes or speed limit. ${rightOfWay(city)}`,
      cite: [CITE.seattle, CITE.sanFrancisco],
      config: city,
    },
    commonway('busy'),
    commonway('morning'),
    {
      id: 'dutch',
      description: `No Dutch drawing of a pedestrian street with widths was found. This is the closest: Utrecht's rules for shop displays in its city center pedestrian area, which give the narrowest street they allow. From one side to the other: a 1.6 ft (0.50 m) zone for displays against the shopfronts, a 13.1 ft (4.00 m) clear path for people walking and emergency vehicles, and a 1.6 ft (0.50 m) display zone. No width for trees, seats or café tables is given, so none are drawn. No speed limit is given. ${rightOfWay(dutch)}`,
      cite: [CITE.utrecht],
      config: dutch,
    },
  ],
}

export default data
