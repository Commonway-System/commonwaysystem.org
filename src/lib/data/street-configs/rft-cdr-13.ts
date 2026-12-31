import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { side } from './col-def-01'

// Bridge replacement cross-section, RFT-CDR-13: a typical Collector bridge.
// Decided (docs/decisions.md): a bridge carries the pattern of the street on
// either side; 7 ft one-way protected bike lanes; a continuous concrete
// barrier is real protection; railings 54 in (4.5 ft) where people bike.
// After: the Default Collector's own 6 ft sidewalk, 7 ft raised bike lane and
// 10 ft lane (col-def-01.ts), with a 3 ft barrier where the street has its
// planting strip.
// Only typical: the old bridge's 12 ft lanes and 2 ft shoulders, the 3 ft
// barrier strip, and the girders, pier and water.

const railing = (s: 'l' | 'r', strip: Segment): Segment => ({ ...strip, items: [{ type: 'railing', offset: s === 'l' ? -0.5 : strip.width + 0.5 }] })
const lane = (s: 'l' | 'r', width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: s === 'l' ? 'inbound' : 'outbound' })
const bridge = (left: Segment[], right: Segment[]): StreetConfig => ({ kind: 'street', bridge: true, segments: [...left, ...right.reverse()] })

const old = (s: 'l' | 'r') => [railing(s, { id: `sh-${s}`, type: 'shoulder', width: 2 }), lane(s, 12)]
const rebuilt = (s: 'l' | 'r') => [
  ...side('commonway', s, false, 'sidewalk').map((x): Segment => x.type === 'furnishing'
    ? { id: `bf-${s}`, type: 'buffer', width: 3, level: 'sidewalk', surface: 'concrete', label: 'Concrete barrier', shortLabel: 'Barrier', items: [{ type: 'barrier' }] }
    : x.type === 'sidewalk' ? railing(s, x) : x),
  lane(s, 10),
]

const before = bridge(old('l'), old('r'))
const after = bridge(rebuilt('l'), rebuilt('r'))
const width = (c: StreetConfig) => c.segments.reduce((t, s) => t + s.width, 0)

const data: ViewerData = {
  id: 'RFT-CDR-13',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'before',
      description: `A typical old bridge over water, not a real one. It has room only for cars: a 12 ft lane each way and a 2 ft shoulder against each railing. There is no sidewalk and no bike lane, even if the streets at both ends have them. Anyone walking or biking across shares the lane with traffic or squeezes along the edge. The bridge is ${width(before)} ft wide between the railings.`,
      config: before,
    },
    {
      id: 'after',
      description: `The new bridge carries the street across. From one railing to the other: a 6 ft sidewalk, a 7 ft raised bike lane, a 3 ft strip with a concrete barrier, a 10 ft lane each way, then the same strips in reverse. The sidewalks, bike lanes and car lanes match the Commonway System's Default Collector. The barrier takes the place of that street's planting strip and trees. The railings are 54 in high because people bike here. The bridge is ${width(after)} ft wide between the railings, up from ${width(before)} ft, but it still has only one car lane each way.`,
      config: after,
      link: { href: '/patterns/collectors/default/', label: 'Default Collector' },
    },
  ],
}

export default data
