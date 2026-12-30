import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { bridge, builtUp, cableMedian, concreteBarrier, florida, freeway, grass, inner, lanes, outer, total, VIEWS } from './fre-def-01'

// Beltway / Ring Road, FRE-BLT-03. Citation numbers are this page's own
// References. The town is on the left, open land on the right.
//   Baseline: Florida's limited-access figures [4] for a ring in town: three
//     lanes each way, 12 ft shoulders, a 26 ft median with a concrete barrier,
//     94 ft from the outer lane to the property line; 36 ft clear zone [5].
//     No separate beltway cross-section was found.
//   NACTO and Complete Streets: the baseline unchanged.
//   Commonway System: Default Freeway's road [4], Washington's 38 ft clear zone
//     at 65 mph [6], a cable barrier, and a sound wall [7] on the town side just
//     past the clear zone (over the 30 ft Caltrans prefers). Through existing
//     neighborhoods: Default Freeway's built-up section [4] [6] [7].
//   Dutch: the 2007 national guideline [8], with walls and the speed from the
//     2020 Utrecht ring road decision [9]. Assembled, not one built place. The
//     7 m walls are drawn at the viewer's 14 ft.
// Typical, not sourced: tree spacing, the bridge's width, wall and rail thickness.

const sides = { left: 'buildings', right: 'field' } as const

const baseline = freeway({
  frontage: sides,
  undrawn: [58, 58],
  segments: florida(3, [inner('l', 12), concreteBarrier('md'), inner('r', 12)]),
  features: [bridge],
})

const wallStrip: Segment = { id: 'wl-l', type: 'divider', width: 2, surface: 'concrete', items: [{ type: 'sound-wall' }], label: 'Sound wall', shortLabel: 'Wall' }

function ring(where: 'around' | 'through', street: 'bridge' | 'cut'): StreetConfig {
  const features = street === 'bridge' ? [bridge] : []
  if (where === 'through')
    return freeway({ frontage: { left: 'buildings', right: 'buildings' }, segments: builtUp(2), features })
  return freeway({
    frontage: sides,
    undrawn: [54, 56],
    segments: [
      wallStrip,
      grass('gr-l', 26),
      outer('l', 12, true),
      ...lanes('l', 2),
      inner('l', 8, true),
      cableMedian(48),
      inner('r', 8, true),
      ...lanes('r', 2),
      outer('r', 12, true),
      grass('gr-r', 26, 'Clear grass, protected land beyond', 'Grass'),
    ],
    features,
  })
}

const STREET = {
  bridge: 'A street crosses on a bridge and keeps its sidewalks.',
  cut: 'The street stops at the ring, so people lose their way across. This is highly discouraged.',
}

const text = (where: 'around' | 'through', street: 'bridge' | 'cut') => {
  const width = total(ring(where, street))
  return where === 'around'
    ? `A ring road around a built-up area at 65 mph, the drawing's assumption; design speed equals the posted limit. From the town side: trees, not drawn, a sound wall drawn 14 ft tall, 26 ft of clear grass, a 12 ft shoulder, two 12 ft lanes and an 8 ft inside shoulder, 48 ft of grass with a cable barrier, then the other side in reverse, with land kept free of building beyond. Rumble strips run beside the paved shoulders. ${STREET[street]} Right of way: ${width} ft.`
    : `A ring road cut through existing neighborhoods, highly discouraged: it divides them like any freeway. At 55 mph. From each property line: a 10 ft planted strip, a 14 ft sound wall, 21 ft of grass, a 12 ft shoulder, two 12 ft lanes and a 12 ft inside shoulder, with a concrete barrier in the middle. The walls stand 140 ft apart. Rumble strips are the quieter wavy kind near homes. ${STREET[street]} Right of way: ${width} ft.`
}

