import type { ConfigEntry, MeasuredSpan, Segment, ShapeOverride, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import { lights, total, trees } from './col-bhg-04'

// Road-Adjacent Greenway, CDR-RAG-05. Road on the left, path on the right.
// Citation numbers are this page's own References.
//   The space between road and path runs from the road's paved edge (the curb
//     in town, the edge of the paved shoulder outside it) to the edge of the
//     path. Commonway System (docs/decisions.md): 6 ft up to 35 mph, 8 at 40
//     to 45, 10 at 50, 16.5 at 55 and up (10 at least).
//   Baseline: Washington State's minimums, 3 ft up to 35 mph and 5 from 40
//     [2], measured to the path's shoulder, so its 2 ft shoulder is extra.
//   Crossing setbacks [3], the space between road and crossing: 16.5 ft at 35
//     and 45 (top of 6.5 to 16.5), 16.5 at 50 (the page's table has no row;
//     both neighboring rows allow it), 24 at 55 (top of 16.5 to 24). The park
//     side gives up what the path gains, so the road and right of way stay put.
//   Lanes: 11 ft at 45, 12 ft at 50 and 55 (the Arterial lane width rule).
//   No trees near the road at 40 mph and up (decision): they are past the path.
// Typical, not sourced: 10 ft lanes in town, the paved and gravel shoulders
// (5 ft at 45, 8 above), ditches, the far sidewalk, a 10 ft path, the park
// strip, the cross street's width, the taper, tree and light spacing.
//
// The drawing can't show: the path bends as a straight taper, and the cross
// street runs on across the road, since a street drawing has no three-way form.

type Speed = '35' | '45' | '50' | '55'

const SPACE: Record<Speed, { wa: number, cw: number, setback: number, lane: number, shoulder: number }> = {
  35: { wa: 3, cw: 6, setback: 16.5, lane: 10, shoulder: 0 },
  45: { wa: 5, cw: 8, setback: 16.5, lane: 11, shoulder: 5 },
  50: { wa: 5, cw: 10, setback: 16.5, lane: 12, shoulder: 8 },
  55: { wa: 5, cw: 16.5, setback: 24, lane: 12, shoulder: 8 },
}

const PATH = 10
const PARK = 22
const CROSS_AT = 130

const lane = (s: 'l' | 'r', width: number): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width, direction: s === 'l' ? 'inbound' : 'outbound' })
const pathStrip: Segment = { id: 'pt', type: 'path', width: PATH, label: 'Two-way path', shortLabel: 'Path', mix: ['cyclist', 'walker', 'cyclist', 'walker-dress'] }

/** The road, up to its paved edge on the path side. In town: curbs and a far sidewalk. Outside: shoulders and ditch. */
function road(speed: Speed): Segment[] {
  const { lane: w, shoulder } = SPACE[speed]
  if (speed === '35') {
    return [
      { id: 'sw', type: 'sidewalk', width: 6, label: 'Sidewalk' },
      { id: 'fur', type: 'furnishing', width: 6, label: 'Trees and lights', shortLabel: 'Trees', items: [trees, lights] },
      lane('l', w),
      lane('r', w),
    ]
  }
  const paved = (s: 'l' | 'r'): Segment => ({ id: `sh-${s}`, type: 'shoulder', width: shoulder, mix: [], label: 'Paved shoulder', shortLabel: 'Shoulder' })
  return [
    { id: 'dt', type: 'ditch', width: 9, label: 'Ditch' },
    { id: 'gv', type: 'verge', surface: 'gravel', width: 4, label: 'Gravel shoulder', shortLabel: 'Gravel' },
    paved('l'),
    lane('l', w),
    lane('r', w),
    paved('r'),
  ]
}

/** The strip between road and path. Trees only where the road is 35 mph or less. */
const between = (speed: Speed, width: number): Segment => speed === '35'
  ? { id: 'gap', type: 'furnishing', width, label: 'Space from road', shortLabel: 'Space', items: [trees] }
  : { id: 'gap', type: 'verge', width, label: 'Space from road', shortLabel: 'Space' }

const park = (width: number): Segment => ({ id: 'park', type: 'verge', width, label: 'Park and trees', shortLabel: 'Park', items: [{ ...trees, start: 25 }], level: 'sidewalk' })
const shoulder = (id: string): Segment => ({ id, type: 'verge', width: 2, surface: 'grass', label: 'Path shoulder', shortLabel: 'Edge', level: 'sidewalk' })

const street = (speed: Speed, segments: Segment[], extra: Partial<StreetConfig> = {}): StreetConfig => ({
  kind: 'street',
  length: 260,
  curbless: speed !== '35',
  frontage: speed === '35' ? { left: 'lawn', right: 'lawn' } : { left: 'field', right: 'field' },
  segments: speed === '35' ? segments.map(s => s.id === 'pt' ? { ...s, level: 'sidewalk' as const } : s) : segments,
  sections: [{ id: 'along', label: 'Along the road', at: 40 }],
  ...extra,
})

/** Feet from the road's paved edge to the path, counting the strips between them. */
function spaceFromRoad(segments: Segment[], widths: Record<string, number> = {}): number {
  const roadEdge = segments.findLastIndex(s => s.type === 'travel-lane' || s.type === 'shoulder')
  const pathAt = segments.findIndex(s => s.id === 'pt')
  return segments.slice(roadEdge + 1, pathAt).reduce((t, s) => t + (widths[s.id] ?? s.width), 0)
}

