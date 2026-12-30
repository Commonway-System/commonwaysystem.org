import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import { concreteBarrier, grass, inner, lanes, outer, total, trees, VIEWS } from './fre-def-01'

// Freeway-scale Transit, FRE-FTR-04. Citation numbers are this page's own
// References.
//   Baseline and NACTO: Utah Transit Authority's commuter rail envelope [11]:
//     15 ft between track centers, 10 ft from each to the fence, 15 ft side
//     platforms with edges 5 ft 5 in from the track center. The manual's link
//     failed on 2026-12-30, so these rest on an earlier reading. NACTO has no
//     design for rail like this.
//   Complete Streets column: the I-90 floating bridge with East Link [12], a
//     Sound Transit and WSDOT design sheet, not Coalition policy. The barrier
//     beside the maintenance lane (2 ft) has no dimension on the sheet.
//   Commonway System: the Utah envelope [11] plus 10 ft of planting each side,
//     an underpass, and a level platform. The median choice sets aside
//     California's 62 ft [13] between freeway lanes, with the freeway on
//     Default Freeway's built-up figures. The path is 25 ft or more from the
//     nearest track center (the publication's rail-with-trail rule).
//   Dutch: the high-speed line beside the A16 near Breda, 1997 [14], measured
//     from a 1:500 drawing: 4.4 m between tracks, 15.2 m between wire posts.
// Typical, not sourced: shelter, bench, tree and post spacing; crossing widths.

const fence = [{ type: 'fence' as const }]
const track = (side: 'l' | 'r'): Segment => ({ id: `tr-${side}`, type: 'transit-lane', variant: 'rail', surface: 'gravel', width: 15, direction: side === 'l' ? 'inbound' : 'outbound', vehicle: 'train', label: 'Track', shortLabel: 'Track' })
/** From the fence to the track's share of the corridor: 10 ft from track center to fence. */
const margin = (side: 'l' | 'r'): Segment => ({ id: `fn-${side}`, type: 'divider', surface: 'gravel', width: 2.5, items: [{ type: 'fence', offset: side === 'l' ? 0.2 : 2.3 }], label: 'Fence', shortLabel: 'Fence' })
const platform = (side: 'l' | 'r'): Segment => ({ id: `pf-${side}`, type: 'platform', width: 0, label: 'Platform', items: [{ type: 'transit-shelter', spacing: 60, start: 160 }, { type: 'bench', spacing: 60, start: 190 }] })

/** Where the station is, and what its strips become there. */
const station = (widths: Record<string, number>) => [{ id: 'st', type: 'platform' as const, from: 140, to: 400, taper: 15, widths: { 'pf-l': 15, 'pf-r': 15, 'tr-l': 12.9, 'tr-r': 12.9, ...widths }, label: 'Station' }]
const sections = [{ id: 'open', label: 'Between stations', at: 60 }, { id: 'st', label: 'At the station', at: 170 }]
const rail = (c: Partial<StreetConfig> & { segments: Segment[] }): StreetConfig => ({ kind: 'street', curbless: true, length: 300, frontage: { left: 'field', right: 'field' }, sections, ...c })

const corridor = [platform('l'), track('l'), track('r'), platform('r')]
const baseline = rail({
  segments: [margin('l'), ...corridor, margin('r')],
  overrides: station({ 'fn-l': 0, 'fn-r': 0 }),
})

const CROSSING = {
  underpass: { id: 'x', type: 'cross-street', at: 110, length: 16, crossStreet: { grade: 'under', carries: 'path' }, label: 'Walk and bike underpass' },
  bridge: { id: 'x', type: 'cross-street', at: 110, length: 12, crossStreet: { grade: 'over', carries: 'path' }, label: 'Walk and bike bridge' },
  level: { id: 'x', type: 'cross-street', at: 90, length: 30, crossStreet: { grade: 'level' }, label: 'Existing street crossing with gates' },
} satisfies Record<string, StreetFeature>
type Crossing = keyof typeof CROSSING

function own(crossing: Crossing, path: boolean): StreetConfig {
  const planting = (side: 'l' | 'r', width: number): Segment => ({ id: `pl-${side}`, type: 'verge', width, items: trees, label: 'Planting', shortLabel: 'Trees' })
  return rail({
    frontage: { left: 'buildings', right: 'buildings' },
    segments: [
      planting('l', 10),
      margin('l'),
      ...corridor,
      margin('r'),
      planting('r', path ? 15 : 10),
      ...(path ? [{ id: 'pt', type: 'path' as const, width: 10, label: 'Walk and bike path', shortLabel: 'Path' }] : []),
    ],
    // With a path, 5 ft of planting stays beyond the platform: 25 ft from the track.
    overrides: station({ 'fn-l': 0, 'fn-r': 0, 'pl-l': 0, 'pl-r': path ? 5 : 0 }),
    features: [CROSSING[crossing]],
  })
}

