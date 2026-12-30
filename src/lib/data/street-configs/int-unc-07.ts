import loc from './loc-def-01'
import type { IntersectionConfig } from '$lib/viewer/junction/types'
import type { ConfigId, StreetConfig, ViewerData } from '$lib/viewer/types'

// Uncontrolled, INT-UNC-07. Citation numbers are the page's References.
// Two Default Local streets meet (loc-def-01.ts, same version), four legs.
//
// Sourced or decided: no signs or lines (federal factors [2]); NACTO's small
// traffic circle [3] with 15 ft clear from the corner to the circle, and its
// 20 to 25 ft of clear curb [9]; New Jersey's 25 ft curb radius [11];
// Washington's 20 ft of no parking by a crosswalk [12]; Minneapolis's 20 ft
// [13]; Commonway's 8 ft radius, inside its 5 to 10 ft, and no paint.
// Worked out: the circle's 21 ft across.
// TYPICAL (not sourced): the 10 ft radius on the NACTO, Minneapolis and Dutch
// drawings, and NACTO's 6 ft crosswalks at the corners.
//
// The drawing can't show: sight triangles or the corner street light.

const street = (id: ConfigId) => loc.configs.find(c => c.id === id)!.config as StreetConfig

function junction(id: ConfigId, speed: string, extra: Partial<Extract<IntersectionConfig, { form: 'legs' }>>): IntersectionConfig {
  const s = street(id)
  const name = `Local street, ${speed}`
  return { kind: 'intersection', form: 'legs', main: s.segments, side: s.segments, names: { main: name, side: name }, control: 'none', ...extra }
}

/** The west leg where it is cut for the cross-section: the Local street, no paint. */
function slice(id: ConfigId, marked = false): StreetConfig {
  return {
    kind: 'street',
    length: 120,
    frontage: { left: 'lawn', right: 'lawn' },
    segments: street(id).segments,
    features: marked ? [{ id: 'xw', type: 'crosswalk', at: 60, length: 6, detectableWarnings: true }] : [],
    sections: [{ id: 'corner', label: 'At the corner', at: 60 }],
  }
}

const unmarked = (width: number) => ({ marking: 'none' as const, width })
/** Parked cars stay this far from each crossing. */
const clear = (ft: number) => ({ N: { parkingClear: ft }, E: { parkingClear: ft }, S: { parkingClear: ft }, W: { parkingClear: ft } })
const total = (id: ConfigId) => Math.round(street(id).segments.reduce((t, s) => t + s.width, 0) * 10) / 10

const data: ViewerData = {
  id: 'INT-UNC-07',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `Two small residential streets cross with no signs, lines or painted crosswalks. State law says who goes first: in Washington, a state example, the driver on the left yields. A person walks to the corner, checks both ways, and crosses from curb ramp to curb ramp, with a warning strip at each end. The wide corners stretch that crossing to about 40 ft, on a street 28 ft wide. A person biking shares the road. Each street is New Jersey's: 4 ft sidewalks, 7 ft planted strips, 7 ft of parking on one side and a 21 ft traveled way, ${total('baseline')} ft in all. Curb radius 25 ft. No parking within 20 ft of a crossing. New York, another state example, clears views 115 ft along each street at 25 mph.`,
      cite: [2, 6, 8, 11, 12],
      config: junction('baseline', '25 mph', { radius: 25, crosswalk: unmarked(4), legs: clear(20) }),
      section: slice('baseline'),
    },
    {
      id: 'nacto',
      description: `A NACTO layout, not the federal one: a small planted traffic circle, about 21 ft across, in the middle of two streets with no signs. Drivers slow and steer around it, leaving about 15 ft between the corner and the circle. A person crosses at a marked crosswalk at the corner, about 33 ft curb to curb. A person biking shares the road and rides around the circle. Sidewalks are 6 ft, planted strips 4 ft, parking 7 ft on both sides and the shared travel way 16 ft, ${total('nacto')} ft in all. Trees stand at least 5 ft from the corner, and parking stays 20 to 25 ft back. The 10 ft curb radius and 6 ft crosswalk width are typical.`,
      cite: [3, 9, 16],
      config: junction('nacto', '20 mph', { radius: 10, trafficCircle: 21, crosswalk: { marking: 'bars', width: 6, setback: 2 }, legs: clear(20) }),
      section: slice('nacto', true),
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Minneapolis. Two neighborhood streets cross with a tight corner, no circle and no paint. Minneapolis would often put a traffic circle with yield signs here, which is a different kind of control, so it isn't drawn. Drivers follow the state's right of way rule. A person crosses 30 ft of roadway from curb ramp to curb ramp. A person biking shares the road. Sidewalks are 6 ft, planted strips 6.5 ft, parking 7 ft on both sides and the shared roadway 16 ft, ${total('complete-streets')} ft in all. No parking within 20 ft of a crossing. The city asks for the smallest practical curb radius; 10 ft is typical.`,
      cite: [13, 14],
      config: junction('complete-streets', '20 mph', { radius: 10, crosswalk: unmarked(6), legs: clear(20) }),
      section: slice('complete-streets'),
    },
    {
      id: 'commonway',
      description: `Two quiet Local streets cross with no signs and no paint. Use this only where about 150 or fewer vehicles a day enter, views are clear and no crosswalk is marked. State law says who goes first. A person checks both ways and crosses a 20 ft roadway, down one straight curb ramp and up the other, each lined up with the crossing and marked with a warning strip. A person biking shares the road. Corners are tight, at an 8 ft radius, so turning drivers slow. Sidewalks are 6 ft behind 6 ft planted strips, ${total('commonway')} ft in all. Parking stays 20 ft back from a crossing. Trees stand 5 ft or more from the corner, and other plants within 30 ft stay under 2 ft.`,
      cite: [1, 2],
      config: junction('commonway', '20 mph', { radius: 8, crosswalk: unmarked(6), legs: clear(20) }),
      section: slice('commonway'),
    },
    {
      id: 'dutch',
      description: `Two Dutch 30 km/h (19 mph) local streets cross on brick with no signs or markings. Drivers and riders give way to anyone coming from their right. Trams go first, and an unpaved road yields to a paved one. A person crosses a 16.4 ft (5.00 m) roadway wherever it suits them; no crosswalk is painted. A person biking shares the brick roadway and follows the same rule. A 6.6 ft (2.00 m) sidewalk runs on each side, ${total('dutch')} ft (9.00 m) in all. The street widths are Utrecht's residential profile. The curb radius, drawn at 10 ft (3 m), is typical.`,
      cite: [5, 7, 15],
      config: junction('dutch', '30 km/h', { radius: 10, crosswalk: false }),
      section: slice('dutch'),
    },
  ],
}

export default data
