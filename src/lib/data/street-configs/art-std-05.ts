import type { ViewerData } from '$lib/viewer/types'
import { multiwayBoulevard } from './art-blv-02'

// Stroad (Commercial Arterial), ART-STD-05: an Avoid pattern, so its ladder
// has two rungs: the Stroad as typically built, and the Commonway System
// answer, which is to replace it. The top rung reuses Boulevard's own
// configuration (imported, not copied) and links to that page.
// Citation numbers are this page's References: [1] Strong Towns on what a
// Stroad is, [3] access density and crash rates.
// The widths drawn for the Stroad itself (12 ft lanes, 12 ft center turn
// lane, 5 ft sidewalks) and the driveway every 150 ft on each side are typical,
// not sourced; the page's own test is more than 20 driveways and side streets
// a mile. No curb parking: the page says it is only sometimes part of one.

const driveways = [30, 180].flatMap((at, k) => [
  { id: `dw-l-${k}`, type: 'driveway' as const, at, across: ['sw-l'] },
  { id: `dw-r-${k}`, type: 'driveway' as const, at: at + 75, across: ['sw-r'] },
])

const data: ViewerData = {
  id: 'ART-STD-05',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Stroad as built',
      shortLabel: 'As built',
      description: 'Through traffic and local access share one road: two wide lanes each way, a center turn lane, and a string of driveways into the parking lots of the businesses beside it. Every driveway is a place to crash. Crash rates are about three times as high on the roads most crowded with driveways and side streets.',
      cite: [1, 3],
      config: {
        kind: 'street',
        frontage: { left: 'parking-lot', right: 'parking-lot' },
        segments: [
          { id: 'sw-l', type: 'sidewalk', width: 5 },
          { id: 'ln-1', type: 'travel-lane', width: 12, direction: 'inbound' },
          { id: 'ln-2', type: 'travel-lane', width: 12, direction: 'inbound' },
          { id: 'tl', type: 'turn-lane', width: 12, direction: 'both' },
          { id: 'ln-3', type: 'travel-lane', width: 12, direction: 'outbound' },
          { id: 'ln-4', type: 'travel-lane', width: 12, direction: 'outbound' },
          { id: 'sw-r', type: 'sidewalk', width: 5 },
        ],
        features: driveways,
      },
    },
    {
      id: 'commonway',
      label: 'Commonway System: change it, here to a Boulevard',
      shortLabel: 'Boulevard instead',
      description: 'One of three ways out. Where there is real through traffic, shops worth facing and room for side lanes, a Stroad becomes a Boulevard: through traffic in the center, and parking and access on calm side lanes behind planted medians. Otherwise it becomes a Default Arterial, reached from side streets or behind, or steps down to a Default Collector where through traffic is low or can move.',
      link: { href: '/patterns/arterials/boulevard/', label: 'See Boulevard (ART-BLV-02)' },
      config: multiwayBoulevard,
    },
  ],
}

export default data
