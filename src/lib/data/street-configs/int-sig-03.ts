import type { Leg, LegsJunction } from '$lib/viewer/junction/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import artData from './art-def-01'
import colData from './col-def-01'

// Signal, INT-SIG-03. Citation numbers are the page's own References.
// An existing coordinated signal on a major Arterial (W and E legs, two lanes
// each way, urban, 35 mph) that is allowed to stay, where it meets a Default
// Collector (N and S, no parking, one-way bikes, 30 mph). Every strip is
// imported from art-def-01.ts and col-def-01.ts, which source them.
//
// Junction figures: MUTCD 4 ft stop line minimum [2]; Montgomery County's 15 ft
// corner radius, 4 ft stop bar, 10 ft ladder crosswalk and 20 ft parking
// clearance [24] and 6 to 20 ft bike setback [25]; Utrecht's signalled bike
// paths [15]. Commonway (docs/decisions.md): 10 ft radius, 14 ft setback, 10 ft
// ladder, no turn on red, walk every cycle, head start, separate bike phase,
// a 75 s cycle (inside 60 to 90), 8 ft of median refuge beside the pocket, and
// the `turns` choice (Kevin, 2026.12.30).
//
// TYPICAL (not sourced): the 150 ft left-turn pocket, the right-turn pocket's
// length, tapers, the baseline's 25 ft radius and two-line 10 ft crosswalk,
// NACTO's 15 ft radius, the baseline crosswalk 18 ft back from the curb line (clear of the curve), 10 ft setback and 8 ft stop line (the latter also used
// on Commonway, which has no number), the Dutch 15 ft radius, 13 ft zebra,
// 4 ft stop line and no turn lanes, and where the bike crossings fall.
// Signal heads are drawn as posts only; bike signals and phases are in words.

const pick = (data: ViewerData, id: string, when: Record<string, string> = {}): Segment[] => {
  const e = data.configs.find(c => c.id === id && Object.entries(when).every(([k, v]) => c.when?.[k] === v))!
  return (e.config as StreetConfig).segments
}
const urban = { place: 'urban', lanes: 'two' }

const lane = (id: string, direction: 'inbound' | 'outbound', width: number, type: 'travel-lane' | 'turn-lane' = 'travel-lane'): Segment => ({ id, type, width, direction })
/** Turn pockets are zero wide on the street; the junction's `near` opens them. */
export function pockets(segs: Segment[], right = false): Segment[] {
  const out = segs.flatMap(s => s.id === 'md' ? [{ ...lane('left-l', 'inbound', 0, 'turn-lane'), label: 'Left-turn pocket' }, s, { ...lane('left-r', 'outbound', 0, 'turn-lane'), label: 'Left-turn pocket' }] : [s])
  if (!right)
    return out
  return out.flatMap(s => s.id === 'lx-l' ? [{ ...lane('rt-l', 'inbound', 0, 'turn-lane'), label: 'Right-turn pocket' }, s] : s.id === 'lx-r' ? [s, { ...lane('rt-r', 'outbound', 0, 'turn-lane'), label: 'Right-turn pocket' }] : [s])
}

const baseArt = pockets(pick(artData, 'baseline', urban))
// NACTO's drawing has one lane each way; this junction has two.
const nactoArt = pockets(pick(artData, 'nacto').flatMap(s => s.id === 'ln-l' ? [lane('lx-l', 'inbound', 10), s] : s.id === 'ln-r' ? [s, lane('lx-r', 'outbound', 10)] : [s]))
const raleighArt = pockets(pick(artData, 'complete-streets'))
const cwArtStrips = pick(artData, 'commonway', urban).filter(s => s.id !== 'ba-r').map(({ vehicle, ...s }) => s)
const cwBusy = pockets(cwArtStrips, true)
const cwQuiet = pockets(cwArtStrips)
// The paved median is a median here, so people can wait on it.
// Dutch drawings color every bike path red.
const dutchSource = pick(artData, 'dutch').map(s => s.type === 'protected-bike-lane' ? { ...s, surface: 'red' as const } : s)
const dutchArt = dutchSource.map(s => s.id === 'md' ? { ...s, type: 'median' as const, surface: 'concrete' as const } : s)

