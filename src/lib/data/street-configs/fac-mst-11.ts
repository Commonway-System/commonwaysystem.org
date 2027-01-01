import type { CutawayConfig, CutawayThing, GroundPiece } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import type { Facing, P, SiteArea, SiteConfig, SiteFigure, SiteThing } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Metro Station, FAC-MST-11. Citation numbers are this page's own References.
//
// Sourced or decided, all from the page: an entrance toward each end of the
//   platform, opening on a sidewalk, on both sides of a wide street; an
//   elevator by each, so that every level change has two; full-height doors at
//   the platform edge; one platform between the tracks as the normal choice
//   (all the Commonway System's own, the last one also [3] and [9]); at least
//   two escalators and a staircase on such a platform [3]; level boarding, 3 in
//   across and 5/8 in up or down at most [11]; a dig about 5% longer than the
//   train [14]: the box and platform here are 160 ft, the train 152.
// TYPICAL, not sourced: the two-car train and its 160 ft platform (kept short
//   so that the whole station fits), the 30 ft and 18 ft platform widths
//   (London's minimums are 19.7 ft in the center and 9.8 ft at the side [4]),
//   every depth and height, the street above, and the whole typical version,
//   apart from its long dig and upper floor, which follow New York's [14].

// Both tabs share these: feet along the platform.
const LONG = 200
const [P0, P1] = [20, 180]
const LIFTS = [72, 128] as const
/** Foot and head of the escalators at the near end; the far end mirrors them. */
const [FOOT, HEAD] = [64, 18]
const mirror = (x: number) => LONG - x

