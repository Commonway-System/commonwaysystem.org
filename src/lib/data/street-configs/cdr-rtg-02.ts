import collector from './col-def-01'
import rural from './col-ftm-02'
import mainStreet from './loc-mst-05'
import { joinStreets } from '$lib/viewer/corridor/join'
import type { CorridorConfig, RoadSign, Stretch } from '$lib/viewer/corridor/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Rural-to-Town Gateway, CDR-RTG-02. Traffic enters town from the first
// stretch to the last. Citation numbers are this page's own References.
//
// Every street's strips are imported from its own data file, which sources them:
//   country: Rural Collector, the 45 mph road with a separate path (col-ftm-02)
//   town: Main Street, 20 mph, 2,000 to 6,000 vehicles a day (loc-mst-05), or
//     Default Collector, 30 mph (col-def-01). Main Street's loading and
//     accessible bays are left out.
// Sourced or decided:
//   the slowing zones, 555 ft (45 to 20 mph) and 475 ft (45 to 30) [3]; the
//   Reduced Speed Limit Ahead sign for a drop of more than 10 mph [4]; the
//   raised table where a 60 km/h road becomes a 30 km/h street [6]; the
//   island's four conditions [5]; the next slowing feature 200 to 250 ft on
//   (docs/decisions.md, 20 mph Local streets); roundabout sizes, int-rab-01.
// TYPICAL, not sourced: how much of each stretch is drawn; where signs, tables
//   and crosswalks sit; the island's size (10 by 40 ft) and its 60 ft tapers;
//   splitter islands drawn 60 ft long to save room; the 30 mph town in the
//   baseline; what stands beside the road.

export const pick = (data: ViewerData, id: string, when: Record<string, string> = {}): Segment[] => {
  const e = data.configs.find(c => c.id === id && Object.entries(when).every(([k, v]) => (c.when?.[k] ?? v) === v))!
  return (e.config as StreetConfig).segments.filter(s => s.width > 0 && s.type !== 'parking')
}
const LIGHTS = [{ type: 'street-light' as const, spacing: 45, start: 12 }]

export const COUNTRY = pick(rural, 'commonway', { space: 'path' })
export const main = joinStreets({ country: COUNTRY, town: pick(mainStreet, 'commonway', { street: 'busy-none', dining: 'off' }) })
const coll = joinStreets({
  // The island needs lighting: these stand only in its own stretch (see `bare`).
  country: COUNTRY.map(s => s.id === 'sep' || s.id === 'dt-l' ? { ...s, items: LIGHTS } : s),
  town: pick(collector, 'commonway', { parking: 'none', bikeway: 'one-way', bikes: 'sidewalk' }),
})
export const plain = joinStreets({ country: pick(rural, 'baseline') })

export const OPEN = { left: 'field', right: 'woods' } as const
export const EDGE = { left: 'lawn', right: 'lawn' } as const
export const BUILT = { left: 'buildings', right: 'buildings' } as const

const signs = (mph: number, gate: string, at: number): RoadSign[] => [
  { id: 'ahead', in: 'slow', at: 22, type: 'speed-ahead', mph },
  { id: 'limit', in: gate, at, type: 'speed', mph, label: `${mph} mph sign` },
]
const country = (widths: Record<string, number>): Stretch =>
  ({ id: 'rural', name: 'Rural Collector', speed: 45, show: 62, length: 'varies', cut: 24, widths, curbless: true, frontage: OPEN })
const slowing = (widths: Record<string, number>, to: number, length: number): Stretch =>
  ({ id: 'slow', name: 'Slowing zone', sub: `45 down to ${to} mph`, show: 100, length, lengthIs: 'at-least', cut: 66, widths, curbless: true, frontage: OPEN })

export const table: CorridorConfig = {
  kind: 'corridor',
  heading: 'Into town',
  segments: main.segments,
  stretches: [
    country(main.widths.country),
    slowing(main.widths.country, 20, 555),
    {
      id: 'gate',
      name: 'Gateway',
      sub: 'Raised table, trees, town sign',
      speed: 20,
      show: 84,
      widths: main.widths.town,
      frontage: EDGE,
      features: [
        { id: 'gate-table', type: 'speed-table', at: 58, length: 24, label: '' },
        { id: 'gate-xw', type: 'crosswalk', at: 58, marking: 'bars', label: 'Raised table with a crosswalk' },
      ],
    },
    {
      id: 'town',
      name: 'Main Street',
      speed: 20,
      show: 96,
      length: 'varies',
      cut: 30,
      widths: main.widths.town,
      frontage: BUILT,
      features: [{ id: 'next', type: 'raised-crosswalk', at: 66, label: 'Next raised crossing, 200 to 250 ft on' }],
    },
  ],
  signs: [...signs(20, 'gate', 14), { id: 'town-sign', in: 'gate', at: 34, type: 'town' }],
}

