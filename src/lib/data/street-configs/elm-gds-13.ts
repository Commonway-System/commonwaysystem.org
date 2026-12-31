import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { FacesConfig, GuideRow } from '$lib/viewer/faces/types'
import type { ViewerData } from '$lib/viewer/types'

// Guide Sign, ELM-GDS-13. Citation numbers are this page's own References.
//
// Sourced or decided:
//   fewer and clearer signs; no more than three lines of destinations [3];
//   same names from sign to sign, notice before a turn; bike destination signs
//   are small and can't replace a car sign [6]; on a shared-use path no part of
//   a sign closer than 2 ft to its side [8]; 7 ft where people walk (the
//   Regulatory Sign page); walking guidance is community wayfinding [9];
//   Guide Sign covers walking and biking signs (docs/decisions.md).
// TYPICAL, not sourced: the place names and distances, the blue of the walking
//   sign (a town's own color), every width, the 7 ft on the sign beside the
//   path, and the whole "signs for drivers only" version.

const drive: GuideRow[] = [{ to: 'Downtown', arrow: 'ahead' }, { to: 'Station', arrow: 'right' }]
const bike: GuideRow[] = [{ to: 'Downtown', arrow: 'ahead', distance: '1 mi' }, { to: 'Library', arrow: 'left', distance: '0.5 mi' }, { to: 'Station', arrow: 'right', distance: '0.3 mi' }]
const walk: GuideRow[] = [{ to: 'Library', arrow: 'left', distance: '0.5 mi' }, { to: 'Station', arrow: 'right', distance: '0.3 mi' }]

const faces = (all: boolean): FacesConfig => ({
  kind: 'faces',
  faces: [
    { id: 'drivers', who: 'Drivers see', post: true, shows: [{ id: 'd', type: 'sign', sign: { kind: 'guide', to: 'drive', rows: drive } }] },
    { id: 'riders', who: 'People biking see', post: all, shows: [all ? { id: 'b', type: 'sign', sign: { kind: 'guide', to: 'bike', rows: bike } } : { id: 'bn', type: 'nothing', name: 'No bike sign' }] },
    { id: 'walkers', who: 'People walking see', post: all, shows: [all ? { id: 'w', type: 'sign', sign: { kind: 'guide', to: 'walk', rows: walk } } : { id: 'wn', type: 'nothing', name: 'No walking sign' }] },
  ],
  steps: [{ id: 'still', means: all ? 'Each person finds the way from a sign made for how they travel.' : 'Only drivers are told the way, so others have to guess.' }],
})

const side = (all: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane', shortLabel: 'Lane' },
    { id: 'fs', type: 'planting', width: 7, z: 0.5 },
    { id: 'sw', type: 'walk', width: 8, z: 0.5, label: 'Sidewalk' },
    { id: 'fs2', type: 'planting', width: 5, z: 0.5 },
    { id: 'pa', type: 'bike-lane', width: 10, z: 0.5, label: 'Shared-use path', shortLabel: 'Path' },
    { id: 'gr', type: 'grass', width: 7, z: 0.5 },
  ],
  things: [
    { id: 'car', type: 'car', x: 5, on: 'ln', facing: 'left' },
    { id: 'd', type: 'sign', panel: 'wide', size: 2, x: 13, on: 'fs', mount: 7, label: 'Drivers\' sign' },
    ...(all
      ? [
          { id: 'w', type: 'sign' as const, panel: 'tall' as const, size: 2, x: 27.5, on: 'fs2', mount: 7, label: 'Walking sign' },
          { id: 'b', type: 'sign' as const, panel: 'wide' as const, size: 2, x: 43.6, on: 'gr', mount: 7, label: 'Bike sign' },
        ]
      : []),
  ],
  people: [{ who: 'walker', x: 22, on: 'sw' }, { who: 'cyclist', x: 35, on: 'pa' }],
  heights: [{ id: 'h', x: 16, from: 0.5, to: 7.5, label: 'Bottom of sign', rank: 1 }],
  spans: all ? [{ id: 'off', from: 40, to: 42, z: 10, label: 'From path', rank: 1 }] : [],
})

const data: ViewerData = {
  id: 'ELM-GDS-13',
  views: [
    { id: 'signs', label: 'What people see', kind: 'faces' },
    { id: 'side', label: 'At the roadside', kind: 'cutaway' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Signs for drivers only',
      shortLabel: 'Drivers only',
      description: 'A typical example, not from a source: the only direction sign is made for drivers. A green sign names Downtown straight ahead and the station to the right. It stands in the planted strip between the lane and the sidewalk, its bottom 7 ft up. People walking and biking get no sign of their own. The sidewalk and the shared-use path beside it have none, so someone on foot or on a bike has to work out which way to go, or follow the car route. The place names and widths drawn are only an example.',
      cite: [1],
      faces: faces(false),
      cutaway: side(false),
    },
    {
      id: 'commonway',
      description: 'Guide signs help people find their way, so drivers, people biking and people walking each get one, with the same place names on all of them. Keep each to three lines of destinations or fewer, set ahead of the turn. The bike sign is small, so it cannot stand in for the drivers\' sign. Beside a shared-use path no part of a sign is closer than 2 ft to its side. Where people walk, the bottom is at least 7 ft up. Walking signs point to civic, cultural and visitor places, planned as one town system. The names, blue color and widths are typical.',
      cite: [3, 6, 8, 9],
      faces: faces(true),
      cutaway: side(true),
    },
  ],
}

export default data
