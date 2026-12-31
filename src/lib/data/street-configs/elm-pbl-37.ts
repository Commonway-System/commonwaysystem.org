import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { lane, sharedStreet, street, views } from './_retrofit-40'
import { side } from './col-def-01'

// Protected Bike Lane / Cycle Track, ELM-PBL-37.
//
// Decided (docs/decisions.md): one-way, one on each side, 7 ft, next to the
// sidewalk preferred. Normal protection is a raised lane or a continuous curb
// or barrier; rigid crash-tested posts in their own strip at least 3 ft wide
// where a barrier won't fit; bendable posts and parked cars alone don't count.
// Sourced, by the page's References: a curb is not built to stop a car [7];
// the federal manual counts tubular posts as separation [8]; Washington State
// accepts bendable posts [9]; FHWA's preferred 7 ft [10].
// The raised street is Default (Collector)'s own side (col-def-01.ts); the
// curb one is the retrofits' finished street (_retrofit-40.ts).
// Only typical: the 3 ft curb width, post spacing, the 5 ft lanes and 12 ft
// travel lanes on the typical version, 5 ft sidewalks and lawns.

const raised: StreetConfig = {
  kind: 'street',
  frontage: { left: 'lawn', right: 'lawn' },
  segments: [
    ...side('commonway', 'l', false, 'sidewalk'),
    lane('ln-l', 10, 'inbound'),
    lane('ln-r', 10, 'outbound'),
    ...side('commonway', 'r', false, 'sidewalk').reverse(),
  ],
}

/** A 7 or 5 ft lane behind a painted 3 ft strip with posts. */
function posted(width: number, laneWidth: number, post: string, label?: string): StreetConfig {
  // Bendable posts don't count as protection, so that lane isn't named "protected".
  const bike = (s: 'l' | 'r'): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width, direction: s === 'l' ? 'inbound' : 'outbound', ...(label ? { label, shortLabel: 'Bike lane' } : {}) })
  const strip = (s: 'l' | 'r'): Segment => ({ id: `bf-${s}`, type: 'buffer', width: 3, label: `${post}s`, shortLabel: 'Posts', items: [{ type: 'bollard', spacing: 10, label: post }] })
  return street('lawn', [bike('l'), strip('l'), lane('ln-l', laneWidth, 'inbound'), lane('ln-r', laneWidth, 'outbound'), strip('r'), bike('r')])
}

const data: ViewerData = {
  id: 'ELM-PBL-37',
  views,
  facets: [{
    id: 'kind',
    label: 'Kind of protection',
    default: 'raised',
    options: [
      { id: 'raised', label: 'Raised lane', advice: 'preferred' },
      { id: 'curb', label: 'Continuous curb', advice: 'preferred' },
      { id: 'posts', label: 'Rigid posts', note: 'Only where a continuous barrier won\'t fit. Rigid, crash-tested, reflective posts in a strip at least 3 ft wide. A rider who hits one can be badly hurt.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'Typical bendable posts',
      shortLabel: 'Typical',
      description: 'A typical US separated bike lane, 40 ft between the sidewalks. Each direction has a 5 ft green lane behind a 3 ft painted strip with bendable posts, next to a 12 ft travel lane. The posts bend when a car hits them. The federal manual counts such posts as separation, and Washington State accepts them. The Commonway System does not count them, or parked cars alone, as protection. They only mark the edge, as a temporary step like paint. These widths are typical, not a rule.',
      config: posted(5, 12, 'Bendable post', 'Separated bike lane'),
      cite: [8, 9],
    },
    {
      id: 'commonway',
      when: { kind: 'raised' },
      description: 'The preferred layout: a raised bike lane next to the sidewalk, one way on each side, 7 ft wide, which FHWA prefers. Each lane sits partway up toward the 6 ft sidewalk. A 4 ft planting strip with trees separates it from a 10 ft travel lane, so riders are kept apart from traffic by a change of height and a planted gap. The street is 54 ft across, sidewalks included, as on a Default Collector. Junctions still need their own protection. A two-way lane on one side is a discouraged fallback.',
      config: raised,
      cite: [10],
    },
    {
      id: 'commonway',
      when: { kind: 'curb' },
      description: 'A continuous concrete curb, another normal kind of protection. It fits an existing street 40 ft between the sidewalks without moving the outer curbs. Each direction has a 7 ft bike lane, one way, behind a curb drawn 3 ft wide, beside a 10 ft travel lane. A curb keeps drivers from drifting in, but it is not designed to stop a car. Faster streets and streets with many trucks get a crash-tested barrier instead. Sidewalks are 5 ft. Junctions still need their own protection.',
      config: sharedStreet('lawn', 'finished'),
      cite: [7],
    },
    {
      id: 'commonway',
      when: { kind: 'posts' },
      description: 'Rigid posts, for where a continuous curb or barrier will not fit. Each direction has a 7 ft bike lane, one way, with a strip of its own 3 ft wide beside a 10 ft travel lane. The posts stand in that strip, outside the lane. They must be crash-tested, reflective and rated for the street\'s speed, with gaps for fire trucks agreed with the fire department. Bendable posts do not count. A rider who hits a rigid post can be badly hurt. This rule is the Commonway System\'s own. The post spacing drawn is typical.',
      config: posted(7, 10, 'Rigid post'),
    },
  ],
}

export default data
