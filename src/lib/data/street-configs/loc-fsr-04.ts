import type { StreetConfig, ViewerData } from '$lib/viewer/types'
import { arterialSide } from './art-def-01'

// Frontage / Service Road, LOC-FSR-04. Only the Commonway System configuration
// is drawn: the page's other columns give no widths for a calm frontage road.
// Citation numbers are this page's own References.
// Sourced: 14 ft kept clear for fire trucks, which may include a median they can
// drive onto [3]; one-way for cars, in the direction of the traffic beside it.
// So the 10 ft lane plus a 4 ft drivable edge makes the 14 ft, as on Boulevard.
// The 6 ft sidewalk and strip are Default Local's. Not sourced, drawn as typical:
// the 7 ft parking lane, the 6 ft planted separation, the driveway's place and
// tree spacing.
// The main road and its far side are Default Arterial's Urban street, imported so
// the two can't drift apart.

const config: StreetConfig = {
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments: [
    { id: 'sw-f', type: 'sidewalk', width: 6 },
    { id: 'fs-f', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }, { type: 'street-light', spacing: 60, start: 15 }] },
    { id: 'pk-f', type: 'parking', width: 7 },
    { id: 'ln-f', type: 'travel-lane', width: 10, direction: 'inbound', marking: 'sharrow', label: 'Frontage road lane', shortLabel: 'Frontage' },
    { id: 'dr-f', type: 'buffer', width: 4, level: 'sidewalk', surface: 'pavers', label: 'Drivable edge', shortLabel: 'Edge' },
    { id: 'sp-f', type: 'median', width: 6, label: 'Planted separation', shortLabel: 'Planting', items: [{ type: 'tree', spacing: 30, start: 15 }] },
    { id: 'ln-l', type: 'travel-lane', width: 10, direction: 'inbound', label: 'Main road lane', shortLabel: 'Main road' },
    { id: 'md', type: 'median', width: 10, label: 'Raised median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 30, start: 15 }] },
    { id: 'ln-r', type: 'travel-lane', width: 10, direction: 'outbound', label: 'Main road lane', shortLabel: 'Main road' },
    ...arterialSide('r'),
  ],
  features: [
    { id: 'dw', type: 'driveway', at: 140, length: 12, side: 'left', noParking: 5, clearView: 10 },
  ],
  sections: [
    { id: 'midblock', label: 'Midblock', at: 80 },
    { id: 'driveway', label: 'At a driveway', at: 140 },
  ],
}

const data: ViewerData = {
  id: 'LOC-FSR-04',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'commonway',
      description: 'A frontage road on the left, beside a main road on the right. The frontage road is a calm 20 mph street with one 10 ft lane. Cars go one way, the same way as the main road traffic beside it. Bikes share the lane and may ride both ways; the markings and signs for riding against the cars are not drawn. Along the buildings are a 6 ft sidewalk, a 6 ft planted strip with trees and a 7 ft parking lane. Driveways open here, never onto the main road, and the sidewalk stays flat across them. A 4 ft edge that fire trucks can drive onto keeps 14 ft clear beside parked cars, and a 6 ft planted strip with trees separates the two roads. The main road is a Default Arterial at 35 mph: one 10 ft lane each way, a 10 ft raised median, and on its far side a planted strip, a raised bike lane and a sidewalk. The parking and planting widths are typical, not sourced. The corner where the frontage road meets a side street is not drawn. Right of way for both: 90 ft.',
      cite: [3],
      config,
    },
  ],
}

export default data
