import type { CutawayConfig, CutawayThing, GroundPiece } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ConfigEntry, ViewerData } from '$lib/viewer/types'

// Transit Shelter, FAC-TSH-01. Citation numbers are this page's own References.
//
// Sourced or decided:
//   at least 5 ft of sidewalk clear [5]; a 30 by 48 in wheelchair space inside,
//   joined to the boarding area [6]; 2 ft from the curb face to any part, and
//   the shelter behind the sidewalk where it fits [7]; a 4 ft deep shelter may
//   sit 1 ft from the curb (NACTO) [5]; boarding area 8 by 5 ft (Transit
//   Platform); shade tree, gap under the panels, no door, wind side only
//   (docs/decisions.md, "Bus shelters and heat").
// TYPICAL, not sourced: the 5 by 11 ft shelter; the 12 in gap; the tree's
//   size and place; lane and planting widths; which side the winter wind
//   comes from (here, from behind and from one end); the "Pole and no seat".

type Layout = 'behind' | 'curb' | 'pole'
type Weather = 'hot' | 'cold'

// x across the street: planting 0-4, then the shelter strip and the walk in the
// order the layout needs, the curb at 17, and the bus's lane.
const side = (layout: Layout, weather: Weather = 'hot'): CutawayConfig => {
  const pad: GroundPiece = { id: 'pad', type: layout === 'pole' ? 'grass' : 'walk', width: 5, z: 0.5, label: layout === 'pole' ? 'Grass' : 'Shelter pad', shortLabel: layout === 'pole' ? 'Grass' : 'Shelter' }
  const walk: GroundPiece = { id: 'sw', type: 'walk', width: 8, z: 0.5, label: 'Sidewalk' }
  const at = layout === 'behind' ? 6.5 : 14
  const depth = layout === 'curb' ? 4 : 5
  const things: CutawayThing[] = []
  if (layout === 'pole')
    things.push({ id: 'pole', type: 'sign', x: 15.6, on: 'sw' })
  else
    things.push({ id: 'sh', type: 'shelter', x: at, on: 'pad', size: depth, panels: weather === 'hot' ? 'back-gap' : 'back', label: 'Shelter' })
  if (layout === 'behind' && weather === 'hot')
    things.push({ id: 'tree', type: 'tree', x: 1.8, on: 'pt', size: 17, label: 'Shade tree' })
  things.push({ id: 'bus', type: 'bus', x: 17 + 0.25 + 4.25, on: 'ln', floor: 1, label: 'Bus' })
  return {
    kind: 'cutaway',
    ground: [
      { id: 'pt', type: 'planting', width: 4, z: 0.5, label: 'Planting', shortLabel: 'Plants' },
      ...(layout === 'curb' ? [walk, pad] : [pad, walk]),
      { id: 'ln', type: 'road', width: 11, z: 0, label: 'Bus lane' },
    ],
    things,
    people: layout === 'pole'
      ? [{ who: 'cane', x: 10, on: 'sw' }, { who: 'walker', x: 13.6, on: 'sw', facing: 'right' }]
      : [{ who: 'wheelchair', x: at + (layout === 'curb' ? 0.3 : 0.9), on: 'pad', facing: 'right' }, { who: 'walker', x: layout === 'curb' ? 7 : 14.6, on: 'sw', facing: 'right' }],
    spans: layout === 'pole' ? [] : [{ id: 'curb', from: at + depth / 2, to: 17, z: 10.2, label: 'Shelter to curb' }],
  }
}

