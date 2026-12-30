import col from './col-def-01'
import type { IntersectionConfig, LegsJunction } from '$lib/viewer/junction/types'
import type { ConfigId, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// All-Way Stop, INT-AWS-04. Citation numbers are the page's References.
// Two Default Collector streets meet (col-def-01.ts, no parking, one-way bike
// lanes, Commonway next to the sidewalk). No Dutch version: no Dutch source
// describes stopping every approach [5, 6].
//
// Sourced or decided: STOP on all four legs, stop line 4 ft before the
// crosswalk [1]; New Jersey's 30 ft radius for a minor collector [17];
// Washington's 30 ft of no parking before a stop sign [18]; NACTO's raised
// intersection where a stop stays on a bikeway [7]; Minneapolis's crosswalk
// bars, 10 ft stop bar and 30 ft of no parking [19]; Commonway's ladder
// crosswalks and its bike crossing behind the planting strip.
// TYPICAL (not sourced): the 10 ft radius on NACTO, Minneapolis and
// Commonway, crosswalk widths (6 ft on the baseline is the federal minimum)
// and setbacks, NACTO's 8 ft stop bar setback, ramp length, and the dashed
// green markings.
//
// The drawing can't show: the ALL WAY plaque (named in the label).

const street = (id: ConfigId): Segment[] => {
  const e = col.configs.find(c => c.id === id && (!c.when || ((c.when.parking ?? 'none') === 'none' && (c.when.bikeway ?? 'one-way') === 'one-way' && (c.when.bikes ?? 'sidewalk') === 'sidewalk')))!
  return (e.config as StreetConfig).segments.filter(s => s.width > 0)
}
const total = (id: ConfigId) => Math.round(street(id).reduce((t, s) => t + s.width, 0) * 10) / 10

const sign = 'STOP sign with ALL WAY plaque'
function junction(id: ConfigId, extra: Partial<LegsJunction>): IntersectionConfig {
  const s = street(id)
  return {
    kind: 'intersection',
    form: 'legs',
    main: s,
    side: s,
    names: { main: 'Collector, 30 mph', side: 'Collector, 30 mph' },
    control: 'all-way-stop',
    labels: { 'control:N': sign, 'control:E': sign, 'control:S': sign, 'control:W': sign },
    ...extra,
  }
}
const stopLines = (ft: number) => ({ N: { stopLine: ft }, E: { stopLine: ft }, S: { stopLine: ft }, W: { stopLine: ft } })

/** The south leg cut through its crosswalk. */
function slice(id: ConfigId, raised = false): StreetConfig {
  return {
    kind: 'street',
    length: 120,
    frontage: { left: 'lawn', right: 'lawn' },
    segments: street(id),
    features: [{ id: 'xw', type: raised ? 'raised-crosswalk' : 'crosswalk', at: 60, detectableWarnings: true, ...(id === 'baseline' ? { length: 6, marking: 'lines' as const } : { length: 10 }), ...(raised ? { label: 'Raised junction' } : {}) }],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
  }
}

const data: ViewerData = {
  id: 'INT-AWS-04',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `Two Collector streets with similar traffic cross, and every leg has a STOP sign with an ALL WAY plaque. A driver stops at the line, 4 ft before the crosswalk, and goes in turn. A person on foot crosses between two painted lines, 6 ft apart, set 10 ft back from the corner, about 35 ft over two 12 ft lanes and the flare of a 30 ft curb radius. A person biking has no lane: they stop and take their turn in traffic. Each street is 4 ft sidewalk, 12 ft lane, 12 ft lane, 4 ft sidewalk, ${total('baseline')} ft in all. No parking within 30 ft before a stop sign. Crosswalk setback is typical.`,
      cite: [1, 17, 18, 20, 21],
      config: junction('baseline', { radius: 30, crosswalk: { marking: 'lines', width: 6, setback: 10 }, legs: stopLines(4) }),
      section: slice('baseline'),
    },
    {
      id: 'nacto',
      description: `The same corner with bike lanes and narrower lanes, the whole junction raised to sidewalk height with a ramp on each leg. Every leg stops, at a bar 8 ft before a ladder crosswalk. A driver climbs the ramp, having stopped, and crosses slowly. A person walks across on the level, about 41 ft. A person biking rides a 7 ft lane behind a 2 ft buffer with posts, stops at the bar, then follows the dashed green crossing through the junction. Each street: 6 ft sidewalks, 7 ft bike lanes, 2 ft buffers and two 10 ft lanes, ${total('nacto')} ft in all. Parking would end 20 to 50 ft from the corner. The radius, ramp, crosswalk width and markings are typical.`,
      cite: [7, 20, 22, 23],
      config: junction('nacto', { radius: 10, raised: true, bikeCrossing: 'green', crosswalk: { marking: 'bars', width: 10, setback: 0 }, legs: stopLines(8) }),
      section: slice('nacto', true),
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Minneapolis, for the corner; the street widths are NACTO's, with a planting strip. A flat corner with a STOP sign on every leg. The crosswalk has high-visibility bars, and the stop bar sits 10 ft before it, the city's usual distance at signals and midblock. A driver stops at the bar and goes in turn. A person walks on a 6 ft sidewalk, past a 4 ft planting strip, and crosses about 39 ft: two bike lanes, two buffers and two 10 ft lanes. A person biking rides a 7 ft lane, stops, then follows the dashed green crossing straight through. ${total('complete-streets')} ft in all. No parking within 30 ft of a stop sign. The radius and crosswalk width are typical.`,
      cite: [19, 22, 23],
      config: junction('complete-streets', { radius: 10, bikeCrossing: 'green', crosswalk: { marking: 'bars', width: 10, setback: 2 }, legs: stopLines(10) }),
      section: slice('complete-streets'),
    },
    {
      id: 'commonway',
      description: `An all-way stop belongs here only where one already works well, or as a step toward a roundabout. Every leg has a STOP sign. A driver stops at a line behind a ladder crosswalk set well back, then goes in turn. A person biking stays on a raised 7 ft lane beside the sidewalk, behind a 4 ft planting strip, and crosses each street on a green crossing, ahead of the walkers' crosswalk. A person walks on a 6 ft sidewalk and crosses bike lane, strip and two 10 ft lanes. Each street is ${total('commonway')} ft in all. No parking within 30 ft of a crossing. Radius 10 ft. The bike crossing and crosswalk positions follow from these strips.`,
      cite: [1],
      config: junction('commonway', { radius: 10, crosswalk: { marking: 'bars', width: 10, setback: 11 }, legs: stopLines(4) }),
      section: slice('commonway'),
    },
  ],
}

export default data
