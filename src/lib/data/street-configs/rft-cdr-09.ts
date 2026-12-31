import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { afterEntries, lane, stageFacet, street, views } from './_retrofit-40'

// Protected bike lane retrofit via parking reduction, RFT-CDR-09.
// After: the shared 40 ft street (_retrofit-40.ts says what is decided).
// Reference [1] is TTI on cycle tracks (reallocating parking), [2] FHWA's
// course on parking removal. Before is only typical: two 12 ft lanes and 8 ft
// parking on both sides (8 + 12 + 12 + 8 = 40), with shops at the property
// line. Parking kept on one side would need 7 + 3 + 7 + 3 + 8 + 10 + 10 = 48.

const parking = (s: 'l' | 'r'): Segment => ({ id: `pk-${s}`, type: 'parking', width: 8, marking: 'stalls' })

/** Two lanes with parking on both sides: also where RFT-CDR-05 starts. */
export const parkedStreet: StreetConfig = street('buildings', [parking('l'), lane('ln-l', 12, 'inbound'), lane('ln-r', 12, 'outbound'), parking('r')])

export const parkedDescription = 'A typical street, not a real one: a 5 ft sidewalk, an 8 ft parking lane, two 12 ft lanes, an 8 ft parking lane and a 5 ft sidewalk, with shops along both sides. There is no room set aside for people biking or for buses. It is 40 ft curb to curb.'

const data: ViewerData = {
  id: 'RFT-CDR-09',
  views,
  facets: [stageFacet],
  configs: [
    { id: 'before', description: parkedDescription, config: parkedStreet },
    ...afterEntries('buildings', {
      first: 'Parking goes from both sides, and both lanes narrow to 10 ft. Each side gets a 7 ft bike lane behind a 3 ft painted buffer with bendable posts. Keeping parking on one side would need 48 ft.',
      finished: 'Parking goes from both sides, and both lanes narrow to 10 ft. Each side gets a 7 ft protected bike lane behind a 3 ft concrete curb. Keeping parking on one side would need 48 ft.',
    }),
  ],
}

export default data
