import type { IntersectionConfig, LegsJunction, Move, Near } from '$lib/viewer/junction/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import artData from './art-def-01'
import colData from './col-def-01'

// Median U-Turn, INT-MUT-12. Citation numbers are the page's References.
// An existing wide divided Arterial (east-west, 45 mph, two lanes each way,
// 60 ft median) meets a Collector (30 mph). Legs are the Default Arterial's
// Suburban strips (art-def-01.ts) with the median set to 60 ft, and the
// Standard Collector's (col-def-01.ts). No NACTO, Complete Streets or Dutch
// rung: none of those sources gives a layout for this design. The page's
// guidance table says what they prefer.
//
// Sourced: U-turn openings 660 ft from the junction, 30 ft wide, one way;
// left bay 250 ft plus a 50 ft taper; median 60 ft needs no loon [1]. Commonway: 14 ft setback,
// tight corners, high-visibility bars, no turn on red (docs/decisions.md).
// TYPICAL (not sourced): the 60 ft median and 45 mph (Michigan's common
// layout), bay width 12 ft, baseline 30 ft corner radius and two-line
// crosswalks.
//
// The drawing is not to scale along the Arterial: the zigzags stand for the
// stretch left out.

type Side = 'main' | 'side' | 'people'
type Rung = 'baseline' | 'commonway'

/** Where the openings and bays are drawn, ft from the middle (the real distance is 660). */
const U = 250

const strips = (c: unknown) => (c as StreetConfig).segments
const art = (id: string, when?: Record<string, string>) =>
  strips(artData.configs.find(e => e.id === id && (!when || (e.when?.place === when.place && e.when?.lanes === when.lanes)))!.config)
const col = (id: string, when: Record<string, string>) =>
  strips(colData.configs.find(e => e.id === id && Object.entries(when).every(([k, v]) => e.when?.[k] === v))!.config)

/** A 60 ft median with a zero-width left bay each side of it. */
const wideMedian = (list: Segment[]): Segment[] => list
  .filter(s => s.id !== 'ba-r')
  .flatMap((s): Segment[] => s.id !== 'md'
    ? [{ ...s, vehicle: undefined }]
    : [
        { id: 'left-l', type: 'turn-lane', width: 0, direction: 'inbound' },
        { ...s, width: 60 },
        { id: 'left-r', type: 'turn-lane', width: 0, direction: 'outbound' },
      ])

const suburban = { place: 'suburban', lanes: 'two' }
/** The Arterial and the Collector, by version. Also used by rft-int-02.ts. */
export const mains: Record<Rung, Segment[]> = { baseline: wideMedian(art('baseline', suburban)), commonway: wideMedian(art('commonway', suburban)) }
export const sides: Record<Rung, Segment[]> = {
  baseline: col('baseline', { parking: 'none' }),
  commonway: col('commonway', { parking: 'none', bikeway: 'one-way', bikes: 'sidewalk' }),
}
export const names = { main: 'Arterial, 45 mph', side: 'Collector, 30 mph' }

/** A 12 ft left bay before the opening: on the east leg it serves eastbound drivers, on the west leg westbound. */
const bay = (id: 'left-l' | 'left-r'): Near[] => [
  { widths: { [id]: 12, md: 48 }, until: U + 12, taper: 4 },
  { widths: { [id]: 0, md: 60 }, until: 190, taper: 30 },
]
const uturn = { at: U, width: 30, control: 'signal' as const }
const away = { at: 140, distance: 660 }

// Trips. Eastbound lanes are at y 35.5 (inside) and 46.5 (outside), the
// eastbound bay at 24; westbound is the mirror image.
const turned = (points: Move['points']): Move['points'] => points.map(p => Array.isArray(p) ? (p.length === 3 ? [-p[0], -p[1], p[2]] : [-p[0], -p[1]]) : p)
function moves(show: Side, rung: Rung): Move[] {
  const sx = rung === 'baseline' ? 6 : 5
  if (show === 'main') {
    const east: Move['points'] = [[-110, 35.5], [190, 35.5, 30], [222, 24, 30], [262, 24, 26], [262, -35.5, 26], [232, -35.5, 30], [190, -46.5, 30], [sx, -46.5, 30], [sx, -135]]
    return [
      { id: 't1', n: 1, label: 'From the west, going north', points: east },
      { id: 't2', n: 2, label: 'From the east, going south', points: turned(east) },
    ]
  }
  if (show === 'side') {
    const north: Move['points'] = [[sx, 135], [sx, 46.5, 30], [80, 46.5, 30], [125, 35.5, 30], [190, 35.5, 30], [222, 24, 30], [262, 24, 26], [262, -35.5, 26], [-105, -35.5]]
    return [
      { id: 't3', n: 3, label: 'From the south, going west', points: north },
      { id: 't4', n: 4, label: 'From the north, going east', points: turned(north) },
    ]
  }
  // The crosswalk and bike crossing positions come from the drawing's own setbacks.
  if (rung === 'baseline')
    return [{ id: 'walk', n: 5, label: 'Walking across', points: [[24, -120], [24, -75], [24, -25], [24, 25], [24, 120]] }]
  return [
    { id: 'walk', n: 5, label: 'Walking across', points: [[38, -120], [38, -80], [38, -25], [38, 25], [38, 120]] },
    { id: 'bike', n: 6, label: 'Biking left, in two steps', points: [[27.5, 115], [27.5, -69.5, 14], [-60, -69.5, 20], [-90, -63.5, 20], [-160, -63.5]] },
  ]
}

