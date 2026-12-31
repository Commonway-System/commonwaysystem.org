import type { ConfigEntry, Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import downtown from './col-dth-07'
import mainStreet from './loc-mst-05'

// One-way to two-way conversion, RFT-CDR-04. Cite numbers are this page's
// References: [1] study first (delivery, transit, turns), [4] one-way streets
// tend to have higher speeds.
// The finished streets are the Downtown Thoroughfare's (loading bays) and the
// Main Street's (parking both sides, dining) own drawings, both 80 ft.
// Decided: two-way is the default downtown; paint and posts are a temporary
// step, accepted only up to 25 mph and 3,000 vehicles a day.
// Only typical: the "before" street (10 ft sidewalks, 4 ft planted strips,
// 8 ft parking, three 12 ft lanes), and the first step's split of the 52 ft
// between curbs.

const buildings = { left: 'buildings', right: 'buildings' } as const
const sections = [{ id: 'midblock', label: 'Midblock', at: 80 }, { id: 'crossing', label: 'At the crosswalk', at: 200 }]
const crosswalk: StreetFeature = { id: 'xw', type: 'crosswalk', at: 200, length: 10, detectableWarnings: true }
const street = (segments: Segment[]): StreetConfig => ({ kind: 'street', frontage: buildings, segments, features: [crosswalk], sections })

const walk = (s: 'l' | 'r'): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width: 10 })
const trees = (s: 'l' | 'r'): Segment => ({ id: `fs-${s}`, type: 'furnishing', width: 4, items: [{ type: 'tree', spacing: 30 }] })
const oneWay = (id: string): Segment => ({ id, type: 'travel-lane', width: 12, direction: 'outbound', label: 'One-way lane', shortLabel: 'One-way' })
const parking = (s: 'l' | 'r'): Segment => ({ id: `pk-${s}`, type: 'parking', width: 8, marking: 'stalls' })

const before = street([walk('l'), trees('l'), parking('l'), oneWay('ln-l'), oneWay('lm'), oneWay('ln-r'), parking('r'), trees('r'), walk('r')])

const bikes = (s: 'l' | 'r'): Segment => ({ id: `bk-${s}`, type: 'bike-lane', width: 7, direction: s === 'l' ? 'inbound' : 'outbound' })
const buffer = (s: 'l' | 'r', width: number): Segment => ({ id: `bf-${s}`, type: 'buffer', width, label: 'Buffer with posts', shortLabel: 'Posts', items: [{ type: 'bollard', spacing: 10, start: 5, label: 'Bendable post' }] })
const two = (id: string, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'travel-lane', width: 11, direction })
const first = street([
  walk('l'), trees('l'), bikes('l'), buffer('l', 5),
  two('ln-l', 'inbound'), two('ln-r', 'outbound'),
  { id: 'pk-r', type: 'parking', width: 8, label: 'Loading lane', shortLabel: 'Loading', bays: [{ use: 'loading', at: 76, length: 40 }], betweenBays: 'street' },
  buffer('r', 3), bikes('r'), trees('r'), walk('r'),
])

/** A finished street from its own page's drawing. */
function from(data: ViewerData, when: Record<string, string>): StreetConfig {
  const entry = data.configs.find((c: ConfigEntry) => c.id === 'commonway' && Object.entries(when).every(([k, v]) => c.when?.[k] === v))
  return entry!.config as StreetConfig
}
const finished = from(downtown, { curb: 'loading', lanes: 'two', dining: 'off', stop: 'off', bikeway: 'one-way' })
const main = from(mainStreet, { street: 'quiet-both', dining: 'on' })

const data: ViewerData = {
  id: 'RFT-CDR-04',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'street',
      label: 'Becomes',
      default: 'downtown',
      options: [
        { id: 'downtown', label: 'Downtown Thoroughfare' },
        { id: 'main', label: 'Main Street' },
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
      description: 'A typical downtown one-way street, not a real one. All three 12 ft lanes run the same way, between 8 ft parking lanes on each side. Each side has a 4 ft strip with trees and a 10 ft sidewalk. People crossing look one way, but drivers tend to go faster on one-way streets, and shops are reached from one direction only. There are no bike lanes. Right of way: 80 ft.',
      cite: [4],
      config: before,
    },
    {
      id: 'after',
      description: 'A first step built quickly with paint, signs and posts. It is temporary, and the curbs stay. One 11 ft lane runs each way. A 7 ft bike lane sits against each curb, behind a buffer with bendable posts: 5 ft on one side and 3 ft beside an 8 ft loading lane on the other. Posts only mark the edge. Paint and posts are accepted only up to 25 mph and 3,000 vehicles a day. Signals and turn rules change at every corner too, so study them first. Right of way: 80 ft.',
      cite: [1],
      config: first,
      when: { street: 'downtown', stage: 'first' },
    },
    {
      id: 'after',
      description: 'A Downtown Thoroughfare at 20 mph, rebuilt with the curbs moved in. Two 10 ft lanes run one each way, with an 8 ft lane for a loading bay and an accessible space on one side. Each side has a 6 ft strip with trees, a 7 ft raised bike lane, a 1 ft edge a cane can feel, a 10 ft sidewalk and a 2 ft zone by the buildings. The crosswalk is raised. Two-way streets let people reach shops from both directions. Right of way: 80 ft, unchanged.',
      config: finished,
      when: { street: 'downtown', stage: 'finished' },
    },
    {
      id: 'after',
      description: 'A Main Street at 20 mph for a street carrying up to 2,000 vehicles a day, rebuilt with the curbs moved. Two 10 ft lanes run one each way with no center line, and bikes share them. Each side has 8 ft parking bays, planted between, a 6 ft planted strip, a 10 ft sidewalk and a 6 ft zone with outdoor dining. A loading bay and accessible space are on one side. The crosswalk is raised. No first step is drawn for this one. Right of way: 80 ft, unchanged.',
      config: main,
      when: { street: 'main' },
    },
  ],
}

export default data
