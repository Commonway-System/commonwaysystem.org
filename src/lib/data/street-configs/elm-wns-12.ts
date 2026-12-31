import type { Device, FacesConfig } from '$lib/viewer/faces/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Warning Sign, ELM-WNS-12. Citation numbers are this page's own References.
//
// Sourced or decided:
//   design first, then sign; a danger sign only where the hazard can't be seen
//   well enough or in time [2]; as few as possible [3]; 200 ft ahead for a
//   possible stop at 30 mph [5]; a warning is not a rule [1]; no study of
//   pedestrian warning signs was read (page).
//   The raised crosswalk is the Commonway default at 30 mph or less with two or
//   three lanes and under 9,000 vehicles a day (docs/decisions.md, 2026-12-31).
// TYPICAL, not sourced: the crossing as the thing warned of, its use of the
//   table's "possible stop" distance, the AHEAD plate and arrow plate, the
//   fluorescent yellow-green, lane and sidewalk widths, where the post at the
//   crossing stands, and the whole "sign alone" version.

const warn: Device = { id: 'warn', type: 'sign', sign: { kind: 'warning', shows: 'pedestrian', lime: true } }
const faces = (means: string): FacesConfig => ({
  kind: 'faces',
  faces: [
    { id: 'ahead', who: 'Drivers see, ahead', post: true, shows: [warn, { id: 'plate', type: 'sign', sign: { kind: 'plaque', text: 'AHEAD', lime: true } }] },
    { id: 'there', who: 'Drivers see, at the crossing', post: true, shows: [{ ...warn, id: 'warn2' }, { id: 'arrow', type: 'sign', sign: { kind: 'arrow-plaque', side: 'left', lime: true } }] },
  ],
  steps: [{ id: 'still', means }],
})

// The crosswalk's middle is at x 225. Drivers in the lower lane head toward it.
const XW = 225
const plan = (raised: boolean): SiteConfig => ({
  kind: 'site',
  size: [245, 52],
  streets: [{
    id: 'st', along: 'x', at: 4, cast: 'none',
    segments: [
      { id: 'sw-l', type: 'sidewalk', width: 6 },
      { id: 'fs-l', type: 'furnishing', width: 6 },
      { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
      { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
      { id: 'fs-r', type: 'furnishing', width: 6 },
      { id: 'sw-r', type: 'sidewalk', width: 6 },
    ],
    features: [raised
      ? { id: 'xw', type: 'raised-crosswalk', at: XW, length: 10, marking: { style: 'bars', bar: 2, clear: true }, label: 'Raised crosswalk', warningDepth: 3 }
      : { id: 'xw', type: 'crosswalk', at: XW, length: 10, marking: { style: 'bars', bar: 2, clear: true }, label: 'Crosswalk' }],
  }],
  ramps: raised ? [] : [
    { id: 'a', shape: 'straight', at: [XW, 16], up: 'up', width: 5, sides: 'curb', landing: 5 },
    { id: 'b', shape: 'straight', at: [XW, 36], up: 'down', width: 5, sides: 'curb', landing: 5 },
  ],
  things: [
    { id: 'adv', type: 'sign', at: [XW - 205, 38.5], label: 'Advance warning sign', rank: 1 },
    { id: 'at1', type: 'sign', at: [XW - 7, 38.5], label: 'Sign at the crossing', rank: 2 },
    { id: 'at2', type: 'sign', at: [XW + 7, 13.5] },
  ],
  figures: [
    { who: 'sedan', at: [60, 31], turn: 270 },
    { who: 'walker', at: [XW, 40], turn: 180 },
  ],
  spans: [{ id: 'd', from: [XW - 205, 28], to: [XW - 5, 28], label: 'Ahead', rank: 1 }],
})

const data: ViewerData = {
  id: 'ELM-WNS-12',
  views: [
    { id: 'signs', label: 'What drivers see', kind: 'faces' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Sign alone',
      shortLabel: 'Sign alone',
      description: 'A typical example, not from a source: warning signs and nothing else. A flat marked crosswalk crosses a two-lane street, with a fluorescent yellow-green crossing sign 200 ft ahead of it and another at the crossing. Nothing on the street itself makes a driver slow down. A warning sign gives notice; it sets no rule. The federal manual asks for as few warning signs as possible, because unnecessary ones breed disrespect for all signs. No study of what pedestrian warning signs do was read. The drawing shows one direction of travel; the other needs its own signs.',
      cite: [1, 3],
      faces: faces('The signs ask drivers to watch for people, and the street looks the same as before.'),
      config: plan(false),
    },
    {
      id: 'commonway',
      description: 'Design first, then sign. Here the crosswalk is raised, so cars climb a ramp to cross it, on a two-lane street at 30 mph with under 9,000 vehicles a day. The signs add notice of what a driver might not see in time, such as a crossing past a bend or crest. The advance sign stands on the right, 200 ft ahead, the federal guide distance for a possible stop at 30 mph. A second sign with an arrow stands at the crossing. Leave the advance sign out where drivers can see the crossing in time. The drawing shows one direction of travel.',
      cite: [2, 3, 5],
      faces: faces('The street has already been changed to slow drivers, and the signs give notice of the crossing.'),
      config: plan(true),
    },
  ],
}

export default data
