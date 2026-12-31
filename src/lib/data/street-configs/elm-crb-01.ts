import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'
import { diagonalRamps, pairedRamps, smallCorner } from './elm-crp-03'

// Curb, ELM-CRB-01. Citation numbers are this page's own References. The
// corner is elm-crp-03.ts's smallCorner().
//
// Sourced or decided:
//   upright curb about 6 in facing cars [1]; low and sloped on edges a rider
//   might touch; a raised bike lane at least 2.4 in below the sidewalk, with a
//   sloped face, where there is no room between them [7]; corner radius 10 ft
//   [8]; a low apron about 3 in high where large trucks turn regularly, never
//   across a crosswalk or bike crossing; 7 ft bike lane (docs/decisions.md).
// TYPICAL, not sourced: 6 ft sidewalk, 4 ft planted strip and 10 ft lane
//   (col-def-01); apron radius 17 ft, so about 3 ft wide at the middle; where
//   crosswalks sit; the whole typical corner: 30 ft radius, 5 ft painted bike
//   lane, diagonal ramps.

const IN = 1 / 12

// ---- Up close: cut across one side of a block, or across the corner apron.

const blockCut: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 6 * IN, curb: { right: 'sloped' }, label: 'Sidewalk' },
    { id: 'bl', type: 'bike-lane', width: 7, z: 3.6 * IN, label: 'Raised bike lane' },
    { id: 'st', type: 'planting', width: 4, z: 6 * IN, curb: { left: 'sloped' }, label: 'Planted strip' },
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' },
  ],
  things: [{ id: 'car', type: 'car', x: 22.5, on: 'ln' }],
  people: [{ who: 'walker', x: 2.6, on: 'sw' }, { who: 'cyclist', x: 9.5, on: 'bl' }],
  heights: [{ id: 'up', from: 0, to: 6 * IN, x: 17.4, label: 'Upright face', rank: 1 }],
  detail: { x: 6, z: 0.4, radius: 0.9, label: 'Sloped edge', heights: [{ from: 3.6 * IN, to: 6 * IN, x: 6.45, label: 'Drop' }] },
}

const blockCutTypical: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 6 * IN, label: 'Sidewalk' },
    { id: 'bl', type: 'bike-lane', width: 5, z: 0, label: 'Painted bike lane' },
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' },
  ],
  things: [{ id: 'car', type: 'car', x: 16.5, on: 'ln' }],
  people: [{ who: 'walker', x: 2.6, on: 'sw' }, { who: 'cyclist', x: 8, on: 'bl' }],
  heights: [{ id: 'up', from: 0, to: 6 * IN, x: 6.5, label: 'Upright face', rank: 1 }],
}

const apronCut: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 6 * IN, label: 'Sidewalk' },
    { id: 'ap', type: 'walk', width: 3, z: 3 * IN, surface: 'brick', curb: { right: 'low' }, label: 'Truck apron', shortLabel: 'Apron' },
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' },
  ],
  things: [{ id: 'truck', type: 'truck', x: 13.5, on: 'ln' }],
  people: [{ who: 'walker', x: 3, on: 'sw' }],
  heights: [{ id: 'ah', from: 0, to: 3 * IN, x: 8.4, label: 'Apron', rank: 1 }],
  detail: { x: 6, z: 0.35, radius: 0.8, label: 'Curb behind apron', heights: [{ from: 3 * IN, to: 6 * IN, x: 6.35, label: 'Step' }] },
}

const cornerCutTypical: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'sw', type: 'walk', width: 6, z: 6 * IN, label: 'Sidewalk' },
    { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane' },
  ],
  things: [{ id: 'truck', type: 'truck', x: 11, on: 'ln' }],
  people: [{ who: 'walker', x: 3, on: 'sw' }],
  heights: [{ id: 'up', from: 0, to: 6 * IN, x: 6.5, label: 'Upright face', rank: 1 }],
}

