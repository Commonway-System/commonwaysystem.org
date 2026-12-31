import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'

// Pervious Strip, ELM-PVS-21. Citation numbers are this page's own References.
//
// Sourced or decided:
//   long, continuous runs [1]; side slopes 2% at most (drawn level); a planted
//   "green gutter" at most 3 ft wide holding up to 4 in of water [1]; an
//   underdrain where soil drains too slowly [1]; a paved strip in a parking
//   lane carries vehicles; the Stormwater Planter edge rules for a planted
//   strip that takes in street water (page, docs/decisions.md).
// TYPICAL, not sourced: the depths of soil, paving, bedding and stone, the
//   curb, its openings and their spacing, the 8 ft parking lane, lane and
//   sidewalk widths, what happens when it is full, and both typical versions.

type Form = 'planted' | 'paved'
const EDGE = 0.5 + 1 / 3
const CUTS = [10, 25, 40, 55, 70]

const plan = (form: Form, on: boolean): SiteConfig => {
  const green = form === 'planted'
  const areas: SiteArea[] = []
  const things: SiteThing[] = []
  // The curb of the planted strip, broken by openings.
  const curbY = 26
  if (green) {
    if (on) {
      let x = 0
      for (const [i, c] of [...CUTS, 80.75].entries()) {
        areas.push({ id: `curb${i}`, type: 'walk', box: [x, curbY, Math.min(80, c - 0.75) - x, 0.8] })
        x = c + 0.75
      }
      areas.push(
        { id: 'strip', type: 'planting', box: [0, curbY + 0.8, 80, 3], label: 'Planted strip', rank: 1 },
        { id: 'edge', type: 'walk', box: [0, curbY + 3.8, 80, 0.6], label: 'Raised edge', rank: 2 },
      )
      things.push({ id: 'pl', type: 'shrub', size: 2, at: [4, 17, 32, 47, 62, 77].map(x => [x, curbY + 2.3] as [number, number]) })
      things.push({ id: 'in', type: 'arrow', at: CUTS.map(x => [x, curbY - 2.8] as [number, number]), facing: 'down', label: 'Street water in', rank: 1 })
    }
    else {
      areas.push({ id: 'strip', type: 'walk', box: [0, curbY, 80, 4], label: 'Paved strip', rank: 1 })
    }
  }
  if (!on) {
    const y = green ? curbY - 2 : curbY + 6
    areas.push({ id: 'drain', type: 'rumble', box: [60, y, 5, 2], label: 'Storm drain', rank: 1 })
    things.push({ id: 'gut', type: 'arrow', at: [[28, y + 1], [46, y + 1]], facing: 'right', label: 'Water runs to the drain', rank: 1 })
  }
  areas.push({ id: 'walk', type: 'walk', box: [0, green ? curbY + (on ? 4.4 : 4) : curbY + 8, 80, 6] })
  const bottom = (green ? curbY + (on ? 4.4 : 4) : curbY + 8) + 6
  return {
    kind: 'site',
    size: [80, bottom + 3],
    streets: [{
      id: 'st', along: 'x', at: 0, cast: 'none',
      segments: [
        { id: 'sw-l', type: 'sidewalk', width: 6 },
        { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
        { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
        ...(green ? [] : [{ id: 'pk', type: 'parking' as const, width: 8, marking: 'none' as const, ...(on ? { surface: 'pavers' as const, label: 'Pervious strip' } : { label: 'Ordinary asphalt' }) }]),
      ],
    }],
    areas,
    things,
    figures: [
      { who: 'sedan', at: green ? [on ? 58 : 18, 21] : [on ? 44 : 18, 30], turn: 270 },
      { who: 'walker', at: [34, bottom - 3], turn: 270 },
    ],
    spans: green ? [{ id: 'w', from: [75, on ? curbY + 0.8 : curbY], to: [75, on ? curbY + 3.8 : curbY + 4], label: 'Strip width', rank: 1 }] : [],
  }
}

const planted: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 7, z: 0, label: 'Street' },
    { id: 'curb', type: 'walk', width: 0.5, z: 0.5 },
    { id: 'ps', type: 'planting', width: 3, z: -1 / 3, label: 'Planted strip', shortLabel: 'Strip', water: { depth: 1 / 3 }, soaks: true, layers: [
      { id: 'soil', what: 'soil', depth: 1.5, label: 'Planting soil' },
    ] },
    { id: 'edge', type: 'walk', width: 0.5, z: EDGE, layers: [{ id: 'c', what: 'concrete', depth: 1.2 }] },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
  ],
  things: [{ id: 'g', type: 'grasses', x: 9, on: 'ps', length: 1.6, size: 1.4 }],
  people: [{ who: 'walker', x: 14.5, on: 'sw' }],
  heights: [
    { id: 'water', x: 10, from: -1 / 3, to: 0, label: 'Water', rank: 1 },
    { id: 'edge', x: 11.8, from: 0.5, to: EDGE, label: 'Raised edge', rank: 1 },
  ],
  detail: {
    x: 7.2, z: 0.1, radius: 1.4, label: 'At a curb cut: no curb',
    cut: {
      x: 2.4, z: -0.1,
      ground: [
        { id: 'd-rd', type: 'road', width: 1.8, z: 0 },
        { id: 'd-ap', type: 'road', width: 1, z: 0, zEnd: -1 / 3 },
        { id: 'd-ps', type: 'grass', width: 2, z: -1 / 3 },
      ],
    },
  },
}

