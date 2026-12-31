import type { FacesConfig, FaceStep, PedestrianState, SignalState } from '$lib/viewer/faces/types'
import type { LegsJunction } from '$lib/viewer/junction/types'
import type { ViewerData } from '$lib/viewer/types'
import sigData from './int-sig-03'

// Bicycle Signal, ELM-BCS-16. Citation numbers are this page's own References.
//
// Sourced or decided:
//   a bike green only when no car may turn across the riders, turns on red
//   included; a "Bicycle Signal" sign beside the face [1]; a separate phase
//   above about 2.5 right or 2 left turns a cycle [2]; it comes up by itself
//   (docs/decisions.md). The order of the cycle (left turns, head start,
//   straight ahead with bikes and walking, right turns) is INT-SIG-03's.
// From above: INT-SIG-03's protected corner on a less busy Arterial (outer
//   lane turns right only, left-turn pocket, so each turn has its own light)
//   and, typical, its painted baseline. That file sources the widths.
// TYPICAL, not sourced: the countdown seconds (20 ft at 3.5 ft a second; 7 s
//   on the typical version) and the whole typical version.

// ---------------------------------------------------------------------------
// The junction from above: int-sig-03.ts's drawings, W and E legs the busier
// street. Notes name what the renderer has no symbol for.

const pick = (id: string, when?: Record<string, string>): LegsJunction =>
  sigData.configs.find(c => c.id === id && Object.entries(when ?? {}).every(([k, v]) => c.when?.[k] === v))!.config as LegsJunction

const names = { main: 'Busier street', side: 'Cross street' }
const protectedSite: LegsJunction = {
  ...pick('commonway', { turns: 'quieter' }),
  names,
  notes: [
    { id: 'bike-light', at: [31, 49], text: 'Bike signal' },
    { id: 'right-lane', at: [-80, 27], text: 'Right turns only' },
    { id: 'left-lane', at: [-80, 3], text: 'Left turns only' },
  ],
  // Turning drivers held at red arrows, a rider crossing, and people waiting.
  add: [
    { who: 'sedan', at: [-61, 27], heading: 90 },
    { who: 'sedan', at: [-61, 3], heading: 90 },
    { who: 'cyclist', at: [9, 49], heading: 90 },
    { who: 'wheelchair', at: [-19, 36], heading: 180 },
  ],
}
const typicalSite: LegsJunction = { ...pick('baseline'), names }

// ---------------------------------------------------------------------------

const commonwayFaces = (steps: FaceStep[]): FacesConfig => ({
  kind: 'faces',
  faces: [
    { id: 'straight', who: 'Drivers going straight see', shows: [{ id: 'thru', type: 'signal', border: true, lamps: ['red', 'yellow', 'green-ahead'], name: 'Straight-ahead signal' }] },
    {
      id: 'turns',
      who: 'Drivers turning see',
      arrange: 'row',
      shows: [
        { id: 'left', type: 'signal', border: true, lamps: ['red-left', 'yellow-left', 'green-left'], name: 'Left-turn signal' },
        { id: 'right', type: 'signal', border: true, lamps: ['red-right', 'yellow-right', 'green-right'], name: 'Right-turn signal' },
        { id: 'ntor', type: 'sign', sign: { kind: 'no-turn-on-red' } },
      ],
    },
    { id: 'riders', who: 'People biking see', shows: [{ id: 'bikes', type: 'signal', symbol: 'bike', border: true }, { id: 'plate', type: 'sign', sign: { kind: 'rule', lines: ['BICYCLE', 'SIGNAL'] } }] },
    { id: 'walkers', who: 'People crossing beside them see', shows: [{ id: 'walk', type: 'pedestrian', countdown: true }] },
  ],
  steps,
})

const step = (id: string, title: string, thru: SignalState, left: SignalState, right: SignalState, bikes: SignalState, walk: PedestrianState, means: string): FaceStep =>
  ({ id, title, means, now: { thru, left, right, bikes, walk } })

