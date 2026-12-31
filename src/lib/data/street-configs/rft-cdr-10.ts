import type { StreetConfig, ViewerData } from '$lib/viewer/types'
import { bare } from './col-ftm-02'

// Depaving / pavement-to-gravel conversion, RFT-CDR-10.
// The road is Rural Collector's own, in its version with no paved shoulders
// (col-ftm-02.ts): 10 ft lanes, grass and ditches, 66 ft in all. Every width is
// typical. Only the lanes' surface changes; no line can be painted on gravel.
// What the description says gravel does is this page's text and reference [1],
// Minnesota's GreenStep Cities, which gives no width, speed or traffic figure.

const gravel: StreetConfig = { ...bare, segments: bare.segments.map(s => s.type === 'travel-lane' ? { ...s, surface: 'gravel', label: 'Gravel travel lane', shortLabel: 'Gravel lane' } : s) }
const total = bare.segments.reduce((t, s) => t + s.width, 0)

const data: ViewerData = {
  id: 'RFT-CDR-10',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  configs: [
    {
      id: 'before',
      description: `A typical paved country road with very little traffic, not a real one. From left to right: a 1 ft edge with utility poles, a 9 ft ditch, 13 ft of grass, two 10 ft paved lanes with a yellow center line, 13 ft of grass, a 9 ft ditch and a fenced 1 ft edge. There are no shoulders, so anyone walking or biking shares the lanes with cars. A gravel driveway leads to a field. The whole strip is ${total} ft wide.`,
      config: bare,
    },
    {
      id: 'after',
      description: `The same road with gravel in place of the pavement. The two lanes are still 10 ft each, but nothing can be painted on gravel, so the center line is gone. The grass, ditches and field driveway stay as they were. On a road with very little traffic, gravel can cost less to maintain than pavement, and it discourages high speeds. Minnesota's GreenStep Cities program lists the change as a good practice for the right road. Keep the pavement where buses run, many people bike or through traffic is heavy. The whole strip is still ${total} ft wide.`,
      cite: [1],
      config: gravel,
    },
  ],
}

export default data
