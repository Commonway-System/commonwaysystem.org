import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { lane, sidewalk, views } from './_retrofit-40'

// Lane diet, RFT-CDR-03.
// Reference [1]: crash rates lowest at average lane widths of 10 to 10.5 ft.
// Decided (docs/decisions.md): 10 ft lanes at 30 to 35 mph (11 ft for the
// outer lane on bus and truck routes), a 10 ft raised median, and a center
// turn lane only as a temporary step on an Arterial.
// Only typical: the whole street, a 62 ft roadway of four 12 ft lanes and a
// 14 ft turn lane (4 x 12 + 14 = 62), its 5 ft sidewalks and 35 mph speed;
// the first step's 12 ft turn lane and 5 ft painted buffers (10 + 40 + 12 =
// 62); the finished 6 ft planted strips (6 + 20 + 10 + 20 + 6 = 62). Lane
// count never changes.

const street = (between: Segment[]): StreetConfig => ({
  kind: 'street',
  frontage: { left: 'lawn', right: 'lawn' },
  segments: [sidewalk('l'), ...between, sidewalk('r')],
})
const lanes = (width: number, middle: Segment): Segment[] => [
  lane('ln-1', width, 'inbound'),
  lane('ln-2', width, 'inbound'),
  middle,
  lane('ln-3', width, 'outbound'),
  lane('ln-4', width, 'outbound'),
]
const turnLane = (width: number): Segment => ({ id: 'tl', type: 'turn-lane', width, direction: 'both' })
const buffer = (s: 'l' | 'r'): Segment => ({ id: `bf-${s}`, type: 'buffer', width: 5, label: 'Painted buffer', shortLabel: 'Buffer' })
const planted = (s: 'l' | 'r'): Segment => ({ id: `fs-${s}`, type: 'furnishing', width: 6, label: 'Planted strip', shortLabel: 'Planting', items: [{ type: 'tree', spacing: 30 }] })

const data: ViewerData = {
  id: 'RFT-CDR-03',
  views,
  facets: [{
    id: 'stage',
    label: 'After',
    default: 'finished',
    options: [
      { id: 'first', label: 'First step' },
      { id: 'finished', label: 'Finished street' },
    ],
  }],
  configs: [
    {
      id: 'before',
      description: 'A typical wide road at 35 mph, not a real one: a 5 ft sidewalk at the curb, two 12 ft lanes each way, a 14 ft center turn lane and a 5 ft sidewalk. The lanes are wider than they need to be, and nothing stands between people walking and the traffic. It is 62 ft curb to curb.',
      config: street(lanes(12, turnLane(14))),
    },
    {
      id: 'after',
      when: { stage: 'first' },
      description: 'In paint only: all four lanes stay, narrowed from 12 to 10 ft, and the turn lane narrows from 14 to 12 ft. The freed 10 ft becomes a 5 ft painted buffer beside each sidewalk. This is a temporary step: paint doesn\'t stop a car. The buffers are not bike lanes. It is still 62 ft between the sidewalks.',
      config: street([buffer('l'), ...lanes(10, turnLane(12)), buffer('r')]),
    },
    {
      id: 'after',
      when: { stage: 'finished' },
      description: 'All four lanes stay, narrowed from 12 to 10 ft. A 10 ft raised median replaces the turn lane, and a 6 ft planted strip with trees separates each sidewalk from traffic. That frees 12 ft for the strips, not enough for protected bike lanes on both sides, which need 20 ft. For those, a lane must go: see Protected bike lane retrofit via lane removal. It is still 62 ft between the sidewalks, with new curbs inside the old ones.',
      config: street([planted('l'), ...lanes(10, { id: 'md', type: 'median', width: 10, items: [{ type: 'tree', spacing: 30, start: 15 }] }), planted('r')]),
    },
  ],
}

export default data
