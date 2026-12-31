import type { LegsJunction } from '$lib/viewer/junction/types'
import { compile } from '$lib/viewer/junction/compile'
import type { ConfigEntry, ConfigId, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import artData from './art-def-01'
import colData from './col-def-01'
import roundabout from './int-rab-01'
import { arterialLeg, pockets } from './int-sig-03'
import turbo from './int-trb-02'

// Signal-to-roundabout conversion, RFT-INT-01. Citation numbers are this
// page's own References.
//
// After: the target pattern's own Commonway System drawing, imported whole:
// int-rab-01.ts for two Collectors, int-trb-02.ts (underpass) for two busy
// Arterials, which the page and docs/decisions.md start from above 25,000
// vehicles a day. Never a red light.
// Before: a plain signal on the Baseline strips of col-def-01.ts (no parking),
// or of art-def-01.ts (Suburban, 45 mph, two lanes each way) with left-turn
// pockets, as int-sig-03.ts builds them.
// TYPICAL (not sourced): the whole before junction: the 25 ft corner radius,
// 10 ft two-line crosswalks 18 ft back, 4 ft stop lines, the 150 ft pocket and
// turns on red. The before is drawn to the same scale as the after.

const pick = (data: ViewerData, id: ConfigId, when: Record<string, string>): Segment[] => {
  const e = data.configs.find(c => c.id === id && Object.entries(when).every(([k, v]) => c.when?.[k] === v))!
  return (e.config as StreetConfig).segments.filter(s => s.width > 0)
}
const collector = pick(colData, 'baseline', { parking: 'none' })
const arterial = pockets(pick(artData, 'baseline', { place: 'suburban', lanes: 'two' }))

const ftSum = (segs: Segment[]) => Math.round(segs.reduce((t, s) => t + s.width, 0) * 10) / 10
const width = (segs: Segment[], id: string) => segs.find(s => s.id === id)!.width

const rab = roundabout.configs.find(c => c.id === 'commonway')!
const trb = turbo.configs.find(c => c.id === 'commonway' && c.when?.bikes === 'under')!

/** A plain signal, framed like the drawing it turns into. */
function signal(segs: Segment[], name: string, after: ConfigEntry, legs: LegsJunction['legs']): LegsJunction {
  const { wide, narrow } = compile(after.config as Parameters<typeof compile>[0])
  return {
    kind: 'intersection',
    form: 'legs',
    main: segs,
    side: segs,
    names: { main: name, side: name },
    control: 'signal',
    radius: 25,
    bikeCrossing: 'dots',
    crosswalk: { marking: 'lines', width: 10, setback: 18 },
    legs,
    view: wide,
    phoneView: narrow,
  }
}

// The slice across the west leg at its crosswalk, as in the after.
function slice(segs: Segment[]): StreetConfig {
  return {
    kind: 'street',
    frontage: { left: 'lawn', right: 'lawn' },
    length: 120,
    // Nothing stands in the walking line at the crosswalk.
    segments: segs.filter(s => s.width > 0).map(({ items, ...s }) => s),
    features: [{ id: 'xw', type: 'crosswalk', at: 60, length: 10, marking: 'lines', detectableWarnings: true }],
    sections: [{ id: 'crossing', label: 'At the crosswalk', at: 60 }],
  }
}

// At the west leg's crosswalk the pocket is open and the median gives up its room.
const REFUGE = width(arterial, 'md') - 10
const artSlice = slice(arterial.map(s => s.id === 'left-r' ? { ...s, width: 10 } : s.id === 'md' ? { ...s, width: REFUGE } : s))
const artCurbToCurb = ftSum(artSlice.segments.filter(s => s.type !== 'sidewalk' && s.type !== 'furnishing'))

const pocketLeg = (side: 'E' | 'W') => arterialLeg(side, { refuge: REFUGE })

const data: ViewerData = {
  id: 'RFT-INT-01',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [
    {
      id: 'roads',
      label: 'Which streets meet',
      default: 'collectors',
      options: [
        { id: 'collectors', label: 'Two Collectors' },
        { id: 'arterials', label: 'Two busy Arterials' },
      ],
      why: { href: '#applicability-and-thresholds', label: 'More on where this applies' },
    },
  ],
  configs: [
    {
      id: 'before',
      when: { roads: 'collectors' },
      description: `A typical corner, not a real one: two two-lane Collector streets cross at a traffic signal. Drivers, and people walking and biking, take turns as the light changes. Drivers may turn right on red. A person walks across on the walk light, while turning cars may cross the same crosswalk. There is no bike lane, so people biking share the lanes with cars. Each lane is ${width(collector, 'ln-l')} ft, each sidewalk ${width(collector, 'sw-l')} ft, and the corners have a 25 ft radius. Each street is ${ftSum(collector)} ft between the sidewalks' outer edges.`,
      config: signal(collector, 'Collector, 30 mph', rab, { N: {}, E: {}, S: {}, W: {} }),
      section: slice(collector),
    },
    {
      id: 'before',
      when: { roads: 'arterials' },
      description: `A typical corner, not a real one: two Suburban Arterials at 45 mph cross at a traffic signal, each with two lanes each way and a left-turn pocket about 150 ft long. Drivers may turn right on red. People biking use painted bike lanes, dotted across the middle. A person walking goes on the walk light over a painted bike lane and two ${width(arterial, 'ln-l')} ft lanes to a ${REFUGE} ft median beside the pocket, then over the pocket, two more lanes and a bike lane: ${artCurbToCurb} ft from curb to curb. Each street is ${ftSum(arterial)} ft between the sidewalks' outer edges.`,
      config: signal(arterial, 'Arterial, 45 mph', trb, { E: pocketLeg('E'), W: pocketLeg('W'), N: pocketLeg('E'), S: pocketLeg('W') }),
      section: artSlice,
    },
    {
      id: 'after',
      when: { roads: 'collectors' },
      description: `A one-lane roundabout replaces the signal, and there is never a red light. Drivers yield on the way in, and yield again to people walking and biking at every leg. A person biking leaves the street for a 7 ft one-way path, rides counterclockwise and crosses each leg about 20 ft from the circle. A person walking crosses just behind, on a raised crossing: the bike path, a planted strip, one lane, an 8 ft island, the other lane, strip and path. The circle is 120 ft across, far wider than the old ${ftSum(collector)} ft street, so this takes real construction and often some corner land. One lane is planned for up to about 25,000 vehicles a day.`,
      cite: [3, 4],
      config: rab.config,
      section: rab.section,
    },
    {
      id: 'after',
      when: { roads: 'arterials' },
      description: `Where more than 25,000 vehicles a day pass through two Arterials, a turbo-roundabout replaces the signal, and there is never a red light. It needs written reasons, like any roundabout with more than one lane. Drivers choose a lane before entering and don't change it in the circle. One road is treated as the smaller, with a single exit lane each way. People biking pass under each leg while the road rises over them (the rise is not drawn). A person walking crosses a raised crossing with a flashing beacon: two lanes, an 8 ft refuge island, then the other side. The crossing itself gets narrower, but the circle is about 186 ft across, so this takes real construction and often some corner land.`,
      cite: [3, 4],
      config: trb.config,
      section: trb.section,
    },
  ],
}

export default data
