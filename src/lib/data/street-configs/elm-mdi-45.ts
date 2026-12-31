import art from './art-def-01'
import loc from './loc-def-01'
import type { Island, IntersectionConfig } from '$lib/viewer/junction/types'
import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Median Island, ELM-MDI-45. Citation numbers are this page's own References.
//
// Sourced or decided:
//   two ratings: Recommended to control turns, Situational / Discouraged to slow
//   local traffic (page); a median carried through a small intersection stops
//   left turns out and straight crossing, with gaps for people walking and
//   biking [4]; 10 ft median at 35 mph, the Commonway Arterial's (art-def-01);
//   47% fewer crashes replacing a center turn lane [1]; the lane beside an
//   island 11.5 ft or less to control speed [5]; planting low near the ends.
// The busy street is Default Arterial's Commonway strips (Urban, one lane each
// way); the side street is Default Local's (loc-def-01).
// TYPICAL, not sourced: the whole center turn lane version, the slow version's
//   existing 30 ft street, its 8 ft by 30 ft island, and crosswalk places. The
//   turn lane version keeps the arterial's other strips, so only the middle differs.

const arterial = (art.configs.find(c => c.id === 'commonway' && c.when?.place === 'urban' && c.when?.lanes === 'one')!.config as StreetConfig).segments.filter(s => s.width > 0)
  // Low planting in the median, with no trees: the page asks for clear views at its ends.
  .map(s => s.id === 'md' ? { ...s, items: [] } : s)
const local = (loc.configs.find(c => c.id === 'commonway')!.config as StreetConfig).segments

// The typical road: the same street with a center turn lane for the median and its drivable edges.
const turnLane: Segment[] = arterial.filter(s => !s.id.startsWith('de-')).map(s => s.id === 'md'
  ? { id: 'md', type: 'turn-lane', width: 12, direction: 'both', label: 'Center turn lane', shortLabel: 'Turn lane' }
  : s)

const street = (segments: Segment[], at = 'At the median'): StreetConfig => ({
  kind: 'street',
  length: 120,
  frontage: { left: 'buildings', right: 'buildings' },
  segments,
  sections: [{ id: 'mid', label: at, at: 60 }],
})

function turns(median: boolean): IntersectionConfig {
  return {
    kind: 'intersection',
    form: 'legs',
    main: median ? arterial : turnLane,
    side: local,
    names: { main: 'Arterial, 35 mph', side: 'Local street, stops' },
    control: 'two-way-stop',
    radius: 15,
    ground: 'buildings',
    ...(median ? { medianThrough: 'main' as const } : {}),
    notes: [{ id: median ? 'raised' : 'turning', at: [-30, 0], text: median ? 'Raised median' : 'Center turn lane' }],
    crosswalk: { width: 10, marking: 'bars', raised: true },
    legs: { E: { crosswalk: { raised: false, width: 10 } }, W: { crosswalk: false } },
    moves: [
      median
        ? { id: 'turn', label: 'Right turn only from the side street', points: ['N.in', 'W.out'] }
        : { id: 'turn', label: 'Left turn across the road', points: ['N.in', 'E.out'] },
    ],
  }
}

// An existing wide local street, with or without a short island in the middle.
const slowSides = (k: 'l' | 'r'): Segment[] => [{ id: `sw-${k}`, type: 'sidewalk', width: 6 }, { id: `fs-${k}`, type: 'furnishing', width: 6 }]
const wide = (island: boolean): Segment[] => [
  ...slowSides('l'),
  { id: 'ln-l', type: 'travel-lane', width: island ? 11 : 15, direction: 'inbound', marking: 'none' },
  ...(island ? [{ id: 'md', type: 'median' as const, width: 8, label: 'Median island', shortLabel: 'Island' }] : []),
  { id: 'ln-r', type: 'travel-lane', width: island ? 11 : 15, direction: 'outbound', marking: 'none' },
  ...slowSides('r').reverse(),
]
const ISLAND: Island = { id: 'isle', points: [[-15, -4], [15, -4], [15, 4], [-15, 4]], radius: 4, fill: 'planted', label: 'Short median island' }

function slow(island: boolean): IntersectionConfig {
  return {
    kind: 'intersection',
    form: 'legs',
    // The island lies on the same road, so only the island changes.
    main: wide(false),
    names: { main: 'Local street, 20 mph' },
    control: 'none',
    crosswalk: false,
    legs: { N: false, S: false },
    ...(island ? { islands: [ISLAND] } : {}),
    view: [45, 30],
  }
}

const data: ViewerData = {
  id: 'ELM-MDI-45',
  views: [
    { id: 'plan', label: 'Top down', kind: 'intersection-plan' },
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
  ],
  facets: [{
    id: 'use',
    label: 'What the median is for',
    default: 'turns',
    options: [
      { id: 'turns', label: 'Controlling turns', advice: 'preferred', note: 'Recommended to control turns: drivers can\'t turn left across it.' },
      { id: 'slow', label: 'Slowing local traffic', advice: 'discouraged', note: 'The Commonway System discourages relying on a short median island to slow local traffic. A speed hump or mini-roundabout is usually better.' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      when: { use: 'turns' },
      label: 'Typical, center turn lane',
      shortLabel: 'Typical',
      description: 'A typical busy street where a small local street crosses it, with no median. A center turn lane lets drivers turn left anywhere. A driver leaving the side street can turn left across the lanes or drive straight over, so paths cross at many spots. A person walking crosses the whole roadway in one go on a marked crosswalk, with no place to wait. The bike lanes and sidewalks are the same as beside the median, so only the middle of the road differs. The widths and markings drawn are typical.',
      config: turns(false),
      section: street(turnLane, 'At the turn lane'),
    },
    {
      id: 'commonway',
      when: { use: 'turns' },
      description: 'A raised median 10 ft wide runs through the intersection of a 35 mph Arterial and a small local street. Drivers can\'t turn left across it or drive straight over, so side street drivers turn right only, and turns happen at chosen places instead. In Florida, replacing a center turn lane with a raised median went with 47% fewer crashes. The crosswalk on one side of the corner leaves a gap where people walking can wait on the median. The turns that are blocked have to go somewhere, so plan U-turns, deliveries and large trucks, and keep it off main fire response routes.',
      cite: [1, 4],
      config: turns(true),
      section: street(arterial),
    },
    {
      id: 'baseline',
      when: { use: 'slow' },
      label: 'Typical, no median',
      shortLabel: 'Typical',
      description: 'A typical wide local street with no median and nothing to slow drivers. The roadway is 30 ft curb to curb, with 15 ft each way, so there is plenty of room and drivers can go faster than the street is meant for. A sidewalk and a planting strip run along each side. People biking share the roadway with cars, and people walking have the whole width to cross at once. This is the street to compare the short island with. The widths drawn are typical.',
      config: slow(false),
      section: street(wide(false), 'Midblock'),
    },
    {
      id: 'commonway',
      when: { use: 'slow' },
      description: 'A short raised island 8 ft wide and 30 ft long sits in the middle of an existing 30 ft local street, leaving an 11 ft lane each side. The Commonway System discourages relying on this to slow traffic: no study was found that measures it, and a British summary of Dutch research found it less effective for preventing walking injuries than calming a whole area. A lane beside an island usually has to be 11.5 ft or narrower to control speed, which squeezes people biking, so a bike bypass helps. A speed hump or a mini-roundabout is usually the better choice. The island size and street are typical.',
      cite: [5],
      config: slow(true),
      section: street(wide(true)),
    },
  ],
}

export default data
