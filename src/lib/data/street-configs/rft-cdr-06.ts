import type { ConfigEntry, Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import arterialTransit from './art-atr-04'

// Transit priority lane retrofit, RFT-CDR-06. Cite numbers are this page's
// References: [1] TriMet bus priority toolkit, [2] NACTO Transit Corridor
// (curbside, offset or center), [3] FTA Bus Lanes.
// Decided (docs/decisions.md): on an Arterial center lanes come first and side
// lanes only as a first step; the finished Arterial is the Arterial Transit
// page's own drawing (114 ft). On a Collector buses share the lane by default
// and a bus lane comes from about 15 buses in the peak hour plus measured
// delay; 30 mph; a 12 ft bus lane (it runs against the curb), 10 ft general lanes; a 10 ft boarding
// island, with the bike lane narrowed to no less than 5 ft behind it.
// Only typical: both "before" streets (12 ft lanes, sidewalks, planted
// strips), the Collector's strip widths, and where the island and shelter sit.

type Side = 'l' | 'r'
const dir = (s: Side) => s === 'l' ? 'inbound' as const : 'outbound' as const
const mirror = (s: Side, strips: Segment[]) => s === 'l' ? strips : strips.reverse()
const buildings = { left: 'buildings', right: 'buildings' } as const
const walk = (s: Side, width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })
const trees = (s: Side, width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30 }] })
const lane = (id: string, s: Side, width: number): Segment => ({ id, type: 'travel-lane', width, direction: dir(s) })
const bus = (id: string, s: Side, width: number, label: string): Segment => ({ id, type: 'transit-lane', width, direction: dir(s), vehicle: 'bus', label, shortLabel: 'Bus lane' })
const turn: Segment = { id: 'tl', type: 'turn-lane', width: 12, direction: 'both', label: 'Center turn lane', shortLabel: 'Turn lane' }

// Arterial: 7 lanes of 12 ft, 114 ft in all. From the curb in, ln, md, tr: the
// ids are what each strip of ground becomes in the finished street.
const arterialIds = ['ln', 'md', 'tr'] as const
const arterial = (lanes: (s: Side) => Segment[]): StreetConfig => ({
  kind: 'street',
  frontage: buildings,
  length: 300,
  segments: [
    ...[walk('l', 8), trees('l', 7), ...lanes('l')],
    turn,
    ...mirror('r', [walk('r', 8), trees('r', 7), ...lanes('r')]),
  ],
  features: [{ id: 'xw', type: 'crosswalk', at: 150, length: 10, detectableWarnings: true }, { id: 'sig', type: 'signal', at: 150 }],
  sections: [{ id: 'midblock', label: 'Midblock', at: 270 }, { id: 'crossing', label: 'At the crosswalk', at: 150 }],
})
const arterialBefore = arterial(s => arterialIds.map(id => lane(`${id}-${s}`, s, 12)))
const arterialFirst = arterial(s => arterialIds.map(id => id === 'ln' ? bus(`ln-${s}`, s, 12, 'Painted bus lane') : lane(`${id}-${s}`, s, 12)))

const arterialFinished = arterialTransit.configs.find((c: ConfigEntry) => c.id === 'commonway' && c.when?.transit === 'center' && c.when?.lanes === 'one')!.config as StreetConfig

// Collector: four 12 ft lanes, 72 ft in all, becoming a bus lane one way.
const COLLECTOR_LENGTH = 300
const collectorSections = [{ id: 'midblock', label: 'Midblock', at: 60 }]
const collector = (segments: Segment[], rest: Partial<StreetConfig> = {}): StreetConfig =>
  ({ kind: 'street', frontage: buildings, length: COLLECTOR_LENGTH, segments, sections: collectorSections, ...rest })
