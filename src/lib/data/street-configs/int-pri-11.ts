import type { LegsJunction } from '$lib/viewer/junction/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import dthData from './col-dth-07'

// Protected Intersection, INT-PRI-11. Citation numbers are the page's own
// References. A tight downtown corner: all four legs are Downtown Thoroughfare
// (col-dth-07.ts, no curb bays, two lanes, one-way bikes, 20 mph), with a
// signal. Street strips are imported from that file, which sources them.
//
// Corner figures: Texas's 6 to 16.5 ft setback and upright curb [6]; WSDOT's
// 6 ft waiting space [5]; NACTO's typical 10 ft setback [3] and 10 to 15 ft
// radius [10]; Minneapolis's Downtown Core street [20] with Montgomery County's
// 15 ft radius, 4 ft stop bar, ladder crosswalks [18], setback of 6 to 20 ft,
// yield space of 6 to 16.5 ft and 6 ft island [19]; MUTCD 4 ft stop line [11].
// Commonway (docs/decisions.md): 10 ft radius; the `corner` choice of 10 ft
// setback with the full sidewalk (default), 14 ft with the corner cut back, or
// 14 ft with a narrower sidewalk (Kevin, 2026.12.30); crosswalks raised by
// default, with a switch to flat ones (Kevin, 2026.12.31).
//
// The Baseline street has no bike lane, so one is added as a state example
// where a separated lane exists: 7 ft with a 3 ft buffer (both typical).
// TYPICAL (not sourced): the baseline's 15 ft radius and 10 ft setback, the
// 10 ft crosswalks on baseline, NACTO and Complete Streets, NACTO's 8 ft stop
// line (also used for Commonway), the county's 14 ft setback within its range,
// and the 5 ft narrowed sidewalk. No Dutch version: no source gives one.

const pick = (id: string, when: Record<string, string>): Segment[] => {
  const e = dthData.configs.find(c => c.id === id && Object.entries(when).every(([k, v]) => c.when?.[k] === v))!
  return (e.config as StreetConfig).segments
}
const plain = pick('baseline', { curb: 'none' })
const added = (s: 'l' | 'r'): Segment[] => [
  { id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: s === 'l' ? 'inbound' : 'outbound' },
  { id: `buf-${s}`, type: 'buffer', width: 3 },
]
const baseStreet = plain.flatMap(s => s.id === 'fs-l' ? [s, ...added('l')] : s.id === 'fs-r' ? [...added('r').reverse(), s] : [s])
const nactoStreet = pick('nacto', { curb: 'none', bikeway: 'one-way' })
const csStreet = pick('complete-streets', { curb: 'none', bikeway: 'one-way' })
const cwStreet = pick('commonway', { curb: 'none', lanes: 'two', dining: 'off', bikeway: 'one-way', stop: 'off' })

const both = (ids: Record<string, number>): Record<string, number> =>
  Object.fromEntries(Object.entries(ids).flatMap(([k, v]) => [[`${k}-l`, v], [`${k}-r`, v]]))
/** Strips behind the bike lane that give way at the corner. */
const NO_STRIP = both({ fs: 0 })
const NARROW = both({ sw: 5, fz: 0, de: 0 })

const total = (s: Segment[]) => Math.round(s.reduce((t, q) => t + q.width, 0) * 10) / 10

function junction(street: Segment[], setback: number, radius: number, stopLine: number, near?: Record<string, number>, extra: Partial<LegsJunction> = {}): LegsJunction {
  const leg = { stopLine, ...(near ? { near: { widths: near } } : {}) }
  return {
    kind: 'intersection',
    form: 'legs',
    main: street,
    side: street,
    names: { main: 'Downtown street, 20 mph', side: 'Downtown street, 20 mph' },
    control: 'signal',
    radius,
    protected: { setback },
    crosswalk: { width: 10 },
    ground: 'buildings',
    legs: { N: leg, E: leg, S: leg, W: leg },
    ...extra,
  }
}

