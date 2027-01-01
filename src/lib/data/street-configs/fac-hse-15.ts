import type { CutawayConfig, CutawayThing, GroundPiece } from '$lib/viewer/cutaway/types'
import { transitSide } from '$lib/viewer/cutaway/transit'
import { transitTop } from '$lib/viewer/site/transit'
import type { Box, P, SiteArea, SiteConfig, SiteStreet } from '$lib/viewer/site/types'
import { upDown } from '$lib/viewer/site/plan'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Hillside Stairs and Public Elevators, FAC-HSE-15. Citation numbers are this
// page's own References.
//
// Sourced, all from the page: steps about 6 in high and 12 in deep, at most 12
//   in a flight, 6 ft landings [3]; handrails on both sides [2]; a bench on
//   landings and lights that stay on; a bike channel beside the steps [4]; an
//   elevator near the stairs, as a step-free way between the same two streets
//   (the Commonway System's own rule; "near", [5]).
// TYPICAL, not sourced: the hill (18 ft up in 48 ft), both streets, the 6 ft
//   width between the rails (the page asks for 4 ft at least), the elevator
//   tower and its bridge, and the whole typical version.
// The side view draws one rail; the other is hidden behind it. The bike channel
// shows from above only: from the side it would cover the steps.

const TOP = 18.5
const street = (id: string, z: number): GroundPiece => ({ id, type: 'road', width: 20, z, label: id === 'rl' ? 'Lower street' : 'Upper street' })
const upper: GroundPiece[] = [{ id: 'wu', type: 'walk', width: 12, z: TOP }, street('ru', TOP - 0.5)]
const flight = (n: number): GroundPiece => ({ id: `s${n}`, type: 'stairs', width: 12, z: 0.5 + (n - 1) * 6, zEnd: 0.5 + n * 6, handrail: true, ...n === 1 ? { label: 'Flight of 12 steps', shortLabel: '12 steps' } : {} })
const landing = (n: number): GroundPiece => ({ id: `l${n}`, type: 'walk', width: 6, z: 0.5 + n * 6, handrail: true, ...n === 1 ? { label: 'Landing' } : {} })
const cars: CutawayThing[] = [{ id: 'bus', type: 'bus', x: 14.5, on: 'rl' }, { id: 'car', type: 'car', x: 104, on: 'ru' }]

const stairs: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [street('rl', 0), { id: 'wl', type: 'walk', width: 10, z: 0.5 }, flight(1), landing(1), flight(2), landing(2), flight(3), ...upper],
  things: [
    ...cars,
    { id: 'lt0', type: 'street-light', size: 12, x: 28.5, on: 'wl', label: 'Light' },
    { id: 'lt1', type: 'street-light', size: 12, x: 47.4, on: 'l1', label: 'Light' },
    { id: 'lt2', type: 'street-light', size: 12, x: 79.5, on: 'wu', label: 'Light' },
    { id: 'bn', type: 'bench', x: 63, on: 'l2', label: 'Bench' },
  ],
  people: [
    { who: 'walker', x: 24, on: 'wl', facing: 'right' },
    { who: 'cane', x: 44.5, on: 'l1', facing: 'right' },
    { who: 'walker-dress', x: 72, on: 's3', facing: 'left' },
    { who: 'adult-child', x: 85, on: 'wu' },
  ],
  heights: [{ id: 'f', x: 49.5, from: 0.5, to: 6.5, label: 'One flight', rank: 1 }],
  detail: { x: 33, z: 2, radius: 1.5, label: 'One step', heights: [{ from: 1.5, to: 2, x: 33, label: 'Height' }], spans: [{ from: 32, to: 33, z: 2, label: 'Depth' }] },
}

const elevator: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [street('rl', 0), { id: 'wl', type: 'walk', width: 18, z: 0.5 }, { id: 'hill', type: 'grass', width: 40, z: 0.5, zEnd: TOP - 2, label: 'Hillside' }, ...upper],
  levels: [{ id: 'br', kind: 'bridge', x: 30, z: TOP, thick: 1.5, piers: [], ground: [{ id: 'd0', type: 'walk', width: 8, z: 0 }, { id: 'dk', type: 'walk', width: 40, z: 0, handrail: true, label: 'Bridge' }] }],
  links: [{ id: 'el', kind: 'elevator', x: 34, width: 8, stops: ['wl', 'br/d0'], doors: 'both', label: 'Public elevator' }],
  things: cars,
  people: [
    { who: 'wheelchair', x: 25.5, on: 'wl', facing: 'right' },
    { who: 'stroller', x: 50, on: 'br/dk' },
    { who: 'walker', x: 64, on: 'br/dk', facing: 'left' },
    { who: 'cane', x: 84, on: 'wu', facing: 'left' },
  ],
  heights: [{ id: 'up', x: 74, from: 0.5, to: TOP, label: 'The climb', rank: 1 }],
}

const poorSide: CutawayConfig = {
  kind: 'cutaway',
  kit: transitSide,
  ground: [street('rl', 0), { id: 'wl', type: 'walk', width: 10, z: 0.5 }, { id: 's1', type: 'stairs', width: 36, z: 0.5, zEnd: TOP, label: '36 steps, no landing' }, { id: 'wu', type: 'walk', width: 24, z: TOP }, street('ru', TOP - 0.5)],
  things: cars,
  people: [{ who: 'wheelchair', x: 24.5, on: 'wl', facing: 'right' }, { who: 'cane', x: 45, on: 's1', facing: 'right' }, { who: 'walker', x: 76, on: 'wu', facing: 'left' }],
  heights: [{ id: 'f', x: 70, from: 0.5, to: TOP, label: 'One flight', rank: 1 }],
}

