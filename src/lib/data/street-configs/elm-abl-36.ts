import type { Segment, ViewerData } from '$lib/viewer/types'
import { lane, street, views } from './_retrofit-40'

// Advisory Bike Lane, ELM-ABL-36.
//
// Decided (docs/decisions.md): badge stays Situational / Discouraged;
// experimental in the US, needs federal approval.
// Sourced, by the page's References: under 3,000 vehicles a day [1]; NACTO's
// 25 mph, 5 to 6.5 ft dashed lanes and 10 to 15 ft center lane, 18 ft at most
// [4]; FHWA's experiment page, at least 16 ft between the dashed lanes [2].
// 6 + 16 + 6 sits inside the page's ranges.
// Only typical: the 28 ft street, the version with a center line, the 5 ft
// sidewalks and the lawns.

const dashed = (s: 'l' | 'r'): Segment => ({ id: `bk-${s}`, type: 'bike-lane', width: 6, direction: s === 'l' ? 'inbound' : 'outbound', line: 'dashed', label: 'Dashed bike lane', shortLabel: 'Bike lane', elementId: 'ELM-ABL-36' })

const without = street('lawn', [lane('ln-l', 14, 'inbound'), lane('ln-r', 14, 'outbound')])
const advisory = street('lawn', [
  dashed('l'),
  { id: 'ln-m', type: 'travel-lane', width: 16, direction: 'both', marking: 'none', label: 'Shared middle lane', shortLabel: 'Middle' },
  dashed('r'),
])

const data: ViewerData = {
  id: 'ELM-ABL-36',
  views,
  configs: [
    {
      id: 'baseline',
      label: 'Typical street without them',
      shortLabel: 'Typical',
      description: 'A typical narrow street without advisory lanes, 28 ft between the sidewalks. A center line splits it into two 14 ft travel lanes, one each way, with a 5 ft sidewalk on each side. People biking share a lane with cars. There is no room here for a center line, two 10 ft travel lanes and two 6 ft bike lanes. To pass a rider, drivers squeeze by or cross the center line. These widths are typical, not a rule.',
      config: without,
    },
    {
      id: 'commonway',
      label: 'Advisory lanes, experimental',
      shortLabel: 'Advisory lanes',
      description: 'Advisory bike lanes are experimental in the United States and need federal approval. Picture a quiet street, 28 ft between the sidewalks, with no center line. A 6 ft bike lane with a dashed white line runs along each side. Cars going both ways share the 16 ft middle lane. When two cars meet, drivers may move into a dashed lane only when no one is biking or walking there. FHWA suggests this under 3,000 vehicles a day. NACTO also wants 95 of 100 drivers at 25 mph or less. Guides disagree on the middle width.',
      config: advisory,
      cite: [1, 4],
    },
  ],
}

export default data
