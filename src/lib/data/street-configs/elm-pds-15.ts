import type { Device, FacesConfig, FaceStep, PedestrianState, SignalState, ButtonState } from '$lib/viewer/faces/types'
import type { SiteArea, SiteConfig, SiteStreet, SiteThing } from '$lib/viewer/site/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'
import { upDown } from '$lib/viewer/site/plan'

// Pedestrian Signal, ELM-PDS-15. Citation numbers are this page's own
// References. Each drawing is one corner up close, so the button places show.
//
// Sourced or decided:
//   walk light every cycle without a button, 7 s at least, head start 3 s at
//   least, 3.5 ft a second, button within 5 ft of the crosswalk and 1.5 to 6 ft
//   from the curb [1]; two buttons at least 10 ft apart, sound, vibration and a
//   quiet locator tone [4]; blind people, 72% against 20% [3]; countdown on
//   every new signal (docs/decisions.md; federal rule only past 7 s [1]); no
//   turn on red, protected intersection (docs/decisions.md).
// TYPICAL, not sourced: the corner sizes (sidewalks, lanes, radius), where the
//   walk lights stand, the countdown seconds (20 ft at 3.5 ft a second), and
//   the whole typical version (no countdown, a silent button that must be
//   pressed, both buttons on one pole).
// The Commonway corner is the tight downtown one of INT-PRI-11 (10 ft lanes,
//   7 ft bike lanes, bike lane 10 ft from the car lane, 10 ft crosswalks, stop
//   lines 8 ft back). Warning
//   strips (2 ft) wherever a sidewalk or island meets a crosswalk.

// ---------------------------------------------------------------------------
// One corner from above, 66 ft square. The roadways are in the far half.

const lanes = (w: number): Segment[] => [
  { id: 'ln-l', type: 'travel-lane', width: w, direction: 'inbound' },
  { id: 'ln-r', type: 'travel-lane', width: w, direction: 'outbound' },
]
const walk = (id: string, box: [number, number, number, number], more: Partial<SiteArea> = {}): SiteArea => ({ id, type: 'walk', box, ...more })
const paving = (id: string, box: [number, number, number, number]): SiteArea => ({ id, type: 'paving', box })

/** The two roadways, each with its crosswalk `xw` ft along, stopping where they cross. */
function roads(w: number, xw: number, marking: 'bars' | 'lines', raised = false): SiteStreet[] {
  const crosswalk = (id: string) => [{ id, type: raised ? 'raised-crosswalk' as const : 'crosswalk' as const, at: xw, length: 10, bikes: marking === 'bars' ? 7 : undefined, marking: marking === 'bars' ? { style: marking, bar: 2, clear: true } : { style: marking } }]
  return [
    { id: 'x', along: 'x', at: 38, to: 38, segments: lanes(w), features: crosswalk('xw-x'), cast: 'none' },
    { id: 'y', along: 'y', at: 38, to: 38, segments: upDown(lanes(w)), features: crosswalk('xw-y'), cast: 'none' },
  ]
}

const walkLights = (at: [number, number][]): SiteThing => ({ id: 'walk', type: 'sign', at, label: 'Walk lights', rank: 1 })

// Commonway: the bike lanes run 10 ft outside the car lanes; a paved way crosses
// the planting from each sidewalk to each roadway, with its button beside it.
const bikeLane = (id: string, along: 'x' | 'y', xw: number): SiteStreet => ({
  id,
  along,
  at: 21,
  to: 38,
  segments: [{ id: `bk-${id}`, type: 'protected-bike-lane', width: 7, direction: along === 'x' ? 'inbound' : 'outbound', marking: 'none' }],
  features: [{ id: `xw-${id}`, type: 'crosswalk', at: xw, length: 10, marking: { style: 'bars', bar: 2, clear: true } }],
  cast: 'none',
})

