import type { CutawayConfig, GroundPiece } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'

// Pervious Pavement, ELM-PVP-22. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   parking lanes and parts of a sidewalk outside the clear walking path, never
//   the clear path, crosswalks or bike lanes (docs/decisions.md); stone stores
//   the water and lets it soak in; an underdrain in slow soil [1]; draining
//   within 48 hours [3]; nearby paving at most twice its area [1]; vacuuming
//   twice a year [1]; somewhere for water to go if it clogs, such as an
//   overflow drain (page).
// TYPICAL, not sourced: the depths of paving, bedding and stone, the pipe size,
//   the 4 ft sidewalk strip and 6 ft clear path, lane widths, where the
//   overflow drain sits, and the whole typical version.

type Soil = 'well' | 'slow'
type Place = 'lane' | 'walk'

const plan = (place: Place, on: boolean): SiteConfig => {
  const lane = place === 'lane'
  const areas: SiteArea[] = [
    { id: 'furn', type: 'walk', box: [0, 34, 80, 4], ...(on && !lane ? { surface: 'pavers', label: 'Pervious pavers', rank: 1 } : {}) },
    { id: 'path', type: 'walk', box: [0, 38, 80, 6], ...(!lane ? { label: 'Clear path, ordinary concrete', rank: 1 } : {}) },
    { id: 'drain', type: 'rumble', box: [70, 32, 5, 2], label: on ? 'Overflow drain' : 'Storm drain', rank: 1 },
  ]
  const things: SiteThing[] = [
    { id: 'gut', type: 'arrow', at: on ? [[62, 33]] : [[38, 33], [58, 33]], facing: 'right', label: on ? 'If it clogs' : 'Water runs to the drain', rank: 2 },
    ...(!lane ? [{ id: 'bench', type: 'bench' as const, at: [46, 36] as [number, number], facing: 'down' as const }] : []),
  ]
  return {
    kind: 'site',
    size: [80, 47],
    streets: [{
      id: 'st', along: 'x', at: 0, cast: 'none',
      segments: [
        { id: 'sw-l', type: 'sidewalk', width: 6 },
        { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
        { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
        { id: 'pk', type: 'parking', width: 8, marking: 'none', ...(lane ? (on ? { surface: 'pavers' as const, label: 'Pervious paving' } : { label: 'Ordinary asphalt' }) : {}) },
      ],
    }],
    areas,
    things,
    figures: [
      { who: 'sedan', at: [34, 30], turn: 270 },
      { who: 'walker', at: [26, 41], turn: 270 },
    ],
    spans: lane ? [] : [{ id: 'cp', from: [8, 38], to: [8, 44], label: 'Clear path', rank: 1 }],
  }
}

const lanes = (place: Place): GroundPiece => ({ id: 'rd', type: 'road', width: 7, z: 0, label: 'Street', ...(place === 'lane' ? { layers: [{ id: 'a', what: 'asphalt', depth: 0.5 }, { id: 'g', what: 'gravel', depth: 0.8 }] } : {}) })

const side = (place: Place, soil: Soil): CutawayConfig => {
  const under = (deep: number) => ({
    layers: [
      { id: 'pave', what: 'pervious' as const, depth: 1 / 3, label: place === 'lane' ? 'Pervious paving' : 'Pavers' },
      { id: 'sand', what: 'sand' as const, depth: 0.25 },
      { id: 'st', what: 'stone' as const, depth: deep, label: 'Stone storage' },
    ],
    ...(soil === 'well' ? { soaks: true } : { pipe: { size: 0.5, label: 'Underdrain' } }),
  })
  return place === 'lane'
    ? {
        kind: 'cutaway',
        ground: [
          lanes(place),
          { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking lane', ...under(1.5) },
          { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
        ],
        things: [{ id: 'car', type: 'car', x: 11, on: 'pk' }],
        people: [{ who: 'walker', x: 18, on: 'sw' }],
      }
    : {
        kind: 'cutaway',
        ground: [
          { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking lane' },
          { id: 'furn', type: 'walk', width: 4, z: 0.5, label: 'Outside the clear path', shortLabel: 'Pavers', ...under(1) },
          { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Clear path', layers: [{ id: 'c', what: 'concrete', depth: 1 / 3, label: 'Concrete' }, { id: 'b', what: 'gravel', depth: 0.5 }] },
        ],
        people: [{ who: 'wheelchair', x: 14, on: 'sw', facing: 'right' }],
      }
}

const typicalSide = (place: Place): CutawayConfig => {
  const parking: GroundPiece = { id: 'pk', type: 'parking', width: 8, z: 0, label: 'Parking lane', layers: [
    { id: 'a', what: 'asphalt', depth: 0.5, label: 'Asphalt' },
    { id: 'g', what: 'gravel', depth: 1.5, label: 'Packed base' },
  ], pipe: { size: 1.1, x: 6.5, label: 'Storm pipe' } }
  return place === 'lane'
    ? {
        kind: 'cutaway',
        ground: [lanes(place), parking, { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' }],
        things: [{ id: 'car', type: 'car', x: 11, on: 'pk' }],
        people: [{ who: 'walker', x: 18, on: 'sw' }],
      }
    : {
        kind: 'cutaway',
        ground: [parking, { id: 'furn', type: 'walk', width: 4, z: 0.5 }, { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' }],
        people: [{ who: 'wheelchair', x: 14, on: 'sw', facing: 'right' }],
      }
}

const typical = (place: Place): ConfigEntry => ({
  id: 'baseline', when: { place }, label: 'Typical, ordinary paving', shortLabel: 'Typical',
  config: plan(place, false),
  cutaway: typicalSide(place),
  description: `A typical street of ordinary paving. Rain cannot get through the asphalt or the concrete, so nearly all of it runs across the surface to the gutter, follows it to a storm drain and drops into a pipe below the street, with whatever it washed off the pavement. Nothing is stored under the road and little soaks into the ground. The side view cuts across ${place === 'lane' ? 'the travel lane, the parking lane with a parked car, and the sidewalk' : 'the parking lane and the sidewalk'}; the plan shows the drain. The widths and depths drawn are typical.`,
  cite: [1],
})
const commonway = (place: Place, soil: Soil, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { place, soil }, config: plan(place, true), cutaway: side(place, soil), description, cite })

const CARE = 'Vacuum it twice a year, and give water somewhere to go if it clogs, such as the overflow drain.'

const data: ViewerData = {
  id: 'ELM-PVP-22',
  views: [
    { id: 'side', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'place',
    label: 'Where',
    default: 'lane',
    options: [
      { id: 'lane', label: 'Parking lane' },
      { id: 'walk', label: 'Sidewalk edge' },
    ],
  }, {
    id: 'soil',
    label: 'Soil',
    default: 'well',
    options: [
      { id: 'well', label: 'Drains well' },
      { id: 'slow', label: 'Drains slowly' },
    ],
  }],
  configs: [
    typical('lane'),
    typical('walk'),
    commonway('lane', 'well', `The parking lane is paving that drains; the travel lane stays ordinary asphalt. Rain passes through the surface into bedding and a bed of stone, which stores it while it soaks into the ground. It should drain within 48 hours, and nearby paving draining onto it should be at most twice its area in most cases. ${CARE} Keep it off bike lanes, crosswalks and the clear walking path. The layer depths drawn are typical.`, [1, 3]),
    commonway('lane', 'slow', `The parking lane is paving that drains; the travel lane stays ordinary asphalt. Rain passes through into bedding and stone. Where the soil is slow, an underdrain, a pipe in the stone, carries water away. It should drain within 48 hours. Where water must not soak into the ground at all, add a liner. ${CARE} Keep it off bike lanes, crosswalks and the clear walking path. The layer depths and pipe size are typical.`, [1, 3]),
    commonway('walk', 'well', `Pavers that drain fill the part of the sidewalk beside the curb, where a bench can stand. The clear walking path stays ordinary concrete: this is the Commonway System's own rule, because drainable paving makes the ride bumpy. Rain passes through the pavers into stone and soaks into the ground. ${CARE} Keep it away from trees that drop a lot of debris and off slopes over 5%. The 4 ft strip, 6 ft path and layer depths are typical.`, [1, 2]),
    commonway('walk', 'slow', `Pavers that drain fill the part of the sidewalk beside the curb, and the clear walking path stays ordinary concrete, under the Commonway System's own rule. Where the soil is slow, an underdrain, a pipe in the stone, carries water away. ${CARE} Keep it away from trees that drop a lot of debris and off slopes over 5%. The 4 ft strip, 6 ft path, layer depths and pipe size are typical.`, [1, 2]),
  ],
}

export default data
