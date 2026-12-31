import type { Segment, ViewerData } from '$lib/viewer/types'
import { lane, sharedStreet, street, views } from './_retrofit-40'

// Conventional Bike Lane, ELM-CBL-34.
//
// Decided (docs/decisions.md): a painted lane is never enough on a new or
// rebuilt street; on an existing street it is only a temporary step toward
// protected lanes, up to 25 mph and 3,000 vehicles a day.
// Sourced, by the page's References: NACTO's preferred 6 to 7 ft lane [4],
// doors beside parking [5]. The finished street is the 40 ft one the
// protected lane retrofits use (_retrofit-40.ts).
// Only typical: the 40 ft street itself, 12 ft lanes and 8 ft parking on the
// street without a bike lane, parking kept on one side in the painted step,
// 10 ft lanes there, the 5 ft sidewalks and the lawns.
//
// The reader lands on the painted step, the page's subject, marked
// discouraged; the second choice shows the protected lanes it leads to.

const parking = (s: 'l' | 'r'): Segment => ({ id: `pk-${s}`, type: 'parking', width: 8, marking: 'stalls' })
const bike = (s: 'l' | 'r'): Segment => ({ id: `bk-${s}`, type: 'bike-lane', width: 6, direction: s === 'l' ? 'inbound' : 'outbound', elementId: 'ELM-CBL-34' })

const without = street('lawn', [parking('l'), lane('ln-l', 12, 'inbound'), lane('ln-r', 12, 'outbound'), parking('r')])
const painted = street('lawn', [parking('l'), bike('l'), lane('ln-l', 10, 'inbound'), lane('ln-r', 10, 'outbound'), bike('r')])

const link = { href: '/patterns/elements/protected-bike-lane-cycle-track/', label: 'Protected Bike Lane / Cycle Track' }

const data: ViewerData = {
  id: 'ELM-CBL-34',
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
      label: 'Typical street without one',
      shortLabel: 'Typical',
      description: 'A typical street with no bike lane, 40 ft between the sidewalks. Two 12 ft travel lanes run in the middle, with an 8 ft parking lane on each side and a 5 ft sidewalk beyond it. People biking share a travel lane with cars or ride close to parked cars, where an opening door can hit them. Nothing marks where they should be, so drivers and riders have to guess. These widths are typical, not a rule.',
      config: without,
    },
    {
      id: 'commonway',
      when: { stage: 'step' },
      description: 'A temporary step on an existing street, only up to 25 mph and 3,000 vehicles a day. It is never enough on a new or rebuilt street. The curbs stay 40 ft apart. Each direction gets a 6 ft painted bike lane with a bike symbol, inside NACTO\'s preferred 6 to 7 ft. Travel lanes narrow to 10 ft. Parking stays on one side only, drawn as typical, and its doors can open into the bike lane. Only paint keeps cars out. The next step is protected bike lanes.',
      config: painted,
      cite: [4, 5],
      link,
    },
    {
      id: 'commonway',
      when: { stage: 'finished' },
      description: 'Where the painted step leads, and what a new or rebuilt street gets instead: a protected bike lane on each side, 7 ft wide, behind a continuous concrete curb drawn 3 ft wide. Travel lanes are 10 ft. The curbs beside the sidewalks do not move from the 40 ft street, but the last parking lane goes to make room. Unlike paint, a curb is something drivers feel, though it is not built to stop a car. Faster streets and truck routes need a crash-tested barrier.',
      config: sharedStreet('lawn', 'finished'),
      link,
    },
  ],
}

export default data