const plan = (layout: Layout, weather: Weather = 'hot'): SiteConfig => {
  const curb = layout === 'curb'
  const y = curb ? 12 : 4
  const depth = curb ? 4 : 5
  const areas: SiteArea[] = []
  const things: SiteThing[] = []
  if (layout === 'pole') {
    things.push({ id: 'pole', type: 'sign', at: [22, 16] })
  }
  else {
    areas.push(
      { id: 'sh', type: 'canopy', box: [14, y, 11, depth], label: 'Shelter', rank: 1, moved: curb ? undefined : 'now behind the sidewalk' },
      { id: 'back', type: 'room', box: [14, y, 11, 0.3] },
      { id: 'space', type: 'marked', box: [20.5, curb ? y : y + 0.5, 2.5, 4], label: 'Wheelchair space, 30 by 48 in' },
      { id: 'door', type: 'marked', box: [curb ? 25.5 : 19.5, 9, 5, 8], label: 'Boarding area' },
    )
    if (weather === 'cold')
      areas.push({ id: 'wind', type: 'room', box: [14, y, 0.3, depth], label: 'Panel against the winter wind', rank: 1 })
    things.push({ id: 'seat', type: 'bench', at: [17.2, y + 1.3], label: 'Seat' })
    if (weather === 'hot' && layout === 'behind')
      things.push({ id: 'tree', type: 'tree', at: [6, 1.5], size: 14, label: 'Shade tree', rank: 1 })
  }
  const walk = { id: 'sw', type: 'sidewalk' as const, width: 8, label: 'Sidewalk' }
  const pad = { id: 'pad', type: layout === 'pole' ? 'furnishing' as const : 'sidewalk' as const, width: 5 }
  return {
    kind: 'site',
    size: [56, 38],
    streets: [{
      id: 'st',
      along: 'x',
      at: 0,
      cast: 'none',
      segments: [
        { id: 'pt', type: 'furnishing', width: 4 },
        ...(curb ? [walk, pad] : [pad, walk]),
        { id: 'ln', type: 'travel-lane', width: 11, direction: 'inbound', label: 'Bus lane' },
        { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
      ],
    }],
    areas,
    things,
    figures: [
      // Its front door stands at the boarding area.
      { who: 'bus', at: [curb ? 46 : 40, 17 + 0.25 + 4.25], turn: 90 },
      ...(layout === 'pole'
        ? [{ who: 'walker' as const, at: [25, 14] as [number, number] }, { who: 'walker' as const, at: [18, 13] as [number, number] }]
        : [{ who: 'wheelchair' as const, at: [21.75, y + 2.5] as [number, number] }, { who: 'walker' as const, at: (curb ? [36, 7] : [32, 13]) as [number, number] }]),
    ],
    spans: layout === 'pole' ? [] : [{ id: 'curb', from: [14.5, y + depth], to: [14.5, 17], rank: 1 }],
  }
}

const commonway = (weather: Weather, description: string, cite: number[]): ConfigEntry =>
  ({ id: 'commonway', when: { weather }, config: plan('behind', weather), cutaway: side('behind', weather), description, cite })

const data: ViewerData = {
  id: 'FAC-TSH-01',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'plan', label: 'Top down', kind: 'site-plan' },
  ],
  facets: [{
    id: 'weather',
    label: 'Weather',
    default: 'hot',
    options: [
      { id: 'hot', label: 'Hot places' },
      { id: 'cold', label: 'Cold or windy places' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Pole and no seat',
      shortLabel: 'Pole only',
      description: 'A typical bus stop with only a sign on a pole. There is no shelter, seat or shade. Riders stand on the sidewalk beside the curb in sun, rain and wind, and some cannot stand for long. Waiting this way feels long: in one study, a 10 minute wait at a bare stop felt like 21 minutes. A bench alone brought that down to about 13. Planting and grass lie behind the sidewalk. The sizes drawn are typical, and many real stops have even less sidewalk than this.',
      cite: [1],
      config: plan('pole'),
      cutaway: side('pole'),
    },
    {
      id: 'nacto',
      description: 'NACTO allows a shelter 4 ft deep to sit 1 ft from the curb. The shelter stands at the edge of the street, with the walking space behind it. At least 5 ft of sidewalk stays clear. A seat, clear panels and a clear space for a wheelchair, 30 by 48 in, are inside, and that space joins the boarding area. This works where there is no room behind the sidewalk. Virginia asks for at least 2 ft from the curb, to clear bus mirrors, so this layout is tighter than that. The shelter length is typical.',
      cite: [5, 6, 7],
      config: plan('curb'),
      cutaway: side('curb'),
    },
    commonway('hot', 'A shelter behind the sidewalk, open toward the street, with a seat and clear panels. There is no door, and a gap under the panels lets air move through. A shade tree grows beside it, clear of the bus doors, the boarding area, the walking space and the view between drivers and riders. Inside is a clear space for a wheelchair, 30 by 48 in, joined to the boarding area. At least 5 ft of sidewalk stays clear, and every part, roof included, is at least 2 ft from the curb. Shade helps but doesn\'t solve extreme heat. The shelter, 5 by 11 ft, is typical.', [5, 6, 7, 9, 10, 11]),
    commonway('cold', 'A shelter behind the sidewalk, open toward the street, with a seat, clear panels and no door. In cold or windy places, only the side the winter wind comes from is blocked. Here the wind comes from behind and from one end, so those panels reach the ground. The other sides stay open. Inside is a clear space for a wheelchair, 30 by 48 in, joined to the boarding area. At least 5 ft of sidewalk stays clear, and every part, roof included, is at least 2 ft from the curb. The shelter, 5 by 11 ft, and the wind direction are only examples.', [6, 7, 9]),
  ],
}

export default data