const baseCol = pick(colData, 'baseline', { parking: 'none' })
const nactoCol = pick(colData, 'nacto', { parking: 'none', bikeway: 'one-way' })
const csCol = pick(colData, 'complete-streets', { parking: 'none', bikeway: 'one-way' })
const cwCol = pick(colData, 'commonway', { parking: 'none', bikeway: 'one-way', bikes: 'sidewalk' })
const dutchCol = colData.configs.find(c => c.id === 'dutch')!.config as StreetConfig

/** Widths at the arterial's left-turn pocket: the median gives up all but `refuge` beside it. */
const LEFT = { until: 210, taper: 40 }
const RIGHT = { until: 140, taper: 30 }
export function arterialLeg(side: 'E' | 'W', opts: { refuge?: number, right?: boolean, rightOnly?: boolean, extra?: Record<string, number> } = {}): Leg {
  // Looking out, the E leg's inbound strips are the -l ids; the W leg's are the -r ids.
  const s = side === 'E' ? 'l' : 'r'
  const near = [
    ...(opts.refuge !== undefined ? [{ widths: { [`left-${s}`]: 10, md: opts.refuge }, ...LEFT }] : []),
    ...(opts.right ? [{ widths: { [`rt-${s}`]: 10, [`fs-${s}`]: 0 }, ...RIGHT }] : []),
    ...(opts.extra ? [{ widths: opts.extra }] : []),
  ]
  const arrows: Leg['arrows'] = opts.refuge === undefined
    ? { 'ln-l': 'all', 'ln-r': 'all' }
    : {
        [`left-${s}`]: 'left',
        ...(opts.right ? { [`rt-${s}`]: 'right', [`lx-${s}`]: 'through', [`ln-${s}`]: 'through' } : { [`lx-${s}`]: opts.rightOnly ? 'right' : 'through-right', [`ln-${s}`]: 'through' }),
      }
  return { near, arrows }
}
const sideLeg = (side: 'N' | 'S', extra?: Record<string, number>): Leg => ({
  arrows: { [side === 'N' ? 'ln-l' : 'ln-r']: 'all' },
  ...(extra ? { near: { widths: extra } } : {}),
})

function junction(main: Segment[], side: Segment[], rest: Partial<LegsJunction> & { legs: LegsJunction['legs'] }): LegsJunction {
  return {
    kind: 'intersection',
    form: 'legs',
    main,
    side,
    names: { main: 'Arterial, 35 mph', side: 'Collector, 30 mph' },
    control: 'signal',
    ground: 'buildings',
    ...rest,
  }
}

// ---------------------------------------------------------------------------
// The cross-section: the W leg at its crosswalk, north to south.

const island = (id: string, width: number): Segment => ({ id, type: 'buffer', width, level: 'sidewalk', surface: 'pavers', label: 'Corner island', shortLabel: 'Island' })
/** At a protected corner everything between the bike lane and the car lanes is the island. */
function corner(segs: Segment[], setback: number): Segment[] {
  const road = (s: Segment) => s.type === 'travel-lane' || s.type === 'turn-lane' || s.type === 'median'
  const bikes = segs.flatMap((s, i) => s.type === 'protected-bike-lane' ? [i] : [])
  const first = segs.findIndex(s => road(s) && s.width > 0)
  const last = segs.findLastIndex(s => road(s) && s.width > 0)
  return [...segs.slice(0, bikes[0] + 1).filter(s => s.type !== 'furnishing'), island('isl-l', setback), ...segs.slice(first, last + 1), island('isl-r', setback), ...segs.slice(bikes[1]).filter(s => s.type !== 'furnishing')]
}
const widen = (segs: Segment[], widths: Record<string, number>) => segs.map(s => widths[s.id] === undefined ? s : { ...s, width: widths[s.id] })
function section(segments: Segment[], length = 10, warnings = true, marking: 'bars' | 'lines' = 'bars'): StreetConfig {
  return {
    kind: 'street',
    frontage: { left: 'buildings', right: 'buildings' },
    // Nothing stands in the walking line at the crosswalk.
    segments: segments.filter(s => s.width > 0).map(({ items, ...s }) => s),
    features: [{ id: 'xw', type: 'crosswalk', at: 60, length, detectableWarnings: warnings, marking }],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
    length: 120,
  }
}
const total = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10
const across = (c: StreetConfig) => `Cross-section: the west leg at its crosswalk, ${total(c)} ft between the property lines.`

// ---------------------------------------------------------------------------

