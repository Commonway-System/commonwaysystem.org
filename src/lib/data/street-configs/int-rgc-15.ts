import col from './col-def-01'
import type { ConfigId, StreetConfig, ViewerData } from '$lib/viewer/types'

// Railroad Grade Crossing, INT-RGC-15. Citation numbers are the page's
// References. The two-lane Default Collector (col-def-01.ts, no parking,
// one-way bike lanes) crosses one freight track at 90 degrees. NACTO has no
// layout and no Dutch source gives one, so both are left out.
//
// Sourced or decided: right angle [1, 6]; walking surface level with the
// rails, gap 3 in on freight lines [8, 9]; warning strips 2 ft deep, at least
// 12 ft from the nearest rail [10, 8]; pedestrian gates optional for freight
// with few walkers [10].
// TYPICAL (not sourced): the gates 15 ft and the stop lines 20 ft from the
// nearest rail (the renderer's distances), flashing lights on the gate posts, the
// short arm that closes the bike lane from the same post,
// the pavement marking's place, and the track itself.
//
// The drawing can't show: crossbuck and advance warning signs.

const AT = 120

function street(id: ConfigId): StreetConfig {
  const e = col.configs.find(c => c.id === id && (!c.when || ((c.when.parking ?? 'none') === 'none' && (c.when.bikeway ?? 'one-way') === 'one-way' && (c.when.bikes ?? 'sidewalk') === 'sidewalk')))!
  const c = e.config as StreetConfig
  return {
    kind: 'street',
    length: 240,
    frontage: { left: 'lawn', right: 'lawn' },
    segments: c.segments.filter(s => s.width > 0),
    features: [{ id: 'rr', type: 'cross-street', at: AT, crossStreet: { carries: 'rail', gates: 'drivers' } }],
    sections: [{ id: 'approach', label: 'Just before the gate', at: 100 }],
  }
}

const total = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10
const rightOfWay = (c: StreetConfig) => `Right of way: ${total(c)} ft.`

const baseline = street('baseline')
const county = street('complete-streets')
const commonway = street('commonway')

const data: ViewerData = {
  id: 'INT-RGC-15',
  views: [
    { id: 'plan', label: 'Top down', kind: 'plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A two-lane street crosses one freight track at a right angle, using federal figures. Flashing lights and gates stop drivers when a train is coming; the arm closes their half of the road. Drivers wait at a stop line 20 ft from the nearest rail, behind a gate 15 ft from it (both typical), after an X-and-two-R's pavement marking. A person walks on a 4 ft sidewalk, over a 2 ft strip of raised domes at least 12 ft from the rail, then across a level surface with a gap of 3 in at most beside each rail, and checks for trains. Two 12 ft lanes, no bike lanes. ${rightOfWay(baseline)}`,
      cite: [1, 8, 10],
      config: baseline,
    },
    {
      id: 'complete-streets',
      description: `A county guide for the crossing surface, not Complete Streets coalition policy: Montgomery County, Maryland, on a wider street. One freight track crosses at a right angle. Lights and gates stop drivers, at a stop line 20 ft from the nearest rail. A person walks on a 6 ft sidewalk, over warning strips across its full width, then across the rails, with a gap of 3 in at most. A person biking rides a 7 ft protected lane straight over the track at a right angle; a short gate arm (typical) closes the lane too. A 4 ft planting strip on each side, 10 ft lanes. Gate and stop line distances are typical. ${rightOfWay(county)}`,
      cite: [9, 10],
      config: county,
    },
    {
      id: 'commonway',
      description: `One freight track crosses at a right angle. Road gates and flashing lights stop drivers 20 ft from the nearest rail (typical), and there are no gates for people walking, which suits freight trains and few walkers. Where many people walk or trains are fast, add gates with a way out. A person walks on a 6 ft sidewalk, over a 2 ft warning strip at least 12 ft from the rail, and across a level surface with a gap of 3 in at most. A person biking stays on a raised 7 ft lane, level with the rails, and crosses squarely; a short gate arm (typical) closes the lane too. Planting strips 4 ft, lanes 10 ft. ${rightOfWay(commonway)}`,
      cite: [8, 10],
      config: commonway,
    },
  ],
}

export default data