// ---- Side view: a cut along the platform.
const STREET: GroundPiece[] = [
  { id: 'sa', type: 'walk', width: 83, z: 0.5, label: 'Sidewalk' },
  { id: 'rd', type: 'road', width: 34, z: 0, label: 'Street' },
  { id: 'sb', type: 'walk', width: 83, z: 0.5, label: 'Sidewalk' },
]
const ABOVE: CutawayThing[] = [
  { id: 'c1', type: 'car', x: 92, on: 'rd', facing: 'left' },
  { id: 'c2', type: 'bus', x: 108, on: 'rd' },
  { id: 'ta', type: 'tree', x: 52, on: 'sa', size: 20 },
  { id: 'tb', type: 'tree', x: 148, on: 'sb', size: 20 },
]
const PLATFORM_Z = -26
const good: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: STREET,
  levels: [{ id: 'st', kind: 'box', x: P0, z: PLATFORM_Z, height: 15, ground: [
    { id: 'pl', type: 'platform', width: P1 - P0, z: 0, label: 'Platform' },
  ] }],
  links: [
    { id: 'wa', kind: 'escalator', from: { on: 'sa', x: HEAD }, to: { on: 'st/pl', x: FOOT }, label: 'Escalators and stairs' },
    { id: 'wb', kind: 'escalator', from: { on: 'st/pl', x: mirror(FOOT) }, to: { on: 'sb', x: mirror(HEAD) }, label: 'Escalators and stairs' },
    { id: 'la', kind: 'elevator', x: LIFTS[0], stops: ['st/pl', 'sa'], doors: 'right', at: 1, label: 'Elevator' },
    { id: 'lb', kind: 'elevator', x: LIFTS[1], stops: ['st/pl', 'sb'], doors: 'left', label: 'Elevator' },
  ],
  things: [
    { id: 'tr', type: 'train', stock: 'metro', cars: 2, side: true, x: 100, on: 'st/pl', floor: 3.25 },
    { id: 'sd', type: 'screen-doors', side: true, length: 158, x: 100, on: 'st/pl', label: 'Doors at the platform edge' },
    { id: 'ca', type: 'canopy', x: 23, on: 'sa', size: 18 },
    { id: 'cb', type: 'canopy', x: 177, on: 'sb', size: 18 },
    ...ABOVE,
  ],
  people: [
    { who: 'walker', x: 9, on: 'sa', facing: 'right' },
    { who: 'adult-child', x: 62, on: 'sa' },
    { who: 'wheelchair', x: 80, on: 'sa', facing: 'left' },
    { who: 'cane', x: 121, on: 'sb', facing: 'right' },
    { who: 'walker-dress', x: 138, on: 'sb', facing: 'right' },
    { who: 'walker', x: 196, on: 'sb', facing: 'left' },
    { who: 'walker', x: 44, on: 'st/pl', facing: 'right' },
    { who: 'wheelchair', x: 82, on: 'st/pl', facing: 'right' },
    { who: 'stroller', x: 92, on: 'st/pl' },
    { who: 'cane', x: 112, on: 'st/pl', facing: 'left' },
    { who: 'adult-child', x: 156, on: 'st/pl' },
  ],
  heights: [{ id: 'deep', x: 191, from: 0.5, to: PLATFORM_Z, label: 'Depth', rank: 1 }],
  top: 24,
}
const [MEZZ_Z, LOW_Z] = [-22, -46]
const poor: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: STREET,
  levels: [
    { id: 'mz', kind: 'box', x: 2, z: MEZZ_Z, height: 12, label: 'Full-length upper floor', ground: [{ id: 'fl', type: 'floor', width: 196, z: 0 }] },
    { id: 'st', kind: 'box', x: 2, z: LOW_Z, height: 16, ground: [
      { id: 'ea', type: 'floor', width: 18, z: 0 },
      { id: 'pl', type: 'platform', width: P1 - P0, z: 0, label: 'Platform' },
      { id: 'eb', type: 'floor', width: 18, z: 0 },
    ] },
  ],
  links: [
    { id: 'wa', kind: 'escalator', from: { on: 'sa', x: HEAD }, to: { on: 'mz/fl', x: 58 }, label: 'Escalators and stairs' },
    { id: 'wm', kind: 'escalator', from: { on: 'mz/fl', x: 74 }, to: { on: 'st/pl', x: 118 } },
    { id: 'la', kind: 'elevator', x: 66, stops: ['st/pl', 'mz/fl', 'sa'], doors: 'left', at: 1, label: 'Elevator' },
  ],
  things: [
    { id: 'tr', type: 'train', stock: 'metro', cars: 2, side: true, x: 100, on: 'st/pl', floor: 3.25 },
    ...[132, 142, 152, 162, 172, 182].map((x, i) => ({ id: `q${i}`, type: 'parcel-locker' as const, x, on: 'mz/fl', size: 8, length: 8, ...(i === 2 && { label: 'Equipment rooms' }) })),
    ...ABOVE,
  ],
  people: [
    { who: 'walker', x: 9, on: 'sa', facing: 'right' },
    { who: 'wheelchair', x: 126, on: 'sb', facing: 'left' },
    { who: 'adult-child', x: 180, on: 'sb' },
    { who: 'walker-dress', x: 110, on: 'mz/fl', facing: 'left' },
    { who: 'wheelchair', x: 56, on: 'st/pl', facing: 'right' },
    { who: 'walker', x: 128, on: 'st/pl', facing: 'left' },
    { who: 'adult-child', x: 138, on: 'st/pl' },
    { who: 'cane', x: 146, on: 'st/pl', facing: 'left' },
  ],
  heights: [{ id: 'deep', x: 191, from: 0.5, to: LOW_Z, label: 'Depth', rank: 1 }],
  top: 24,
}