const baseSection = section(widen(baseArt, { 'left-r': 10, md: 5.5 }), 10, true, 'lines')
const nactoSection = section(corner(widen(nactoArt, { 'left-r': 10, md: 5.5 }), 10))
const csSection = section(corner(widen(raleighArt, { 'left-r': 10, md: 7 }), 14))
const cwSection = (busy: boolean) => {
  const s = widen(busy ? cwBusy : cwQuiet, { 'left-r': 10, md: 8, ...(busy ? { 'rt-r': 10 } : {}) })
  return section(corner(s, 14))
}
// The section keeps the source's paved median as a paved strip.
const dutchSection = section(dutchSource, 13, false)

const base: ConfigEntry = {
  id: 'baseline',
  description: `A signal where a four-lane Arterial meets a two-lane Collector. Everyone obeys the light. Turns on red are allowed. People walk on a green walk light of at least 7 seconds, while turning cars may cross their path. People biking use the Arterial's painted lane, which carries across as dotted lines, or share the Collector's lane. Walking across the Arterial: two 10 ft lanes and a painted bike lane, a 5.5 ft median strip beside the left-turn pocket, then the pocket, two more lanes and a bike lane, 69.5 ft of pavement and median in all. Corner radius 25 ft and a 10 ft two-line crosswalk, both typical widths, stop line 4 ft back. The left-turn pocket is about 150 ft, typical. Street widths follow Default Arterial (Florida DOT) and Default Collector. ${across(baseSection)}`,
  cite: [2],
  link: { href: '/patterns/arterials/default/', label: 'Default Arterial widths and their sources' },
  config: junction(baseArt, baseCol, {
    radius: 25,
    bikeCrossing: 'dots',
    crosswalk: { marking: 'lines', width: 10, setback: 18 },
    legs: { E: arterialLeg('E', { refuge: 5.5 }), W: arterialLeg('W', { refuge: 5.5 }), N: sideLeg('N'), S: sideLeg('S') },
  }),
  section: baseSection,
}

const nacto: ConfigEntry = {
  id: 'nacto',
  description: `A signal with protected corners. Cars stop at a line 8 ft before the crosswalk. A person walks across the bike lane to a corner island, waits for the walk light, crosses two 10 ft lanes to a 5.5 ft median strip, then the pocket and two more lanes to the far island, and crosses the other bike lane. People biking ride behind the island, stop beside the crosswalk and cross on a dashed green crossing set 10 ft back from the car lane (NACTO's typical setback). Heavy turns (above about 2.5 right or 2 left turns a cycle) get a separate bike phase. Cycles run 60 to 90 seconds, with a head start for walking of 3 to 7 seconds. Corner radius 15 ft. The Arterial is 55.5 ft of pavement and median to cross. ${across(nactoSection)}`,
  cite: [6, 8, 14],
  config: junction(nactoArt, nactoCol, {
    radius: 15,
    protected: { setback: 10 },
    crosswalk: { width: 10 },
    legs: {
      E: { ...arterialLeg('E', { refuge: 5.5, extra: { 'fs-l': 0, 'fs-r': 0 } }), stopLine: 8 },
      W: { ...arterialLeg('W', { refuge: 5.5, extra: { 'fs-l': 0, 'fs-r': 0 } }), stopLine: 8 },
      N: { ...sideLeg('N'), stopLine: 8 },
      S: { ...sideLeg('S'), stopLine: 8 },
    },
  }),
  section: nactoSection,
}

const county: ConfigEntry = {
  id: 'complete-streets',
  label: 'Complete Streets (city guides: Raleigh street, Montgomery County corner)',
  shortLabel: 'Complete Streets',
  description: `City guides, not Complete Streets coalition policy: Raleigh's divided four-lane Avenue, with Montgomery County, Maryland's protected corner. A person crosses the raised bike lane to a corner island, then two 11 ft lanes, a 7 ft median strip beside the left-turn pocket, and two more lanes, 61 ft in all, and then the far bike lane. People biking ride behind the island and cross on a green crossing 14 ft back from the car lane (the county allows 6 to 20 ft; 14 is typical), separate from the crosswalk. Turns on red are banned where they would block a crossing. Corner radius 15 ft, ladder crosswalks 10 ft, stop bars 4 ft back, no parking within 20 ft of a crosswalk. ${across(csSection)}`,
  cite: [24, 25, 26],
  config: junction(raleighArt, csCol, {
    radius: 15,
    protected: { setback: 14 },
    crosswalk: { width: 10 },
    legs: {
      E: arterialLeg('E', { refuge: 7, extra: { 'fs-l': 0, 'fs-r': 0 } }),
      W: arterialLeg('W', { refuge: 7, extra: { 'fs-l': 0, 'fs-r': 0 } }),
      N: sideLeg('N', { 'fs-l': 0, 'fs-r': 0 }),
      S: sideLeg('S', { 'fs-l': 0, 'fs-r': 0 }),
    },
  }),
  section: csSection,
}

