import type { Segment, ShapeOverride, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Driveway / Curb Cut, INT-DCC-09. Citation numbers are the page's References.
// A shop's driveway on the right side of a two-lane street, at 120 ft, no
// junction. The strip widths are the Default (Standard Collector) drawing's
// (col-def-01.ts: one-way bike lanes, no parking); that page sources them.
//
// Sourced or decided: WSDOT's 90 degree angle and 200 ft sight distance at
// 30 mph [1]; Los Angeles's 18 to 24 ft two-lane widths at shops [3]; a
// county's same level, slope and material, and 20 ft parking distance [4];
// PROWAG's 4 ft clear path and 2.1% cross slope [8]; NACTO's 15 to 20 ft of no
// parking before a calmed busier driveway [11] and solid green [13]; the Dutch
// duty to let all traffic go first [10]. Commonway: flat sidewalk, the apron
// in the planting strip, leave forward, cars 20 ft and trees 15 ft back.
// TYPICAL (not sourced): the driveway widths (24 ft; 20 ft on the Commonway
// and Dutch rungs), the Dutch sidewalks and planted strips (its roadway and
// track widths are sourced in col-dth-07.ts), the 3 ft apron flares, the county rung's 10 ft tree
// distance, the Dutch parking and tree distances, where the posts stop, and
// the shop lot behind the property line.
//
// The drawing can't show the Dutch ramp blocks at the curb, and on the
// baseline, with no planting strip, it has no apron to draw.

const AT = 120

const sidewalk = (s: 'l' | 'r', width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })
const planting = (s: 'l' | 'r'): Segment => ({ id: `fs-${s}`, type: 'furnishing', width: 4, items: [{ type: 'tree', spacing: 30 }, { type: 'street-light', spacing: 60, start: 15 }] })
const lane = (s: 'l' | 'r', width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: s === 'l' ? 'inbound' : 'outbound' })
const bike = (s: 'l' | 'r', extra: Partial<Segment> = {}): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: s === 'l' ? 'inbound' : 'outbound', ...extra })
const buffer = (s: 'l' | 'r'): Segment => ({ id: `buf-${s}`, type: 'buffer', width: 2, items: [{ type: 'bollard', spacing: 10, start: 5 }] })
// The same buffer without posts: zero wide, swapped in beside the driveway.
const clear: Segment = { id: 'bufx-r', type: 'buffer', width: 0, label: 'Buffer' }
const noPosts = (width: number): ShapeOverride[] => [{ id: 'np', type: 'wide-bay', from: AT - width / 2 - 20, to: AT + width / 2 + 20, taper: 1, widths: { 'buf-r': 0, 'bufx-r': 2 } }]

const sections = [
  { id: 'driveway', label: 'At the driveway', at: AT },
  { id: 'midblock', label: 'Midblock', at: 60 },
]

function street(segments: Segment[], width: number, extra: Partial<StreetFeature> = {}, overrides?: ShapeOverride[]): StreetConfig {
  return {
    kind: 'street',
    frontage: { left: 'lawn', right: 'parking-lot' },
    segments,
    sections,
    length: 220,
    features: [{ id: 'dw', type: 'driveway', at: AT, length: width, side: 'right', ...extra }],
    ...(overrides ? { overrides } : {}),
  }
}

const baseline = street([sidewalk('l', 4), lane('l', 12), lane('r', 12), sidewalk('r', 4)], 24)

const nacto = street(
  [sidewalk('l', 6), bike('l', { variant: 'flex-post' }), buffer('l'), lane('l', 10), lane('r', 10), buffer('r'), clear, bike('r', { variant: 'flex-post' }), sidewalk('r', 6)],
  24, { noParking: 20 }, noPosts(24),
)

const county = street(
  [sidewalk('l', 6), planting('l'), bike('l', { variant: 'flex-post' }), buffer('l'), lane('l', 10), lane('r', 10), buffer('r'), clear, bike('r', { variant: 'flex-post' }), planting('r'), sidewalk('r', 6)],
  24, { noParking: 20, clearView: 10 }, noPosts(24),
)