const roundabout: CorridorConfig = {
  kind: 'corridor',
  heading: 'Into town',
  segments: coll.segments,
  stretches: [
    { ...country(coll.widths.country), show: 52, bare: ['sep', 'dt-l'] },
    { ...slowing(coll.widths.country, 30, 475), show: 84, cut: 56, bare: ['sep', 'dt-l'] },
    {
      id: 'gate',
      name: 'Gateway',
      sub: 'Roundabout where another Collector crosses',
      speed: 30,
      show: 246,
      widths: coll.widths.town,
      circle: {
        type: 'one-lane',
        side: pick(collector, 'commonway', { parking: 'none', bikeway: 'one-way', bikes: 'sidewalk' }),
        names: { side: 'Another Collector' },
        diameter: 120,
        circulating: 16,
        apron: 12,
        splitter: 8,
        splitterLength: 60,
        entryRadius: 65,
        exitRadius: 100,
        crosswalk: { marking: 'bars', width: 10, raised: true },
        bikePath: { setback: 16, width: 7, yields: 'drivers' },
        legs: Object.fromEntries((['N', 'E', 'S', 'W'] as const).map(k => [k, { near: { widths: { 'ln-l': 14, 'ln-r': 14 }, until: 96, taper: 28 } }])),
      },
    },
    {
      id: 'town',
      name: 'Default Collector',
      speed: 30,
      show: 78,
      length: 'varies',
      cut: 20,
      widths: coll.widths.town,
      frontage: BUILT,
      features: [{ id: 'next', type: 'raised-crosswalk', at: 54 }],
    },
  ],
  signs: [{ id: 'ahead', in: 'slow', at: 20, type: 'speed-ahead', mph: 30 }],
}

const island: CorridorConfig = {
  kind: 'corridor',
  heading: 'Into town',
  segments: coll.segments,
  stretches: [
    { ...country(coll.widths.country), bare: ['sep', 'dt-l'] },
    { ...slowing(coll.widths.country, 30, 475), bare: ['sep', 'dt-l'] },
    {
      id: 'gate',
      name: 'Gateway',
      sub: 'Low island, lights, town sign',
      speed: 30,
      show: 164,
      widths: coll.widths.country,
      curbless: true,
      frontage: EDGE,
      island: { width: 10, length: 40, taper: 60, label: 'Low island that shifts drivers' },
    },
    {
      id: 'town',
      name: 'Default Collector',
      speed: 30,
      show: 100,
      length: 'varies',
      cut: 34,
      widths: coll.widths.town,
      frontage: BUILT,
      features: [{ id: 'next', type: 'raised-crosswalk', at: 72 }],
    },
  ],
  signs: [...signs(30, 'gate', 14), { id: 'town-sign', in: 'gate', at: 40, type: 'town' }],
}

const baseline: CorridorConfig = {
  kind: 'corridor',
  heading: 'Into town',
  segments: plain.segments,
  stretches: [
    { id: 'rural', name: 'Rural Collector', speed: 45, show: 150, length: 'varies', cut: 40, widths: plain.widths.country, curbless: true, frontage: OPEN },
    { id: 'town', name: 'In town', sub: 'The same road', speed: 30, show: 170, widths: plain.widths.country, curbless: true, frontage: BUILT },
  ],
  signs: [
    { id: 'ahead', in: 'rural', at: 88, type: 'speed-ahead', mph: 30 },
    { id: 'limit', in: 'town', at: 12, type: 'speed', mph: 30, label: '30 mph sign' },
  ],
}

// The Dutch road's one shared roadway, as two unmarked halves (the view needs a lane each way).
const halves = (segs: Segment[]): Segment[] => segs.flatMap(s => s.type === 'travel-lane' && s.direction === 'both'
  ? (['l', 'r'] as const).map((k): Segment => ({ ...s, id: `ln-${k}`, width: s.width / 2, direction: k === 'l' ? 'inbound' : 'outbound' }))
  : [s])
