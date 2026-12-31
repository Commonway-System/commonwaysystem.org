import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Bridge deck reallocation, RFT-CDR-12: a typical Collector bridge.
// Decided (docs/decisions.md): 7 ft one-way protected bike lanes; a continuous
// concrete barrier is real protection; bendable posts only mark the edge and
// are a temporary step, up to 25 mph and 3,000 vehicles a day; railings 54 in
// (4.5 ft) where people bike. The after layout is the 40 ft street the road
// diet and protected bike lane retrofits share (_retrofit-40.ts).
// The page's reference [1] says anything heavier than paint is a structural
// question on a bridge.
// Only typical: the 40 ft roadway and its 12 ft lanes and 8 ft shoulders, the
// 5 ft walks, the 3 ft barrier strip, the post spacing, and the girders, pier
// and water. Missoula's bridge is on the page, not in the drawing.

const walk = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 5, items: [{ type: 'railing', offset: s === 'l' ? -0.5 : 5.5 }] })
const direction = (s: 'l' | 'r') => s === 'l' ? 'inbound' as const : 'outbound' as const
const lane = (s: 'l' | 'r', width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: direction(s) })
const bridge = (between: Segment[]): StreetConfig => ({ kind: 'street', bridge: true, segments: [walk('l'), ...between, walk('r')] })

const shoulder = (s: 'l' | 'r'): Segment => ({ id: `sh-${s}`, type: 'shoulder', width: 8, mix: ['cyclist'] })
const before = bridge([shoulder('l'), lane('l', 12), lane('r', 12), shoulder('r')])

function after(stage: 'first' | 'finished'): StreetConfig {
  const first = stage === 'first'
  const bike = (s: 'l' | 'r'): Segment => ({ id: `bk-${s}`, type: first ? 'bike-lane' : 'protected-bike-lane', width: 7, direction: direction(s), ...(first ? {} : { elementId: 'ELM-PBL-37' }) })
  const buffer = (s: 'l' | 'r'): Segment => first
    ? { id: `bf-${s}`, type: 'buffer', width: 3, label: 'Painted buffer', shortLabel: 'Buffer', items: [{ type: 'bollard', spacing: 10, label: 'Bendable post' }] }
    : { id: `bf-${s}`, type: 'buffer', width: 3, label: 'Concrete barrier', shortLabel: 'Barrier', items: [{ type: 'barrier' }] }
  return bridge([bike('l'), buffer('l'), lane('l', 10), lane('r', 10), buffer('r'), bike('r')])
}

const width = (c: StreetConfig) => c.segments.reduce((t, s) => t + s.width, 0)
const same = `The deck is still ${width(after('finished'))} ft wide between the railings.`

const data: ViewerData = {
  id: 'RFT-CDR-12',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'stage',
      label: 'After',
      default: 'finished',
      options: [
        { id: 'first', label: 'First step' },
        { id: 'finished', label: 'Finished street' },
      ],
    },
  ],
  configs: [
    {
      id: 'before',
      description: `A typical bridge over water, not a real one, on a street with one lane each way. From one railing to the other: a 5 ft sidewalk, an 8 ft shoulder, two 12 ft lanes, an 8 ft shoulder and a 5 ft sidewalk. There is no bike lane, so people ride on the shoulder with only a painted line between them and traffic. The railings are 54 in high. The deck is ${width(before)} ft wide between the railings, and 40 ft of that is roadway.`,
      config: before,
    },
    {
      id: 'after',
      when: { stage: 'first' },
      description: `The same bridge, with new paint and posts. The shoulders are gone and the lanes narrow from 12 to 10 ft. On each side that makes room for a 7 ft bike lane and a 3 ft painted buffer with bendable posts. The sidewalks and railings stay as they are. This is a temporary step: the posts only mark the edge and don't stop a car. The Commonway System accepts them only up to 25 mph and 3,000 vehicles a day; above that, go straight to the barrier. ${same}`,
      config: after('first'),
    },
    {
      id: 'after',
      when: { stage: 'finished' },
      description: `The same bridge, with its roadway shared out again. From one railing to the other: a 5 ft sidewalk, a 7 ft bike lane, a 3 ft strip with a concrete barrier, a 10 ft lane each way, then a barrier, a bike lane and a sidewalk like the first ones. The barrier runs the whole way beside the bike lane. It adds weight, so an engineer first checks that the bridge can carry it. The railings are 54 in high, as they should be wherever people bike. Nothing under the deck changes. ${same}`,
      cite: [1],
      config: after('finished'),
    },
  ],
}

export default data