const collectorBefore = collector([
  walk('l', 6), trees('l', 6), lane('lx-l', 'l', 12), lane('ln-l', 'l', 12),
  lane('ln-r', 'r', 12), lane('lx-r', 'r', 12), trees('r', 6), walk('r', 6),
])
const bikes = (s: Side): Segment => ({ id: `bk-${s}`, type: 'protected-bike-lane', width: 7, direction: dir(s), level: 'intermediate', label: 'Raised bike lane', shortLabel: 'Bike lane', elementId: 'ELM-PBL-37' })
const crossings: StreetFeature[] = [146, 184].map((at, k) => ({ id: `ix-${k}`, type: 'raised-crosswalk', at, length: 8, across: ['bk-r'], detectableWarnings: true }))
const collectorFinished = collector(
  [
    walk('l', 6), bikes('l'), trees('l', 6), lane('ln-l', 'l', 10),
    lane('ln-r', 'r', 10), bus('lx-r', 'r', 12, 'Bus lane'),
    // Zero wide except at the stop, where the override opens it.
    { id: 'ba-r', type: 'platform', width: 0, label: 'Boarding island', shortLabel: 'Island', items: [{ type: 'transit-shelter', spacing: 1000, start: 165 }] },
    trees('r', 8), bikes('r'), walk('r', 6),
  ],
  {
    overrides: [{ id: 'bs', type: 'platform', from: 140, to: 190, taper: 8, widths: { 'fs-r': 0, 'ba-r': 10, 'bk-r': 5 }, label: 'Bus stop' }],
    features: crossings,
    sections: [...collectorSections, { id: 'stop', label: 'At the bus stop', at: 165 }],
  },
)

const data: ViewerData = {
  id: 'RFT-CDR-06',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'road',
      label: 'Street today',
      default: 'arterial',
      options: [
        { id: 'arterial', label: 'Arterial' },
        { id: 'collector', label: 'Collector' },
      ],
    },
    {
      id: 'stage',
      label: 'After',
      default: 'finished',
      options: [
        { id: 'first', label: 'First step' },
        { id: 'finished', label: 'Finished street' },
      ],
    },
  ],
  configs: [
    {
      id: 'before',
      description: 'A typical Arterial, not a real one: three 12 ft lanes each way around a 12 ft center turn lane. Each side has a 7 ft planted strip and an 8 ft sidewalk. Buses run in the outer lane with everyone else, so they get stuck in the same traffic as cars. A crosswalk has a signal. Right of way: 114 ft.',
      config: arterialBefore,
      when: { road: 'arterial' },
    },
    {
      id: 'before',
      description: 'A typical Collector, not a real one: two 12 ft lanes each way, with a 6 ft planted strip and a 6 ft sidewalk on each side. Buses run in the outer lane with other traffic. There are no bike lanes. No crossing of the street is drawn. Right of way: 72 ft.',
      config: collectorBefore,
      when: { road: 'collector' },
    },
    {
      id: 'after',
      description: 'A first step, not the finished street: the outer lane on each side is painted red and signed for buses. Two general lanes each way and the center turn lane stay, and no curbs move. Temporary cones, signs and paint let a town test the effect on buses and traffic first. Side bus lanes on an Arterial are only a step before a center rebuild. There are no bike lanes yet. Right of way: 114 ft.',
      cite: [1, 3],
      config: arterialFirst,
      when: { road: 'arterial', stage: 'first' },
    },
    {
      id: 'after',
      description: 'The finished Arterial Transit street at 35 mph, with the curbs moved. Bus lanes, 12 ft each, run in the center. From each side in: an 8 ft sidewalk, a 7 ft raised bike lane, a 6 ft planted strip, one 10 ft car lane, a 4 ft low edge for fire trucks (the fire department must agree) and a 10 ft median that becomes a platform at each station. A signal serves the crosswalk, and there is no parking. Right of way: 114 ft, unchanged.',
      config: arterialFinished,
      when: { road: 'arterial', stage: 'finished' },
    },
    {
      id: 'after',
      description: 'A Collector with one bus lane, at 30 mph. Buses share the lane by default: add this from about 15 buses in the peak hour, plus measured delay. From left: 6 ft sidewalk, 7 ft raised bike lane, 6 ft strip, two 10 ft general lanes, a 12 ft bus lane in the direction losing more time, 8 ft strip, 7 ft bike lane and 6 ft sidewalk. At the stop a 10 ft island takes the strip and 2 ft of bike lane. No first step is drawn for this one. Right of way: 72 ft, unchanged.',
      config: collectorFinished,
      when: { road: 'collector' },
    },
  ],
}

export default data