const commonwayCorner = (raised: boolean): SiteConfig => ({
  kind: 'site',
  size: [66, 66],
  streets: [...roads(10, 16, 'bars', raised), bikeLane('bx', 'x', 16), bikeLane('by', 'y', 16)],
  areas: [
    paving('middle', [38, 38, 28, 20]),
    paving('middle-2', [38, 58, 20, 8]),
    // The sidewalks, with a warning strip where each meets a crosswalk.
    walk('sw-y', [11, 0, 10, 19]),
    walk('sw-x', [0, 11, 19, 10]),
    walk('sw-c', [19, 19, 2, 2]),
    walk('edge-y', [11, 19, 10, 2], { warning: ['down'] }),
    walk('edge-x', [19, 11, 2, 10], { warning: ['right'] }),
    // Between the bike lane and the roadway: where people wait, and the buttons.
    walk('wait-y', [11, 28, 10, 10], { warning: ['up', 'down'] }),
    walk('wait-x', [28, 11, 10, 10], { warning: ['left', 'right'] }),
    walk('pad-y', [7, 28, 4, 10]),
    walk('pad-x', [28, 7, 10, 4]),
    walk('island', [28, 28, 10, 10], { radius: 4, label: 'Corner island' }),
    // The far sidewalks.
    walk('far-s', [0, 58, 38, 8]),
    walk('far-s-edge', [11, 58, 10, 2], { warning: ['up'] }),
    walk('far-e', [58, 0, 8, 38]),
    walk('far-e-edge', [58, 11, 2, 10], { warning: ['left'] }),
  ],
  things: [
    { id: 'button', type: 'bollard', at: [[9, 35], [35, 9]], size: 1.2, label: 'Push buttons', rank: 1 },
    walkLights([[36, 61], [61, 36]]),
    { id: 'sym', type: 'bike-symbol', at: [5.5, 24.5], facing: 'right' },
    { id: 'sym-2', type: 'bike-symbol', at: [24.5, 6], facing: 'up' },
  ],
  figures: [
    { who: 'walker', at: [15, 15], turn: 0 },
    { who: 'wheelchair', at: [33, 16], turn: 270 },
  ],
  spans: [
    { id: 'apart', from: [9, 35], to: [35, 9], label: 'Buttons apart', rank: 1 },
    { id: 'curb', from: [9, 35], to: [9, 38], label: 'To curb', rank: 1 },
  ],
})

// Typical: two 12 ft lanes each road, a 15 ft radius, one pole with both buttons.
const typicalCorner: SiteConfig = {
  kind: 'site',
  size: [66, 66],
  ground: 'paving',
  streets: roads(12, 18, 'lines'),
  corners: [{ id: 'corner', at: [38, 38], land: 'up-left', radius: 15, walk: [10, 10], strip: [6, 6], paved: [30, 30] }],
  ramps: [
    { id: 'ramp-x', shape: 'straight', at: [18, 38], up: 'up', width: 8 },
    { id: 'ramp-y', shape: 'straight', at: [38, 18], up: 'left', width: 8 },
  ],
  areas: [
    walk('far-s', [0, 62, 38, 4]),
    walk('far-s-edge', [13, 62, 10, 4], { warning: ['up'] }),
    walk('far-e', [62, 0, 4, 38]),
    walk('far-e-edge', [62, 13, 4, 10], { warning: ['left'] }),
  ],
  things: [
    { id: 'button', type: 'bollard', at: [31, 31], size: 1.2, label: 'Push buttons', rank: 1 },
    walkLights([[36, 64], [64, 34]]),
  ],
  figures: [
    { who: 'walker', at: [18, 33], turn: 0 },
    { who: 'wheelchair', at: [32.5, 18], turn: 270 },
  ],
}

// ---------------------------------------------------------------------------

function faces(full: boolean, steps: FaceStep[]): FacesConfig {
  const drivers: Device[] = [{ id: 'cars', type: 'signal', border: full }]
  if (full)
    drivers.push({ id: 'ntor', type: 'sign', sign: { kind: 'no-turn-on-red' } })
  return {
    kind: 'faces',
    faces: [
      { id: 'walkers', who: 'People crossing see', shows: [{ id: 'walk', type: 'pedestrian', countdown: full }, { id: 'button', type: 'button', arrow: 'right', sound: full }] },
      { id: 'drivers', who: 'Drivers beside them see', shows: drivers },
    ],
    steps,
  }
}

