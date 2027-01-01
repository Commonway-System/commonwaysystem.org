import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import type { P, SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Wildlife Crossing, INT-WLX-19. Citation numbers are this page's own
// References.
//
// Sourced or decided, all from the page: an overpass at least 165 ft wide for
//   large animals (the Commonway System; 165 to 230 ft recommended [6]); soil
//   5 to 8 ft deep [9], drawn at 5; an underpass at least 40 ft wide and 15 ft
//   high for large mammals (the Commonway System; the federal minimum is about
//   23 by 13 ft [6]); fences on both sides, ending at the crossing, 8 ft high
//   [4]; jump-outs [10]; no lights and no people on the crossing.
// TYPICAL, not sourced: the road (two 12 ft lanes, 8 ft shoulders, 15 ft
//   verges), its height over the underpass, the 18 ft under the bridge, the
//   structure, the jump-out's size and every tree.
// Not drawn: amphibian tunnels, the edge berms or walls against light and
//   noise, and how high the fence is (it is written in its name).

type Kind = 'over' | 'under' | 'none'

// ---- Side view
const over: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'wa', type: 'grass', width: 25, z: 27 },
    { id: 'va', type: 'grass', width: 15, z: 0, label: 'Verge' },
    { id: 'rd', type: 'road', width: 40, z: 0, label: 'Road' },
    { id: 'vb', type: 'grass', width: 15, z: 0, label: 'Verge' },
    { id: 'wb', type: 'grass', width: 25, z: 27 },
  ],
  levels: [{ id: 'br', kind: 'bridge', x: 23, z: 27, thick: 4, piers: [], label: 'Bridge', ground: [{ id: 'top', type: 'planting', width: 74, z: 0, layers: [{ id: 'soil', what: 'soil', depth: 5, label: 'Soil' }] }] }],
  things: [
    { id: 'd1', type: 'deer', x: 57, on: 'br/top', label: 'Deer' },
    { id: 'd2', type: 'deer', x: 69, on: 'br/top' },
    { id: 'd3', type: 'deer', x: 19, on: 'wa' },
    { id: 't1', type: 'tree', x: 9, on: 'wa', size: 24 },
    { id: 't2', type: 'tree', x: 36, on: 'br/top', size: 12 },
    { id: 't3', type: 'tree', x: 84, on: 'br/top', size: 11 },
    { id: 't4', type: 'tree', x: 108, on: 'wb', size: 26 },
    { id: 'c1', type: 'car', x: 54, on: 'rd' },
    { id: 'c2', type: 'truck', x: 66, on: 'rd', facing: 'left' },
  ],
  heights: [{ id: 'clear', x: 78, from: 0, to: 18, label: 'Clearance', rank: 2 }],
}
const under: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'wa', type: 'road', width: 24, z: 19 },
    { id: 'va', type: 'grass', width: 40, z: 0, label: 'Opening, natural ground', shortLabel: 'Opening' },
    { id: 'wb', type: 'road', width: 24, z: 19 },
  ],
  levels: [{ id: 'br', kind: 'bridge', x: 24, z: 19, thick: 4, piers: [], level: true, label: 'Road bridge', ground: [{ id: 'top', type: 'road', width: 40, z: 0 }] }],
  things: [
    { id: 'd1', type: 'deer', x: 31, on: 'va', label: 'Deer' },
    { id: 'd2', type: 'deer', x: 51, on: 'va' },
    { id: 'd3', type: 'deer', x: 58.5, on: 'va' },
    { id: 'c1', type: 'car', side: true, x: 12, on: 'wa' },
    { id: 'c2', type: 'car', side: true, x: 76, on: 'wb' },
  ],
  heights: [{ id: 'clear', x: 41, from: 0, to: 15, label: 'Height', rank: 1 }],
}
const none: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [
    { id: 'wa', type: 'grass', width: 25, z: 0, label: 'Woods' },
    { id: 'va', type: 'grass', width: 15, z: 0, label: 'Verge' },
    { id: 'rd', type: 'road', width: 40, z: 0, label: 'Road' },
    { id: 'vb', type: 'grass', width: 15, z: 0, label: 'Verge' },
    { id: 'wb', type: 'grass', width: 25, z: 0, label: 'Woods' },
  ],
  things: [
    { id: 'd1', type: 'deer', x: 35, on: 'va', label: 'Deer' },
    { id: 'd2', type: 'deer', x: 21, on: 'wa' },
    { id: 't1', type: 'tree', x: 9, on: 'wa', size: 24 },
    { id: 't4', type: 'tree', x: 110, on: 'wb', size: 26 },
    { id: 'c1', type: 'car', x: 54, on: 'rd' },
    { id: 'c2', type: 'truck', x: 66, on: 'rd', facing: 'left' },
    { id: 'sg', type: 'sign', panel: 'diamond', x: 86, on: 'vb', mount: 7, size: 3, label: 'Warning sign' },
  ],
}

