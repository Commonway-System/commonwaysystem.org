import col from './col-dth-07'
import loc from './loc-def-01'
import type { IntersectionConfig, Leg, LegsJunction } from '$lib/viewer/junction/types'
import type { ConfigId, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Stop / Yield (Two-Way), INT-SYD-05. Citation numbers are the page's
// References. Two Default Local streets (loc-def-01.ts, same version): the
// north and south legs stop. The Dutch drawing instead puts a 30 km/h main
// street (col-dth-07.ts, Dutch) east to west, and the Local streets yield.
//
// Sourced or decided: STOP on the minor road [1]; stop line 4 ft before the
// crossing [1]; New Jersey's 25 ft radius [15]; Washington's 30 ft of no
// parking before a stop sign and 20 ft by a crosswalk [16]; NACTO's raised
// crosswalks and curb extensions [9], stop bar 8 ft back [2], 20 to 25 ft of
// clear curb [7]; Minneapolis's parking distances [17]; Commonway's 8 ft
// radius (inside 5 to 10 ft), crosswalks on the stopped legs only; the Dutch
// shark teeth and raised junction [5].
// Worked out: the Dutch planted strip widens from 4 to 6.6 ft, so the cycle
// track crosses set back.
// TYPICAL (not sourced): the 10 ft radius on NACTO and Minneapolis, the 13 ft
// Dutch radius, crosswalk widths and setbacks, ramp lengths.
//
// The drawing can't show: the Dutch give-way sign's own shape and colors.

type Extra = Partial<LegsJunction>

const local = (id: ConfigId) => (loc.configs.find(c => c.id === id)!.config as StreetConfig).segments
const dutchMain = (col.configs.find(c => c.id === 'dutch')!.config as StreetConfig).segments
const total = (segs: Segment[]) => Math.round(segs.reduce((t, s) => t + s.width, 0) * 10) / 10

function junction(main: Segment[], side: Segment[], names: { main: string, side: string }, extra: Extra): IntersectionConfig {
  return { kind: 'intersection', form: 'legs', main, side, names, control: 'two-way-stop', ...extra }
}
const us = (id: ConfigId, speed: string, extra: Extra) => junction(local(id), local(id), { main: `Local street, ${speed}`, side: `Local street, ${speed}, stops` }, extra)

/** `stopped` on the north and south legs, `through` on the east and west. */
const legs = (stopped: Leg, through: Leg) => ({ N: stopped, S: stopped, E: through, W: through })

/** A leg cut through its crosswalk. */
function slice(segments: Segment[], marked: boolean, raised = false): StreetConfig {
  return {
    kind: 'street',
    length: 120,
    frontage: { left: 'lawn', right: 'lawn' },
    segments,
    features: marked ? [{ id: 'xw', type: raised ? 'raised-crosswalk' : 'crosswalk', at: 60, length: 10, detectableWarnings: true, ...(raised ? { label: 'Raised crosswalk' } : {}) }] : [],
    sections: [{ id: 'crossing', label: 'Across a stopped street', at: 60 }],
  }
}

// NACTO's extensions take the parking lanes beside the crossing on the stopped legs.
const extended = local('nacto').flatMap((s): Segment[] => s.type !== 'parking'
  ? [s]
  : [{ ...s, type: 'furnishing', label: 'Curb extension' }])

const strip = { 'fs-l': 6.6, 'fs-r': 6.6 }
const setBack: Leg = { near: { widths: strip, until: 40, taper: 20 }, control: 'none' }
const dutchSection = dutchMain.map(s => s.type === 'furnishing' ? { ...s, width: 6.6 } : s)

const data: ViewerData = {
  id: 'INT-SYD-05',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `Two small residential streets cross. The north and south legs have STOP signs; the east and west legs keep moving. A driver stops at the line, 4 ft before the unpainted crossing, then goes when it is clear. A person on foot crosses from curb ramp to curb ramp, about 40 ft because the wide corners stretch it. Across the through street nobody has to stop, so they wait for a gap or for a driver to yield. A person biking shares the road and stops at the sign. Each street: 4 ft sidewalks, 7 ft planted strips, parking on one side and a 21 ft traveled way, ${total(local('baseline'))} ft in all. Radius 25 ft. No parking within 30 ft before the stop sign or 20 ft of a crosswalk.`,
      cite: [1, 15, 16],
      config: us('baseline', '25 mph', { radius: 25, crosswalk: { marking: 'none', width: 4 }, legs: legs({ parkingClear: 34 }, { stopLine: false }) }),
      section: slice(local('baseline'), false),
    },
    {
      id: 'nacto',
      description: `The two stopped legs become a gateway. STOP signs face north and south, with a stop bar 8 ft before a raised ladder crosswalk. Curb extensions take the parking lanes there, leaving a 16 ft opening. A driver stops, then climbs onto the crossing at sidewalk height. A person walks straight across on the level. East and west traffic doesn't stop, so people crossing that street wait for a gap. A person biking shares the road. Sidewalks are 6 ft, planted strips 4 ft, ${total(local('nacto'))} ft in all. Parking stays 20 to 25 ft from the corner. The 10 ft radius, 10 ft crosswalk width and ramp length are typical.`,
      cite: [2, 7, 9, 20],
      config: us('nacto', '20 mph', { radius: 10, legs: legs({ curbExtension: true, stopLine: 8, crosswalk: { marking: 'bars', width: 10, setback: 2, raised: true }, parkingClear: 22 }, { crosswalk: { marking: 'none', width: 6 }, parkingClear: 22 }) }),
      section: slice(extended, true, true),
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Minneapolis. STOP signs face the north and south legs. No crossing is painted and no stop bar drawn, since the guide ties stop bars to marked crosswalks. A driver stops at the sign, then goes. A person walks from curb ramp to curb ramp across 30 ft. Across the east and west street they wait for a gap. A person biking shares the road. Sidewalks are 6 ft, planted strips 6.5 ft, parking 7 ft on both sides and the roadway 16 ft, ${total(local('complete-streets'))} ft in all. No parking within 30 ft of a stop sign, or 20 ft of a crosswalk on the through street. The 10 ft radius is typical.`,
      cite: [17],
      config: us('complete-streets', '20 mph', { radius: 10, crosswalk: { marking: 'none', width: 6 }, legs: legs({ stopLine: false, parkingClear: 35 }, {}) }),
      section: slice(local('complete-streets'), false),
    },
    {
      id: 'commonway',
      description: `Two Local streets with STOP signs on the north and south legs. At the next corner along, the signs face the other way. Ladder crosswalks 10 ft wide are painted only across the stopped legs, with the stop line 4 ft behind. A driver stops at the line, then goes. A person walks on a painted crossing over the stopped street, 20 ft wide, on one straight ramp each side. Across the east and west street the crossing is unpainted and they wait for a gap. A person biking shares the road. Sidewalks 6 ft, planted strips 6 ft, ${total(local('commonway'))} ft in all. Radius 8 ft. Parking stays 20 ft back.`,
      cite: [1],
      config: us('commonway', '20 mph', { radius: 8, legs: legs({ crosswalk: { marking: 'bars', width: 10, setback: 4 }, parkingClear: 20 }, { crosswalk: { marking: 'none', width: 6 }, parkingClear: 20 }) }),
      section: slice(local('commonway'), true),
    },
    {
      id: 'dutch',
      description: `Dutch local streets don't stop or yield to each other this way, so this shows a 30 km/h (19 mph) main street running east and west. The side streets yield: shark teeth and a give-way sign at each mouth, on a raised junction. A driver from the side slows and gives way. A person walking crosses the side street on the level. A person biking rides the main street's red one-way tracks straight through, with priority. The main street has 10 ft sidewalks, 8.2 ft tracks, planted strips widened from 4 to 6.6 ft at the corner and a 21.3 ft (6.50 m) brick roadway, ${total(dutchMain)} ft in all midblock. Side streets: a 16.4 ft brick roadway and 6.6 ft sidewalks.`,
      cite: [5, 18, 19],
      config: junction(dutchMain, local('dutch'), { main: 'Main street, 30 km/h', side: 'Local street, 30 km/h, yields' }, {
        control: 'yield',
        radius: 13,
        crosswalk: false,
        bikeCrossing: 'red',
        raised: { surface: 'brick-red' },
        legs: { E: setBack, W: setBack },
      }),
      section: { ...slice(dutchSection, false), sections: [{ id: 'main', label: 'Across the main street', at: 60 }] },
    },
  ],
}

export default data
