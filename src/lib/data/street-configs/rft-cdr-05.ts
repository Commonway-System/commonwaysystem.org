import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { lane, sharedStreet, street, views } from './_retrofit-40'
import { parkedDescription, parkedStreet } from './rft-cdr-09'

// Parking-lane reallocation, RFT-CDR-05. Before: RFT-CDR-09's parked street.
// Three uses for the space. Reference [1] is FHWA's course on parking removal,
// [2] PPS on parklets.
//   bikes: the shared 40 ft street (_retrofit-40.ts).
//   bus: decided, a 12 ft bus lane right against a curb. 12 + 10 + 10 + 8 = 40.
//   parklet: the Plaza / Parklet page (FAC-PLZ-07) and docs/decisions.md:
//     posted 25 mph or less and measured; a solid barrier at the end facing
//     traffic, wheel stops and reflective posts; up to two spaces or 40 ft
//     wheel stops included; 1 ft from the travel lane (San Francisco).
// Only typical: where the parklet sits, and the benches.

const bus: StreetConfig = street('buildings', [
  { id: 'bl', type: 'transit-lane', width: 12, direction: 'inbound', label: 'Bus lane' },
  lane('ln-l', 10, 'inbound'),
  lane('ln-r', 10, 'outbound'),
  { id: 'pk-r', type: 'parking', width: 8, marking: 'stalls' },
])

/** The platform's ends, ft along the street. */
const FROM = 93
const TO = 127
const once = (start: number) => ({ spacing: 1000, start })
const parklet: StreetConfig = {
  ...parkedStreet,
  length: 170,
  segments: parkedStreet.segments.flatMap((s): Segment[] => {
    if (s.id !== 'pk-r')
      return [s]
    // Both zero wide except at the parklet, where the override opens them.
    const gap: Segment = { id: 'pl-gap', type: 'buffer', width: 0, label: 'Buffer', items: [{ type: 'bollard', ...once(FROM + 1) }, { type: 'bollard', ...once(TO - 1) }] }
    // No `variant: 'dining'`: the top-down view would set tables the whole
    // length of the street, zero-wide stretches included. Seats are benches.
    const deck: Segment = { id: 'pl', type: 'frontage-zone', surface: 'brick', width: 0, label: 'Parklet', items: [{ type: 'curb-stop', ...once(FROM + 0.5) }, { type: 'curb-stop', ...once(TO - 0.5) }, { type: 'planter', ...once(FROM + 3) }, ...[FROM + 9, FROM + 17, FROM + 25].map(at => ({ type: 'bench' as const, ...once(at) }))] }
    return [gap, s, deck]
  }),
  overrides: [{ id: 'pk', type: 'curb-extension', from: FROM, to: TO, taper: 1, widths: { 'pk-r': 0, 'pl-gap': 1, 'pl': 7 }, label: 'Parklet in two parking spaces' }],
  sections: [
    { id: 'parklet', label: 'At the parklet', at: 110 },
    { id: 'parked', label: 'Beside parked cars', at: 50 },
  ],
}

const data: ViewerData = {
  id: 'RFT-CDR-05',
  views,
  facets: [{
    id: 'use',
    label: 'New use',
    default: 'bikes',
    options: [
      { id: 'bikes', label: 'Bike lanes' },
      { id: 'bus', label: 'Bus lane' },
      { id: 'parklet', label: 'Parklet' },
    ],
  }],
  configs: [
    { id: 'before', description: parkedDescription, config: parkedStreet },
    {
      id: 'after',
      when: { use: 'bikes' },
      description: 'Parking goes from both sides, and both lanes narrow to 10 ft. Each side gets a 7 ft protected bike lane behind a 3 ft concrete curb. This is often tried first with paint and posts, a temporary step the Commonway System accepts only up to 25 mph and 3,000 vehicles a day. The finished street is a 30 mph Collector. It is still 40 ft between the sidewalks; no curbs move.',
      config: sharedStreet('buildings', 'finished'),
    },
    {
      id: 'after',
      when: { use: 'bus' },
      description: 'One parking lane becomes a 12 ft bus lane against the curb, in the direction where buses lose more time. The two general lanes narrow from 12 to 10 ft, and parking stays on the other side. From one side to the other: a 5 ft sidewalk, the bus lane, two 10 ft lanes, 8 ft of parking and a 5 ft sidewalk. It is still 40 ft curb to curb; no curbs move.',
      config: bus,
    },
    {
      id: 'after',
      when: { use: 'parklet' },
      description: 'A parklet, a removable platform with seats, takes two parking spaces on one side. It is level with the sidewalk, 7 ft wide and 1 ft from the travel lane. Heavy planters guard the end facing traffic, with wheel stops and reflective posts at the ends. It goes only on a street posted at 25 mph or less, where drivers are measured keeping to it. Both lanes and the other parking stay. It often starts as a trial. No curbs move.',
      cite: [2],
      config: parklet,
    },
  ],
}

export default data