const paved: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 7, z: 0, label: 'Street' },
    { id: 'ps', type: 'parking', width: 8, z: 0, label: 'Parking lane', soaks: true, layers: [
      { id: 'pave', what: 'pervious', depth: 1 / 3, label: 'Pervious paving' },
      { id: 'sand', what: 'sand', depth: 0.25 },
      { id: 'st', what: 'stone', depth: 1, label: 'Stone' },
    ] },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
  ],
  things: [{ id: 'car', type: 'car', x: 11, on: 'ps' }],
  people: [{ who: 'walker', x: 18, on: 'sw' }],
}

const typicalPlanted: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 7, z: 0, label: 'Street', layers: [
      { id: 'a', what: 'asphalt', depth: 0.5 },
      { id: 'g', what: 'gravel', depth: 1.8 },
    ], pipe: { size: 1.1, x: 5.6, label: 'Storm pipe' } },
    { id: 'ps', type: 'walk', width: 4, z: 0.5, label: 'Paved strip', shortLabel: 'Strip' },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
  ],
  people: [{ who: 'walker', x: 14.5, on: 'sw' }],
}

const typicalPaved: CutawayConfig = {
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 7, z: 0, label: 'Street' },
    { id: 'ps', type: 'parking', width: 8, z: 0, label: 'Parking lane', layers: [
      { id: 'a', what: 'asphalt', depth: 0.5, label: 'Asphalt' },
      { id: 'g', what: 'gravel', depth: 1.5, label: 'Packed base' },
    ], pipe: { size: 1.1, x: 6.5, label: 'Storm pipe' } },
    { id: 'sw', type: 'walk', width: 6, z: 0.5, label: 'Sidewalk' },
  ],
  things: [{ id: 'car', type: 'car', x: 11, on: 'ps' }],
  people: [{ who: 'walker', x: 18, on: 'sw' }],
}

const typical = (form: Form, cutaway: CutawayConfig, description: string): ConfigEntry =>
  ({ id: 'baseline', when: { form }, label: 'Typical, paved', shortLabel: 'Typical', config: plan(form, false), cutaway, description })

const data: ViewerData = {
  id: 'ELM-PVS-21',
  views: [
    { id: 'side', label: 'Up close', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  facets: [{
    id: 'form',
    label: 'Surface',
    default: 'planted',
    options: [
      { id: 'planted', label: 'Planted' },
      { id: 'paved', label: 'Paving that drains' },
    ],
  }],
  configs: [
    typical('planted', typicalPlanted, 'A typical street with a narrow paved strip between the curb and the sidewalk. Concrete takes in no rain. Water from the strip and the roadway runs to the gutter, follows it to a storm drain and drops into a pipe below the street, along with whatever it washed off the pavement. Nothing slows the water or lets it soak into the ground on the way. The side view cuts across the street; the plan shows the drain. The widths drawn are typical.'),
    typical('paved', typicalPaved, 'A typical parking lane of ordinary asphalt over a packed base. Rain cannot get through it, so it runs across the surface to the gutter, follows it to a storm drain and drops into a pipe below the street, along with whatever it washed off the pavement. Nothing slows the water or lets it soak into the ground on the way. The side view cuts across the street with a car parked in the lane; the plan shows the drain. The widths drawn are typical.'),
    {
      id: 'commonway', when: { form: 'planted' }, config: plan('planted', true), cutaway: planted, cite: [1],
      description: 'A planted strip 3 ft wide, the widest a planted "green gutter" should be, runs along the curb. Street water comes in through openings in the curb, stands up to 4 in deep and soaks into the soil; where it drains too slowly, add an underdrain, a pipe that carries water away. Typically, once it is full, more water stays in the gutter. A raised edge 4 in high marks the drop beside the sidewalk. NACTO calls such a strip a cheap first step, unlikely to treat a full design storm. Soil depth and openings are typical.',
    },
    {
      id: 'commonway', when: { form: 'paved' }, config: plan('paved', true), cutaway: paved, cite: [1],
      description: 'A long strip of paving that drains fills the parking lane, so it must carry vehicles. Rain passes through the surface into bedding and stone, then soaks into the ground below. Where the soil drains too slowly, add an underdrain, a pipe that carries water away, and protect buried utilities. Grit builds up and has to be removed. NACTO calls such a strip a cheap first step, unlikely to treat a full design storm. No study of how well strips perform alone was found. The layer depths drawn are typical.',
    },
  ],
}

export default data
