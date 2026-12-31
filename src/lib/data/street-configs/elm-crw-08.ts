import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { CrosswalkMarking, SiteConfig } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Crosswalk, ELM-CRW-08. Citation numbers are this page's own References.
//
// Sourced or decided:
//   high-visibility bars, at least 10 ft wide; bars 12 to 24 in wide with
//   gaps of 12 to 60 in, no more than 2.5 times the bar [1]; out of the tire
//   tracks where possible; each curb ramp inside the lines [1]; a light at
//   least 10 ft before the crosswalk on each side drivers come from
//   (docs/decisions.md, 2026-12-29); no parking near either end.
// Raised by default (docs/decisions.md, 2026-12-31): level with the sidewalk,
//   car ramps at least 6 ft at 4 to 8.3%, 36 in warning strips at the sidewalk
//   ends (Commonway's suggestion), only at 30 mph or less, two or three lanes
//   and under 9,000 vehicles a day.
// Drawn: 24 in bars on each lane's middle and lane lines, so gaps are 24 to
//   36 in; lights 14 ft ahead.
// TYPICAL, not sourced: two 10 ft lanes (col-def-01), 6 ft sidewalk and
//   planting strip, 5 ft ramps, the 6 in height, and the whole typical version (two thin lines
//   6 ft wide, the federal minimum width, and no light of its own).

const BARS: CrosswalkMarking = { style: 'bars', bar: 2, clear: true }
const LINES: CrosswalkMarking = { style: 'lines', bar: 0.5 }

