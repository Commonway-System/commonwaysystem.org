import type { SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Sharrow, ELM-SHR-39. Citation numbers are this page's own References.
//
// Sourced or decided:
//   never a stand-in for a bike lane [1]; the one exception is a finished
//   Bicycle Boulevard, near the center of the lane, every 100 to 250 ft [5]; at
//   least 12 ft from the curb beside parked cars [6]; boulevard roadway 20 ft
//   with no center line, slowing features every 200 to 250 ft, 7 ft protected
//   lanes on the busier street (docs/decisions.md and LOC-BBG-12).
// TYPICAL, not sourced: 6 ft sidewalks and planted strips, the sharrows drawn
//   100 ft apart, one hump, the busier street's lane widths (17 ft typical, 10
//   ft Commonway, both 58 ft between property lines), and both typical versions.

const sw = (id: string): Segment => ({ id, type: 'sidewalk', width: 6 })
// No trees drawn: their crowns would hide the markings.
const fs = (id: string): Segment => ({ id, type: 'furnishing', width: 6 })
const bike = (id: string, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'bike-lane', width: 7, direction, surface: 'asphalt', label: direction === 'outbound' ? 'Protected bike lane' : undefined })
const car = (id: string, width: number, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'travel-lane', width, direction })
const shared: Segment = { id: 'ln', type: 'travel-lane', width: 20, direction: 'both', marking: 'none', label: 'Shared roadway', shortLabel: 'Shared' }

const marks = (bottom: number, top: number): SiteThing[] => [
  { id: 's1', type: 'sharrow', at: [[25, bottom], [125, bottom]], facing: 'right', label: 'Sharrow', rank: 1 },
  { id: 's2', type: 'sharrow', at: [[45, top], [145, top]], facing: 'left', label: 'Sharrow' },
]

// The quiet street: 44 ft between property lines, roadway from y 14 to 34.
const quiet = (finished: boolean): SiteConfig => ({
  kind: 'site',
  size: [150, 48],
  streets: [{ id: 'st', along: 'x', at: 2, cast: 'none', segments: [sw('sw-l'), fs('fs-l'), shared, fs('fs-r'), sw('sw-r')] }],
  things: [...marks(29, 19), ...(finished ? [{ id: 'hump', type: 'speed-hump' as const, at: [80, 24] as [number, number], size: 20, facing: 'right' as const, label: 'Speed hump' }] : [])],
  figures: finished
    ? [{ who: 'cyclist', at: [55, 29], turn: 270 }, { who: 'cyclist', at: [105, 19], turn: 90 }, { who: 'walker', at: [65, 5], turn: 270 }]
    : [{ who: 'cyclist', at: [55, 29], turn: 270 }, { who: 'sedan', at: [42, 29], turn: 270 }, { who: 'suv', at: [105, 19], turn: 90 }],
  spans: [{ id: 'g', from: [25, 36], to: [125, 36], label: 'Apart', rank: 1 }],
})

// The busier street: 58 ft between property lines.
const busy = (lanes: boolean): SiteConfig => ({
  kind: 'site',
  size: [150, 62],
  streets: [{
    id: 'st', along: 'x', at: 2,
    cast: 'none',
    segments: lanes
      ? [sw('sw-l'), bike('b1', 'inbound'), fs('fs-l'), car('l1', 10, 'inbound'), car('l2', 10, 'outbound'), fs('fs-r'), bike('b2', 'outbound'), sw('sw-r')]
      : [sw('sw-l'), fs('fs-l'), car('l1', 17, 'inbound'), car('l2', 17, 'outbound'), fs('fs-r'), sw('sw-r')],
  }],
  things: lanes ? [] : marks(43, 19),
  figures: lanes
    ? [{ who: 'cyclist', at: [55, 50.5], turn: 270 }, { who: 'cyclist', at: [105, 11.5], turn: 90 }, { who: 'sedan', at: [50, 36], turn: 270 }, { who: 'suv', at: [95, 26], turn: 90 }]
    : [{ who: 'cyclist', at: [55, 43], turn: 270 }, { who: 'sedan', at: [42, 43], turn: 270 }, { who: 'suv', at: [95, 19], turn: 90 }],
})