const nl = joinStreets({ country: halves(pick(rural, 'dutch', { layout: 'path' })), town: pick(mainStreet, 'dutch') })
const dutch: CorridorConfig = {
  kind: 'corridor',
  heading: 'Into town',
  segments: nl.segments,
  stretches: [
    { id: 'rural', name: 'Country road', speed: 37, kmh: 60, show: 150, length: 'varies', cut: 50, widths: nl.widths.country, curbless: true, frontage: OPEN },
    {
      id: 'town',
      name: 'Village street',
      speed: 19,
      kmh: 30,
      show: 170,
      taper: 8,
      widths: nl.widths.town,
      frontage: BUILT,
      features: [{ id: 'gate-table', type: 'speed-table', at: 30, length: 20, label: 'Raised table at the edge of town' }],
    },
  ],
  signs: [{ id: 'limit', in: 'town', at: 10, type: 'speed', mph: 19, label: '30 km/h (19 mph) sign' }],
}

const commonway = (measure: string, config: CorridorConfig, description: string, cite: number[]): ConfigEntry => ({ id: 'commonway', when: { measure }, config, description, cite })

const data: ViewerData = {
  id: 'CDR-RTG-02',
  views: [{ id: 'road', label: 'Along the road', kind: 'corridor-strip' }],
  facets: [{
    id: 'measure',
    label: 'What slows drivers at the edge of town',
    default: 'table',
    options: [
      { id: 'table', label: 'Raised table' },
      { id: 'roundabout', label: 'Roundabout' },
      { id: 'island', label: 'Island', advice: 'discouraged', note: 'An island that makes drivers steer around it is one choice, not the standard. In Denmark, about a third of the crashes after gateways were built involved parts of the gateway itself, very often islands like these.' },
    ],
    why: { href: '#what-a-gateway-needs', label: 'More on what a gateway needs' },
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Signs only',
      description: 'A 45 mph country road enters a town with only signs to mark the change. A Reduced Speed Limit Ahead sign warns drivers, then a 30 mph sign starts the lower limit. Nothing else is different. The road has the same two 11 ft lanes, gravel shoulders and ditches on both sides of the town line, with no curbs, sidewalks or bike space, even where buildings begin. Drivers respond to the road they see, and this road still looks like open country. The 30 mph limit and the place where each sign stands are typical examples.',
      cite: [1, 4],
      config: baseline,
    },
    commonway('table', table, 'A 45 mph Rural Collector becomes a 20 mph Main Street. First comes a slowing zone at least 555 ft long, with a sign that warns of the lower limit. At the edge of town, a raised table with a crosswalk makes drivers slow down. Street trees and a town sign on its own structure show that the place has changed. Curbs and sidewalks begin here, and the lanes narrow from 11 to 10 ft. The next raised crossing is 200 to 250 ft farther on, so drivers don\'t speed up again. People biking use a two-way path in the country. At the table it meets the town\'s raised one-way bike lanes, and riders cross there to reach the other side. Where the signs and crossings stand is typical.', [2, 3, 4]),
    commonway('roundabout', roundabout, 'A 45 mph Rural Collector meets another Collector at the edge of town, so a roundabout comes first. The slowing zone before it is at least 475 ft long, because the town street is 30 mph. The roundabout has one lane and is 120 ft across. Every driver has to slow down and steer around it. Each leg has a raised crossing with an island to wait on. People biking never ride in the circle. The country path leads to a one-way bike path around the outside, and then to the town\'s raised bike lanes. After the roundabout, the street is a Default Collector with curbs, trees and sidewalks. A raised crosswalk farther on keeps speeds down. Its position is typical, and the islands on each leg are drawn shorter than usual.', [2, 3, 4]),
    commonway('island', island, 'A 45 mph Rural Collector becomes a 30 mph Default Collector after a slowing zone at least 475 ft long. At the edge of town, a low island in the middle makes drivers in both directions steer around it. This is one choice, not the standard, and it has four conditions: a low, sloped curb, lighting and clear markings, nothing rigid on the island, and a safe way past for people biking. Here they ride past on their own path, away from the shifted lanes. No study tests these conditions. A town sign on its own structure marks the place. Past the island, curbs, trees, sidewalks and one-way bike lanes begin, and a raised crosswalk keeps speeds down. The island is drawn 10 ft wide and 40 ft long, which is typical, not sourced.', [2, 3, 4, 5]),
    {
      id: 'dutch',
      description: 'A Dutch country road with a 60 km/h (37 mph) limit becomes a 30 km/h (19 mph) village street. Dutch guidance asks for a hump or raised table where the two meet. The country road has no center line, a row of trees and a separate red bike path. In the village, everyone shares a narrow brick roadway between sidewalks, so people biking leave the path and join the street. The change of paving, the table and the sign all come at the edge of town. The road and street are two real Dutch examples from different places, put together here. No slowing zone length is shown because none was found. Where the table and sign stand is typical.',
      cite: [6],
      config: dutch,
    },
  ],
}

export default data