const step = (id: string, title: string, walk: PedestrianState, button: ButtonState, cars: SignalState, means: string): FaceStep =>
  ({ id, title, means, now: { walk, button, cars } })

const commonwaySteps: FaceStep[] = [
  step('wait', 'Wait', 'hand', 'ready', 'red', 'People wait, and a quiet tick helps a blind person find the button.'),
  step('lead', 'Head start', 'walk', 'walk', 'red', 'The walk light comes on by itself, with sound and vibration, at least 3 seconds before any car may turn.'),
  step('go', 'Walk', 'walk', 'walk', 'green', 'Walk stays on for at least 7 seconds in all, and drivers who turn must yield.'),
  step('finish', 'Finish crossing', 'hand flashing 6', 'ready', 'green', 'Nobody new starts, and the countdown shows the seconds left to finish.'),
  step('done', 'Wait again', 'hand', 'ready', 'yellow', 'The hand is steady and drivers get ready to stop.'),
]

const typicalSteps: FaceStep[] = [
  step('wait', 'Wait', 'hand', 'ready', 'red', 'Nobody has pressed the button, so no walk light will come.'),
  step('asked', 'Button pressed', 'hand', 'pressed', 'red', 'A person has found and pressed the button and waits for the next turn.'),
  step('go', 'Walk', 'walk', 'walk', 'green', 'Walk and green start together with no sound, so turning drivers must yield as people step off.'),
  step('finish', 'Finish crossing', 'hand flashing', 'ready', 'green', 'People finish crossing with no count of the seconds left.'),
  step('done', 'Wait again', 'hand', 'ready', 'yellow', 'The hand is steady and drivers get ready to stop.'),
]

const LEVEL = {
  raised: 'The crosswalks are raised level with the sidewalk, which fits streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day. ',
  flat: 'The crosswalks are flat, at street level, for a street too busy for raised ones. ',
}

const data: ViewerData = {
  id: 'ELM-PDS-15',
  views: [
    { id: 'signal', label: 'What people see', kind: 'faces' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'level',
    label: 'Crosswalks',
    view: 'street',
    default: 'raised',
    options: [
      { id: 'raised', label: 'Raised', advice: 'preferred', note: 'Raised fits streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day.' },
      { id: 'flat', label: 'At street level' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, no countdown',
      shortLabel: 'Typical',
      description: 'A typical US walk signal, not from one source. A person has to find and press a button, and the walk light comes on with the green for cars. There is no sound, no vibration and no countdown. The federal manual requires a countdown only where finishing the crossing takes more than 7 seconds, so a short crossing can go without one. Here both buttons share one pole, so a blind person can\'t tell which crossing each serves. In one study, blind people began crossing during the walk light far less often where they had to find and press a button. Corner sizes are typical.',
      cite: [1, 3],
      faces: faces(false, typicalSteps),
      config: typicalCorner,
    },
    ...(['raised', 'flat'] as const).map((level): ConfigEntry => ({
      id: 'commonway',
      when: { level },
      description: `A walk signal at a protected downtown corner. The walk light comes on every cycle, with no button press, and lasts at least 7 seconds. It comes with a countdown, sound and vibration, even on a short crossing. A quiet, repeating tone helps people find the button. Each crossing has its own button, at least 10 ft apart, within 5 ft of its crosswalk and 1.5 to 6 ft from the curb, here 3 ft. People walking start before cars may turn, and cars may not turn on red. The time to finish assumes 3.5 ft a second or slower. ${LEVEL[level]}The corner sizes are typical.`,
      cite: [1, 4],
      faces: faces(true, commonwaySteps),
      config: commonwayCorner(level === 'raised'),
    })),
  ],
}

export default data
