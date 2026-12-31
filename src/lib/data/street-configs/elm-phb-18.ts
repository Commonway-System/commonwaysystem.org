import type { FacesConfig, FaceStep, ButtonState, HybridState, PedestrianState } from '$lib/viewer/faces/types'
import type { SiteArea, SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Pedestrian Hybrid Beacon, ELM-PHB-18. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   the page's five steps; a marked crosswalk, a stop line and a walk signal at
//   each end; two beacons facing each direction, over the road above 35 mph; no
//   parking or blocked view 100 ft before and 20 ft after; never at a
//   roundabout; no bike signal faces [2]; a walk signal people can hear and
//   feel [3]; four or more lanes, take lanes out first, the beacon goes where
//   they stay; countdown on every new walk signal (docs/decisions.md);
//   high-visibility bars, 10 ft wide (same).
// TYPICAL, not sourced: 40 mph, four 11 ft lanes (44 ft), so a 13 s countdown
//   at 3.5 ft a second; the stop lines 40 ft back; 6 ft sidewalks and planting
//   strips; the mast arms; and the whole "paint alone" version.

const TOP = 22
const BOTTOM = TOP + 44
const MID = 130

function street(beacon: boolean): SiteConfig {
  const lines: SiteArea[] = beacon
    ? [
        // Stop lines 40 ft before the crosswalk, across the two lanes going that way.
        { id: 'stop-r', type: 'marked', box: [MID - 46.5, TOP + 22, 1.5, 22], solid: true, label: 'Stop lines', rank: 1 },
        { id: 'stop-l', type: 'marked', box: [MID + 45, TOP, 1.5, 22], solid: true },
        // The arms that hold the beacons over the road.
        { id: 'arm-r', type: 'canopy', box: [MID + 5.6, TOP + 22, 0.8, 25] },
        { id: 'arm-l', type: 'canopy', box: [MID - 6.4, TOP - 3, 0.8, 25] },
      ]
    : []
  return {
    kind: 'site',
    size: [260, 90],
    streets: [{
      id: 'st', along: 'x', at: TOP - 12, cast: 'none',
      segments: [
        { id: 'sw-l', type: 'sidewalk', width: 6 },
        { id: 'fs-l', type: 'furnishing', width: 6 },
        { id: 'l1', type: 'travel-lane', width: 11, direction: 'inbound' },
        { id: 'l2', type: 'travel-lane', width: 11, direction: 'inbound' },
        { id: 'l3', type: 'travel-lane', width: 11, direction: 'outbound' },
        { id: 'l4', type: 'travel-lane', width: 11, direction: 'outbound' },
        { id: 'fs-r', type: 'furnishing', width: 6 },
        { id: 'sw-r', type: 'sidewalk', width: 6 },
      ],
      features: [{ id: 'xw', type: 'crosswalk', at: MID, length: 10, marking: { style: 'bars', bar: 2, clear: true } }],
    }],
    areas: lines,
    ramps: [
      { id: 'a', shape: 'straight', at: [MID, TOP], up: 'up', width: 8, sides: 'curb', landing: 5 },
      { id: 'b', shape: 'straight', at: [MID, BOTTOM], up: 'down', width: 8, sides: 'curb', landing: 5 },
    ],
    things: beacon
      ? [
          { id: 'beacons', type: 'beacon', at: [[MID + 6, TOP + 27.5], [MID + 6, TOP + 38.5], [MID - 6, TOP + 16.5], [MID - 6, TOP + 5.5]], label: 'Beacons over the road', rank: 1 },
          { id: 'walk', type: 'sign', at: [[MID + 8, TOP - 4], [MID - 8, BOTTOM + 4]], label: 'Walk light and button', rank: 1 },
        ]
      : [],
    figures: beacon
      ? [
          // Drivers stopped at their lines, a person crossing and one about to.
          { who: 'sedan', at: [MID - 56, TOP + 27.5], turn: 270 },
          { who: 'sedan', at: [MID - 56, TOP + 38.5], turn: 270 },
          { who: 'sedan', at: [MID + 56, TOP + 5.5], turn: 90 },
          { who: 'sedan', at: [MID + 56, TOP + 16.5], turn: 90 },
          { who: 'wheelchair', at: [MID, TOP + 16], turn: 0 },
          { who: 'walker', at: [MID, BOTTOM + 3], turn: 180 },
        ]
      : [
          { who: 'sedan', at: [MID - 30, TOP + 38.5], turn: 270 },
          { who: 'sedan', at: [MID - 70, TOP + 27.5], turn: 270 },
          { who: 'sedan', at: [MID + 45, TOP + 5.5], turn: 90 },
          { who: 'wheelchair', at: [MID, BOTTOM + 3], turn: 180 },
        ],
    spans: beacon
      ? [
          { id: 'before', from: [MID - 105, BOTTOM + 9], to: [MID - 5, BOTTOM + 9], label: 'Clear before', rank: 1 },
          { id: 'after', from: [MID - 25, TOP - 10], to: [MID - 5, TOP - 10], label: 'Clear after', rank: 1 },
          { id: 'cross', from: [MID + 24, TOP], to: [MID + 24, BOTTOM], label: 'To cross', rank: 2 },
        ]
      : [{ id: 'cross', from: [MID + 24, TOP], to: [MID + 24, BOTTOM], label: 'To cross', rank: 1 }],
  }
}

// ---------------------------------------------------------------------------

const step = (id: string, title: string, beacon: HybridState | { first: HybridState, then: HybridState }, walk: PedestrianState, button: ButtonState, means: string): FaceStep =>
  ({ id, title, means, now: { beacon, walk, button } })

const faces: FacesConfig = {
  kind: 'faces',
  faces: [
    { id: 'drivers', who: 'Drivers see', shows: [{ id: 'beacon', type: 'hybrid', border: true }] },
    { id: 'walkers', who: 'People crossing see', shows: [{ id: 'walk', type: 'pedestrian', countdown: true }, { id: 'button', type: 'button', arrow: 'right', sound: true }] },
  ],
  steps: [
    step('dark', 'Nobody is crossing', 'dark', 'hand', 'ready', 'Drivers keep going, and a person who wants to cross presses the button.'),
    step('warn', 'Drivers are warned', { first: 'yellow flashing', then: 'yellow' }, 'hand', 'pressed', 'Drivers get ready to stop, and people keep waiting.'),
    step('walk', 'Walk', 'red', 'walk', 'walk', 'Drivers stop and stay stopped while people cross.'),
    step('finish', 'Finish crossing', 'red flashing', 'hand flashing 13', 'ready', 'Drivers stop, then go only if the crossing is clear, and people already crossing finish.'),
    step('again', 'Dark again', 'dark', 'hand', 'ready', 'Drivers go again, and nobody starts to cross until the walk light returns.'),
  ],
}

const nothing: FacesConfig = {
  kind: 'faces',
  faces: [
    { id: 'drivers', who: 'Drivers see', shows: [{ id: 'none', type: 'nothing', name: 'No light or sign' }] },
    { id: 'walkers', who: 'People crossing see', shows: [{ id: 'none2', type: 'nothing', name: 'No walk light or button' }] },
  ],
  steps: [{ id: 'still', means: 'Nothing tells four lanes of drivers to stop, so people wait for a gap.' }],
}

const data: ViewerData = {
  id: 'ELM-PHB-18',
  views: [
    { id: 'signal', label: 'What people see', kind: 'faces' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Paint alone across four lanes',
      shortLabel: 'Paint',
      description: 'A typical painted crosswalk across a four-lane street at 40 mph, not from one source. There is no light, no beacon and no stop line. A person has to cross 44 ft, judging traffic in all four lanes. One driver may stop and hide the person from the driver in the next lane. The Commonway System never uses paint alone across four or more lanes, and at 40 mph or more it always calls for a red light, a roundabout or an underpass. The speed and lane widths are typical.',
      cite: [1],
      faces: nothing,
      config: street(false),
    },
    {
      id: 'commonway',
      description: 'A pedestrian hybrid beacon on a four-lane street at 40 mph, where lanes can\'t come out first. It stays dark until someone presses the button, then stops drivers with two red lights. Each direction has two beacons over the road, a stop line and a marked crosswalk, with a walk light at each end that can be heard and felt. No parking or blocked view for 100 ft before the crosswalk and 20 ft after. It is never used at a roundabout. Where people are being hurt now, it goes in first and lane removal is planned after. The speed, lane widths and stop line distance are typical.',
      cite: [1, 2, 3],
      faces,
      config: street(true),
    },
  ],
}

export default data
