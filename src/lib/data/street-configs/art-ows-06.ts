import type { ConfigEntry, StreetConfig, ViewerData } from '$lib/viewer/types'
import { arterialSide } from './art-def-01'

// One-Way Street, ART-OWS-06. Only the Commonway System configuration is drawn:
// the other columns of the page's table give lane widths, not whole streets.
// Citation numbers are this page's own References.
// Sourced (docs/decisions.md, 2026-12-29, and the page): 10 ft lanes, 11 ft for
// a bus lane [7]; two general lanes at most; a 7 ft protected bike lane on each
// side, one of them against the cars [8]; 25 mph in Urban and Core places.
// The 8 ft sidewalk is Default Arterial's Urban width.
// Not sourced, drawn as typical: the 6 ft planted strip, tree and light spacing,
// and where the crossing sits.
// The sides come from Default Arterial, so the two pages can't drift apart.

type Lanes = 'one' | 'bus' | 'two'

const TEXT: Record<Lanes, string> = {
  one: 'One 10 ft lane carries all the cars.',
  bus: 'One 10 ft lane carries the cars, and an 11 ft lane beside it is for buses.',
  two: 'Two 10 ft lanes carry the cars, the most a One-Way Street gets.',
}

function entry(lanes: Lanes): ConfigEntry {
  const single = lanes === 'one'
  const config: StreetConfig = {
    kind: 'street',
    frontage: { left: 'buildings', right: 'buildings' },
    segments: [
      ...arterialSide('l', { bikes: 'inbound', bikeLabel: 'Raised bike lane, against the cars' }),
      { id: 'ln-1', type: 'travel-lane', width: 10, direction: 'outbound' },
      ...(lanes === 'two' ? [{ id: 'ln-2', type: 'travel-lane' as const, width: 10, direction: 'outbound' as const }] : []),
      ...(lanes === 'bus' ? [{ id: 'tl', type: 'transit-lane' as const, width: 11, direction: 'outbound' as const, label: 'Bus lane' }] : []),
      ...arterialSide('r', { bikes: 'outbound' }),
    ],
    features: [
      { id: 'xw', type: 'crosswalk', at: 200, length: 10, detectableWarnings: true },
      ...(single ? [] : [{ id: 'sg', type: 'signal' as const, at: 200 }]),
    ],
    sections: [
      { id: 'midblock', label: 'Midblock', at: 80 },
      { id: 'crossing', label: 'At the crosswalk', at: 200 },
    ],
  }
  const total = config.segments.reduce((t, s) => t + s.width, 0)
  return {
    id: 'commonway',
    description: `A one-way Arterial in an Urban place, at 25 mph. ${TEXT[lanes]} All motor traffic goes the same way. On each side is a 6 ft planted strip with trees, a one-way bike lane 7 ft wide raised partway to sidewalk height, and an 8 ft sidewalk. The bike lane on the left runs against the cars, so people can ride both ways on this street. Clear markings and signs at every corner and driveway, not drawn, warn drivers of that. ${single
      ? 'The crosswalk is marked at street level and crosses a single lane.'
      : 'The crosswalk has a traffic signal, drawn as a post on each side: with two lanes going the same way, one driver can stop while the next does not.'} There is no parking. Right of way: ${total} ft.`,
    cite: [1, 7, 8],
    config,
    when: { lanes },
  }
}

const data: ViewerData = {
  id: 'ART-OWS-06',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'lanes',
      label: 'Lanes',
      default: 'bus',
      options: [
        { id: 'one', label: 'One general lane', advice: 'preferred' },
        { id: 'bus', label: 'One general, one bus', advice: 'preferred' },
        { id: 'two', label: 'Two general, the most' },
      ],
      why: { href: '#keeping-speeds-down', label: 'More on speed and lanes' },
    },
  ],
  configs: [entry('one'), entry('bus'), entry('two')],
}

export default data