const commonwaySteps: FaceStep[] = [
  step('cross', 'Cross street goes', 'red', 'red-left', 'red-right', 'red', 'hand', 'The cross street has its turn and then clears, and nobody on this street moves.'),
  step('lefts', 'Left turns', 'red', 'green-left', 'red-right', 'red', 'hand', 'Only left turns move, from both directions of this street, and then they clear.'),
  step('lead', 'Head start', 'red', 'red-left', 'red-right', 'green', 'walk', 'People walking and biking start first, while every car waits.'),
  step('go', 'Straight ahead', 'green-ahead', 'red-left', 'red-right', 'green', 'walk', 'Cars going straight join, and no car may turn across the riders or walkers.'),
  step('ending', 'Bike yellow', 'green-ahead', 'red-left', 'red-right', 'yellow', 'hand flashing 6', 'Riders stop if they safely can, and people already crossing finish.'),
  step('clear', 'Clear the way', 'green-ahead', 'red-left', 'red-right', 'red', 'hand', 'Bikes have red and the crossing empties before any car may turn across.'),
  step('rights', 'Right turns', 'green-ahead', 'red-left', 'green-right', 'red', 'hand', 'Right turns go while people walking and biking wait.'),
  step('yellow', 'Get ready to stop', 'yellow', 'red-left', 'yellow-right', 'red', 'hand', 'Drivers stop if they safely can, before the cross street gets its turn.'),
]

const typicalFaces: FacesConfig = {
  kind: 'faces',
  faces: [
    { id: 'straight', who: 'Drivers see, straight or turning', shows: [{ id: 'thru', type: 'signal', name: 'Car signal' }] },
    { id: 'riders', who: 'People biking see', shows: [{ id: 'bikes', type: 'signal', name: 'The same car signal' }] },
    { id: 'walkers', who: 'People crossing beside them see', shows: [{ id: 'walk', type: 'pedestrian', countdown: true }] },
  ],
  steps: [
    { id: 'cross', title: 'Cross street goes', means: 'This street waits, though drivers may turn right on red after stopping and yielding.', now: { thru: 'red', bikes: 'red', walk: 'hand' } },
    { id: 'go', title: 'Everyone goes', means: 'Turning cars cross the bike lane and crosswalk while people use them, and drivers must yield.', now: { thru: 'green', bikes: 'green', walk: 'walk' } },
    { id: 'ending', title: 'Finish crossing', means: 'Nobody new starts to walk, and turning drivers still have to yield.', now: { thru: 'green', bikes: 'green', walk: 'hand flashing 7' } },
    { id: 'yellow', title: 'Get ready to stop', means: 'Drivers and riders stop if they safely can.', now: { thru: 'yellow', bikes: 'yellow', walk: 'hand' } },
  ],
}

const data: ViewerData = {
  id: 'ELM-BCS-16',
  views: [
    { id: 'signal', label: 'What people see', kind: 'faces' },
    { id: 'street', label: 'On the street', kind: 'intersection-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Bikes follow the car signal',
      shortLabel: 'Car signal',
      description: 'A typical US signal where a four-lane street meets a two-lane one, not from one source. There is no bicycle signal. People biking in the painted lane obey the same light as drivers, so their green comes at the same moment as the cars\'. Turning drivers then cross the bike lane while riders are in it, and must yield. Drivers may also turn right on red. A rider has no head start, and a driver looking for a gap may not look for a bike. The drawing from above shows the painted lane and the wide corners. The street sizes are typical.',
      cite: [1],
      faces: typicalFaces,
      config: typicalSite,
    },
    {
      id: 'commonway',
      description: 'A protected intersection with its own lights for people biking, used where many cars turn across the bike lane: above about 2.5 right turns, or 2 left turns, in each signal cycle. A bike green shows only when no car may turn across the riders, turns on red included. Turning drivers wait at red arrows, and the bike phase comes up by itself, without a button. Right turns and left turns each have their own lane and arrow, so turning cars can wait. A "Bicycle Signal" sign goes beside the light. The turn counts are guidance, not crash results, and separate phases add waiting for drivers.',
      cite: [1, 2, 5],
      faces: commonwayFaces(commonwaySteps),
      config: protectedSite,
    },
  ],
}

export default data
