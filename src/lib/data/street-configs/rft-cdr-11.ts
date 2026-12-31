import type { CorridorConfig, Stretch } from '$lib/viewer/corridor/types'
import type { ConfigEntry, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// 2+1 road with cable median barrier, RFT-CDR-11. Citation numbers are this
// page's own References.
// Sourced, Colorado DOT, CDOT-2020-05 [5]: the 48 ft road (4 ft shoulder, 12 ft
//   single lane, 6 ft median with cable barrier, two 11 ft lanes, 4 ft
//   shoulder); 44 ft two-lane roads with 12 ft lanes and 10 ft shoulders; passing
//   lanes preferably half a mile to a mile; 100 ft opening taper; closing taper
//   550 ft at 55 mph, outer lane dropped, then a second shift of the same length;
//   the barrier continuous, with openings for emergency and maintenance vehicles
//   where the passing lanes open.
// Decided (docs/decisions.md): a path 16.5 ft from a 55 mph road, 10 ft here.
// TYPICAL, not sourced: how much of each stretch and taper is drawn; where the
//   openings fall; the ditches, field edges and clear space.
//
// TWO DRAWING DEVICES, both because the corridor view centers on the median:
//   'axis' is a lane that is never wider than 0. Listed first, it makes the view
//   center on the whole pavement, so the road edges stay put and the barrier
//   moves sideways. The barrier is a thin 'median' strip, which the view draws
//   unbroken through every taper; 'mf-l' and 'mf-r' are the rest of the median.

const lane = (id: string, width: number, direction: 'inbound' | 'outbound', label?: string): Segment =>
  ({ id, type: 'travel-lane', width, direction, ...(label ? { label } : {}) })
const paved = (id: string, width: number): Segment => ({ id, type: 'shoulder', width, mix: [], label: 'Paved shoulder', shortLabel: 'Shoulder' })
const sep: Segment = { id: 'sep', type: 'ditch', width: 16.5, label: 'Grass and ditch', shortLabel: 'Ditch' }
const path: Segment = { id: 'pt', type: 'path', width: 10, mix: ['cyclist', 'walker'], label: 'Two-way path', shortLabel: 'Path' }
const half = (id: string): Segment => ({ id, type: 'buffer', width: 2.2, level: 'road', surface: 'asphalt', label: 'Median' })

// ---- Along the road
const after: Segment[] = [
  lane('axis', 0, 'outbound'),
  paved('sh-l', 4),
  lane('ln-w', 12, 'inbound'),
  lane('lx-w', 0, 'inbound', 'Passing lane'),
  half('mf-l'),
  { id: 'cable', type: 'median', width: 1.6, surface: 'concrete', label: 'Cable barrier' },
  half('mf-r'),
  lane('lx-e', 11, 'outbound', 'Passing lane'),
  lane('ln-e', 11, 'outbound'),
  paved('sh-r', 4),
  sep,
  path,
]

/** Pavement widths across one kind of stretch, ft. Every one adds up to 48. */
const EAST = { 'lx-w': 0, 'ln-w': 12, 'mf-l': 2.2, 'cable': 1.6, 'mf-r': 2.2, 'ln-e': 11, 'lx-e': 11 }
const WEST = { 'lx-w': 11, 'ln-w': 11, 'mf-l': 2.2, 'cable': 1.6, 'mf-r': 2.2, 'ln-e': 12, 'lx-e': 0 }
const ONE = { 'lx-w': 0, 'ln-w': 12, 'mf-l': 7.2, 'cable': 1.6, 'mf-r': 7.2, 'ln-e': 12, 'lx-e': 0 }
const OPENING = { ...ONE, 'mf-l': 8, 'cable': 0, 'mf-r': 8 }

const open = { left: 'field', right: 'field' } as const
const stretch = (s: Stretch): Stretch => ({ curbless: true, frontage: open, ...s })

const road: CorridorConfig = {
  kind: 'corridor',
  heading: 'Eastbound',
  segments: after,
  stretches: [
    stretch({ id: 'east', name: 'East can pass', sub: 'Half a mile to a mile', speed: 55, show: 130, length: 'varies', cut: 30, widths: EAST }),
    stretch({ id: 'merge', name: 'Passing lanes end', sub: 'One lane each way', show: 70, taper: 56, widths: ONE }),
    stretch({ id: 'west', name: 'West can pass', sub: 'Barrier has moved over', show: 130, taper: 56, length: 'varies', cut: 70, widths: WEST }),
    stretch({ id: 'gap', name: 'Opening', show: 40, taper: 22, widths: OPENING }),
    stretch({ id: 'east-2', name: 'East again', sub: 'Path beside the road', show: 110, taper: 22, length: 'varies', cut: 70, widths: EAST }),
  ],
  marks: [
    { id: 'm-merge', in: 'merge', at: 0, text: 'Merge, then shift: 550 ft each at 55 mph', n: 1 },
    { id: 'm-gap', in: 'gap', at: 20, text: 'Barrier gap for emergency vehicles. Lanes open over 100 ft', n: 2 },
  ],
}

const old: Segment[] = [paved('sh-l', 10), lane('ln-w', 12, 'inbound'), lane('ln-e', 12, 'outbound'), paved('sh-r', 10)]
const before: CorridorConfig = {
  kind: 'corridor',
  heading: 'Eastbound',
  segments: old,
  stretches: [
    stretch({ id: 'east', name: 'Two-lane road', sub: 'The same all along', speed: 55, show: 130, length: 'varies', cut: 30, widths: {} }),
    stretch({ id: 'merge', show: 70, widths: {} }),
    stretch({ id: 'west', show: 130, widths: {} }),
    stretch({ id: 'gap', show: 40, widths: {} }),
    stretch({ id: 'east-2', show: 110, widths: {} }),
  ],
}

// ---- Cross-section, where eastbound drivers can pass
const ditch = (id: string): Segment => ({ id, type: 'ditch', width: 9, label: 'Ditch' })
const edge = (id: string, width: number): Segment => ({ id, type: 'verge', width, label: 'Field edge', shortLabel: 'Edge' })
const section = (segments: Segment[]): StreetConfig => ({
  kind: 'street',
  curbless: true,
  frontage: open,
  segments,
  sections: [{ id: 'm', label: 'Passing section', at: 100 }],
})

const sectionBefore = section([edge('bd-l', 2), ditch('dt-l'), ...old, ditch('dt-r'), edge('bd-r', 2)])
const sectionAfter = section([
  edge('bd-l', 2),
  ditch('dt-l'),
  paved('sh-l', 4),
  lane('ln-w', 12, 'inbound'),
  { id: 'md', type: 'buffer', width: 6, level: 'road', surface: 'asphalt', label: 'Median with cable barrier', shortLabel: 'Barrier', items: [{ type: 'guardrail', label: 'Cable barrier' }] },
  lane('lx-e', 11, 'outbound', 'Passing lane'),
  lane('ln-e', 11, 'outbound'),
  paved('sh-r', 4),
  sep,
  path,
  edge('bd-r', 2),
])

const version = (id: 'before' | 'after', config: CorridorConfig, cut: StreetConfig, description: string): ConfigEntry =>
  ({ id, config, section: cut, description, cite: [5] })

const data: ViewerData = {
  id: 'RFT-CDR-11',
  views: [
    { id: 'road', label: 'Along the road', kind: 'corridor-strip' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  configs: [
    version('before', before, sectionBefore, 'A typical rural two-lane road at 55 mph, not a real one. It has one 12 ft lane each way and 10 ft paved shoulders, 44 ft of pavement in all. Only paint separates the two directions, so a drifting vehicle can cross into oncoming traffic, and passing a slow one means using the other lane. There is no separate path for people walking or biking.'),
    version('after', road, sectionAfter, 'A 2+1 road at 55 mph, on 48 ft of pavement. A passing lane serves eastbound drivers, then westbound, then eastbound again, preferably for half a mile to a mile each. Where it serves one direction, that side has two 11 ft lanes, with the center one for passing, and the other side has one 12 ft lane. The cable barrier never stops except at emergency openings; it moves sideways as the passing lane changes sides. A lane ends over 550 ft, then traffic shifts over another 550 ft. New lanes open over 100 ft. A 10 ft path runs 16.5 ft from the road. No crossing is drawn; at this speed one needs a red light, roundabout or underpass. Distances along the road are not to scale. The pavement grows by only 4 ft; as drawn, the path needs another 17.5 ft of land beside it, so check how much the road agency already owns.'),
  ],
}

export default data
