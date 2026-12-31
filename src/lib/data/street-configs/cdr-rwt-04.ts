import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import { total, trees } from './col-bhg-04'

// Rail-With-Trail Corridor, CDR-RWT-04. Tracks on the left, trail on the right.
// Citation numbers are this page's own References.
//   Sourced and decided (docs/decisions.md): typically 25 ft or more from the
//     center of the nearest track to the edge of the trail, a fence or other
//     barrier between; 50 ft or more may be needed beside high-speed trains
//     [4]. No agreed minimum [5], so no closer version is drawn. Tracks are
//     crossed at a nearby street, then under, then over [6]; no new
//     ground-level trail crossing is drawn.
//   The distance is half the track strip plus every strip up to the trail; the
//     strip past the fence is worked out from it (see commonway()).
// Typical, not sourced: a 14 ft track strip, one track with 18 ft of room for another,
// the fence's place 6 ft from the track strip, a 10 ft trail,
// the planting, the street's place and 11 ft lanes, tree
// spacing, and the gates, lights, stop lines and warnings at the street's
// crossing (the distances INT-RGC-15 draws). The street's 6 ft sidewalks and
// 7 ft bike lanes are the space the crossing order asks for.

const TRACK = 14
const FENCE = 1
// Wide enough for the far stop line at the street, 20 ft from the rail, to fit.
const FUTURE = 18
const RAIL_SIDE = 6

const track: Segment = { id: 'tr', type: 'transit-lane', variant: 'rail', surface: 'gravel', width: TRACK, direction: 'inbound', vehicle: 'train', label: 'Track in use', shortLabel: 'Track' }

/** Feet from the center of the track to the near edge of the trail. */
function fromTrackCenter(segments: Segment[]): number {
  const t = segments.findIndex(s => s.id === 'tr')
  const p = segments.findIndex(s => s.id === 'pt')
  return segments[t].width / 2 + segments.slice(t + 1, p).reduce((sum, s) => sum + s.width, 0)
}

/** The street's own walking and biking space, ft, each side; two 11 ft lanes between. */
const WALK = 6
const BIKE = 7
const street: StreetFeature = { id: 'st', type: 'cross-street', at: 180, length: 2 * (WALK + BIKE + 11), label: 'Nearby street crossing', crossStreet: { walk: WALK, bike: BIKE, acrossTracks: true } }

function commonway(distance: number): StreetConfig {
  const buffer = distance - TRACK / 2 - RAIL_SIDE - FENCE
  const segments: Segment[] = [
    { id: 'fut', type: 'verge', surface: 'gravel', width: FUTURE, label: 'Room for another track', shortLabel: 'Future' },
    track,
    { id: 'rs', type: 'verge', surface: 'gravel', width: RAIL_SIDE, label: 'Railroad side', shortLabel: 'Rail side' },
    { id: 'fn', type: 'divider', surface: 'grass', width: FENCE, items: [{ type: 'fence' }], label: 'Fence' },
    { id: 'bf', type: 'verge', width: buffer, label: 'Open buffer', shortLabel: 'Buffer' },
    { id: 'pt', type: 'path', width: 10, label: 'Walk and bike trail', shortLabel: 'Trail', mix: ['cyclist', 'walker', 'cyclist', 'walker-dress'] },
    { id: 'pl', type: 'verge', width: 8, label: 'Trees', items: [trees] },
  ]
  if (fromTrackCenter(segments) !== distance)
    throw new Error(`CDR-RWT-04: trail is ${fromTrackCenter(segments)} ft from the track, not ${distance}`)
  return {
    kind: 'street',
    length: 240,
    curbless: true,
    frontage: { left: 'field', right: 'lawn' },
    segments,
    features: [street],
    spans: [{ id: 'clear', at: 90, label: 'From track center', from: { segment: 'tr' }, to: { segment: 'pt', edge: 'left' } }],
    sections: [{ id: 'open', label: 'Along the line', at: 60 }],
  }
}

const ordinary = commonway(25)
const fast = commonway(50)

const rest = (c: StreetConfig) => `To cross the tracks, people use the nearby street, where the fence opens and the rails run through level panels. It has a 6 ft sidewalk and a 7 ft bike lane on each side, and the trail meets it at a marked crossing. Gates and lights stop drivers and riders, and warning strips mark the sidewalks (typical). Failing such a street, go under the tracks, then over them. A new ground-level trail crossing is a last resort. The railroad's consent comes first. Width drawn: ${total(c)} ft.`

const data: ViewerData = {
  id: 'CDR-RWT-04',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'trains',
      label: 'Trains',
      options: [{ id: 'ordinary', label: 'Typical' }, { id: 'high-speed', label: 'High-speed trains' }],
      why: { href: '#distance-from-the-tracks', label: 'Distance from the tracks' },
    },
  ],
  configs: [
    {
      id: 'commonway',
      when: { trains: 'ordinary' },
      description: `A trail beside a railroad still in use. The near edge of the trail is 25 ft from the center of the track, with a fence between. A 2002 federal report calls 25 ft or more typical. The 2021 report that replaced it found no agreed minimum, so no closer layout is shown. ${rest(ordinary)}`,
      cite: [4, 5, 6],
      config: ordinary,
    },
    {
      id: 'commonway',
      when: { trains: 'high-speed' },
      description: `A trail beside high-speed trains. The near edge of the trail is 50 ft from the center of the track, with a fence between. A 2002 federal report says 50 ft or more may be needed here. The railroad and an engineering study decide. The 2021 report that replaced it found no agreed minimum. ${rest(fast)}`,
      cite: [4, 5, 6],
      config: fast,
    },
  ],
}

export default data
