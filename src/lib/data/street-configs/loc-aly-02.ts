import type { Segment, SegmentItem, ShapeOverride, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Alley, LOC-ALY-02.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: New Jersey's two-way alley [14]: 18 ft of paving in 22 ft. The
//     2 ft graded edges are worked out.
//   NACTO: Commercial Alley drawing [6]: a 10 ft path in 20 ft. The 5 ft edges
//     are the remainder split evenly.
//   Complete Streets (a city guide): Seattle's Commercial Alley [15]: 20 ft.
//   Commonway System (docs/decisions.md): 20 ft. A 4 ft center gutter [16],
//     8 ft of paving each side (worked out). Planters leave 14 ft clear: the
//     Commonway System's own, with no source. Old narrow alley: 10 ft clear;
//     the 1 ft edges are a drawing choice.
//   Dutch: Den Helder's back path, at least 1.50 m (4.9 ft) [17].
// Not sourced, drawn as typical: where the humps (100 ft apart), planters and
// lights fall.

const rightOfWay = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10
const alley = (segments: Segment[], extra: Partial<StreetConfig> = {}): StreetConfig => ({
  kind: 'street',
  curbless: true,
  length: 260,
  frontage: { left: 'buildings', right: 'buildings' },
  segments,
  ...extra,
})

const graded = (s: 'l' | 'r'): Segment => ({ id: `ed-${s}`, type: 'verge', surface: 'gravel', width: 2, label: 'Graded edge', shortLabel: 'Edge' })
const baseline = alley([
  graded('l'),
  { id: 'pv', type: 'travel-lane', width: 18, direction: 'both', marking: 'none', label: 'Paved alley', shortLabel: 'Paving', vehicle: 'truck' },
  graded('r'),
])

const edge = (s: 'l' | 'r', width: number): Segment => ({ id: `ed-${s}`, type: 'divider', surface: 'concrete', width, label: 'Edge' })
const nacto = alley([edge('l', 5), { id: 'pv', type: 'shared-zone', width: 10, label: 'Alley path', shortLabel: 'Path', mix: ['truck', 'walker'] }, edge('r', 5)])
const seattle = alley([{ id: 'pv', type: 'shared-zone', width: 20, label: 'Shared alley', mix: ['truck', 'walker'] }])

type Kind = 'planters' | 'fire' | 'old'
const mouth: StreetFeature = { id: 'mouth', type: 'speed-table', at: 12, length: 6, label: 'Sidewalk' }
const humps: StreetFeature[] = [40, 140, 240].map((at, k) => ({ id: `hu-${k}`, type: 'speed-hump', at, across: ['pv-l', 'pv-r'], elementId: 'ELM-VSC-06' }))
const lights: SegmentItem[] = [{ type: 'street-light', offset: 0.5, spacing: 60, start: 20, label: 'Light' }]
const planted = (kind: Kind, s: 'l' | 'r'): Segment => ({ id: `pl-${s}`, type: 'furnishing', width: 0, label: 'Planter', items: kind === 'planters' ? [{ type: 'planter', start: s === 'l' ? 90 : 190 }] : [] })
const planterAt = (id: string, from: number, s: 'l' | 'r'): ShapeOverride => ({ id, type: 'chicane', from, to: from + 10, taper: 1, widths: { [`pl-${s}`]: 6, [`pv-${s}`]: 2 }, label: 'Planter' })

const commonway = (kind: Kind): StreetConfig => {
  if (kind === 'old') {
    return alley([edge('l', 1), { id: 'pv', type: 'shared-zone', width: 10, direction: 'outbound', label: 'One-way shared alley', shortLabel: 'Alley', mix: ['walker', 'sedan'] }, edge('r', 1)], { features: [mouth] })
  }
  return alley([
    planted(kind, 'l'),
    { id: 'pv-l', type: 'shared-zone', width: 8, label: 'Shared paving', shortLabel: 'Paving', items: lights, mix: ['walker'] },
    { id: 'dr', type: 'divider', surface: 'concrete', width: 4, label: 'Center drain', shortLabel: 'Drain' },
    { id: 'pv-r', type: 'shared-zone', width: 8, label: 'Shared paving', shortLabel: 'Paving', mix: ['sedan'] },
    planted(kind, 'r'),
  ], {
    features: [mouth, ...humps],
    overrides: kind === 'planters' ? [planterAt('p1', 85, 'l'), planterAt('p2', 185, 'r')] : [],
    sections: [
      { id: 'midblock', label: 'Midblock', at: 215 },
      { id: 'hump', label: 'At a hump', at: 140 },
      ...(kind === 'planters' ? [{ id: 'planter', label: 'At a planter', at: 90 }] : []),
    ],
  })
}

const own: Record<Kind, (c: StreetConfig) => string> = {
  planters: c => `A new alley at 10 mph, two-way, with one flush surface: 8 ft of paving, a 4 ft center drain and 8 ft of paving. Humps sit about 100 ft apart. A planter on one side, then on the other, leaves 14 ft clear; no source was found for this. A car and a person walking share it. The street's sidewalk runs level across the mouth, drawn as a raised strip. No walking path, detectable edge or parking. Right of way: ${rightOfWay(c)} ft.`,
  fire: c => `A new alley that homes rely on for fire access, at 10 mph. From one side: 8 ft of paving, a 4 ft center drain and 8 ft of paving, all flush. The full 20 ft stays clear, so there are no planters, only humps about 100 ft apart. If drivers still go over 15 mph, add humps. A car and a person walking share it, and the sidewalk runs level across the mouth. Right of way: ${rightOfWay(c)} ft.`,
  old: c => `An old, narrow alley kept as it is, run one way at 10 mph: a 10 ft shared surface with a 1 ft edge on each side. A car and a person walking share it, and the sidewalk runs level across the mouth. Below about 10 ft clear, an alley is for walking and handcarts only. The 10 ft line is the Commonway System's judgment; the edges are a drawing choice. No parking. Total width: ${rightOfWay(c)} ft.`,
}

const data: ViewerData = {
  id: 'LOC-ALY-02',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'kind',
      label: 'Kind of alley',
      options: [
        { id: 'planters', label: 'New, with planters', advice: 'preferred' },
        { id: 'fire', label: 'New, fire access' },
        { id: 'old', label: 'Old and narrow' },
      ],
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A two-way alley as New Jersey's state standard allows: 18 ft of paving in 22 ft, with a 2 ft graded edge on each side and no curbs. A truck is drawn on the paving. No sidewalk, drain, planting, slowing feature or speed is given. The 2 ft edges are worked out from the two totals. Florida's figures for traditional neighborhoods are narrower: at least 12 ft of paving in 20 ft. Right of way: ${rightOfWay(baseline)} ft.`,
      cite: [14, 18],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO's Commercial Alley: a 10 ft path in 20 ft of public land, flush, with a truck and a person walking sharing it. The drawing gives the path and the total; the even 5 ft edge on each side is worked out. NACTO gives 5 to 10 mph as an option, and would raise the alley mouth to sidewalk level. Drain position and fire access are not given. Right of way: ${rightOfWay(nacto)} ft.`,
      cite: [2, 6],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: Seattle's Commercial Alley. One flush 20 ft surface runs from building to building, with a truck and a person walking sharing it, and 26 ft of clear height overhead. Seattle's drawing gives no speed, drain or slowing feature, so none is drawn. Right of way: ${rightOfWay(seattle)} ft.`,
      cite: [15],
      config: seattle,
    },
    ...(['planters', 'fire', 'old'] as const).map((kind) => {
      const config = commonway(kind)
      return { id: 'commonway' as const, when: { kind }, description: own[kind](config), cite: kind === 'old' ? [7] : [16], config }
    }),
    {
      id: 'dutch',
      description: `No Dutch service alley with garages was found. The closest is a back path for walking, bikes and wheeled bins: in Den Helder, at least 4.9 ft (1.50 m) from wall to wall. A person walking and a person biking are drawn. A drain pipe runs under new and renewed paths, with gullies at most 82 ft (25 m) apart; the gullies are not drawn. No speed is given. Right of way: ${rightOfWay({ kind: 'street', segments: [{ id: 'pv', type: 'shared-zone', width: 4.9 }] })} ft.`,
      cite: [17],
      config: alley([{ id: 'pv', type: 'shared-zone', width: 4.9, surface: 'concrete', label: 'Back path', shortLabel: 'Path', mix: ['walker', 'cyclist'] }]),
    },
  ],
}

export default data
