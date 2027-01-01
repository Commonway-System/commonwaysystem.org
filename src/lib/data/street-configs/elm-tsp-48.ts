import type { Device, FacesConfig, FaceStep, PedestrianState, SignalState } from '$lib/viewer/faces/types'
import type { Actor, Leg, LegsJunction, Move, Note } from '$lib/viewer/junction/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import artData from './art-def-01'
import sigData, { arterialLeg, pockets } from './int-sig-03'

// Transit Signal Priority, ELM-TSP-48. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   green extension, early green [1]; the yellow, the all-red pause and the time
//   to finish crossing are never cut, walk 7 s at least, 3.5 ft a second [4];
//   the walk phase is never shortened, no more than 10 s added or taken, a
//   queue jump only from a lane that already exists (the page; Commonway's own);
//   head start, countdown, no turn on red (docs/decisions.md). The stop sits
//   just past the intersection [1].
// From above: INT-SIG-03's corner on a less busy Arterial, whose outer lane
//   turns right only. That file sources the widths. The bus stop past it is
//   Default Arterial's: a 10 ft island, the bike lane 5 ft beside it.
// Worked out: seconds to finish crossing at 3.5 ft a second, rounded up. The
//   Arterial is 60 ft from curb to curb (52 ft of lanes and an 8 ft refuge): 18
//   s. With an 11 ft lane added, 71 ft: 21 s. The Collector is 20 ft: 6 s.
// TYPICAL, not sourced: the 7 s walk light as drawn (the federal usual least),
//   the added lane's length, and both typical versions.
// Left out of the steps, and said in the description: the Arterial's own left
//   and right arrows, the bike signals (ELM-BCS-16 shows those) and the head
//   start wherever it has no step of its own.
// The faces renderer has no white-bar transit signal, so the bus-only signal is
//   an ordinary head under a BUS SIGNAL sign. It has no seconds bar either: the
//   seconds are in the step titles.

type Strategy = 'extension' | 'early' | 'jump'
const ALL: Strategy[] = ['extension', 'early', 'jump']

// ---------------------------------------------------------------------------
// The junction from above. The bus comes from the west on the Arterial.

const quiet = sigData.configs.find(c => c.id === 'commonway' && c.when?.turns === 'quieter')!.config as LegsJunction
const artSegments = (artData.configs.find(c => c.id === 'commonway' && c.when?.place === 'urban' && c.when?.lanes === 'two')!.config as StreetConfig).segments
/** The Arterial's strips with the bus stop island, zero wide except past the junction. The bike symbol is left off the bus's side: the renderer paints it off the lane where the widths change. No trees there either: their crowns would hide the bus. */
const strips = pockets(artSegments.map(({ vehicle, ...s }): Segment => s.id === 'ba-r' ? { ...s, items: undefined, label: 'Bus stop island' } : s.id === 'bk-r' ? { ...s, marking: 'none' } : s.id === 'fs-r' ? { ...s, items: undefined } : s))
const ADDED = 11
const widened = strips.flatMap((s): Segment[] => s.id === 'lx-r' ? [s, { id: 'bj-r', type: 'transit-lane', width: 0, direction: 'outbound', label: 'Added bus lane' }] : [s])

const east = arterialLeg('E', { refuge: 8, rightOnly: true })
const eastLeg: Leg = {
  ...east,
  stopLine: 8,
  near: [
    ...(east.near as Exclude<Leg['near'], undefined>[]).flat(),
    { widths: { 'ba-r': 10, 'fs-r': 0, 'bk-r': 5 }, until: 140, taper: 8 },
    { widths: { 'ba-r': 0, 'fs-r': 6, 'bk-r': 7 }, until: 78, taper: 8 },
  ],
}
const west = arterialLeg('W', { refuge: 8, rightOnly: true })
const westLeg = (added: boolean): Leg => ({
  ...west,
  stopLine: 8,
  near: [...(west.near as Exclude<Leg['near'], undefined>[]).flat(), ...(added ? [{ widths: { 'bj-r': ADDED }, until: 100, taper: 25 }] : [])],
  ...(added ? { arrows: { ...west.arrows, 'bj-r': 'through' as const } } : {}),
})

