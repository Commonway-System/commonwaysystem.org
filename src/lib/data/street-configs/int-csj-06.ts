import col from './col-def-01'
import dth from './col-dth-07'
import loc from './loc-def-01'
import { flip } from '$lib/viewer/junction/strand'
import type { IntersectionConfig, Leg, LegsJunction } from '$lib/viewer/junction/types'
import type { ConfigId, Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Continuous Sidewalk / Raised Junction, INT-CSJ-06. Citation numbers are the
// page's References. A T: a Default Collector north to south (col-def-01.ts;
// Dutch: col-dth-07.ts) and a quiet Local street on the west (loc-def-01.ts).
//
// Sourced or decided: Washington's raised crosswalk, marked, starting 6 ft or
// more back, ramps 6 ft or more [1]; STOP on the lower-class road [15] (using
// it here is our reading); New Jersey's 25 ft radius [16]; Washington's 30 ft
// of no parking before a stop sign [17]; NACTO's curb extensions, raised
// crossing and priority bike lane [2]; Minneapolis's table as wide as the
// walk plus 1 ft each side, with hump markings and BUMP [18]; Commonway's
// continuous sidewalk, bike lane set back 6.5 ft, tactile strips; the Dutch
// entrance blocks 35 in deep [6].
// Worked out: the planted strips that widen at the side street (4 to 6.5 ft,
// Dutch 4 to 6.6) over 20 ft.
// TYPICAL (not sourced): the radii on NACTO, Minneapolis and Commonway, the
// NACTO and Minneapolis mouth widths and crossing positions, ramp lengths.
//
// The drawing can't show: the main sidewalk bending to Washington's crosswalk,
// the BUMP sign, or a raised bike lane ramping up from street level.

type Extra = Partial<LegsJunction>

const collector = (id: ConfigId): Segment[] => {
  const e = col.configs.find(c => c.id === id && (!c.when || ((c.when.parking ?? 'none') === 'none' && (c.when.bikeway ?? 'one-way') === 'one-way' && (c.when.bikes ?? 'sidewalk') === 'sidewalk')))!
  return (e.config as StreetConfig).segments.filter(s => s.width > 0)
}
const local = (id: ConfigId) => (loc.configs.find(c => c.id === id)!.config as StreetConfig).segments
const dutchMain = (dth.configs.find(c => c.id === 'dutch')!.config as StreetConfig).segments
const total = (segs: Segment[]) => Math.round(segs.reduce((t, s) => t + s.width, 0) * 10) / 10

function junction(main: Segment[], side: Segment[], names: { main: string, side: string }, west: Leg, extra: Extra = {}): IntersectionConfig {
  // Looking out west, the side street's strips run from south to north.
  return { kind: 'intersection', form: 'legs', side: main, names: { side: names.main }, crosswalk: false, legs: { E: false, W: { segments: flip(side), name: names.side, ...west }, ...extra.legs }, ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'legs')) }
}

/** The side street cut along the sidewalk's middle. */
function slice(segments: Segment[], type: 'raised-crosswalk' | undefined, label = 'Raised crossing', paint: Partial<StreetFeature> = {}): StreetConfig {
  return {
    kind: 'street',
    length: 120,
    frontage: { left: 'lawn', right: 'lawn' },
    segments,
    features: type ? [{ id: 'xw', type, at: 60, length: 10, detectableWarnings: true, label, ...paint }] : [],
    sections: [{ id: 'walk', label: 'Along the walk', at: 60 }],
  }
}

/** The mouth narrowed to `lanes` ft of roadway between extensions. */
const narrowed = (id: ConfigId, ft: number): Segment[] => {
  const segs = local(id)
  const road = segs.filter(s => s.type === 'travel-lane' || s.type === 'parking').reduce((t, s) => t + s.width, 0)
  const grow = (road - ft) / 2
  return segs.map(s => s.type === 'parking' ? { ...s, width: 0 } : s.type === 'travel-lane' ? { ...s, width: ft } : s.type === 'furnishing' ? { ...s, width: s.width + grow } : s)
}
/** The same narrowing as a change close to the junction only. */
const pinched = (id: ConfigId, ft: number): Leg['near'] => ({ widths: Object.fromEntries(narrowed(id, ft).map(s => [s.id, s.width])) })
/** The sidewalk itself carried across the mouth, for the cross-section. */
const paved = (id: ConfigId): Segment[] => local(id).map(s => s.type === 'travel-lane'
  ? { id: s.id, type: 'sidewalk', width: s.width, label: 'Sidewalk paving cars cross' }
  : s.type === 'furnishing' ? { id: s.id, type: 'sidewalk', width: s.width, label: 'Walkway' } : s)

const setBack = (widths: Record<string, number>): Leg => ({ near: { widths, until: 34, taper: 20 } })
const speeds = (main: string, side: string) => ({ main: `Collector, ${main}`, side: `Local street, ${side}` })