const dutchSide = (s: 'l' | 'r'): Segment[] => {
  const lane = (n: number, width: number): Segment => ({ id: `ln-${s}${n}`, type: 'travel-lane', width, direction: s === 'l' ? 'inbound' : 'outbound', ...(n === 1 ? { vehicle: 'truck' as const } : {}) })
  const strips: Segment[] = [
    { id: `wl-${s}`, type: 'divider', width: 2, surface: 'concrete', items: [{ type: 'sound-wall' }], label: 'Sound wall', shortLabel: 'Wall' },
    { id: `gd-${s}`, type: 'divider', width: 2.6, surface: 'gravel', items: [{ type: 'guardrail' }], label: 'Guardrail', shortLabel: 'Rail' },
    { id: `st-${s}`, type: 'verge', width: 7.5, label: 'Space to step out', shortLabel: 'Verge' },
    outer(s, 11),
    lane(1, 11.1),
    lane(2, 11.5),
    lane(3, 10.2),
  ]
  return s === 'l' ? strips : strips.reverse()
}
const dutch = freeway({
  frontage: sides,
  segments: [
    ...dutchSide('l'),
    { ...inner('l', 8.2), label: 'Median recovery space', shortLabel: 'Recovery' },
    { id: 'md', type: 'divider', width: 2.6, surface: 'gravel', items: [{ type: 'guardrail' }], label: 'Median guardrail', shortLabel: 'Rail' },
    { ...inner('r', 8.2), label: 'Median recovery space', shortLabel: 'Recovery' },
    ...dutchSide('r'),
  ],
})

const data: ViewerData = {
  id: 'FRE-BLT-03',
  views: VIEWS,
  facets: [
    {
      id: 'where',
      label: 'Where',
      options: [
        { id: 'around', label: 'Around the built-up area' },
        { id: 'through', label: 'Through neighborhoods', advice: 'highly-discouraged', note: 'A ring road drawn through existing neighborhoods divides them the way any freeway does.' },
      ],
      why: { href: '#where-it-belongs', label: 'Where it belongs' },
    },
    {
      id: 'street',
      label: 'Streets that cross',
      options: [
        { id: 'bridge', label: 'Bridge with sidewalks', advice: 'preferred' },
        { id: 'cut', label: 'Cut off', advice: 'highly-discouraged', note: 'People on foot and bike lose their way across. Carry every street and path over or under the road.' },
      ],
      why: { href: '#if-one-is-built', label: 'If one is built' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A ring road in town on Florida's figures, at 55 mph, the drawing's assumption. No separate beltway drawing was found. From one side to the other: 24 ft of clear grass, a 12 ft shoulder, three 12 ft lanes and a 12 ft inside shoulder, a concrete barrier, then the same in reverse. A street crosses on a bridge. Most of each 94 ft edge is not drawn. Right of way: ${total(baseline)} ft.`,
      cite: [4, 5],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO gives no design for this road, so this drawing repeats the baseline: clear grass, a 12 ft shoulder, three 12 ft lanes and a 12 ft inside shoulder on each side of a concrete barrier, at 55 mph, with a street crossing on a bridge. The town is on one side and open land on the other. NACTO's own material is about city streets. Right of way: ${total(baseline)} ft.`,
      config: baseline,
    },
    {
      id: 'complete-streets',
      description: `This repeats the baseline. The National Complete Streets Coalition's model policy excepts corridors where some users are barred, such as Interstate freeways, and gives no widths for them. From one side to the other: clear grass, shoulder, three lanes, inside shoulder, concrete barrier, then the same in reverse, at 55 mph. The street that crosses on a bridge still has to serve everyone. Right of way: ${total(baseline)} ft.`,
      cite: [10],
      config: baseline,
    },
    ...(['around', 'through'] as const).flatMap(where => (['bridge', 'cut'] as const).map(street => ({
      id: 'commonway' as const,
      when: { where, street },
      description: text(where, street),
      cite: [4, 6, 7],
      config: ring(where, street),
    }))),
    {
      id: 'dutch',
      description: `A Dutch ring road assembled from the 2007 national motorway guideline (a 2019 edition could not be read) and the 2020 Utrecht ring decision: 62 mph (100 km/h). From one side to the other: a sound wall (23 ft, 7 m, at homes; drawn shorter), a guardrail, 7.5 ft to step out, an 11 ft shoulder, lanes of about 11.1, 11.5 and 10.2 ft including lines, 8.2 ft of recovery space and a median guardrail, then the same in reverse. Width drawn: ${total(dutch)} ft, not a property line.`,
      cite: [8, 9],
      config: dutch,
    },
  ],
}

export default data