function site(added: boolean, notes: Note[], moves: Move[], add: Actor[]): LegsJunction {
  return {
    ...quiet,
    main: added ? widened : strips,
    names: { main: 'Arterial, 35 mph', side: 'Collector, 30 mph' },
    legs: { ...quiet.legs, E: eastLeg, W: westLeg(added) },
    cast: 'none',
    notes,
    moves,
    add,
    // Only what priority is about keeps a name; the corner has its own pages.
    labels: { corner: false, island: false, stopline: false, bikecrossing: false, crosswalk: false, refuge: false, control: false },
    view: [135, 80],
    phoneView: [104, 94],
  }
}

// Positions: 'W.in' is the bus's through lane, 'W.in.2' the outer, right-turn lane. Stop lines are about 46 ft from the middle.
const STOP_NOTE: Note = { id: 'stop', at: [104, 33], text: 'Bus stop past the signal' }
const riders: Actor[] = [
  { who: 'wheelchair', at: [112, 33], heading: 0 },
  { who: 'walker', at: [118, 34], heading: 0 },
]
/** Cars on the cross street, held at their red light. */
const crossHeld: Actor[] = [
  { who: 'sedan', at: 'N.in@77' },
  { who: 'suv', at: 'S.in@77' },
]
/** People crossing in front of the bus, over the Arterial. */
const crossingFront: Actor[] = [
  { who: 'adult-child', at: [-38, -12], heading: 180 },
  { who: 'cane', at: [-36, 14], heading: 0 },
  { who: 'walker', at: [39, -14], heading: 0 },
]
/** People crossing beside the bus, over the Collector. */
const crossingBeside: Actor[] = [
  { who: 'wheelchair', at: [-4, 62], heading: 90 },
  { who: 'adult-child', at: [4, 60], heading: 270 },
  { who: 'walker', at: [2, -61], heading: 90 },
]
/** People with a raised hand in front of them. */
const waitingFront: Actor[] = [
  { who: 'adult-child', at: [-38, 35], heading: 0 },
  { who: 'cane', at: [39, 35], heading: 0 },
]
const follow: Actor[] = [{ who: 'sedan', at: 'W.in@102' }, { who: 'suv', at: 'W.in@126' }]
const through = (from: string, to: string, text: string): Move[] => [{ id: 'bus', points: [from, to], label: text }]

const missed = site(false, [STOP_NOTE, { id: 'late', at: [-70, 14], text: 'Late bus waits at a red light' }], [], [
  ...riders, ...crossingFront, { who: 'bus', at: 'W.in@68' }, { who: 'sedan', at: [-5, -24], heading: 180 }, { who: 'suv', at: [5, 20], heading: 0 },
])
const SITES: Record<Strategy, { typical: LegsJunction, commonway: LegsJunction }> = {
  extension: {
    typical: missed,
    commonway: site(false, [STOP_NOTE], through('W.in@45', 'E.out@110', 'The late bus goes through on the held green'), [
      ...riders, ...waitingFront, ...crossHeld, { who: 'bus', at: 'W.in@68' }, { who: 'sedan', at: 'W.in@102' },
    ]),
  },
  early: {
    typical: missed,
    commonway: site(false, [STOP_NOTE], through('W.in@45', 'E.out@110', 'The bus goes up to 10 seconds sooner'), [
      ...riders, ...waitingFront, ...crossingBeside, ...crossHeld, ...follow, { who: 'bus', at: 'W.in@68' },
    ]),
  },
  jump: {
    typical: site(true, [STOP_NOTE, { id: 'lane', at: [-84, 35.5], text: 'Added lane: 11 ft more to cross' }], [{ id: 'bus', points: [[-46, 35.5], [-27, 35.5, 15], [3, 24.5, 15], [110, 24.5]], label: 'The bus leaves first, then merges' }], [
      ...riders, ...waitingFront, ...crossingBeside, ...crossHeld, ...follow, { who: 'sedan', at: 'W.in@56' }, { who: 'sedan', at: 'W.in@79' }, { who: 'bus', at: [-68, 35.5], heading: 90 },
    ]),
    commonway: site(false, [STOP_NOTE, { id: 'lane', at: [-98, 27], text: 'Right-turn lane: buses may go straight' }], through('W.in.2@45', 'E.out.2@110', 'The bus leaves first, ahead of the cars'), [
      ...riders, ...waitingFront, ...crossingBeside, ...crossHeld, ...follow, { who: 'sedan', at: 'W.in@56' }, { who: 'sedan', at: 'W.in@79' }, { who: 'bus', at: 'W.in.2@68' },
    ]),
  },
}