// Up close: the near half of each street.
const closeQuiet = (finished: boolean): SiteConfig => ({
  kind: 'site',
  size: [32, 32],
  streets: [{ id: 'st', along: 'x', at: 0, cast: 'none', segments: [fs('fs-l'), shared, fs('fs-r')] }],
  things: [{ id: 's1', type: 'sharrow', at: [15, 21], facing: 'right', label: 'Sharrow', rank: 1 }],
  figures: finished ? [] : [{ who: 'sedan', at: [8, 11], turn: 90 }],
  spans: [{ id: 'curb', from: [23, 26], to: [23, 21], label: 'From the curb', rank: 1 }],
})
const closeBusy = (lanes: boolean): SiteConfig => ({
  kind: 'site',
  size: [32, 30],
  streets: [{
    id: 'st', along: 'x', at: 0, cast: 'none',
    segments: lanes
      ? [car('l2', 10, 'outbound'), fs('fs-r'), bike('b2', 'outbound'), sw('sw-r')]
      : [car('l2', 17, 'outbound'), fs('fs-r'), sw('sw-r')],
  }],
  things: lanes ? [] : [{ id: 's1', type: 'sharrow', at: [15, 12], facing: 'right', label: 'Sharrow', rank: 1 }],
  figures: lanes ? [{ who: 'cyclist', at: [25, 19.5], turn: 270 }] : [{ who: 'cyclist', at: [27, 12], turn: 270 }],
  spans: lanes
    ? [{ id: 'lane', from: [19, 16], to: [19, 23], label: 'Bike lane', rank: 1 }]
    : [{ id: 'curb', from: [23, 17], to: [23, 12], label: 'From the curb', rank: 1 }],
})

const data: ViewerData = {
  id: 'ELM-SHR-39',
  views: [
    { id: 'street', label: 'On the street', kind: 'site-plan' },
    { id: 'close', label: 'Up close', kind: 'site-close' },
  ],
  facets: [{
    id: 'street',
    label: 'Street',
    default: 'busy',
    options: [
      { id: 'busy', label: 'Busier street', note: 'A sharrow is not a bike lane. A busier street needs a protected one.' },
      { id: 'quiet', label: 'Bicycle Boulevard' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      when: { street: 'busy' },
      label: 'Typical, sharrows',
      shortLabel: 'Typical',
      description: 'Avoid this. A typical, not sourced, busier street with sharrows painted in wide 17 ft lanes where a bike lane would go. A sharrow is a bike symbol with two arrows in a car lane. It is only paint. It adds no space and no protection, so people biking ride in the same lane as cars. No safety benefit is established. It never counts as a bike lane in a town\'s totals. A street like this needs a protected bike lane instead.',
      cite: [1],
      config: busy(false),
      close: closeBusy(false),
    },
    {
      id: 'commonway',
      when: { street: 'busy' },
      description: 'The better answer for a busier street: no sharrows, and a 7 ft protected bike lane on each side, raised beside the sidewalk, with a 6 ft planted strip between it and the cars. Car lanes are 10 ft, so the street keeps the same 58 ft between property lines. The widths are typical except the 7 ft bike lane. Sidewalks stay 6 ft. People biking have their own space instead of a symbol in a car lane. Cars no longer pass riders inside the same lane.',
      cite: [1],
      config: busy(true),
      close: closeBusy(true),
    },
    {
      id: 'baseline',
      when: { street: 'quiet' },
      label: 'Typical, paint only',
      shortLabel: 'Typical',
      description: 'A typical, not sourced, quiet street with sharrows and nothing else. The symbols are painted near the center of each lane on the 20 ft roadway, but nothing slows drivers down. Paint alone does not turn a street into a bicycle boulevard, and no safety benefit is established for the marking itself. The one place this publication uses sharrows is a finished boulevard that meets its own speed and traffic limits, with slowing features in place and cars still sharing the road at low speed.',
      cite: [1, 5],
      config: quiet(false),
      close: closeQuiet(false),
    },
    {
      id: 'commonway',
      when: { street: 'quiet' },
      description: 'The one exception: a finished Bicycle Boulevard that meets its speed and traffic limits. The 20 ft shared roadway has no center line, and speed humps or other slowing features come every 200 to 250 ft. A sharrow near the center of each lane marks the route, every 100 to 250 ft, drawn 100 ft apart here. In a 10 ft half, that center is 5 ft from the curb. Beside parked cars, it is at least 12 ft from the curb. The sharrow still is not a bike lane.',
      cite: [5, 6],
      config: quiet(true),
      close: closeQuiet(true),
    },
  ],
}

export default data