const raised = { level: 'intermediate' as const, label: 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' }
const commonway = street(
  [sidewalk('l', 6), bike('l', raised), planting('l'), lane('l', 10), lane('r', 10), planting('r'), bike('r', raised), sidewalk('r', 6)],
  20, { noParking: 20, clearView: 15, conflictMarking: true },
)

const track = { variant: 'cycle-track', surface: 'red' as const, label: 'Cycle track' }
// The Dutch reference on Downtown Thoroughfare's page (col-dth-07.ts): a 30 km/h
// distributor road with brick roadway, no center line and kept cycle tracks.
const dutchSide = (s: 'l' | 'r'): Segment[] => [
  sidewalk(s, 10),
  bike(s, { ...track, width: 8.2 }),
  { id: `fs-${s}`, type: 'furnishing', width: 4, items: [{ type: 'tree', spacing: 30 }] },
]
const dutchLane = (s: 'l' | 'r'): Segment => ({ ...lane(s, 10.65), surface: 'brick', marking: 'none', label: 'Half of the roadway', shortLabel: 'Roadway' })
const dutch = street(
  [...dutchSide('l'), dutchLane('l'), dutchLane('r'), ...dutchSide('r').reverse()],
  20, { noParking: 16, clearView: 15 },
)

const rightOfWay = (c: StreetConfig) => `Right of way: ${c.segments.reduce((t, s) => t + s.width, 0)} ft.`

const data: ViewerData = {
  id: 'INT-DCC-09',
  views: [
    { id: 'plan', label: 'Top down', kind: 'plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A shop's two-way driveway crossing the sidewalk of a two-lane street, about 30 mph. A driver leaving stops before the sidewalk and yields to people walking. A person walks straight across: the path stays at least 4 ft wide with a side slope of 2.1% at most. No bike lanes, so people biking use the 12 ft lanes. The driveway meets the street at 90 degrees and is drawn 24 ft wide, a typical width. State guidance asks for a view of 200 ft along the street at 30 mph. Sidewalks are 4 ft. The shop lot has room to turn around. ${rightOfWay(baseline)}`,
      cite: [1, 8, 9],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `A shop's driveway crossing a protected bike lane and sidewalk. Drivers yield. The 6 ft sidewalk stays at its own level, and the 7 ft bike lane carries on with solid green across the opening. A person walks or bikes straight through, watching for turning cars. The posts stop short of the driveway, and nothing is parked in the 15 to 20 ft before a busier driveway (drawn 20 ft each side). Travel lanes are 10 ft, buffers 2 ft. The driveway is drawn 24 ft wide, a typical width. ${rightOfWay(nacto)}`,
      cite: [7, 11, 13],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `City and county guides, not Complete Streets coalition policy: Los Angeles and Montgomery County, Maryland. The ramp for cars sits inside the 4 ft planting strip. The 6 ft sidewalk keeps its level, side slope and material all the way through. Drivers yield to people walking, and people biking ride straight on in the 7 ft protected lane. Nothing parked within 20 ft each side. Trees stop 10 ft short (a typical distance). The driveway is 24 ft wide, the top of Los Angeles's range at shops. ${rightOfWay(county)}`,
      cite: [3, 4],
      config: county,
    },
    {
      id: 'commonway',
      description: `The sidewalk and the raised bike lane carry straight on, flat, at their own heights. Only the 4 ft planting strip slopes, as the ramp for cars. Drivers yield to everyone. A person walks across on the same concrete as before; a person biking rides across a dashed green marking. The driveway is 20 ft wide, no wider than the shop's usual vehicle needs, and cars leave forward. No parking within 20 ft and no trees within 15 ft on each side, so drivers can see. Sidewalks 6 ft, bike lanes 7 ft, travel lanes 10 ft. ${rightOfWay(commonway)}`,
      cite: [4, 8, 12],
      config: commonway,
    },
    {
      id: 'dutch',
      description: `By Dutch law a driver turning into or out of a driveway lets everyone else go first. Property entrances are allowed on this kind of street, a 30 km/h (19 mph) distributor road. The sidewalk and the red cycle track run through unbroken, and only the planted strip ramps up for cars. The brick roadway is 21.3 ft (6.50 m) with no center line, drawn as two halves. Cycle tracks are 8.2 ft (2.50 m). The sidewalks, planted strips, the 20 ft driveway and the clear distances are typical. ${rightOfWay(dutch)}`,
      cite: [5, 10],
      config: dutch,
    },
  ],
}

export default data