// ---------------------------------------------------------------------------
// What people see.

const step = (id: string, title: string, lights: { cars: SignalState, bus?: SignalState, beside: PedestrianState, front: PedestrianState, cross: SignalState }, means: string): FaceStep =>
  ({ id, title, means, now: { ...lights } })

function faces(steps: FaceStep[], jump = false): FacesConfig {
  const cars: Device = { id: 'cars', type: 'signal', border: true, name: 'Traffic signal' }
  return {
    kind: 'faces',
    faces: [
      jump
        ? { id: 'bus', who: 'The bus driver sees', shows: [{ id: 'bus-sign', type: 'sign', sign: { kind: 'rule', lines: ['BUS', 'SIGNAL'] } }, { id: 'bus', type: 'signal', border: true, name: 'Bus signal' }] }
        : { id: 'bus', who: 'The bus and the cars with it see', shows: [cars] },
      ...(jump ? [{ id: 'cars', who: 'Drivers beside the bus see', shows: [cars] }] : []),
      { id: 'beside', who: 'People crossing beside the bus see', shows: [{ id: 'beside', type: 'pedestrian', countdown: true }] },
      { id: 'front', who: 'People crossing in front of the bus see', shows: [{ id: 'front', type: 'pedestrian', countdown: true }] },
      ...(jump ? [] : [{ id: 'cross', who: 'Cross-street drivers see', shows: [{ id: 'cross', type: 'signal' as const, border: true }] }]),
    ],
    steps: jump ? steps.map(s => ({ ...s, now: Object.fromEntries(Object.entries(s.now!).filter(([k]) => k !== 'cross')) })) : steps,
  }
}

const go = step('go', 'Walk, 7 seconds', { cars: 'green', beside: 'walk', front: 'hand', cross: 'red' }, 'People crossing beside the bus started ahead of the cars and get their full walk light, while the bus is still a block away.')
const finish = step('finish', 'Finish crossing, 6 seconds', { cars: 'green', beside: 'hand flashing 6', front: 'hand', cross: 'red' }, 'People finish the 20 ft crossing, and the late bus asks the signal for more time.')
const turn = (means: string) => step('turn', 'Walk in front, 7 seconds', { cars: 'red', beside: 'hand', front: 'walk', cross: 'green' }, means)