// ---- Top down: the same hill, with the stairs and the elevator side by side.
const lanes: Segment[] = [{ id: 'a', type: 'travel-lane', width: 10, direction: 'inbound' }, { id: 'b', type: 'travel-lane', width: 10, direction: 'outbound' }]
const road = (id: string, at: number, name: string): SiteStreet => ({ id, along: 'y', at, segments: upDown(lanes), name, cast: 'none' })
const area = (id: string, type: SiteArea['type'], box: Box, more: Partial<SiteArea> = {}): SiteArea => ({ id, type, box, ...more })
const Y = 46

const plan = (good: boolean): SiteConfig => ({
  kind: 'site',
  kit: transitTop,
  size: [110, 76],
  streets: [road('rl', 0, 'Lower street'), road('ru', 90, 'Upper street')],
  areas: [
    area('wl', 'walk', [20, 0, 10, 76]),
    area('wu', 'walk', good ? [78, 0, 12, 76] : [66, 0, 24, 76]),
    ...good
      ? [
          ...[30, 48, 66].map((x, i) => area(`s${i + 1}`, 'stairs', [x, Y, 12, 6], { facing: 'right', label: 'Stairs', rank: 1 })),
          ...[30, 48, 66].map((x, i) => area(`c${i + 1}`, 'paving', [x, Y + 6.2, 12, 1.4], i ? {} : { label: 'Bike channel', rank: 2 })),
          area('l1', 'walk', [42, Y - 6, 6, 14]),
          area('l2', 'walk', [60, Y - 6, 6, 14]),
          area('ew', 'walk', [30, 10, 8, 16]),
          area('el', 'elevator', [30, 14, 8, 8], { facing: 'left', label: 'Public elevator', rank: 1 }),
          area('br', 'walk', [38, 14, 40, 8], { label: 'Bridge', rank: 1 }),
        ]
      : [area('s1', 'stairs', [30, Y, 36, 6], { facing: 'right', label: 'Stairs, no landing', rank: 1 })],
  ],
  things: good
    ? [
        { id: 'lt', type: 'street-light', at: [[28.5, Y - 2], [47, Y - 5], [65, Y + 7.4], [79.5, Y - 2]] as P[], label: 'Light', rank: 3 },
        { id: 'bn', type: 'bench', at: [63, Y - 4], facing: 'down', label: 'Bench', rank: 2 },
        { id: 'tr', type: 'tree', at: [[50, 33], [70, 32], [44, 66], [66, 66]] as P[], size: 13 },
      ]
    : [{ id: 'tr', type: 'tree', at: [[50, 33], [42, 14], [44, 66], [57, 18]] as P[], size: 13 }],
  figures: [
    { who: 'bus', at: [15, 58], turn: 180 },
    { who: 'sedan', at: [105, 24], turn: 180 },
    ...good
      ? [
          { who: 'wheelchair' as const, at: [25, 18] as P, turn: -90 },
          { who: 'stroller' as const, at: [56, 18] as P, turn: -90 },
          { who: 'cane' as const, at: [45, Y + 3] as P, turn: -90 },
          { who: 'walker-dress' as const, at: [72, Y + 3] as P, turn: 90 },
          { who: 'adult-child' as const, at: [84, Y + 14] as P },
        ]
      : [
          { who: 'wheelchair' as const, at: [25, Y + 3] as P, turn: -90 },
          { who: 'cane' as const, at: [45, Y + 3] as P, turn: -90 },
          { who: 'walker' as const, at: [76, Y + 3] as P, turn: 90 },
        ],
  ],
  spans: good
    ? [{ id: 'ld', from: [42, Y + 10], to: [48, Y + 10], label: 'Landing', rank: 1 }, { id: 'wd', from: [57, Y], to: [57, Y + 6], label: 'Between rails', rank: 2 }]
    : [],
})

const DO = 'Two streets, one 18 ft above the other, are joined by a public stair and a public elevator, side by side.'
const STAIR = 'The stair climbs in three flights of 12 steps. Each step is about 6 in high and 12 in deep. Between flights is a flat landing 6 ft long, one with a bench. There are handrails on both sides, lights from bottom to top, and a narrow channel beside the steps for pushing a bike up.'
const LIFT = 'The elevator opens onto the lower sidewalk, and a level bridge links its top to the upper sidewalk. People using wheelchairs, strollers and carts reach the same place as people on the stairs.'

const data: ViewerData = {
  id: 'FAC-HSE-15',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
  ],
  facets: [{ id: 'way', label: 'Look at', view: 'side', options: [{ id: 'stairs', label: 'The stairs' }, { id: 'elevator', label: 'The elevator beside them' }] }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical older stair',
      shortLabel: 'Typical',
      description: 'A typical older hillside stair, not a standard. Two streets, one 18 ft above the other, are joined by a single flight of 36 steps. There is no landing, so nobody can stop and rest out of the way. It has no handrail, no bench and no lights, and no channel for a bike. There is no step-free way nearby either. Someone using a wheelchair waits at the bottom with no way up, and has to find a long way round by road. Someone with a cane climbs the whole flight without a rail to hold.',
      cutaway: poorSide,
      config: plan(false),
    },
    { id: 'commonway', description: `${DO} ${STAIR} ${LIFT} The size of the hill, the width of the stair and the elevator tower are typical, not rules.`, cite: [2, 3], when: { way: 'stairs' }, cutaway: stairs, config: plan(true) },
    { id: 'commonway', description: `${DO} ${LIFT} ${STAIR} The size of the hill, the width of the stair and the elevator tower are typical, not rules.`, cite: [2, 3], when: { way: 'elevator' }, cutaway: elevator, config: plan(true) },
  ],
}

export default data
