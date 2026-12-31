import type { Segment, ViewerData } from '$lib/viewer/types'
import { afterEntries, lane, stageFacet, street, views } from './_retrofit-40'

// Protected bike lane retrofit via lane-width reallocation, RFT-CDR-07.
// After: the shared 40 ft street (_retrofit-40.ts says what is decided).
// Reference [1] (AASHTO) allows lanes down to 10 ft; [2] is FHWA on separated
// bike lanes. Before is only typical: two 12 ft lanes and two 8 ft paved
// shoulders (12 + 12 + 8 + 8 = 40) between 5 ft sidewalks.

const shoulder = (s: 'l' | 'r'): Segment => ({ id: `sh-${s}`, type: 'shoulder', width: 8 })

const data: ViewerData = {
  id: 'RFT-CDR-07',
  views,
  facets: [stageFacet],
  configs: [
    {
      id: 'before',
      description: 'A typical street, not a real one: a 5 ft sidewalk, an 8 ft paved shoulder, two 12 ft lanes, an 8 ft shoulder and a 5 ft sidewalk. The lanes and shoulders are wider than needed, and people biking have only the shoulder, with nothing but paint beside them. It is 40 ft curb to curb.',
      config: street('lawn', [shoulder('l'), lane('ln-l', 12, 'inbound'), lane('ln-r', 12, 'outbound'), shoulder('r')]),
    },
    ...afterEntries('lawn', {
      first: 'Both lanes stay, narrowed from 12 to 10 ft. The space from them and the shoulders becomes a 7 ft bike lane on each side, each behind a 3 ft painted buffer with bendable posts.',
      finished: 'Both lanes stay, narrowed from 12 to 10 ft, and no parking is lost. The space from them and the shoulders becomes a 7 ft protected bike lane on each side, each behind a 3 ft concrete curb.',
    }),
  ],
}

export default data
