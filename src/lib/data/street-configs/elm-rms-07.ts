import type { CutawayConfig, Rumble } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Rumble Strip, ELM-RMS-07. Citation numbers are this page's own References.
//
// Sourced or decided:
//   none on streets of 35 mph or less, the wavy type within about 600 ft of
//   homes [3]; at least 4 ft of smooth shoulder left for biking [3, 6]; 12 ft
//   gap after 40 to 60 ft on bike routes [8]; 23% fewer fatal and injury
//   crashes on rural two-lane roads [1].
//   Road: Rural Collector (COL-FTM-02), 11 ft lanes, 6.5 ft paved shoulders.
// TYPICAL, not sourced: the 1 ft wide strip 0.5 ft out from the lane, groove
//   and wave sizes (every 1 ft, 7 in long, 1/2 in deep; wave every 14 in,
//   3/8 in deep), the house, and the whole "Strip down the middle" version.

// ---- Up close: across the shoulder, with a circle cut along the road.

const side = (kind: Rumble['kind'], from: number): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'ln', type: 'road', width: 11, z: 0, label: 'Travel lane', shortLabel: 'Lane' },
    { id: 'sh', type: 'road', width: 6.5, z: 0, rumble: { kind, from, to: from + 1 }, label: 'Paved shoulder', shortLabel: 'Shoulder' },
    { id: 'gr', type: 'grass', width: 4, z: 0, label: 'Roadside' },
  ],
  things: [{ id: 'car', type: 'car', x: 5.5, on: 'ln' }],
  people: [{ who: 'cyclist', x: from > 1 ? 16.3 : 15.1, on: 'sh' }],
  spans: from > 1
    ? [{ id: 'sm', from: 11 + from + 1, to: 17.5, z: 6.9, label: 'Left to ride', rank: 1 }]
    : [{ id: 'sm', from: 11 + from + 1, to: 17.5, z: 6.9, label: 'Smooth', rank: 1 }],
  detail: {
    x: 11 + from + 0.5,
    z: 0,
    radius: kind === 'wavy' ? 1.3 : 1.1,
    label: 'Cut along the road',
    cut: { ground: [{ id: 'g', type: 'road', width: 10, z: 0, rumble: { kind, from: 0, to: 10, cut: 'along' } }], x: 5, z: 0 },
    spans: kind === 'wavy' ? [{ from: 4.0833, to: 5.25, z: 0.25, label: 'Wave' }] : [{ from: 4.2083, to: 4.7917, z: 0.25, label: 'Groove' }],
  },
})

// ---- On the road.

const plan = (kind: Rumble['kind'], middle = false): SiteConfig => {
  const wavy = kind === 'wavy'
  const at = 4
  // The lanes' outer edges, and the strips' places.
  const [top, bottom] = [at + 6.5, at + 6.5 + 22]
  const ys = middle ? [at + 3, bottom + 2.5] : [top - 1.5, bottom + 0.5]
  const strip = (id: string, y: number, label?: string): SiteArea => ({ id, type: 'rumble', box: [0, y, 120, 1], kind, gaps: middle ? undefined : [48, 12], label, rank: 1 })
  return {
    kind: 'site',
    size: [120, wavy ? 62 : 44],
    ground: 'grass',
    streets: [{
      id: 'rd',
      along: 'x',
      at,
      curbless: true,
      cast: 'none',
      segments: [
        { id: 'sh-l', type: 'shoulder', width: 6.5, label: 'Shoulder' },
        { id: 'l1', type: 'travel-lane', width: 11, direction: 'inbound' },
        { id: 'l2', type: 'travel-lane', width: 11, direction: 'outbound' },
        { id: 'sh-r', type: 'shoulder', width: 6.5 },
      ],
    }],
    areas: [
      strip('r1', ys[0]),
      strip('r2', ys[1], wavy ? 'Wavy rumble strip' : 'Rumble strip'),
      ...(wavy ? [{ id: 'home', type: 'building' as const, box: [44, 47, 30, 13] as [number, number, number, number], label: 'Home nearby' }] : []),
    ],
    figures: [
      { who: 'sedan', at: [30, top + 16.5], turn: -90 },
      { who: 'cyclist', at: [middle ? 88 : 90, middle ? bottom + 5.2 : bottom + 4.2], turn: -90 },
    ],
    spans: middle
      ? [{ id: 's', from: [14, bottom + 3.5], to: [14, bottom + 6.5], label: 'Left to ride', rank: 1 }]
      : [
          { id: 's', from: [70, bottom + 1.5], to: [70, bottom + 6.5], label: 'Smooth', rank: 1 },
          { id: 'gap', from: [48, bottom - 1.2], to: [60, bottom - 1.2], label: 'Gap', rank: 1 },
        ],
  }
}

const data: ViewerData = {
  id: 'ELM-RMS-07',
  views: [
    { id: 'close', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'type',
    label: 'Kind of groove',
    default: 'standard',
    options: [
      { id: 'standard', label: 'Standard' },
      { id: 'wavy', label: 'Wavy, near homes' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Strip down the middle',
      shortLabel: 'Middle strip',
      description: 'A typical example of a strip that shuts people out: an unbroken strip of grooves down the middle of the shoulder of a rural road. It leaves only 3 ft outside the strip and 2.5 ft inside it, too little room to ride in, and there are no gaps to cross it. A rider is pushed toward the traffic lane or the edge of the pavement, and riding over the grooves is a hazard. The Commonway System instead puts a strip where at least 4 ft of smooth shoulder is left. The placement and sizes drawn are typical.',
      cite: [3, 6],
      config: plan('standard', true),
      cutaway: side('standard', 2.5),
    },
    {
      id: 'commonway',
      when: { type: 'standard' },
      description: 'Grooves cut beside the lane on a rural road warn a drifting driver with noise and vibration. The strip sits close to the lane, leaving 5 ft of smooth shoulder for biking; at least 4 ft is required. On bike routes it breaks for 12 ft after every 40 to 60 ft of strip, so riders can cross. A strip never counts as separation between bikes and cars. No strips go along streets of 35 mph or less. On rural two-lane roads, center and shoulder strips together cut fatal and injury crashes about 23%. The groove sizes drawn are typical.',
      cite: [1, 3, 6, 8],
      config: plan('standard'),
      cutaway: side('standard', 0.5),
    },
    {
      id: 'commonway',
      when: { type: 'wavy' },
      description: 'Within about 600 ft of homes, schools, churches or campgrounds, a quieter wavy strip is used on faster roads instead of none. Its grooves form one smooth wave. At one North Carolina site it was about as loud as the standard kind 50 ft away, but 9 decibels quieter at 200 ft. No crash results for it were found. It still leaves 5 ft of smooth shoulder for biking, with 12 ft gaps after every 40 to 60 ft on bike routes. No strips go along streets of 35 mph or less. The wave size drawn is typical.',
      cite: [3, 4, 8],
      config: plan('wavy'),
      cutaway: side('wavy', 0.5),
    },
  ],
}

export default data