/** The cross-section: the W leg at its crosswalk, the island filling the setback. */
function section(street: Segment[], setback: number, near: Record<string, number> = {}, raised = false): StreetConfig {
  const segs = street.map(s => near[s.id] === undefined ? s : { ...s, width: near[s.id] })
  const [a, z] = segs.flatMap((s, i) => s.type === 'protected-bike-lane' ? [i] : [])
  const lanes = segs.filter(s => s.type === 'travel-lane')
  const island = (id: string): Segment => ({ id, type: 'buffer', width: setback, level: 'sidewalk', surface: 'pavers', label: 'Corner island', shortLabel: 'Island' })
  return {
    kind: 'street',
    frontage: { left: 'buildings', right: 'buildings' },
    segments: [...segs.slice(0, a + 1), island('isl-l'), ...lanes, island('isl-r'), ...segs.slice(z)].filter(s => s.width > 0).map(({ items, ...s }) => s),
    features: [{ id: 'xw', type: raised ? 'raised-crosswalk' : 'crosswalk', at: 60, length: 10, detectableWarnings: true }],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
    length: 120,
  }
}
const across = (c: StreetConfig, mid: number) => `At the crosswalk the west leg is ${total(c.segments)} ft between the property lines, against ${mid} ft midblock.`

const baseSection = section(baseStreet, 10, NO_STRIP)
const nactoSection = section(nactoStreet, 10, NO_STRIP)
const csSection = section(csStreet, 14, NO_STRIP)

const base: ConfigEntry = {
  id: 'baseline',
  description: `Two downtown streets meet at a signal, with protected corners. Drivers obey the light and may turn right on red, then yield to people crossing. A person walks over the bike lane to a corner island, waits for the walk light (at least 7 seconds), crosses two 12 ft lanes, 24 ft, and crosses the far bike lane. People biking ride behind the island, stop ahead of the cars and cross on a dotted crossing 10 ft back from the car lane. The street this starts from has no bike lane: a 7 ft lane and 3 ft buffer are added, a state example where a separated lane exists, with typical widths. The corner takes 3 ft more land on each side. Sidewalks 10 ft, corner radius 15 ft, stop lines 4 ft back. ${across(baseSection, total(baseStreet))}`,
  cite: [5, 6, 11],
  config: junction(baseStreet, 10, 15, 4, NO_STRIP, { bikeCrossing: 'dots' }),
  section: baseSection,
}

const nacto: ConfigEntry = {
  id: 'nacto',
  description: `Two downtown streets meet at a signal. Drivers obey the light. A person crosses the bike lane to a raised concrete corner island, waits, crosses two 10 ft lanes, 20 ft, then the far bike lane. People biking yield to walkers at that first crossing, ride behind the island, and cross on a dashed green crossing 10 ft back from the car lane, NACTO's typical setback. Turning cars have 10 ft to wait in, shorter than a car. Corner radius 10 ft, so turns are at 10 mph or less. Cycles of 60 to 90 seconds, with a head start for walking. A separate bike phase above about 2.5 right or 2 left turns a cycle. Sidewalks 10 ft, bike lanes 7 ft, ladder crosswalks 10 ft, stop lines 8 ft back. The corner takes 3 ft more land on each side. ${across(nactoSection, total(nactoStreet))}`,
  cite: [3, 10, 14],
  config: junction(nactoStreet, 10, 10, 8, NO_STRIP),
  section: nactoSection,
}