const street = (bars: boolean, raised = false): SiteConfig => {
  const wide = bars ? 10 : 6
  return {
    kind: 'site',
    size: [90, 60],
    streets: [{
      id: 'st', along: 'x', at: 8, cast: 'none', tireTracks: true,
      segments: [
        { id: 'sw-l', type: 'sidewalk', width: 6, label: 'Sidewalk' },
        { id: 'fs-l', type: 'furnishing', width: 6 },
        { id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' },
        { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' },
        { id: 'fs-r', type: 'furnishing', width: 6 },
        { id: 'sw-r', type: 'sidewalk', width: 6 },
      ],
      features: [raised
        ? { id: 'xw', type: 'raised-crosswalk', at: 45, length: wide, marking: BARS, label: 'Raised crosswalk', warningDepth: 3 }
        : { id: 'xw', type: 'crosswalk', at: 45, length: wide, marking: bars ? BARS : LINES, label: 'Crosswalk' }],
    }],
    ramps: raised ? [] : [
      { id: 'a', shape: 'straight', at: [45, 20], up: 'up', width: 5, sides: 'curb', landing: 5, label: 'Curb ramp' },
      { id: 'b', shape: 'straight', at: [45, 40], up: 'down', width: 5, sides: 'curb', landing: 5 },
    ],
    figures: [{ who: 'wheelchair', at: [44, 26] }, { who: 'adult-child', at: [43.5, 31], turn: 180 }],
    // Drivers in the far-side lane (top) come from the high end of x, the others from the low end.
    things: bars
      ? [
          { id: 'lt', type: 'street-light', at: [64, 18], facing: 'down', label: 'Light before the crosswalk', rank: 1 },
          { id: 'lb', type: 'street-light', at: [26, 42], facing: 'up', label: 'Light before the crosswalk' },
        ]
      : [],
    spans: [
      { id: 'w', from: [45 - wide / 2, 36], to: [45 + wide / 2, 36], label: 'Width', rank: 1 },
      ...(bars ? [{ id: 'ahead', from: [50, 17] as [number, number], to: [64, 17] as [number, number], label: 'Light set back', rank: 2 as const }] : []),
    ],
  }
}

const close = (bars: boolean, raised = false): SiteConfig => ({
  kind: 'site',
  size: [32, 22],
  streets: [{
    id: 'st', along: 'x', at: 0, cast: 'none', tireTracks: 'Where tires run',
    segments: [{ id: 'l1', type: 'travel-lane', width: 10, direction: 'inbound' }, { id: 'l2', type: 'travel-lane', width: 10, direction: 'outbound' }],
    features: [{ id: 'xw', type: raised ? 'raised-crosswalk' : 'crosswalk', at: 16, length: bars ? 10 : 6, marking: bars ? BARS : LINES, label: raised ? 'Raised crosswalk' : 'Crosswalk' }],
  }],
  spans: bars
    ? [
        { id: 'bar', from: [12, 4], to: [12, 6], label: 'Bar', inches: true, rank: 1 },
        { id: 'gap', from: [12, 6], to: [12, 9], label: 'Gap', inches: true, rank: 1 },
        { id: 'w', from: [11, 21], to: [21, 21], label: 'Width', rank: 1 },
      ]
    : [{ id: 'w', from: [13, 21], to: [19, 21], label: 'Width', rank: 1 }],
})

// ---- Side view: cut along the street, the crosswalk seen from its end.

const side = (bars: boolean, raised = false): CutawayConfig => {
  const wide = bars ? 10 : 6
  const start = 34
  return {
    kind: 'cutaway',
    ground: [
      { id: 'a', type: 'road', width: raised ? start - 6 : start, z: 0 },
      { id: 'hp', type: 'road', width: raised ? wide + 12 : wide, z: 0, hump: raised ? { shape: 'table', height: 0.5, ramp: 6 } : undefined, label: raised ? 'Raised crosswalk' : 'Crosswalk' },
      { id: 'b', type: 'road', width: raised ? 50 - start - wide : 56 - start - wide, z: 0 },
    ],
    things: [
      { id: 'car', type: 'car', side: true, x: 9.5, on: 'a' },
      ...(bars ? [{ id: 'light', type: 'street-light' as const, x: start - 14, on: 'a', label: 'Light before the crosswalk' }] : []),
    ],
    people: [{ who: 'walker', x: start + wide / 2, on: 'hp' }],
    heights: raised ? [{ id: 'h', from: 0, to: 0.5, x: 52, label: 'Height', rank: 1 }] : [],
    slopes: raised ? [{ id: 's', on: 'hp', label: 'Ramp', rank: 1 }] : [],
    spans: [{ id: 'w', from: start, to: start + wide, z: 7.5, label: 'Width', rank: 1 }],
  }
}

const data: ViewerData = {
  id: 'ELM-CRW-08',
  views: [
    { id: 'street', label: 'On the street', kind: 'site-plan' },
    { id: 'close', label: 'Up close', kind: 'site-close' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'level',
    label: 'Crosswalk',
    default: 'raised',
    options: [
      { id: 'raised', label: 'Raised', advice: 'preferred', note: 'Raised fits streets of 30 mph or less, with two or three lanes and under 9,000 vehicles a day. Elsewhere, build a flat crosswalk with the treatment that street needs.' },
      { id: 'flat', label: 'At street level' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, two lines',
      shortLabel: 'Typical',
      description: 'A typical older crosswalk on a two-lane street: two thin white lines, 6 ft apart, straight across both 10 ft lanes. 6 ft is the federal minimum width. Curb ramps sit between the lines at each end. This version has no light of its own. The side view cuts along the street. Wide bars are easier than two lines for people with low vision to find and recognize. Between intersections, the federal manual says to use bars. The close view shows the two lines and the worn paths where tires run. New markings here would be wide bars.', cite: [1],
      config: street(false),
      close: close(false),
      cutaway: side(false),
    },
    {
      id: 'commonway',
      when: { level: 'raised' },
      description: 'The Commonway System\'s default: a raised crosswalk, level with the sidewalk, on a two-lane street at 30 mph or less with under 9,000 vehicles a day. It is 10 ft wide with white bars, 24 in each. Cars climb a ramp on each side, marked with white triangles, 6 ft long at 8.3%, up 6 in. No curb ramps are needed. A 36 in warning strip marks each sidewalk end. A light stands 14 ft before the crosswalk on each side drivers come from. Raising it doesn\'t by itself make drivers yield.', cite: [1],
      config: street(true, true),
      close: close(true, true),
      cutaway: side(true, true),
    },
    {
      id: 'commonway',
      when: { level: 'flat' },
      description: 'A flat crosswalk, for streets where a raised one does not fit. It is 10 ft wide on a two-lane street, made of white bars that run the same way as traffic. Each bar is 24 in wide, with gaps of 24 to 36 in. The bars sit at the curbs, lane middles and lane lines, mostly clear of where tires run, so they last longer. A curb ramp at each end sits inside the crosswalk. On each side drivers come from, a light stands 14 ft before the crosswalk. No cars park nearby. Paint alone does not stop a car.', cite: [1],
      config: street(true),
      close: close(true),
      cutaway: side(true),
    },
  ],
}

export default data
