import type { Segment, ViewerData } from '$lib/viewer/types'
import { lane, sharedStreet, street, views } from './_retrofit-40'

// Buffered Bike Lane, ELM-BBL-35.
//
// Decided (docs/decisions.md): a painted lane, buffered or not, is never
// enough on a new or rebuilt street; on an existing street it is only a
// temporary step toward protected lanes, up to 25 mph and 3,000 vehicles a
// day. 7 ft is the protected lane it leads to.
// Sourced, by the page's References: Washington State's 2 ft minimum buffer
// and 5 ft minimum lane [4]; chevrons or diagonal lines in a buffer 2 to 3 ft
// wide [5]. The 40 ft street is the one the protected lane retrofits use
// (_retrofit-40.ts).
// Only typical: the 3 ft buffer width, the 6 ft lane and 14 ft travel lanes
// on the typical version, the 5 ft sidewalks and the lawns.
//
// The reader lands on the painted step, the page's subject, marked
// discouraged; the second choice shows the protected lanes it leads to.

const bike = (s: 'l' | 'r', width: number): Segment => ({ id: `bk-${s}`, type: 'bike-lane', width, direction: s === 'l' ? 'inbound' : 'outbound' })
const buffer = (s: 'l' | 'r'): Segment => ({ id: `bf-${s}`, type: 'buffer', width: 3, label: 'Painted buffer', shortLabel: 'Buffer', elementId: 'ELM-BBL-35' })

const conventional = street('lawn', [bike('l', 6), lane('ln-l', 14, 'inbound'), lane('ln-r', 14, 'outbound'), bike('r', 6)])
const buffered = street('lawn', [bike('l', 7), buffer('l'), lane('ln-l', 10, 'inbound'), lane('ln-r', 10, 'outbound'), buffer('r'), bike('r', 7)])

const link = { href: '/patterns/elements/protected-bike-lane-cycle-track/', label: 'Protected Bike Lane / Cycle Track' }

const data: ViewerData = {
  id: 'ELM-BBL-35',
  views,
  facets: [{
    id: 'stage',
    label: 'Commonway System',
    default: 'step',
    options: [
      { id: 'step', label: 'Temporary step', advice: 'discouraged', note: 'Paint only, on an existing street up to 25 mph and 3,000 vehicles a day. A new or rebuilt street needs protected lanes.' },
      { id: 'finished', label: 'Then: protected lanes', advice: 'preferred' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical conventional lane',
      shortLabel: 'Typical',
      description: 'A typical conventional bike lane, for comparison, on a street 40 ft between the sidewalks. Each direction has a 6 ft painted bike lane next to the curb and a wide 14 ft travel lane. Only one white line separates people biking from passing cars and trucks. Those wide travel lanes hold space that a buffer or protected lanes could use. There is no parking, and the sidewalks are 5 ft. These widths are typical, not a rule.',
      config: conventional,
    },
    {
      id: 'commonway',
      when: { stage: 'step' },
      description: 'A temporary step on an existing street, only up to 25 mph and 3,000 vehicles a day. It is never enough on a new or rebuilt street. The curbs stay 40 ft apart. Each direction gets a 7 ft bike lane and a 3 ft painted buffer, filled with diagonal lines, between it and a 10 ft travel lane. Washington State asks for a buffer of 2 ft or more. The buffer gives riders more room from passing traffic, but it is still paint. Drivers can cross it. The next step is protected bike lanes.',
      config: buffered,
      cite: [4, 5],
      link,
    },
    {
      id: 'commonway',
      when: { stage: 'finished' },
      description: 'Where the buffered step leads, and what a new or rebuilt street gets instead: a protected bike lane on each side, 7 ft wide. A continuous concrete curb takes the place of the 3 ft painted buffer. Travel lanes stay 10 ft, and the curbs beside the sidewalks do not move from the 40 ft street. The painted buffer asked drivers to stay out. The curb makes it much harder for them to drift in, though it is not built to stop a car. Faster streets and truck routes need a crash-tested barrier.',
      config: sharedStreet('lawn', 'finished'),
      link,
    },
  ],
}

export default data