const STEPS: Record<Strategy, { typical: FaceStep[], commonway: FaceStep[] }> = {
  extension: {
    typical: [
      { ...go },
      { ...finish, means: 'People finish the 20 ft crossing, and nothing tells the signal that a late bus is close.' },
      step('change', 'Yellow comes on time', { cars: 'yellow', beside: 'hand', front: 'hand', cross: 'red' }, 'The bus just misses the green and has to stop.'),
      turn('The bus waits through the whole turn of the cross street, while people cross in front of it.'),
      step('turn-finish', 'Finish crossing, 18 seconds', { cars: 'red', beside: 'hand', front: 'hand flashing 18', cross: 'green' }, 'People finish the 60 ft crossing, and the bus is still waiting.'),
    ],
    commonway: [
      go,
      finish,
      step('hold', 'Green held, 10 seconds at most', { cars: 'green', beside: 'hand', front: 'hand', cross: 'red' }, 'The green stays on a little longer and the bus goes through.'),
      step('change', 'Yellow, full length', { cars: 'yellow', beside: 'hand', front: 'hand', cross: 'red' }, 'The bus has gone, and the yellow and the all-red pause are as long as ever.'),
      turn('People crossing in front start a few seconds later than usual, and their walk light is not a second shorter.'),
      step('turn-finish', 'Finish crossing, 18 seconds', { cars: 'red', beside: 'hand', front: 'hand flashing 18', cross: 'green' }, 'People have all the time they need for the 60 ft crossing, and any time to make up comes from cars.'),
    ],
  },
  early: {
    typical: [
      turn('The bus reaches a red light while the cross street has its turn.'),
      step('turn-finish', 'Finish crossing, 18 seconds', { cars: 'red', beside: 'hand', front: 'hand flashing 18', cross: 'green' }, 'People finish the 60 ft crossing.'),
      step('rest', 'Cross street stays green', { cars: 'red', beside: 'hand', front: 'hand', cross: 'green' }, 'Nobody is crossing in front any more, yet the bus keeps waiting for the last cars.'),
      step('change', 'Cross street stops', { cars: 'red', beside: 'hand', front: 'hand', cross: 'yellow' }, 'Cross-street drivers stop at the usual time.'),
      step('go', 'The bus goes', { cars: 'green', beside: 'walk', front: 'hand', cross: 'red' }, 'The bus leaves after its full wait.'),
    ],
    commonway: [
      turn('The late bus reaches a red light and asks for the green, and the walk light in front of it stays on for its full time.'),
      step('turn-finish', 'Finish crossing, 18 seconds', { cars: 'red', beside: 'hand', front: 'hand flashing 18', cross: 'green' }, 'People have all the time they need for the 60 ft crossing, and the bus waits for them.'),
      step('change', 'Cross street stops early', { cars: 'red', beside: 'hand', front: 'hand', cross: 'yellow' }, 'Everyone has finished crossing, so up to 10 seconds of spare green for cars is cut, never the yellow or the all-red pause.'),
      step('lead', 'Head start for walking', { cars: 'red', beside: 'walk', front: 'hand', cross: 'red' }, 'People crossing beside the bus start first, at least 3 seconds before any car may turn.'),
      step('go', 'The bus goes', { cars: 'green', beside: 'walk', front: 'hand', cross: 'red' }, 'The bus leaves up to 10 seconds sooner than it would have.'),
    ],
  },
  jump: {
    typical: [
      step('turn', 'Walk in front, 7 seconds', { bus: 'red', cars: 'red', beside: 'hand', front: 'walk', cross: 'green' }, 'The bus waits in the added lane, at the front of the line.'),
      step('turn-finish', 'Finish crossing, 21 seconds', { bus: 'red', cars: 'red', beside: 'hand', front: 'hand flashing 21', cross: 'green' }, 'People need 3 more seconds than before, because the added lane makes the crossing 71 ft long.'),
      step('jump', 'The bus leaves first', { bus: 'green', cars: 'red', beside: 'walk', front: 'hand', cross: 'red' }, 'The bus goes while the cars beside it still have a red light.'),
      step('go', 'Cars follow', { bus: 'green', cars: 'green', beside: 'walk', front: 'hand', cross: 'red' }, 'Cars go once the bus is ahead of them.'),
    ],
    commonway: [
      step('turn', 'Walk in front, 7 seconds', { bus: 'red', cars: 'red', beside: 'hand', front: 'walk', cross: 'green' }, 'The bus waits at the front of the right-turn lane, and the walk light stays on for its full time.'),
      step('turn-finish', 'Finish crossing, 18 seconds', { bus: 'red', cars: 'red', beside: 'hand', front: 'hand flashing 18', cross: 'green' }, 'People have all the time they need for the 60 ft crossing, which is no longer than before.'),
      step('jump', 'The bus leaves first', { bus: 'green', cars: 'red', beside: 'walk', front: 'hand', cross: 'red' }, 'The bus goes straight on during the head start for people walking beside it, while no car may move.'),
      step('go', 'Cars follow', { bus: 'green', cars: 'green', beside: 'walk', front: 'hand', cross: 'red' }, 'Cars go once the bus is ahead of them.'),
    ],
  },
}

