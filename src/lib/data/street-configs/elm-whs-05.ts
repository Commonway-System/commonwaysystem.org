import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Wheel Stop, ELM-WHS-05. Citation numbers are this page's own References.
//
// Sourced or decided:
//   used only where no better design fits, a wider sidewalk being one [2];
//   about 6 ft long and 4 in high, 3 ft from the front of the space to the back
//   of the stop [5]; at least 3 ft between stops, bright or reflective [2];
//   parked cars may not narrow an accessible route [1].
// TYPICAL, not sourced: the 6 ft walkway, the 8 ft wider one (6 ft plus about
//   2 ft of car), 9 by 18 ft spaces, the 6 in curb, the car's size (15 ft long,
//   3 ft past the front wheel), and the whole "No wheel stop" version.

const IN = 1 / 12
const CURB = 6 * IN

// ---- Up close: a car from the side, nose to the walkway.

type Fix = 'stop' | 'wider' | 'none'

const side = (fix: Fix): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'pk', type: 'road', width: 18, z: 0, label: 'Parking space', shortLabel: 'Parking' },
    { id: 'sw', type: 'walk', width: fix === 'wider' ? 8 : 6, z: CURB, label: 'Walkway' },
  ],
  things: [
    ...(fix === 'stop' ? [{ id: 'ws', type: 'wheel-stop' as const, x: 14.7, on: 'pk', size: 4 * IN, label: 'Wheel stop' }] : []),
    // With no stop the tire reaches the curb, so the front hangs about 1.9 ft over.
    { id: 'car', type: 'car', side: true, x: fix === 'stop' ? 9.05 : 12.4, on: 'pk' },
  ],
  detail: fix === 'stop' ? { x: 14.7, z: 0.45, radius: 0.9, label: 'The stop', heights: [{ from: 0, to: 4 * IN, x: 15.3, label: 'Stop' }] } : undefined,
  people: [{ who: 'wheelchair', x: fix === 'wider' ? 23 : 21.6, on: 'sw' }],
  spans: [
    ...(fix === 'stop' ? [{ id: 'back', from: 15, to: 18, z: 1.1, label: 'Set back', rank: 1 as const }] : [{ id: 'over', from: 18, to: 19.9, z: 6, label: 'Car hangs over', rank: 2 as const }]),
    { id: 'clear', from: fix === 'stop' ? 18 : 19.9, to: fix === 'wider' ? 26 : 24, z: fix === 'stop' ? 5.9 : 7.4, label: 'Clear to walk', rank: 1 },
  ],
})

// ---- On the street: four spaces beside a walkway.

const plan = (fix: Fix): SiteConfig => {
  const walk = fix === 'wider' ? 8 : 6
  const mids = [16.5, 25.5, 34.5, 43.5]
  // Where each car's middle is: against the stop, or with its front over the walkway.
  const y = fix === 'stop' ? walk + 9 : walk + 5.6
  return {
    kind: 'site',
    size: [60, walk + 24],
    ground: 'paving',
    areas: [{ id: 'sw', type: 'walk', box: [0, 0, 60, walk], label: 'Walkway' }],
    rows: [{ id: 'pk', type: 'parking', at: [12, walk], facing: 'up', count: 4, full: [], label: 'Parking spaces' }],
    things: fix === 'stop'
      ? [{ id: 'ws', type: 'wheel-stop', at: mids.map(x => [x, walk + 3.3] as [number, number]), size: 6, facing: 'up', label: 'Wheel stop' }]
      : [],
    figures: [
      { who: 'sedan', at: [mids[0], y], turn: 180 },
      { who: 'sedan', at: [mids[3], y], turn: 180 },
      { who: 'wheelchair', at: [30, 3.2], turn: -90 },
    ],
    spans: [
      { id: 'w', from: [6, 0], to: [6, walk], label: 'Width', rank: 1 },
      ...(fix === 'stop'
        ? [
            { id: 'back', from: [50, walk] as [number, number], to: [50, walk + 3] as [number, number], label: 'Set back', rank: 1 as const },
            { id: 'gap', from: [28.5, walk + 3.3] as [number, number], to: [31.5, walk + 3.3] as [number, number], label: 'Gap', rank: 1 as const },
          ]
        : []),
    ],
  }
}

const data: ViewerData = {
  id: 'ELM-WHS-05',
  views: [
    { id: 'close', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'fix',
    label: 'How the walkway is kept clear',
    default: 'stop',
    options: [
      { id: 'stop', label: 'Wheel stop' },
      { id: 'wider', label: 'Wider walkway instead', advice: 'preferred', note: 'The Commonway System uses a wheel stop only where no better design fits.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'No wheel stop',
      description: 'Typical parking spaces beside a 6 ft walkway, with nothing to stop the cars. A driver pulls in until the front tires touch the curb. The front of the car then hangs about 2 ft over the walkway, leaving about 4 ft to walk on. Someone using a wheelchair, or two people side by side, have less room than the walkway seems to offer. Federal accessibility standards require that parked cars not narrow an accessible route beside them. The car, walkway and overhang drawn are typical.',
      cite: [1],
      config: plan('none'),
      cutaway: side('none'),
    },
    {
      id: 'commonway',
      when: { fix: 'stop' },
      description: 'A wheel stop holds each car back, so the whole 6 ft walkway stays clear. Each stop is about 6 ft long and 4 in high. Its back sits 3 ft from the front of the space, and neighboring stops are at least 3 ft apart. They are bright or reflective, so people walking can see them, and never lie across a walking route. A wheel stop is used only where a parked car would block a walkway or hit something, and no better design fits. The walkway width, space size and car drawn are typical.',
      cite: [2, 5],
      config: plan('stop'),
      cutaway: side('stop'),
    },
    {
      id: 'commonway',
      when: { fix: 'wider' },
      description: 'The better answer where there is room: a wider walkway and no wheel stop. Cars pull up to the curb and their fronts still hang about 2 ft over it, but the walkway is 8 ft wide, so about 6 ft stays clear. There is nothing low to trip on and nothing in the way of snow plows. A curb or planting can also do the job. A wheel stop is used only where no better design like these fits. The 8 ft width, the overhang and the car drawn are typical.',
      cite: [2],
      config: plan('wider'),
      cutaway: side('wider'),
    },
  ],
}

export default data