function junction(rung: Rung, show: Side): IntersectionConfig {
  const leg = (id: 'left-l' | 'left-r') => ({ near: bay(id), uturn, break: away })
  const config: LegsJunction = {
    kind: 'intersection',
    form: 'legs',
    main: mains[rung],
    side: sides[rung],
    names,
    control: 'signal',
    radius: rung === 'baseline' ? 30 : 15,
    ...(rung === 'baseline' ? { crosswalk: { marking: 'lines' as const }, bikeCrossing: 'none' as const } : { protected: { setback: 14 } }),
    legs: { E: leg('left-r'), W: leg('left-l') },
    moves: moves(show, rung),
    notes: [{ id: 'noleft', at: [-8, 22], text: 'No left turns here' }],
    view: [300, 165],
    phoneView: [285, 260],
  }
  return config
}

/** The cross-section: the east leg at its crosswalk. */
function section(list: Segment[], marking: 'bars' | 'lines'): StreetConfig {
  const segments = list.filter(s => s.width > 0)
  return {
    kind: 'street',
    frontage: { left: 'lawn', right: 'lawn' },
    segments,
    length: 120,
    sections: [{ id: 'crossing', label: 'East leg at the crosswalk', at: 60 }],
    features: [{ id: 'xw', type: 'crosswalk', at: 60, length: 10, marking, detectableWarnings: true, across: segments.filter(s => !['median', 'sidewalk', 'furnishing'].includes(s.type)).map(s => s.id) }],
  }
}

const feet = (list: Segment[]) => Math.round(list.reduce((t, s) => t + s.width, 0) * 10) / 10

const MAIN = 'A 45 mph Arterial runs east to west with two lanes each way and a 60 ft median. A 30 mph Collector crosses it. Signals run the junction and both U-turn openings, and nobody may turn left at the junction.'
const ROUTE: Record<Side, string> = {
  main: 'Arrow 1: a driver from the west who wants north goes straight through, moves into the left bay, waits at the signal in the opening 660 ft past the junction, makes a U-turn, moves to the right lane and turns right. Arrow 2 is the same from the east, going south.',
  side: 'Arrow 3: a driver from the south who wants west turns right, moves to the left lane and the bay, makes a U-turn 660 ft east at its signal, and drives back west through the junction. Arrow 4 is the same from the north, going east.',
  people: '',
}
const WALK: Record<Rung, string> = {
  baseline: 'Arrow 5: a person walking waits for the walk signal, crosses two lanes, waits in the median if needed, and crosses two more. Painted bike lanes end at the junction, so people biking turn left on the crosswalks.',
  commonway: 'Arrow 5: a person walking waits for the walk signal, crosses a bike lane and two car lanes to the 60 ft median, then the other half. Arrow 6: a person biking turns left in two steps, crossing the Arterial in the bike crossing, waiting at the corner, then crossing the Collector. Bikes never use the U-turns.',
}
const SIZE: Record<Rung, string> = {
  baseline: `Florida DOT's Arterial strips: 11 ft lanes, painted bike lanes, 6 ft sidewalks. The median, 30 ft corners and two-line crosswalks are typical. The Arterial's right of way is ${feet(mains.baseline)} ft.`,
  commonway: `11 ft lanes, 7 ft raised bike lanes behind corner islands, bike crossings 14 ft back, tight corners, ladder crosswalks, no turn on red. Same median and openings; nothing is widened. Only for an existing road where a roundabout will not work. The Arterial's right of way is ${feet(mains.commonway)} ft.`,
}

const uturns: ConfigEntry[] = (['baseline', 'commonway'] as Rung[]).flatMap(rung => (['main', 'side', 'people'] as Side[]).map(show => ({
  id: rung,
  when: { show },
  config: junction(rung, show),
  section: section(mains[rung], rung === 'baseline' ? 'lines' : 'bars'),
  cite: rung === 'baseline' ? [1, 2] : [1, 11],
  description: [MAIN, show === 'people' ? WALK[rung] : ROUTE[show], SIZE[rung]].join(' '),
})))

const data: ViewerData = {
  id: 'INT-MUT-12',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [
    {
      id: 'show',
      label: 'Arrows show',
      default: 'main',
      options: [
        { id: 'main', label: 'Left from the Arterial' },
        { id: 'side', label: 'Left from the Collector' },
        { id: 'people', label: 'Walking and biking' },
      ],
    },
  ],
  configs: [
    ...uturns,
  ],
}

export default data
