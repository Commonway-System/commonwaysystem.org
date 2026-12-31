import type { ViewerData } from '$lib/viewer/types'
import { FINISHED, lane, sharedStreet, stageFacet, street, views } from './_retrofit-40'

// Four-to-three lane road diet, RFT-CDR-01.
// Source: this page's reference [4], FHWA's Road Diet Informational Guide
// (FHWA-SA-14-028, 2014): lane widths of 10 to 12 ft typically used, a
// center two-way left-turn lane of 10 to 16 ft, 5 ft typical one-way bike
// lanes, and the first known Road Diet (Billings, Montana, 1979) on a 40 ft
// roadway. All states are drawn at that 40 ft curb to curb; the first step
// uses the narrowest widths in FHWA's ranges so the bike lanes fit at 5 ft.
// The finished street is the shared 40 ft street (_retrofit-40.ts). The 5 ft
// sidewalks are only typical and don't change.

const data: ViewerData = {
  id: 'RFT-CDR-01',
  views,
  facets: [stageFacet],
  configs: [
    {
      id: 'before',
      description: 'A typical four-lane undivided road, not a real one: two 10 ft lanes in each direction between 5 ft sidewalks. Drivers waiting to turn left stop in the inside lane, in the way of through traffic. It is 40 ft curb to curb, the width of the first known road diet, in Billings, Montana, in 1979.',
      cite: [4],
      config: street('lawn', [lane('ln-1', 10, 'inbound'), lane('ln-l', 10, 'inbound'), lane('ln-r', 10, 'outbound'), lane('ln-4', 10, 'outbound')]),
    },
    {
      id: 'after',
      when: { stage: 'first' },
      description: 'The road diet in paint: one 10 ft lane in each direction and a 10 ft center turn lane, so turning drivers wait out of the way. The freed width becomes a 5 ft painted bike lane on each side, FHWA\'s typical width. This is a temporary step. Paint doesn\'t stop a car, and the Commonway System accepts it only up to 25 mph and 3,000 vehicles a day. It is still 40 ft curb to curb; no curbs move.',
      cite: [4],
      config: street('lawn', [
        { id: 'bk-l', type: 'bike-lane', width: 5, direction: 'inbound' },
        lane('ln-l', 10, 'inbound'),
        { id: 'tl', type: 'turn-lane', width: 10, direction: 'both' },
        lane('ln-r', 10, 'outbound'),
        { id: 'bk-r', type: 'bike-lane', width: 5, direction: 'outbound' },
      ]),
    },
    {
      id: 'after',
      when: { stage: 'finished' },
      description: `Two of the four lanes are gone. From one side to the other: a 5 ft sidewalk, a 7 ft bike lane, a 3 ft concrete curb, a 10 ft lane each way, a 3 ft curb, a 7 ft bike lane and a 5 ft sidewalk. There is no turn lane. ${FINISHED} It is still 40 ft between the sidewalks; no curbs move.`,
      config: sharedStreet('lawn', 'finished'),
    },
  ],
}

export default data
