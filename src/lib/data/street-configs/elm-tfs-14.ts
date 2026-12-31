import type { Device, FacesConfig, FaceStep, PedestrianState, SignalState } from '$lib/viewer/faces/types'
import type { LegsJunction } from '$lib/viewer/junction/types'
import type { ConfigEntry, Segment, ViewerData } from '$lib/viewer/types'
import priData from './int-pri-11'

// Traffic Signal, ELM-TFS-14. Citation numbers are this page's own References.
//
// Sourced or decided:
//   at least two lights for the main movement on each approach, 40 to 180 ft
//   past the stop line [1]; yellow reflective border on every face, 1 to 3 in,
//   allowed but not required [1] (Commonway requires it, docs/decisions.md);
//   15% fewer crashes, Oregon [2]; battery backup [3]. Every signal that stays
//   is a protected intersection, with a walk phase every cycle, a countdown, a
//   head start and no turn on red (docs/decisions.md, and ELM-PDS-15: head
//   start 3 s at least, speed 3.5 ft a second).
// From above: INT-PRI-11's tight downtown corner with a 10 ft setback, the case
//   where a signal is allowed (int-pri-11.ts sources its widths). The typical
//   corner is that file's baseline street without the added bike lane.
// TYPICAL, not sourced: the countdown seconds (crossing distance at 3.5 ft a
//   second) and the whole typical corner (12 ft lanes, 15 ft radius, two-line
//   crosswalks, stop lines 4 ft back, turn on red allowed).
//
// The junction renderer has no far-side light of its own: its signal post
// stands at each leg's stop line, and its beacon posts at each crosswalk. Every
// post drawn is a far-side light for one direction: the posts beside a stop
// line serve the drivers coming the other way. One note says so.

// ---------------------------------------------------------------------------
// The corner from above.

const pick = (id: string, when?: Record<string, string>): LegsJunction =>
  priData.configs.find(c => c.id === id && Object.entries(when ?? {}).every(([k, v]) => c.when?.[k] === v))!.config as LegsJunction

/** Lights past each crosswalk (the renderer's hybrid beacon posts draw a signal head). */
function lit(site: LegsJunction, at: [number, number]): LegsJunction {
  return {
    ...site,
    names: undefined,
    ground: 'buildings',
    crosswalk: { ...(site.crosswalk || {}), beacon: 'phb' },
    labels: { control: false, beacon: false },
    notes: [{ id: 'far', at, text: 'Signal for eastbound drivers' }],
  }
}

const commonwayCorner = (level: 'raised' | 'flat') => lit(pick('commonway', { corner: 'ten', level }), [55, -13.4])
const base = pick('baseline')
const plain = (base.main as Segment[]).filter(s => !s.id.startsWith('bk-') && !s.id.startsWith('buf-'))
const typicalCorner = lit({ ...base, main: plain, side: plain, protected: undefined, bikeCrossing: undefined, crosswalk: { width: 10, marking: 'lines', setback: 16 } }, [39.7, -16])

// ---------------------------------------------------------------------------
// Faces.

function faces(full: boolean, steps: FaceStep[]): FacesConfig {
  const drivers: Device[] = [{ id: 'cars', type: 'signal', border: full }]
  if (full)
    drivers.push({ id: 'ntor', type: 'sign', sign: { kind: 'no-turn-on-red' } })
  return {
    kind: 'faces',
    faces: [
      { id: 'drivers', who: 'Drivers see', shows: drivers },
      { id: 'walkers', who: 'People crossing beside them see', shows: [{ id: 'walk', type: 'pedestrian', countdown: true }] },
    ],
    steps,
  }
}

const step = (id: string, title: string, cars: SignalState, walk: PedestrianState, means: string): FaceStep => ({ id, title, means, now: { cars, walk } })

const commonwaySteps: FaceStep[] = [
  step('wait', 'Cross street goes', 'red', 'hand', 'These drivers and walkers wait while the cross street has its turn and then clears.'),
  step('lead', 'Head start', 'red', 'walk', 'People start to cross at least 3 seconds before any car may turn, and nobody turns on red.'),
  step('go', 'Cars go', 'green', 'walk', 'Cars go, and drivers who turn must yield to people in the crosswalk.'),
  step('finish', 'Finish crossing', 'green', 'hand flashing 6', 'Nobody new starts to cross, people already crossing finish, and turning drivers still yield.'),
  step('yellow', 'Get ready to stop', 'yellow', 'hand', 'Drivers stop if they safely can, and people walking wait.'),
]

const typicalSteps: FaceStep[] = [
  step('wait', 'Cross street goes', 'red', 'hand', 'Drivers wait, but may turn right on red after stopping and yielding.'),
  step('go', 'Everyone starts', 'green', 'walk', 'Cars and people start at the same moment, so turning drivers must yield as people step off.'),
  step('finish', 'Finish crossing', 'green', 'hand flashing 7', 'Nobody new starts to cross, and turning drivers yield to people already crossing.'),
  step('yellow', 'Get ready to stop', 'yellow', 'hand', 'Drivers stop if they safely can, and people walking wait.'),
]

const LEVEL = {
  raised: 'The crosswalks are raised level with the sidewalk, which fits streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day. ',
  flat: 'The crosswalks are flat, at street level, for a street too busy for raised ones. ',
}

const data: ViewerData = {
  id: 'ELM-TFS-14',
  views: [
    { id: 'signal', label: 'What people see', kind: 'faces' },
    { id: 'street', label: 'On the street', kind: 'intersection-plan' },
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
      label: 'Typical signal',
      shortLabel: 'Typical',
      description: 'A typical US signal where two streets meet, not from one source. Each approach has at least two lights for the main movement, on the far side, 40 to 180 ft past the stop line, as federal rules ask. A light beside a stop line in the drawing is for drivers coming the other way. The lights have no reflective border, so their outline is hard to see at night and they almost vanish when the power is out. Drivers may turn right on red. The walk light comes on as the cars get their green, so turning drivers and people walking set off together. The corner is wide, with a 15 ft radius, 12 ft lanes and two-line crosswalks. The sizes of the corner are typical.',
      cite: [1],
      faces: faces(false, typicalSteps),
      config: typicalCorner,
    },
    ...(['raised', 'flat'] as const).map((level): ConfigEntry => ({
      id: 'commonway',
      when: { level },
      description: `A signal kept at a tight downtown corner, the kind of place where one is allowed. It is built as a protected intersection, with corner islands and bike lanes set back from the cars. Every signal face has a yellow reflective border, which outlines it at night and still shows in headlights when the power is out. Oregon credits these borders with 15% fewer crashes. Each approach has at least two lights on the far side, 40 to 180 ft past the stop line. In the drawing, a light beside a stop line is for drivers coming the other way. Nobody may turn on red. People walking get a head start of at least 3 seconds. Add battery backup where outages are common. ${LEVEL[level]}The corner sizes are typical of this kind of street.`,
      cite: [1, 2, 3],
      faces: faces(true, commonwaySteps),
      config: commonwayCorner(level),
    })),
  ],
}

export default data