// ---- Top down
const [W, H] = [330, 190]
const [Y0, Y1] = [60, 130]
const [BX0, BX1] = [82, 247]
const [UX0, UX1] = [145, 185]
/** A fence along the road, or across it on the bridge's edge. */
const fence = (id: string, at: P, size: number, across = false, label?: string): SiteThing => ({ id, type: 'fence', at, size, facing: across ? 'down' : 'right', ...(label && { label, rank: 1 as const }) })
const fences = (kind: Kind): SiteThing[] => {
  if (kind === 'none')
    return []
  const [a, b] = kind === 'over' ? [BX0, BX1] : [UX0, UX1]
  return [
    fence('f1', [a / 2, Y0], a, false, 'Fence, 8 ft high'),
    fence('f2', [(b + W) / 2, Y0], W - b),
    fence('f3', [a / 2, Y1], a),
    fence('f4', [(b + W) / 2, Y1], W - b),
    ...(kind === 'over' ? [fence('f5', [a + 1, 95], 72, true), fence('f6', [b - 1, 95], 72, true)] : []),
  ]
}

/** Trees over the woods, on a loose grid, off the animals' way. */
const woods = (kind: Kind): SiteThing[] => {
  const clear = (x: number) => kind === 'under' ? x > UX0 - 12 && x < UX1 + 12 : Math.abs(x - 165) < 22
  const spots: P[] = []
  ;[14, 38, 154, 176].forEach((y, r) => {
    for (let x = 14 + (r % 2) * 13; x < W - 10; x += 27) {
      const q: P = [x + ((x * 7 + r * 5) % 9) - 4, y + ((x * 3 + r) % 7) - 3]
      if (!clear(q[0]))
        spots.push(q)
    }
  })
  return [
    { id: 'big', type: 'tree', at: spots.filter((_, i) => i % 2 === 0), size: 26 },
    { id: 'small', type: 'tree', at: spots.filter((_, i) => i % 2 === 1), size: 20 },
  ]
}

/** Three deer on their way: over the bridge, toward the underpass, or out on the road's edge. */
const deer = (kind: Kind): SiteThing[] => (kind === 'over' ? [[174, 84], [158, 110], [172, 44]] : kind === 'under' ? [[158, 22], [172, 38], [158, 148]] : [[172, 66], [158, 50], [174, 140]] as P[])
  .map((at, i) => ({ id: `d${i}`, type: 'deer', at: at as P, facing: 'down', ...(i === 0 && { label: 'Deer', rank: 2 as const }) }))