// ---- Top down: the platform level, with what is above it left off.
type Kind = 'center' | 'side'
const WIDE = 68
const box = (id: string, type: SiteArea['type'], b: SiteArea['box'], more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box: b, ...more })
/** Escalator up, stairs, escalator down, side by side from `y`, at either end. */
const waysUp = (k: string, y: number, far: boolean, parts: ('up' | 'stairs' | 'down')[], name = true): SiteArea[] => {
  const x = far ? mirror(FOOT) : P0
  const out: Facing = far ? 'right' : 'left'
  const back: Facing = far ? 'left' : 'right'
  return parts.map((p, i) => box(`${k}-${p}`, p === 'stairs' ? 'stairs' : 'escalator', [x, y + i * 5.6, FOOT - P0, 5], {
    facing: p === 'down' ? back : out,
    ...(name && p === 'stairs' && { label: 'Escalators and stairs', rank: 1 as const }),
  }))
}
const lift = (id: string, x: number, y: number, facing: Facing, name = true): SiteArea => box(id, 'elevator', [x - 4, y, 8, 8], { facing, ...(name && { label: 'Elevator', rank: 1 as const }) })
const train = (id: string, y: number, facing: Facing, name = false): SiteThing => ({ id, type: 'train', at: [100, y], facing, stock: 'metro', cars: 2, ...(name && { label: 'Train', rank: 2 as const }) })
const doors = (id: string, y: number, facing: Facing, name = false): SiteThing => ({ id, type: 'screen-doors', at: [100, y], facing, size: 158, ...(name && { label: 'Doors at the platform edge', rank: 1 as const }) })
const person = (who: SiteFigure['who'], at: P, turn = 0): SiteFigure => ({ who, at, turn })

const center = (ok: boolean): SiteConfig => ({
  kind: 'site',
  kit: transitTop,
  size: [LONG, WIDE],
  ground: 'paving',
  areas: [
    box('t1', 'track', [0, 7, LONG, 12]),
    box('pl', 'walk', [P0, 19, P1 - P0, 30], { warning: ok ? [] : ['up', 'down'] }),
    box('t2', 'track', [0, 49, LONG, 12]),
    ...(ok
      ? [...waysUp('wa', 25.9, false, ['up', 'stairs', 'down']), ...waysUp('wb', 25.9, true, ['up', 'stairs', 'down']), lift('la', LIFTS[0], 30, 'right'), lift('lb', LIFTS[1], 30, 'left')]
      : [...waysUp('wa', 28.7, false, ['up', 'stairs']).map(a => ({ ...a, box: [74, a.box![1], 44, 5] as SiteArea['box'] })), lift('la', 66, 30, 'left'), box('ea', 'walk', [0, 19, 18, 30], { label: 'Back rooms', rank: 2 }), box('eb', 'walk', [182, 19, 18, 30])]),
  ],
  things: [
    train('tr1', 13.7, 'left', true),
    train('tr2', 54.3, 'right'),
    ...(ok ? [doors('d1', 19.6, 'up', true), doors('d2', 48.4, 'down')] : []),
    { id: 'bn', type: 'bench', at: ok ? [[92, 34], [108, 34]] : [[34, 34], [140, 34]] },
  ],
  figures: [
    person('wheelchair', ok ? [82, 31] : [56, 34], ok ? 90 : -90), person('walker', [88, 23.5], 180), person('adult-child', [104, 44], 0), person('stroller', [112, 24], 180), person('cane', [124, 42], 90), person('walker-dress', [50, 23], -90), person('walker', [152, 44], -90), person('walker', [70, 44.5], 0), person('wheelchair', [134, 23.5], 180), person('walker-dress', [84, 45], 0), person('walker', [166, 23], 90), person('adult-child', [30, 44], -90),
    // On the stairs, going up.
    ...(ok ? [person('walker', [40, 34], 90), person('walker-dress', [158, 34], -90)] : [person('walker', [92, 36.8], 90)]),
  ],
  spans: [{ id: 'wide', from: [ok ? 100 : 150, 19], to: [ok ? 100 : 150, 49], label: 'Platform width', rank: 1 }],
})
const sides: SiteConfig = {
  kind: 'site',
  kit: transitTop,
  size: [LONG, WIDE],
  ground: 'paving',
  areas: [
    box('t1', 'track', [0, 22, LONG, 12]),
    box('t2', 'track', [0, 34, LONG, 12]),
    box('pl', 'walk', [P0, 4, P1 - P0, 18]),
    box('pl2', 'walk', [P0, 46, P1 - P0, 18]),
    ...waysUp('wa', 4.4, false, ['up', 'stairs']), ...waysUp('wb', 4.4, true, ['up', 'stairs']), lift('la', LIFTS[0], 4.4, 'right'), lift('lb', LIFTS[1], 4.4, 'left'),
    ...waysUp('xa', 53, false, ['stairs', 'up']), ...waysUp('xb', 53, true, ['stairs', 'up']), lift('lc', LIFTS[0], 55.6, 'right'), lift('ld', LIFTS[1], 55.6, 'left'),
  ],
  things: [
    train('tr1', 27.3, 'left', true),
    train('tr2', 40.7, 'right'),
    doors('d1', 21.4, 'down', true),
    doors('d2', 46.6, 'up'),
    { id: 'bn', type: 'bench', at: [[92, 7], [108, 7]] },
    { id: 'bn2', type: 'bench', facing: 'up', at: [[92, 61], [108, 61]] },
  ],
  figures: [person('wheelchair', [82, 9], 0), person('walker', [88, 17], 0), person('stroller', [116, 16], 0), person('walker-dress', [50, 18.5], 90), person('adult-child', [96, 51], 180), person('cane', [116, 55], 90), person('walker', [152, 49.5], -90), person('wheelchair', [134, 51], 180), person('walker-dress', [66, 50], 180), person('walker', [124, 17], 0), person('adult-child', [150, 18], -90), person('walker', [40, 12.5], 90), person('walker-dress', [158, 55.5], -90)],
  spans: [{ id: 'wide', from: [100, 4], to: [100, 22], label: 'Platform width', rank: 1 }],
}