function median(): StreetConfig {
  const freewaySide = (s: 'l' | 'r'): Segment[] => {
    const strips: Segment[] = [
      { id: `wl-${s}`, type: 'divider', width: 2, surface: 'concrete', items: [{ type: 'sound-wall' }], label: 'Sound wall', shortLabel: 'Wall' },
      grass(`gr-${s}`, 18),
      outer(s, 12),
    ]
    return s === 'l' ? [...strips, ...lanes(s, 2)] : [...lanes(s, 2), ...strips.reverse()]
  }
  const edge = (s: 'l' | 'r'): Segment => ({ id: `ed-${s}`, type: 'divider', surface: 'gravel', width: 4, label: 'Track edge', shortLabel: 'Edge' })
  return rail({
    frontage: { left: 'buildings', right: 'buildings' },
    undrawn: [10, 10],
    segments: [
      ...freewaySide('l'),
      inner('l', 10),
      concreteBarrier('bl'),
      edge('l'),
      ...corridor,
      edge('r'),
      concreteBarrier('br'),
      inner('r', 10),
      ...freewaySide('r'),
    ],
    overrides: station({ 'ed-l': 0, 'ed-r': 0 }),
    features: [CROSSING.underpass],
  })
}

const STATION = 'At the station, 15 ft side platforms, level with the train floor, with shelters and benches, sit beside the tracks.'
const CROSSTEXT: Record<Crossing, string> = {
  underpass: 'An underpass at the platform end serves riders and anyone just crossing the tracks.',
  bridge: 'A walking and biking bridge crosses at the platform end. It is fine where an underpass will not work.',
  level: 'An existing street crosses the tracks at street level, with gates, which are not drawn. Commuter rail may keep one it has, never add one, and heavy rail has none.',
}
const ownText = (crossing: Crossing, path: boolean) => {
  const extra = path ? ' Past one fence, 15 ft of planting and a 10 ft walking and biking path, at least 25 ft from the nearest track center.' : ''
  return `Commuter rail in its own corridor, the preferred place. From one side to the other: 10 ft of planting, a fence, two tracks 15 ft apart, a fence 10 ft from the nearest track center, and planting.${extra} ${STATION} ${CROSSTEXT[crossing]} Right of way between stations: ${total(own(crossing, path))} ft. At the station the platforms take the planting.`
}
const medianText = (crossing: Crossing, path: boolean) => {
  const level = crossing === 'level' ? ' A freeway median has no street-level crossing, so the underpass stays.' : crossing === 'bridge' ? ' The underpass is drawn.' : ''
  return `Rail in a freeway median, discouraged: riders get noise, dirty air and long walks. From each side: a sound wall, 18 ft of grass, a 12 ft shoulder, two 12 ft lanes and a 10 ft shoulder, then a concrete barrier, and 35 ft of track space in a 62 ft median. At the station the median widens to 79.8 ft for two platforms, which need enclosed waiting rooms and short covered walks from both sides. An underpass reaches them.${level}${path ? ' No path is drawn in a freeway median.' : ''} Right of way between stations: ${total(median())} ft.`
}

const seattle = rail({
  frontage: { left: 'field', right: 'field' },
  sections: [{ id: 'm', label: 'On the bridge', at: 60 }],
  segments: [
    { id: 'pt', type: 'path', width: 10, label: 'Shared-use path', shortLabel: 'Path' },
    { id: 'b1', type: 'divider', surface: 'concrete', width: 2, items: [{ type: 'median-barrier' }], label: 'Barrier', shortLabel: 'Barrier' },
    ...lanes('l', 3, 11),
    { id: 'hov-l', type: 'travel-lane', width: 11, direction: 'inbound', vehicle: 'bus', label: 'Carpool and bus lane', shortLabel: 'Carpool' },
    { ...outer('l', 7), id: 'sh-w', label: 'Shoulder' },
    { id: 'b2', type: 'divider', surface: 'concrete', width: 2, items: [{ type: 'median-barrier' }], label: 'Barrier', shortLabel: 'Barrier' },
    { id: 'mn', type: 'divider', surface: 'asphalt', width: 10.5, label: 'Maintenance access', shortLabel: 'Access' },
    { ...track('l'), width: 14 },
    { ...track('r'), width: 14 },
    { id: 'b3', type: 'divider', surface: 'concrete', width: 4, items: [{ type: 'median-barrier' }], label: 'Barrier and offset', shortLabel: 'Barrier' },
    { id: 'hov-r', type: 'travel-lane', width: 11, direction: 'outbound', vehicle: 'bus', label: 'Carpool and bus lane', shortLabel: 'Carpool' },
    ...lanes('r', 3, 11),
    { ...outer('r', 8), label: 'Shoulder' },
  ],
})

