import type { ViewerData } from '$lib/viewer/types'
import { afterEntries, lane, stageFacet, street, views } from './_retrofit-40'

// Protected bike lane retrofit via lane removal, RFT-CDR-08.
// After: the shared 40 ft street (_retrofit-40.ts says what is decided).
// Reference [1] is AASHTO's retrofit approaches (as summarized by TTI), [2]
// FHWA's road diets. Before is only typical: four 10 ft lanes, as the road
// diet's, between 5 ft sidewalks.

const data: ViewerData = {
  id: 'RFT-CDR-08',
  views,
  facets: [stageFacet],
  configs: [
    {
      id: 'before',
      description: 'A typical street, not a real one: a 5 ft sidewalk, four 10 ft lanes, two in each direction, and a 5 ft sidewalk. Drivers waiting to turn left stop in the inside lane, and there is no room set aside for people biking. It is 40 ft curb to curb.',
      config: street('lawn', [lane('ln-1', 10, 'inbound'), lane('ln-l', 10, 'inbound'), lane('ln-r', 10, 'outbound'), lane('ln-4', 10, 'outbound')]),
    },
    ...afterEntries('lawn', {
      first: 'One lane goes in each direction, leaving one 10 ft lane each way. The freed 20 ft becomes a 7 ft bike lane on each side, each behind a 3 ft painted buffer with bendable posts.',
      finished: 'One lane goes in each direction, leaving one 10 ft lane each way. The freed 20 ft becomes a 7 ft protected bike lane on each side, each behind a 3 ft concrete curb.',
    }),
  ],
}

export default data
