import type { Segment, StreetConfig, ViewerData } from '$lib/viewer/types'
import { arterialSide, drivableEdge } from './art-def-01'
import { multiwayBoulevard } from './art-blv-02'

// Five-plus lane reallocation, RFT-CDR-02. Cite numbers are this page's
// References: [1] the NACTO-distributed study of five-lane-and-larger road
// diets (fewer lanes to scan, a turn lane for turning drivers).
// Decided (docs/decisions.md): the finished Arterial has a raised median and
// one through lane each way as the normal street; 11 ft lanes for a bus route;
// a 3 ft drivable edge so 14 ft is clear; a 10 ft median at 35 mph; 7 ft raised
// bike lanes; a planted strip of 4 ft or more; a center turn lane only as a
// step. The seven-lane "after" is the Boulevard page's own drawing.
// Only typical: both "before" streets (12 ft lanes, 8 and 6 ft sidewalks,
// 16 ft of grass), the first step's 12 ft turn lane, 11 ft lanes, 6 ft buffers
// and movable barrier, tree and light spacing.

type Side = 'l' | 'r'
const dir = (s: Side) => s === 'l' ? 'inbound' as const : 'outbound' as const
const mirror = (s: Side, strips: Segment[]) => s === 'l' ? strips : strips.reverse()
const buildings = { left: 'buildings', right: 'buildings' } as const
const sections = [{ id: 'midblock', label: 'Midblock', at: 60 }]
const street = (segments: Segment[]): StreetConfig => ({ kind: 'street', frontage: buildings, segments, sections })

const lane = (id: string, s: Side, width: number): Segment => ({ id, type: 'travel-lane', width, direction: dir(s) })
const turn = (id: string): Segment => ({ id, type: 'turn-lane', width: 12, direction: 'both', label: 'Center turn lane', shortLabel: 'Turn lane' })
const walk = (s: Side, width: number): Segment => ({ id: `sw-${s}`, type: 'sidewalk', width })

// Five lanes, 60 ft between curbs. The ids match what each strip of ground
// becomes, so "What changed" reads lane by lane.
const fiveBefore = street([walk('l', 8), lane('bk-l', 'l', 12), lane('ln-l', 'l', 12), turn('md'), lane('ln-r', 'r', 12), lane('bk-r', 'r', 12), walk('r', 8)])

const firstSide = (s: Side): Segment[] => mirror(s, [
  walk(s, 8),
  { id: `bk-${s}`, type: 'bike-lane', width: 7, direction: dir(s) },
  { id: `bf-${s}`, type: 'buffer', width: 6, label: 'Buffer with movable barrier', shortLabel: 'Barrier', items: [{ type: 'median-barrier', label: 'Movable concrete barrier' }] },
  lane(`ln-${s}`, s, 11),
])
const fiveFirst = street([...firstSide('l'), turn('md'), ...firstSide('r')])

const fiveFinished = street([
  ...arterialSide('l', { strip: 4 }),
  lane('ln-l', 'l', 11),
  drivableEdge('de-l', 11),
  { id: 'md', type: 'median', width: 10, label: 'Raised median', shortLabel: 'Median', items: [{ type: 'tree', spacing: 30, start: 15 }] },
  drivableEdge('de-r', 11),
  lane('ln-r', 'r', 11),
  ...arterialSide('r', { strip: 4 }),
])

// Seven lanes, 84 ft between curbs, 128 ft in all: the Boulevard's width. Each
// old strip takes the id of what stands there afterward.
const sevenSide = (s: Side): Segment[] => mirror(s, [
  walk(s, 6),
  { id: `gr-${s}`, type: 'verge', width: 16, label: 'Grass' },
  lane(`ac-${s}`, s, 12),
  lane(`md-${s}`, s, 12),
  lane(s === 'l' ? 'ln-1' : 'ln-2', s, 12),
])
const sevenBefore = street([...sevenSide('l'), turn('md-c'), ...sevenSide('r')])
const sevenAfter: StreetConfig = { ...multiwayBoulevard, features: [], sections }

const data: ViewerData = {
  id: 'RFT-CDR-02',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'road',
      label: 'Road today',
      default: 'five',
      options: [
        { id: 'five', label: 'Five lanes' },
        { id: 'seven', label: 'Seven lanes' },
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
      description: 'A typical five-lane road, not a real one: two 12 ft through lanes each way around a 12 ft center turn lane, 60 ft curb to curb, with an 8 ft sidewalk on each side. There are no bike lanes and no median. A person crossing has five lanes to get over. Right of way: 76 ft.',
      config: fiveBefore,
      when: { road: 'five' },
    },
    {
      id: 'before',
      description: 'A typical seven-lane road, not a real one: three 12 ft through lanes each way around a 12 ft center turn lane, 84 ft curb to curb. On each side, 16 ft of grass and a 6 ft sidewalk. There are no bike lanes and no median. A person crossing has seven lanes to get over. Right of way: 128 ft.',
      config: sevenBefore,
      when: { road: 'seven' },
    },
    {
      id: 'after',
      description: 'A first step, not the finished street. The same 60 ft between curbs: one 11 ft lane each way, a 12 ft center turn lane that takes turning drivers out of the through lane, and a 7 ft bike lane on each side. A 6 ft buffer holds a movable concrete barrier, because this road is too fast and busy for paint alone. A center turn lane on an Arterial is only a step: the finished street has a raised median. Right of way: 76 ft.',
      cite: [1],
      config: fiveFirst,
      when: { road: 'five', stage: 'first' },
    },
    {
      id: 'after',
      description: 'The finished Arterial at 35 mph, still 60 ft between the outer curbs. On each side, from the sidewalk in: a 7 ft raised bike lane, a 4 ft planted strip, one 11 ft lane, sized for buses, and a 3 ft low, sloped edge. A 10 ft raised median with trees divides the directions and gives people crossing a place to wait. The edges give fire trucks 14 ft clear, if the fire department agrees in writing. Right of way: 76 ft.',
      config: fiveFinished,
      when: { road: 'five', stage: 'finished' },
    },
    {
      id: 'after',
      description: 'A Boulevard, a full rebuild because the curbs move, so there is no first step to draw. In the middle, one 10 ft through lane each way around a 10 ft planted median, with a 4 ft low edge on each side of it. On each side, outward: a 6 ft side median, a 4 ft edge, a calm 10 ft side lane, 7 ft of parking, a 3 ft brick strip, a 7 ft raised bike lane and an 8 ft sidewalk. Right of way: 128 ft, unchanged.',
      config: sevenAfter,
      when: { road: 'seven' },
    },
  ],
}

export default data
