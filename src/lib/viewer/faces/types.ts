// Signals, beacons and signs as someone on the street sees them, face on, one
// step at a time (PatternViewerFaces.svelte). These comments are the manual.
//
//   views: [{ id: 'signal', label: 'What people see', kind: 'faces' }]
//   configs: [{ id: 'commonway', description: '...', faces: {
//     kind: 'faces',
//     faces: [
//       { id: 'drivers', who: 'Drivers see', shows: [{ id: 'beacon', type: 'hybrid' }] },
//       { id: 'walkers', who: 'People crossing see', shows: [{ id: 'walk', type: 'pedestrian', countdown: true }] },
//     ],
//     steps: [
//       { id: 'waiting', title: 'Nobody is waiting', means: 'Drivers keep going.', now: { beacon: 'dark', walk: 'hand' } },
//       { id: 'walk', title: 'Walk', means: 'Drivers stop and people cross.', now: { beacon: 'red', walk: 'walk' } },
//     ],
//   } }]
//
// The entry's `config` stays free for the street from above ('site-plan') and
// `cutaway` for the side view, where a sign's height above the ground belongs:
// nothing here is measured or to scale.
//
// - Nothing flashes or moves, ever. A flashing light is drawn still, with a
//   dashed ring and rays, and the word "flashing" is written under it.
// - The words under each light ("Red, steady") are made from the data, never
//   typed. So are the step list in "All configurations, in words" (the only
//   copy the text-only page and the markdown copy get) and "What changed".
//   Don't repeat the steps in `description`: say what the thing is and why.
// - One step (signs): no buttons, no step number. `means` still shows.
// - Keep face, device and step ids the same in every version: "What changed"
//   matches by them. A version with fewer steps leaves some ids out.
// - Real sign colors stay the same in every drawing style and theme.
// - checkFaces() (words.ts) reports mistakes in the dev console.

/** `steady` is what a bare lamp name means. A bicycle signal's lamps come from `symbol`, not from here. */
export type LampColor = 'red' | 'yellow' | 'green'
export type LampSymbol = 'ball' | 'bike' | 'left' | 'right' | 'ahead'
/** A lamp: its color, and its symbol where one head mixes them ("green-left"). A bare color takes the head's `symbol`. */
export type Lamp = LampColor | `${LampColor}-${Exclude<LampSymbol, 'ball'>}`

/** What one light shows. Several lamps lit at once on a `signal` are a list: ['red', 'green-right']. */
export type SignalState = 'dark' | Lamp | `${Lamp} flashing` | (Lamp | `${Lamp} flashing`)[]
/** The number is the countdown: "hand flashing 12". */
export type PedestrianState = 'dark' | 'walk' | 'hand' | 'hand flashing' | `hand flashing ${number}`
/** 'red' is both reds together; 'red flashing' is the two in turn. */
export type HybridState = 'dark' | 'yellow' | 'yellow flashing' | 'red' | 'red flashing'
export type RapidState = 'dark' | 'flashing'
/** 'ready': nobody has pressed it. 'pressed': its small light is on. 'walk': with `sound`, it sounds and vibrates. */
export type ButtonState = 'ready' | 'pressed' | 'walk'

export type OneState = SignalState | PedestrianState | HybridState | RapidState | ButtonState
/** Two things one after the other inside a single step (a beacon's flashing yellow, then steady yellow). */
export interface ThenState { first: OneState, then: OneState }
export type DeviceState = OneState | ThenState

interface DeviceBase {
  /** Unique across all faces of the version: `now` in the steps names it. */
  id: string
  /** Replaces the device's usual name ("Traffic signal") in the drawing, the words and "What changed". */
  name?: string
}

export type Device =
  /** A traffic or bicycle signal, top to bottom. Default lamps red, yellow, green; up to five. */
  | DeviceBase & { type: 'signal', lamps?: Lamp[], symbol?: LampSymbol, /** The yellow reflective border. */ border?: boolean }
  /** Walking person and raised hand; `countdown` gives it a place for the seconds. */
  | DeviceBase & { type: 'pedestrian', countdown?: boolean }
  /** Two reds side by side over one yellow. */
  | DeviceBase & { type: 'hybrid', border?: boolean }
  /** RRFB: two rectangular yellow lights. Put a 'pedestrian' sign above it and an 'arrow-plaque' below. */
  | DeviceBase & { type: 'rapid' }
  /** The push button; the arrow points along the crossing. `sound`: it ticks, speaks and vibrates. */
  | DeviceBase & { type: 'button', arrow?: 'left' | 'right', sound?: boolean }
  | DeviceBase & { type: 'sign', sign: Sign }
  /** An empty dashed box: a version with nothing there. `name` says what is missing ("No light or sign"). Alone on its face. */
  | DeviceBase & { type: 'nothing' }

export type DeviceType = Device['type']

/** One line of a guide sign. `distance` is typed with its unit ("0.5 mi"). */
export interface GuideRow { to: string, arrow?: 'left' | 'right' | 'ahead', distance?: string }

export type Sign =
  | { kind: 'stop', allWay?: boolean }
  | { kind: 'yield' }
  | { kind: 'speed-limit', mph: number }
  /** White rectangle, black words, one string a line. The line '(red)' is a red dot, as on NO TURN ON (red). */
  | { kind: 'rule', lines: string[] }
  /** The rule sign NO TURN ON RED. */
  | { kind: 'no-turn-on-red' }
  /**
   * A warning diamond. `lime`: the fluorescent yellow-green allowed for
   * walking, biking and school signs. 'school' is the five-sided sign.
   */
  | { kind: 'warning', shows: 'pedestrian' | 'bicycle' | 'school' | 'curve-left' | 'curve-right' | 'stop-ahead' | 'signal-ahead', lime?: boolean }
  /** A warning diamond with words, one string a line, three at most: ['SPEED', 'HUMP']. */
  | { kind: 'warning-text', lines: string[] }
  /** The small plate under a warning sign: a slanted arrow to the crossing, or words ("15 MPH", "AHEAD"). */
  | { kind: 'arrow-plaque', side: 'left' | 'right', lime?: boolean }
  | { kind: 'plaque', text: string, lime?: boolean }
  /** A street name blade. */
  | { kind: 'street-name', text: string }
  /** Destinations: green for drivers and riders (with a bicycle symbol), blue for walkers (a town's own color; blue is typical). Three rows at most. */
  | { kind: 'guide', to: 'drive' | 'bike' | 'walk', rows: GuideRow[] }
  /** The green bicycle route sign. */
  | { kind: 'bike-route' }

export interface Face {
  id: string
  /** Who sees it, as a heading: "Drivers see", "People crossing see", "People biking see". */
  who: string
  /** Top to bottom. Use one face per place someone looks, not one face per light. */
  shows: Device[]
  /** Side by side, three to a line, instead of top to bottom: a cluttered row of signs. */
  arrange?: 'stack' | 'row'
  /** A post behind the stack (signs, a flashing beacon). */
  post?: boolean
  /** A short sentence under the picture that is true in every step ("Give way to people crossing."). */
  note?: string
}

export interface FaceStep {
  id: string
  /** A few words, beside the step's number: "Walk". */
  title?: string
  /** What it means for the people involved: one plain sentence, with its period. */
  means: string
  /** What every light and button shows, by device id. Signs and 'nothing' are left out. */
  now?: Record<string, DeviceState>
}

export interface FacesConfig {
  kind: 'faces'
  /** Side by side while there is room (about 150 px each), otherwise below one another. One to four read best. */
  faces: Face[]
  /** In order, at least one. */
  steps: FaceStep[]
}