function commonway(busy: boolean): ConfigEntry {
  const art = busy ? cwBusy : cwQuiet
  const sect = cwSection(busy)
  const turning = busy
    ? 'The busier Arterial has a short 10 ft right-turn pocket on each approach, so both through lanes keep moving. The pocket takes the planted strip and more corner land, and makes the pavement 62 ft to cross.'
    : 'The less busy Arterial\'s outer lane turns right only, so turning cars wait there. That leaves one through lane each way, and 52 ft of pavement to cross.'
  return {
    id: 'commonway',
    description: `A protected, Dutch-style signal. ${turning} A person crosses the raised bike lane to a corner island, waits, crosses two lanes to an 8 ft median refuge, then the rest to the far island and bike lane. People biking ride behind the island and cross on a green crossing 14 ft back from the car lane, on their own green, when no car may turn across them. A 75 second cycle, typical: Arterial left turns, a head start for walking, then Arterial through traffic with bikes and walking while right arrows stay red, then right turns, then the same for the Collector. No turn on red. Every walk light comes every cycle, with a countdown, sound and vibration. Corner radius 10 ft, 10 ft ladder crosswalks, stop lines 8 ft back. ${across(sect)} Midblock it is 94 ft.`,
    cite: [2, 10, 14],
    when: { turns: busy ? 'busier' : 'quieter' },
    config: junction(art, cwCol, {
      radius: 10,
      protected: { setback: 14 },
      crosswalk: { width: 10 },
      legs: {
        E: { ...arterialLeg('E', { refuge: 8, right: busy, rightOnly: !busy }), stopLine: 8 },
        W: { ...arterialLeg('W', { refuge: 8, right: busy, rightOnly: !busy }), stopLine: 8 },
        N: { ...sideLeg('N'), stopLine: 8 },
        S: { ...sideLeg('S'), stopLine: 8 },
      },
    }),
    section: sect,
  }
}

const dutch: ConfigEntry = {
  id: 'dutch',
  description: `A signal in Utrecht's manner, on the widths of Utrecht's Langerakbaan (the through street drawn on Default Arterial) and a Dutch distributor road. One car lane each way, no turn lanes. Drivers obey the light. People biking have their own lights on one-way paths and cross on red crossings, behind the verge from the car lanes. A person walks over the bike path on a zebra, waits, then crosses one 9.8 ft (3.0 m) lane to the 9.8 ft median and the other lane to the far side, 29.4 ft of pavement and median. The crossing time assumes 3.9 ft (1.2 m) a second or slower. The south side of the Arterial has no sidewalk in the source street; water lies beyond. Corner radius 15 ft, 13 ft zebras and stop lines 4 ft back are typical. ${across(dutchSection)}`,
  cite: [12, 15],
  config: junction(dutchArt, dutchCol.segments, {
    radius: 15,
    bikeCrossing: 'red',
    crosswalk: { width: 13, warnings: false },
    names: { main: 'Through street', side: 'Distributor road' },
    legs: { E: arterialLeg('E'), W: arterialLeg('W'), N: sideLeg('N'), S: sideLeg('S') },
  }),
  section: dutchSection,
}

const data: ViewerData = {
  id: 'INT-SIG-03',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [
    {
      id: 'turns',
      label: 'How busy the Arterial is',
      default: 'busier',
      options: [
        { id: 'busier', label: 'Busier: right-turn pocket' },
        { id: 'quieter', label: 'Quieter: outer lane turns right' },
      ],
      why: { href: '#how-every-signal-should-run', label: 'More on how a signal should run' },
    },
  ],
  configs: [base, nacto, county, commonway(true), commonway(false), dutch],
}

export default data