// ---------------------------------------------------------------------------

const PLACE = 'From above, it is a protected corner where an Arterial with two lanes each way meets a Collector, with the bus stop just past the signal. People cross 60 ft of the Arterial in front of the bus, or 20 ft of the Collector beside it.'
const LEFT_OUT = 'The steps leave out turn arrows, bike signals and some head starts for walking. Their seconds are an example, with people crossing at 3.5 ft a second.'

const WORDS: Record<Strategy, { typical: string, commonway: string }> = {
  extension: {
    typical: `A typical US signal with no priority, not from one source. It runs on a fixed plan and does not know a bus is coming. A late bus that reaches the corner just as the green ends has to wait through the whole turn of the cross street, and falls further behind. ${PLACE} ${LEFT_OUT}`,
    commonway: `The signal holds a green a little longer for a late bus that is about to arrive. This is called a green extension. It adds 10 seconds at most, and not twice in a row. The walk light is never shortened: its 7 seconds, and the time to finish crossing, are the same as without priority. People crossing in front of the bus start a few seconds later. Any time to make up comes from cars. The yellow and the all-red pause keep their full length. ${PLACE} ${LEFT_OUT}`,
  },
  early: {
    typical: `A typical US signal with no priority, not from one source. A late bus reaches a red light and waits. The cross street keeps its green after everyone walking has finished crossing, even when few cars are left to use it. ${PLACE} ${LEFT_OUT}`,
    commonway: `The signal ends a red sooner for a late bus that is waiting. This is called an early green. Only spare green for cars on the cross street is cut, 10 seconds at most and not twice in a row, and only after everyone walking has finished crossing. The walk light in front of the bus is never shortened, and neither is the yellow or the all-red pause. People crossing beside the bus still get their head start. ${PLACE} ${LEFT_OUT}`,
  },
  jump: {
    typical: `A queue jump built by widening, a typical poor version and not from one source. An 11 ft bus lane is added at the corner, outside the lanes already there. The bus gets its own early green and leaves before the cars. But people now cross 71 ft in front of it, not 60 ft, and need about 3 seconds more. The Commonway System never adds pavement for a queue jump. The corner is a protected one where an Arterial meets a Collector, with the bus stop just past the signal. ${LEFT_OUT}`,
    commonway: `A queue jump lets a bus leave before the cars beside it. It uses only a lane that already exists, here the right-turn lane, where buses may go straight. A signal for buses only turns green during the head start for people walking, while cars still have a red light. No pavement is added, and the walk light is never shortened. Real bus signals often look different from the one drawn. ${PLACE} ${LEFT_OUT}`,
  },
}

const data: ViewerData = {
  id: 'ELM-TSP-48',
  views: [
    { id: 'signal', label: 'What people see', kind: 'faces' },
    { id: 'street', label: 'On the street', kind: 'intersection-plan' },
  ],
  facets: [{
    id: 'strategy',
    label: 'How the bus gets ahead',
    default: 'extension',
    options: [
      { id: 'extension', label: 'Hold the green' },
      { id: 'early', label: 'Bring the green sooner' },
      { id: 'jump', label: 'Queue jump' },
    ],
    why: { href: '#how-it-works', label: 'How it works' },
  }],
  configs: [
    ...ALL.map((strategy): ConfigEntry => ({
      id: 'baseline',
      ...(strategy === 'jump' ? { label: 'Typical, lane added', shortLabel: 'Typical' } : { label: 'Typical, no priority', shortLabel: 'Typical' }),
      when: { strategy },
      description: WORDS[strategy].typical,
      cite: [4],
      faces: faces(STEPS[strategy].typical, strategy === 'jump'),
      config: SITES[strategy].typical,
    })),
    ...ALL.map((strategy): ConfigEntry => ({
      id: 'commonway',
      when: { strategy },
      description: WORDS[strategy].commonway,
      cite: [1, 4],
      faces: faces(STEPS[strategy].commonway, strategy === 'jump'),
      config: SITES[strategy].commonway,
    })),
  ],
}

export default data