const STATION = 'A small, shallow metro station under a street. There is an entrance toward each end of the platform, one on each side of the street, and both open straight onto a sidewalk. Escalators and stairs go directly down, with no floor in between. An elevator stands beside each entrance, so if one breaks, the other still serves everyone.'
const EDGE = 'Full-height doors close off the tracks and open only at a train, whose floor is level with the platform: no more than 3 in across and 5/8 in up or down.'
const DIG = 'The dig is only about 5% longer than the train.'
const TYPICAL = 'The train is short so that the whole station fits. Other sizes are typical.'
const PLAN: Record<Kind, string> = {
  center: 'One platform lies between the two tracks, so riders can choose a direction after they arrive, and the same elevators and stairs serve both.',
  side: 'Here each track has a platform of its own, used where the site or an existing line rules out one in the middle. Every platform then needs its own two elevators, escalators and stairs.',
}

const data: ViewerData = {
  id: 'FAC-MST-11',
  views: [
    { id: 'side', label: 'Street to platform', kind: 'cutaway' },
    { id: 'plan', label: 'Platform from above', kind: 'site-plan' },
  ],
  facets: [{
    id: 'platform',
    label: 'Platform',
    view: 'plan',
    options: [{ id: 'center', label: 'Between the tracks', advice: 'preferred' }, { id: 'side', label: 'One on each side' }],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, large and deep',
      shortLabel: 'Typical',
      description: 'A typical large US station, not a standard. There is one entrance, on one side of the street, so people on the other side have to cross to reach it. Riders go down to an upper floor as long as the platform, much of it equipment rooms, and then down again. The platform is much deeper than in a shallow station. There is one elevator: when it breaks, the station is closed to anyone who can’t use stairs. Nothing separates the platform from the tracks but a strip people can feel underfoot. Back rooms carry on past both ends of the platform. In two of New York’s newest stations the dig is about 1.6 and 2.1 times the platform’s length. Other sizes are typical.',
      cite: [14],
      config: center(false),
      cutaway: poor,
    },
    ...(['center', 'side'] as const).map(k => ({
      id: 'commonway' as const,
      when: { platform: k },
      description: `${STATION} ${EDGE} ${PLAN[k]} ${DIG} ${TYPICAL}`,
      cite: k === 'center' ? [3, 9, 11, 14] : [11, 14],
      config: k === 'center' ? center(true) : sides,
      cutaway: good,
    })),
  ],
}

export default data
