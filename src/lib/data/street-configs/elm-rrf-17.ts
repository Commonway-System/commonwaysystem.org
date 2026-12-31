import type { Device, FacesConfig, FaceStep } from '$lib/viewer/faces/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'
import refugeData from './elm-psi-09'

// RRFB, ELM-RRF-17. Citation numbers are this page's own References.
//
// Sourced or decided:
//   one lane each way, 35 mph or less, best with an island; never with a hybrid
//   beacon, never at a stop, yield or signal approach [1-3]; two beacons for
//   each direction, one each side, the left one on the median if it can; dark
//   until used; flashes long enough to cross; a sign says to wait for a gap;
//   a spoken message says the lights are on, not that drivers stopped [3];
//   drivers yielding 19% to 98% [7]; 47% fewer crashes involving people
//   walking [5]; more drivers yield with an island [7].
// The street and island are ELM-PSI-09's raised 8 ft version (the Commonway
//   default crosswalk at 30 mph or less).
// TYPICAL, not sourced: the 30 mph, the sign's wording, where the posts stand,
//   and the whole "sign without lights" version.

const refuge = (id: 'baseline' | 'commonway'): SiteConfig =>
  refugeData.configs.find(c => c.id === id && c.when?.width === 'eight' && (id === 'baseline' || c.when?.level === 'raised'))!.config as SiteConfig

const street = refuge('commonway')
const plain = refuge('baseline')
/** ELM-PSI-09's street is 100 by 62 ft, 30 ft of roadway from 16 to 46, the island from 27 to 35, the crosswalk 45 to 55. */
const BOTTOM = 46
const TOP = 16

const commonway: SiteConfig = {
  ...street,
  areas: street.areas?.map(a => ({ ...a, label: 'Refuge island' })),
  things: [
    { id: 'beacon', type: 'beacon', at: [[42, BOTTOM + 1.5], [42, 31], [62, TOP - 1.5], [58, 31]], label: 'Flashing beacons', rank: 1 },
    { id: 'button', type: 'bollard', at: [[57, BOTTOM + 3], [43, TOP - 3]], size: 1, label: 'Push button', rank: 2 },
  ],
  figures: [
    // Stopped or slowing short of the crosswalk, one each way.
    { who: 'sedan', at: [25, 40.5], turn: 270 },
    { who: 'sedan', at: [75, 21.5], turn: 90 },
    { who: 'wheelchair', at: [50, 31] },
    { who: 'walker', at: [52, BOTTOM + 4], turn: 180 },
  ],
  spans: undefined,
}

const typical: SiteConfig = {
  ...plain,
  things: [{ id: 'sign', type: 'sign', at: [[43, BOTTOM + 2], [57, TOP - 2]], label: 'Crossing signs', rank: 1 }],
  figures: [
    { who: 'sedan', at: [20, 38.5], turn: 270 },
    { who: 'sedan', at: [80, 23.5], turn: 90 },
    { who: 'walker', at: [50, BOTTOM + 3], turn: 180 },
  ],
  spans: undefined,
}

// ---------------------------------------------------------------------------

const sign = (lime: boolean): Device[] => [
  { id: 'warning', type: 'sign', sign: { kind: 'warning', shows: 'pedestrian', lime } },
]
const plate: Device = { id: 'plate', type: 'sign', sign: { kind: 'arrow-plaque', side: 'left', lime: true } }

const steps: FaceStep[] = [
  { id: 'dark', title: 'Nobody is waiting', means: 'The lights stay dark and drivers keep going.', now: { lights: 'dark', button: 'ready' } },
  { id: 'wait', title: 'Press, then wait', means: 'Drivers are warned to yield, and the person waits until cars stop or there is a safe gap.', now: { lights: 'flashing', button: 'pressed' } },
  { id: 'cross', title: 'Cross', means: 'The lights keep flashing long enough to finish, and drivers yield to the person crossing.', now: { lights: 'flashing', button: 'pressed' } },
  { id: 'done', title: 'Dark again', means: 'The lights go dark until someone presses again.', now: { lights: 'dark', button: 'ready' } },
]

const commonwayFaces: FacesConfig = {
  kind: 'faces',
  faces: [
    { id: 'drivers', who: 'Drivers see', post: true, note: 'A warning, never a red light.', shows: [...sign(true), { id: 'lights', type: 'rapid' }, plate] },
    {
      id: 'walkers',
      who: 'People crossing see',
      note: 'A spoken message says the warning lights are flashing, not that drivers have stopped.',
      shows: [
        { id: 'button', type: 'button', arrow: 'left', name: 'Push button that speaks' },
        { id: 'wait', type: 'sign', sign: { kind: 'rule', lines: ['WAIT FOR A GAP', 'IN TRAFFIC'] } },
      ],
    },
  ],
  steps,
}

const typicalFaces: FacesConfig = {
  kind: 'faces',
  faces: [
    { id: 'drivers', who: 'Drivers see', post: true, shows: [...sign(true), plate] },
    { id: 'walkers', who: 'People crossing see', shows: [{ id: 'none', type: 'nothing', name: 'No button or light' }] },
  ],
  steps: [{ id: 'still', means: 'The sign looks the same whether or not anyone is waiting, so people wait for a gap.' }],
}

const data: ViewerData = {
  id: 'ELM-RRF-17',
  views: [
    { id: 'signal', label: 'What people see', kind: 'faces' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Sign without lights',
      shortLabel: 'Sign only',
      description: 'A typical marked crosswalk with a warning sign and no lights, not from one source. It crosses one lane in each direction, 30 ft in all, with no island and no signal. The sign is there all day and night, so drivers learn little from it about whether anyone is waiting. People walking judge the gap in traffic from both directions at once. The crosswalk is at street level, with a curb ramp at each end. The street width and the sign positions are typical. Where drivers rarely yield, this is the case a flashing beacon is meant for.',
      cite: [3],
      faces: typicalFaces,
      config: typical,
    },
    {
      id: 'commonway',
      description: 'A rectangular rapid flashing beacon at a midblock crossing with one lane each way, at 30 mph, with a refuge island and a raised crosswalk. Two yellow lights sit under each crossing sign, on both sides for each direction, with the left one on the island. They stay dark until someone presses the button, then flash fast to warn drivers to yield. They are not a red light. Use this only up to 35 mph and only where each direction has one lane, never with a hybrid beacon. One large study found about half as many crashes involving people walking, but drivers yield very unevenly.',
      cite: [2, 3, 5, 7],
      faces: commonwayFaces,
      config: commonway,
    },
  ],
}

export default data