const post = (offset: number) => [{ type: 'utility-pole' as const, offset, spacing: 60, start: 30 }]
const dutch = rail({
  sections: [{ id: 'm', label: 'Open line', at: 60 }],
  segments: [
    { id: 'v-l', type: 'verge', width: 10.5, items: post(0.6), label: 'Wire posts and verge', shortLabel: 'Verge' },
    { ...track('l'), width: 14.5 },
    { ...track('r'), width: 14.5 },
    { id: 'v-r', type: 'verge', width: 10.5, items: post(9.9), label: 'Wire posts and verge', shortLabel: 'Verge' },
  ],
})

const data: ViewerData = {
  id: 'FRE-FTR-04',
  views: VIEWS,
  facets: [
    {
      id: 'where',
      label: 'Where it runs',
      options: [
        { id: 'own', label: 'Own corridor', advice: 'preferred' },
        { id: 'median', label: 'Freeway median', advice: 'discouraged', note: 'Stations in the middle of a freeway are loud, dirtier and far to walk to. Where a line has no other route, the station needs enclosed waiting areas, sound walls and covered walks.' },
      ],
      why: { href: '#stations-in-the-middle-of-a-freeway', label: 'Median stations' },
    },
    {
      id: 'crossing',
      label: 'Crossing the tracks',
      options: [
        { id: 'underpass', label: 'Underpass', advice: 'preferred' },
        { id: 'bridge', label: 'Bridge' },
        { id: 'level', label: 'Existing street crossing' },
      ],
      why: { href: '#crossing-the-tracks', label: 'Crossing the tracks' },
    },
    {
      id: 'path',
      label: 'Path beside the tracks',
      options: [{ id: 'none', label: 'None' }, { id: 'yes', label: 'Yes' }],
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `Commuter rail on one agency's figures, Utah Transit Authority's. From one side to the other: a fence, two tracks 15 ft apart and a fence, each fence 10 ft from the nearest track center. At the station, a 15 ft side platform lies outside each track, its edge 5 ft 5 in from the track center. No crossing is drawn. Between stations: ${total(baseline)} ft fence to fence.`,
      cite: [11],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO gives no design for rail in its own corridor, so this drawing repeats the baseline: a fence, two tracks 15 ft apart and a fence, with 15 ft side platforms at the station. No sidewalk, planting or crossing is drawn. The fence figures are Utah Transit Authority's, one agency's criteria. Between stations: ${total(baseline)} ft fence to fence.`,
      config: baseline,
    },
    {
      id: 'complete-streets',
      description: `No Complete Streets design was found. This is a state and transit agency example, not Coalition policy: light rail on Seattle's I-90 floating bridge, from a 2011 design sheet. From north to south: a 10 ft walking and biking path, a barrier, four 11 ft lanes, one for carpools and buses, a shoulder of 6 to 8 ft, a barrier, 10 to 11 ft of maintenance access, 28 ft for two tracks, a barrier, four more 11 ft lanes and an 8 ft shoulder. Width drawn: ${total(seattle)} ft.`,
      cite: [12],
      config: seattle,
    },
    ...(['underpass', 'bridge', 'level'] as const).flatMap(crossing => (['none', 'yes'] as const).flatMap(path => [
      { id: 'commonway' as const, when: { where: 'own', crossing, path }, description: ownText(crossing, path === 'yes'), cite: [11], config: own(crossing, path === 'yes') },
      { id: 'commonway' as const, when: { where: 'median', crossing, path }, description: medianText(crossing, path === 'yes'), cite: [13], config: median() },
    ])),
    {
      id: 'dutch',
      description: `No Dutch drawing of rail in a freeway median was found. This is the closest: the high-speed line beside the A16 motorway near Breda, measured from a 1997 draft decision, so figures are good to about 1 ft. From one side to the other: wire posts and verge, two tracks 14.5 ft (4.4 m) apart and posts, 50 ft (15.2 m) post to post. The motorway, not drawn, is about 153 ft (46.5 m) from the nearest track center. No station is shown.`,
      cite: [14],
      config: dutch,
    },
  ],
}

export default data