const jump: SiteArea = { id: 'jump', type: 'walk', surface: 'gravel', box: [22, Y1 - 8, 14, 8], label: 'Jump-out', rank: 1 }
const site = (kind: Kind): SiteConfig => ({
  kind: 'site',
  kit: transitTop,
  size: [W, H],
  streets: [{
    id: 'road',
    along: 'x',
    at: Y0,
    curbless: true,
    cast: 'none',
    segments: [
      { id: 'vg-l', type: 'verge', width: 15 },
      { id: 'sh-l', type: 'shoulder', width: 8, mix: [] },
      { id: 'ln-l', type: 'travel-lane', width: 12, direction: 'inbound' },
      { id: 'ln-r', type: 'travel-lane', width: 12, direction: 'outbound' },
      { id: 'sh-r', type: 'shoulder', width: 8, mix: [] },
      { id: 'vg-r', type: 'verge', width: 15 },
    ],
  }],
  areas: [
    ...(kind === 'over' ? [{ id: 'bridge', type: 'overpass', open: ['up', 'down'], box: [BX0, Y0 - 4, BX1 - BX0, Y1 - Y0 + 8], label: 'Planted bridge over the road', rank: 1 } as SiteArea] : []),
    ...(kind === 'under'
      ? [
          { id: 'in', type: 'planting', box: [UX0, 0, 40, Y0], label: 'Underpass opening', rank: 1 } as SiteArea,
          { id: 'out', type: 'planting', box: [UX0, Y1, 40, H - Y1] } as SiteArea,
        ]
      : []),
    ...(kind === 'none' ? [] : [jump]),
  ],
  things: [
    ...woods(kind),
    ...fences(kind),
    ...deer(kind),
    ...(kind === 'over' ? [{ id: 'bt', type: 'tree', size: 13, at: [[98, 72], [112, 98], [96, 118], [136, 78], [134, 116], [200, 74], [196, 112], [216, 96], [234, 76], [232, 118]] } as SiteThing, { id: 'bs', type: 'shrub', size: 6, at: [[122, 74], [104, 84], [120, 112], [146, 98], [184, 90], [208, 84], [214, 114], [224, 86], [238, 98], [184, 122]] } as SiteThing] : []),
    ...(kind === 'under' ? [{ id: 'gr', type: 'guardrail', size: 56, facing: 'left', at: [[165, 74], [165, 116]] } as SiteThing] : []),
    ...(kind === 'none' ? [{ id: 'sg', type: 'sign', at: [290, 122], facing: 'left', label: 'Warning sign', rank: 1 } as SiteThing] : []),
  ],
  figures: [
    { who: 'sedan', at: [42, 89], turn: 90 },
    { who: 'suv', at: [292, 89], turn: 90 },
    { who: 'truck', at: [60, 101], turn: 270 },
    { who: 'sedan', at: [270, 101], turn: 270 },
  ],
  routes: kind === 'under'
    ? [
        { id: 'a', by: 'walk', line: [[24, 52], [120, 52], [165, 30], [165, 60]], label: 'The fence leads animals in' },
        { id: 'b', by: 'walk', line: [[165, 133], [165, 186]], label: 'Out on the other side' },
      ]
    : kind === 'over'
      ? [
          { id: 'a', by: 'walk', line: [[165, 4], [165, 95], [165, 186]], label: 'Animals cross over the road' },
          { id: 'b', by: 'walk', line: [[20, 52], [70, 52], [150, 40]], label: 'The fence leads them in' },
        ]
      : [{ id: 'a', by: 'walk', line: [[165, 4], [165, 95], [165, 186]], label: 'Animals cross among the cars' }],
  spans: kind === 'over'
    ? [{ id: 'wide', from: [BX0, 126], to: [BX1, 126], label: 'Bridge', rank: 1 }]
    : kind === 'under'
      ? [{ id: 'wide', from: [UX0, 8], to: [UX1, 8], label: 'Opening', rank: 1 }]
      : [],
})

const data: ViewerData = {
  id: 'INT-WLX-19',
  views: [
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'kind',
    label: 'Crossing',
    default: 'over',
    options: [{ id: 'over', label: 'Overpass' }, { id: 'under', label: 'Underpass' }],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, warning sign only',
      shortLabel: 'Typical',
      description: 'A typical rural road through woods, not a standard. It has one lane each way, paved shoulders and grass verges. The only measure for wildlife is a yellow warning sign. There is no fence, so deer can step onto the pavement anywhere, and the only way to the woods on the other side is across the lanes, among cars and trucks. A deer stands at the edge of the road. Warning signs and reflectors do not stand in for a fence and a crossing. In a review of 50 studies, reflectors cut road-killed large mammals by only about 1%. The road and its widths are typical.',
      cite: [14],
      config: site('none'),
      cutaway: none,
    },
    {
      id: 'commonway',
      when: { kind: 'over' },
      description: 'A planted bridge carries the woods across the road. It is 165 ft wide, the least the Commonway System asks for where large animals cross, with 5 ft of soil for shrubs and small trees. Cars and trucks pass underneath, and deer walk over. A fence 8 ft high runs along both sides of the road and ties into the edges of the bridge, so it keeps animals off the pavement and leads them to the crossing. The fence is what makes it work: crossings without one had no detectable effect on road-kill. An animal trapped on the road side can climb a jump-out, an earth ramp, and leap down to the woods. There are no lights and no people on the bridge. The road, the trees and the structure are typical.',
      cite: [4, 6, 9, 10, 14],
      config: site('over'),
      cutaway: over,
    },
    {
      id: 'commonway',
      when: { kind: 'under' },
      description: 'Where the road is already raised, animals can go under it. This opening is 40 ft wide and 15 ft high, the least the Commonway System asks for with large mammals. The federal handbook’s minimum is smaller, about 23 by 13 ft. Wary animals such as moose need more. The ground inside is natural soil, and deer walk through while cars pass overhead. A fence 8 ft high runs along both sides of the road and ends at the opening, so it leads animals in and keeps them off the pavement. An animal trapped on the road side can climb a jump-out, an earth ramp, and leap down to the woods. There are no lights and no people. The road, its height and the trees are typical.',
      cite: [4, 6, 10],
      config: site('under'),
      cutaway: under,
    },
  ],
}

export default data