const county: ConfigEntry = {
  id: 'complete-streets',
  label: 'Complete Streets (city guides: Minneapolis street, Montgomery County corner)',
  shortLabel: 'Complete Streets',
  description: `City guides, not Complete Streets coalition policy: Minneapolis's downtown core street, with Montgomery County, Maryland's protected corner. Drivers obey the light, with no turn on red where turners would block a crossing. A person crosses the raised bike lane to a corner island at least 6 ft wide, then two 10 ft lanes, 20 ft, and the far bike lane. People biking ride behind the island and cross on a green crossing separate from the crosswalk, 14 ft back from the car lane (the county allows 6 to 20 ft). That gives a turning car about one car length to wait. Frontage 2 ft, sidewalk 10 ft, bike lanes 6 ft, corner radius 15 ft, ladder crosswalks 10 ft, stop bars 4 ft back. The planting strip gives way to the island at the corner, and the corner takes 6 ft more land on each side. ${across(csSection, total(csStreet))}`,
  cite: [18, 19, 20],
  config: junction(csStreet, 14, 15, 4, NO_STRIP),
  section: csSection,
}

const HOW = 'A person crosses the bike lane to a raised corner island, waits for the walk light, which comes every cycle with sound and vibration, crosses two 10 ft lanes, 20 ft, then the far bike lane. Drivers obey the light, with no turn on red. People walking and biking get a head start. People biking yield to walkers, ride behind the island and cross on a green crossing beside the crosswalk.'

const RAISED = 'The crossings for walking and biking are raised level with the sidewalk, and drivers climb a ramp on each side. That fits streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day.'
const FLAT = 'The crossings are flat, at street level, for a street that is too fast, wide or busy for raised ones.'

function commonway(corner: 'ten' | 'cut' | 'narrow', raised: boolean): ConfigEntry {
  const setback = corner === 'ten' ? 10 : 14
  const near = corner === 'narrow' ? NARROW : undefined
  const sect = section(cwStreet, setback, near, raised)
  const cost = corner === 'ten'
    ? `The crossing sits 10 ft back from the car lane. The sidewalk keeps its full 10 ft and 2 ft frontage, so the corner needs 4 ft more land on each side. A turning car gets 10 ft to wait in, shorter than a 15 ft car, so its tail stays in the lane it left.`
    : corner === 'cut'
      ? `The crossing sits 14 ft back from the car lane, about one car length, so a turning car can wait clear of the lane it left. The sidewalk keeps its 10 ft and 2 ft frontage, but the building corner is cut back: 8 ft more land on each side.`
      : `The crossing sits 14 ft back from the car lane, about one car length, so a turning car can wait clear of the lane it left. No more land is needed, but at the corner the sidewalk narrows from 10 ft to 5 ft and loses its 2 ft frontage and the 1 ft detectable edge. That is below downtown walking widths, so the Commonway System discourages it.`
  return {
    id: 'commonway',
    description: `${raised ? RAISED : FLAT} ${cost} ${HOW} Corner radius 10 ft, 7 ft bike lanes, ladder crosswalks 10 ft, stop lines 8 ft back. ${across(sect, total(cwStreet))}`,
    cite: [5, 10],
    when: { corner, level: raised ? 'raised' : 'flat' },
    config: junction(cwStreet, setback, 10, 8, near, { crosswalk: { width: 10, raised } }),
    section: sect,
  }
}

const data: ViewerData = {
  id: 'INT-PRI-11',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [
    {
      id: 'level',
      label: 'Crosswalks',
      default: 'raised',
      options: [
        { id: 'raised', label: 'Raised', advice: 'preferred', note: 'Raised fits streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day.' },
        { id: 'flat', label: 'At street level' },
      ],
    },
    {
      id: 'corner',
      label: 'Tight corner',
      default: 'ten',
      options: [
        { id: 'ten', label: '10 ft setback, full sidewalk', advice: 'preferred' },
        { id: 'cut', label: '14 ft, building corner cut back' },
        { id: 'narrow', label: '14 ft, narrower sidewalk', advice: 'discouraged', note: 'The Commonway System discourages this: the sidewalk drops below the downtown walking widths at the corner.' },
      ],
      why: { href: '#how-far-to-set-it-back', label: 'More on the setback' },
    },
  ],
  configs: [base, nacto, county, ...(['ten', 'cut', 'narrow'] as const).flatMap(c => [commonway(c, true), commonway(c, false)])],
}

export default data