/** The distance from the road's paved edge to `to`'s near edge, drawn and worked out from the widths. */
const fromRoad = (id: string, speed: Speed, at: number, label: string, to: string): MeasuredSpan =>
  ({ id, at, label, from: { segment: speed === '35' ? 'ln-r' : 'sh-r', edge: 'right' }, to: { segment: to, edge: 'left' } })

function baseline(speed: Speed): StreetConfig {
  return street(speed, [...road(speed), between(speed, SPACE[speed].wa), shoulder('ps'), pathStrip, shoulder('pe'), park(PARK - 2)])
}

function commonway(speed: Speed): StreetConfig {
  const { cw, setback } = SPACE[speed]
  const gained = setback - cw
  const setBack: ShapeOverride = { id: 'sb', type: 'chicane', from: CROSS_AT - 30, to: CROSS_AT + 30, taper: 35, widths: { gap: setback, park: PARK - gained }, label: 'Path set back' }
  const cross: StreetFeature = { id: 'xs', type: 'cross-street', at: CROSS_AT, length: 22, label: 'Cross street', crossStreet: { raised: true, yields: 'road' } }
  return street(speed, [...road(speed), between(speed, cw), pathStrip, shoulder('pe'), park(PARK)], {
    overrides: [setBack],
    features: [cross],
    // Right of the cross street, while the path is still fully set back.
    spans: [fromRoad('setback', speed, CROSS_AT + 17, 'Set back', 'pt')],
    sections: [{ id: 'along', label: 'Along the road', at: 40 }, { id: 'cross', label: 'Near the crossing', at: CROSS_AT - 20 }],
  })
}

const BASE_ROAD: Record<Speed, string> = {
  35: 'a town road at 35 mph, with curbs and two 10 ft lanes',
  45: 'a country road at 45 mph, with two 11 ft lanes and 5 ft paved shoulders',
  50: 'a country road at 50 mph, with two 12 ft lanes and 8 ft paved shoulders',
  55: 'a country road at 55 mph, with two 12 ft lanes and 8 ft paved shoulders',
}

function baselineText(speed: Speed, c: StreetConfig) {
  return `Washington State's least space beside ${BASE_ROAD[speed]}. Past the road's edge lie ${spaceFromRoad(c.segments) - 2} ft of open space, then the path's 2 ft shoulder, a 10 ft two-way path, another shoulder and a strip of park. Washington asks for 3 ft up to 35 mph and 5 ft from 40 mph, measured to the path's shoulder. The road, path and park widths are typical. No side street or crossing is drawn. Right of way: ${total(c)} ft.`
}

const commonwayText: Record<Speed, string> = {
  35: 'A town road at 35 mph beside a park or river, with no driveways. From left to right: a sidewalk, trees and lights, two 10 ft lanes, 6 ft of space with trees, a 10 ft two-way path and park. Trees may stand close because the speed is 35 mph or less. At a cross street the path bends out, so the space between road and crossing is 16.5 ft. The crossing is raised and drivers on the cross street yield.',
  45: 'A country road at 45 mph, outside town. Two 11 ft lanes have paved shoulders. 8 ft of open grass, with no trees, separates the road from a 10 ft two-way path. Trees grow past the path. At a cross street the path bends out to leave 16.5 ft between road and crossing. The crossing is raised and drivers on the cross street yield. Use this path only with planned crossings at both ends. The 8 ft figure is the Commonway System\'s own judgment.',
  50: 'A country road at 50 mph, outside town. Two 12 ft lanes have paved shoulders. 10 ft of open grass, with no trees, separates the road from a 10 ft two-way path. Trees grow past the path. At a cross street the path bends out to 16.5 ft from the road. The source table gives no figure for 50 mph; this one is allowed at both the speeds beside it. The 10 ft along the road is the Commonway System\'s own judgment. The crossing is raised and cross street drivers yield.',
  55: 'A country road at 55 mph or more, outside town. Two 12 ft lanes have paved shoulders. 16.5 ft of open grass, with no trees, separates the road from a 10 ft two-way path. That space is preferred; 10 ft is the least (the Commonway System\'s own judgment), and a physical barrier is needed where that won\'t fit. At a cross street the path bends out to 24 ft from the road, the far end of the range. The crossing is raised and cross street drivers yield.',
}

const speeds: Speed[] = ['35', '45', '50', '55']

const data: ViewerData = {
  id: 'CDR-RAG-05',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'speed',
      label: 'Speed on the road',
      options: [
        { id: '35', label: '35 mph or less' },
        { id: '45', label: '40 to 45 mph' },
        { id: '50', label: '50 mph' },
        { id: '55', label: '55 mph and up' },
      ],
      default: '45',
      why: { href: '#distance-from-the-road', label: 'Distance from the road' },
    },
  ],
  configs: speeds.flatMap((speed): ConfigEntry[] => {
    const base = baseline(speed)
    const ours = commonway(speed)
    return [
      { id: 'baseline', when: { speed }, description: baselineText(speed, base), cite: [2], config: base },
      { id: 'commonway', when: { speed }, description: `${commonwayText[speed]} Right of way: ${total(ours)} ft.`, cite: speed === '55' ? [1, 3] : [3], config: ours },
    ]
  }),
}

export default data
