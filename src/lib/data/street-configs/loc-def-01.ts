import type { ViewerData } from '$lib/viewer/types'

// Default (Standard Local Street), LOC-DEF-01.
// Widths follow docs/decisions.md (2026-12-29): 20 ft roadway, 6 ft clear
// sidewalks, 6 ft planted strips (the size for large trees). Citation [2] is
// this page's own References. Only the Commonway System configuration is drawn.
// Tree spacing is illustrative.

const data: ViewerData = {
  id: 'LOC-DEF-01',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'commonway',
      description: 'A 6 ft clear sidewalk and a 6 ft planted strip on each side, and one shared 20 ft roadway for both directions, with no center line. Slowing features every 200 to 250 ft, not drawn here, hold it to 20 mph.',
      cite: [2],
      config: {
        kind: 'street',
        frontage: { left: 'lawn', right: 'lawn' },
        segments: [
          { id: 'sw-l', type: 'sidewalk', width: 6 },
          { id: 'fs-l', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30 }] },
          { id: 'ln', type: 'travel-lane', width: 20, direction: 'both', label: 'Shared travel lane' },
          { id: 'fs-r', type: 'furnishing', width: 6, items: [{ type: 'tree', spacing: 30, start: 15 }] },
          { id: 'sw-r', type: 'sidewalk', width: 6 },
        ],
      },
    },
  ],
}

export default data