const data: ViewerData = {
  id: 'INT-CSJ-06',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A quiet residential street meets a two-lane Collector at a T. Washington State's raised crosswalk, a state example, crosses the side street: marked, at sidewalk height, starting 6 ft back from the Collector, with ramps at least 6 ft long. The road still reads as road. A STOP sign faces the side street. A driver stops at the line, then climbs the ramp. A person walking turns up to the crosswalk (the drawing doesn't show that bend in the sidewalk) and crosses about 40 ft, with warning strips at both ends. People biking have no lane. The Collector is ${total(collector('baseline'))} ft, the side street ${total(local('baseline'))} ft. Radius 25 ft.`,
      cite: [1, 15, 16, 17, 19, 20],
      config: junction(collector('baseline'), local('baseline'), speeds('30 mph', '25 mph'), { control: 'stop', stopLine: 4, parkingClear: 34, crosswalk: { marking: 'lines', width: 6, setback: 6, raised: true } }, { radius: 25 }),
      section: slice(local('baseline'), 'raised-crosswalk', 'Raised crosswalk', { length: 6, marking: 'lines' }),
    },
    {
      id: 'nacto',
      description: `NACTO's raised crossing with curb extensions. The side street narrows to a 16 ft opening with tight corners, and a ladder crossing sits at sidewalk height. A driver yields to people on the crossing and in the bike lane, then climbs the ramp. A person walks straight across on the level. A person biking carries straight on along the Collector with priority, on a green marked lane that rises to cross the side street. The Collector has 6 ft sidewalks, 7 ft bike lanes, 2 ft buffers and 10 ft lanes, ${total(collector('nacto'))} ft. The side street is ${total(local('nacto'))} ft. The radius, mouth width and ramp are typical.`,
      cite: [2, 5, 21, 22],
      config: junction(collector('nacto'), local('nacto'), speeds('30 mph', '20 mph'), { control: 'yield', curbExtension: true, parkingClear: 22, crosswalk: { marking: 'bars', width: 10, setback: 4, raised: true } }, { radius: 10, bikeCrossing: 'green' }),
      section: slice(narrowed('nacto', 16), 'raised-crosswalk'),
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Minneapolis, for the crossing and side street; the Collector's widths are NACTO's, with a planting strip. A raised crossing with a speed hump shape crosses the side street, its top as wide as the walk plus 1 ft each side, with continental bars, hump markings and a BUMP sign (not drawn). A driver slows over the hump and gives way to people crossing. A person walks across on the level. A person biking carries on along the Collector, on a lane that rises onto the table, with green markings and a detectable edge beside the walk. The Collector is ${total(collector('complete-streets'))} ft and the side street ${total(local('complete-streets'))} ft, its opening drawn at about 20 ft, a typical width (21 ft to cross where the corners flare). No parking within 20 ft of the crosswalk.`,
      cite: [18, 22, 23],
      config: junction(collector('complete-streets'), local('complete-streets'), speeds('30 mph', '20 mph'), { near: pinched('complete-streets', 20), parkingClear: 20, control: 'none', crosswalk: { marking: 'bars', width: 6, setback: 4, raised: true } }, { radius: 10, bikeCrossing: 'green' }),
      section: slice(narrowed('complete-streets', 21).filter(s => s.width > 0), 'raised-crosswalk'),
    },
    {
      id: 'commonway',
      description: `A continuous sidewalk: the Collector's walk and bike lane keep their own surface and level across the side street, and drivers climb a short ramp over them. No crosswalk is painted. A driver turning in or out slows, gives way at the yield sign and triangles, and crosses slowly. A person walks straight on with no step down, past warning strips at both edges of the driven strip. A person biking stays on a raised 7 ft lane, set back 6.5 ft from the car lanes, and has priority. The planting strip widens from 4 to 6.5 ft over 20 ft to make that room. The Collector is ${total(collector('commonway'))} ft midblock, the side street ${total(local('commonway'))} ft. Radius 10 ft. Parking stays 30 ft back on the Collector, 20 ft on the side street.`,
      cite: [11, 12],
      config: junction(collector('commonway'), local('commonway'), speeds('30 mph', '20 mph'), { continuous: true }, { radius: 10, legs: { N: setBack({ 'fs-l': 6.5 }), S: setBack({ 'fs-l': 6.5 }) } }),
      section: slice(paved('commonway'), undefined),
    },
    {
      id: 'dutch',
      description: `A Dutch exit construction: the main street's sidewalk and red cycle track run unbroken across a side street, over precast sloped blocks 35 in (900 mm) deep set in line with the curb. No crossing is painted. By law, anyone driving or riding in or out lets all other traffic go first. A person walks straight on, on a 10 ft sidewalk. A person biking stays on the 8.2 ft one-way track, set back 6.6 ft where the planting widens from 4 ft. The main street is a 30 km/h (19 mph) street with a 21.3 ft (6.50 m) brick roadway, ${total(dutchMain)} ft midblock. The side street is a 16.4 ft brick roadway with 6.6 ft sidewalks.`,
      cite: [4, 6, 8, 11, 24, 25],
      config: junction(dutchMain, local('dutch'), { main: 'Main street, 30 km/h', side: 'Local street, 30 km/h' }, { continuous: true, control: 'none' }, { radius: 10, bikeCrossing: 'red', legs: { N: setBack({ 'fs-l': 6.6 }), S: setBack({ 'fs-l': 6.6 }) } }),
      section: slice(paved('dutch'), undefined),
    },
  ],
}

export default data