// ---- On the street: one corner.

const tight = smallCorner({ corner: { radius: 10 }, special: { measure: true }, set: 11, ramps: pairedRamps(16), cross: true })
// The crosswalks sit past the end of the apron's curve, so nobody waits on it.
const truck = smallCorner({
  corner: { radius: 10, paved: [31, 31], apron: { radius: 17 } },
  special: { measure: true, apron: { radius: 17, label: 'Truck apron' } },
  set: 20,
  ramps: pairedRamps(25),
  cross: true,
})
const wide: SiteConfig = smallCorner({ corner: { radius: 30, cutBack: 8 }, special: { measure: true }, set: 11, ramps: diagonalRamps(30), cross: true })

const typical = (corner: string, cutaway: CutawayConfig, description: string): ConfigEntry =>
  ({ id: 'baseline', when: { corner }, label: 'Typical US corner', shortLabel: 'Typical', description, cite: [1, 10], config: wide, cutaway })

const data: ViewerData = {
  id: 'ELM-CRB-01',
  views: [
    { id: 'close', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'corner',
    label: 'Corner',
    default: 'tight',
    options: [
      { id: 'tight', label: 'Tight corner' },
      { id: 'truck', label: 'With a truck apron' },
    ],
  }],
  configs: [
    typical('tight', blockCutTypical, 'A typical US street. Up close, a painted bike lane about 5 ft wide sits at street level, between the travel lane and an upright curb about 6 in high. Nothing but paint separates people biking from cars, and the upright face is right beside them. On the street, a wide corner of 30 ft radius lets drivers turn fast, with one diagonal ramp on each curve. The curbs curve away at the crosswalks, so the walk across is about 27 ft instead of 20. At signals, one study modeled about 30% more pedestrian crashes at a 30 ft radius than at 10 ft. The bike lane, radius and ramps drawn are typical. The corner drawing shows streets without bike lanes.'),
    typical('truck', cornerCutTypical, 'A typical US corner, sized with a wide curve so large trucks can turn. The corner radius is 30 ft, so every driver can turn fast, not only the truck driver. Up close, an upright curb about 6 in high separates the sidewalk from the travel lane. On the street, each curve has one diagonal ramp, and the walk across a street is about 27 ft instead of 20. At signals, one study modeled about 30% more pedestrian crashes at a 30 ft radius than at 10 ft. The radius, ramps and widths drawn are typical.'),
    {
      id: 'commonway',
      when: { corner: 'tight' },
      description: 'Up close, one side of a block, from the buildings out: a sidewalk, then a raised bike lane 7 ft wide, at least 2.4 in lower than the sidewalk (drawn at 2.4), with a sloped face a rider can touch safely. Then a planted strip with a low, sloped edge on the bike side and an upright face about 6 in high toward cars. A curb marks the edge, but it does not stop a car. On the street, a corner with a 10 ft radius makes drivers turn slowly, each crosswalk has its own ramp, and the walk across is 20 ft. The corner drawing shows streets without bike lanes. The sidewalk, strip and lane widths are typical.',
      cite: [1, 7, 8],
      config: tight,
      cutaway: blockCut,
    },
    {
      id: 'commonway',
      when: { corner: 'truck' },
      description: 'A crossroads where large trucks turn regularly at every corner. The curb radius cars follow stays 10 ft, so drivers in cars still turn slowly. Behind that curve is a low apron about 3 in high, in a different paving, that a truck\'s back wheels can roll over. The full curb, about 6 in high, sits behind the apron. The apron never crosses a crosswalk or bike crossing, so the crosswalks are set back past it and each has its own ramp. The walk across a street is 20 ft. The up close view cuts across the middle of the corner: sidewalk, curb, apron, travel lane. The apron\'s width, about 3 ft here, and the other widths are typical.',
      cite: [1, 8],
      config: truck,
      cutaway: apronCut,
    },
  ],
}

export default data
