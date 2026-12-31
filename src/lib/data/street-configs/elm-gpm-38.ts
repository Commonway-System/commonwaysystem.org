import type { SiteConfig } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Green Pavement / Conflict Marking, ELM-GPM-38. Citation numbers are this
// page's own References.
//
// Sourced or decided:
//   green at conflict points only, not along whole lanes (Commonway's choice;
//   the federal manual allows both [4]); the bike symbol stays with the color;
//   along a dotted line green fills only the dashes [4]; 7 ft protected bike
//   lane behind the planted strip (docs/decisions.md); NACTO's 20 to 50 ft and
//   solid green across driveways [5, 6]; a visibility aid, not protection [1].
// TYPICAL, not sourced: the 16 ft driveway, the 22 ft length of marking, 10 ft
//   lanes, 6 ft sidewalk and planted strip, dash length, and the typical version.

const lane = (id: string, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'bike-lane', width: 7, direction, surface: 'asphalt', label: direction === 'outbound' ? 'Bike lane' : undefined })

const close = (green: boolean): SiteConfig => ({
  kind: 'site',
  size: [44, 30],
  streets: [{
    id: 'st', along: 'x', at: 0, cast: 'none',
    segments: [
      { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
      { id: 'fs', type: 'furnishing', width: 6 },
      // Its symbol is placed by hand, clear of the marking.
      { ...lane('b2', 'outbound'), marking: 'none' },
      { id: 'sw', type: 'sidewalk', width: 6, label: 'Sidewalk' },
    ],
    features: [{ id: 'dw', type: 'driveway', at: 22, length: 16, side: 'right' }],
  }],
  areas: [
    { id: 'lot', type: 'paving', box: [14, 29, 16, 1] },
    // The driveway crosses the planted strip too.
    { id: 'apron', type: 'walk', box: [14, 10, 16, 6], label: 'Driveway' },
    ...(green ? [{ id: 'cm', type: 'conflict' as const, box: [11, 16.6, 22, 5.8] as [number, number, number, number], facing: 'right' as const, label: 'Green marking', rank: 1 as const }] : []),
  ],
  things: [{ id: 'sym', type: 'bike-symbol', at: [5.5, 19.5], facing: 'right' }],
  figures: [{ who: 'cyclist', at: [39, 19.5], turn: 270 }, { who: 'sedan', at: [13, 5], turn: 270 }],
  spans: green ? [{ id: 'len', from: [11, 14], to: [33, 14], label: 'Marking', rank: 1 }] : [],
})

const street = (green: boolean): SiteConfig => ({
  kind: 'site',
  size: [130, 66],
  streets: [{
    id: 'st', along: 'x', at: 2, cast: 'none',
    segments: [
      { id: 'sw-l', type: 'sidewalk', width: 6 },
      lane('b1', 'inbound'),
      { id: 'fs-l', type: 'furnishing', width: 6 },
      { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
      { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
      { id: 'fs', type: 'furnishing', width: 6 },
      lane('b2', 'outbound'),
      { id: 'sw', type: 'sidewalk', width: 6, label: 'Sidewalk' },
    ],
    features: [{ id: 'dw', type: 'driveway', at: 86, length: 16, side: 'right' }],
  }],
  areas: [
    { id: 'lot', type: 'paving', box: [78, 60, 16, 6], label: 'Driveway' },
    { id: 'apron', type: 'walk', box: [78, 41, 16, 6] },
    ...(green ? [{ id: 'cm', type: 'conflict' as const, box: [75, 47.6, 22, 5.8] as [number, number, number, number], facing: 'right' as const, label: 'Green marking', rank: 1 as const }] : []),
  ],
  figures: [{ who: 'cyclist', at: [38, 50.5], turn: 270 }, { who: 'cyclist', at: [50, 11.5], turn: 90 }, { who: 'sedan', at: [66, 36], turn: 270 }, { who: 'suv', at: [30, 26], turn: 90 }, { who: 'walker', at: [106, 57], turn: 90 }],
  spans: green ? [{ id: 'len', from: [75, 45], to: [97, 45], label: 'Marking', rank: 1 }] : [],
})

const data: ViewerData = {
  id: 'ELM-GPM-38',
  views: [
    { id: 'close', label: 'Up close', kind: 'site-close' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, no marking',
      shortLabel: 'Typical',
      description: 'A typical, not sourced, driveway across a raised bike lane, with no marking where they cross. The bike lane runs between the planted strip and the sidewalk, and the sidewalk and lane carry straight on over the driveway. A driver turning in from the street crosses the lane, but nothing on the pavement says that people ride there. The driver has to notice a rider who may be coming from behind, and a rider has no sign that a car may turn here.',
      cite: [4],
      config: street(false),
      close: close(false),
    },
    {
      id: 'commonway',
      description: 'Green marking only where paths cross: here, where a driveway crosses a 7 ft bike lane behind the planted strip. Green fills dashes between dotted white lines, about 22 ft long, with the bike symbol, so color never carries the meaning alone. Along the rest of the block the lane has no green. Green also goes across intersections, at turn lane crossings and in bike boxes. Using it only at these points is the Commonway System\'s own choice; the federal manual also allows it along whole lanes. NACTO draws solid green across driveways. Color helps people see the crossing; it is not protection.',
      cite: [1, 4, 5, 6],
      config: street(true),
      close: close(true),
    },
  ],
}

export default data
