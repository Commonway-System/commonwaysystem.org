import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Shared-Use Path, LOC-SUP-13. Every strip is drawn at one height.
// Citation numbers are this page's own References. Widths, by rung:
//   Baseline: a 10 ft path with 2 ft unpaved shoulders, Washington State's
//     minimums [2], in Clackamas County's 15 ft accessway [8]. The 0.5 ft
//     margins are worked out: (15 - 14) / 2. No crossing is drawn.
//   NACTO: 11 ft path, 2 ft clear each side [3]. 15 ft in all, worked out.
//   Complete Streets (a city guide): San Diego's multi-use path, 10, 2, 12, 2,
//     10 ft, a 36 ft right of way [12].
//   Commonway System (docs/decisions.md): 10 ft, 12 where busy, 8 only at a
//     tight spot; walkers split off above 300 people in the busiest hour. 2 ft
//     clear shoulders [1]. Split: 10 ft biking, 6 ft walking. The 3 ft divider
//     and the 6 ft of grass and trees outside are typical. The quiet street is
//     Default Local's 20 ft roadway, under a raised crossing with the path
//     going first. No posts, no center line.
//   Dutch: Alphen aan den Rijn's Ziendeweg path, section DP-6: 1.00, 3.50 and
//     1.00 m [13]. Its fence is drawn thin (type undecided in the source).
// Not sourced, drawn as typical: where the bench, crossing and lights sit,
// tree spacing.

const trees = [{ type: 'tree' as const, spacing: 30, start: 25 }]
const lights = { type: 'street-light' as const, spacing: 80, start: 10 }

const crossing: StreetFeature = { id: 'xs', type: 'cross-street', at: 120, length: 20, label: 'Raised crossing, path goes first', crossStreet: { raised: true, yields: 'road' } }

const street = (segments: Segment[], features: StreetFeature[] = [], frontage: StreetConfig['frontage'] = { left: 'lawn', right: 'lawn' }): StreetConfig => ({
  kind: 'street',
  curbless: true,
  length: 240,
  frontage,
  segments,
  features,
  sections: [{ id: 'midblock', label: 'Along the path', at: 40 }],
})
const total = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10

const verge = (id: string, width: number, items?: Segment['items']): Segment => ({ id, type: 'verge', width, label: 'Grass and trees', shortLabel: 'Grass', items })
const clear = (id: string, width = 2): Segment => ({ id, type: 'verge', width, surface: 'grass', label: 'Clear shoulder', shortLabel: 'Shoulder' })
const unpaved = (id: string): Segment => ({ id, type: 'verge', width: 2, surface: 'gravel', label: 'Unpaved shoulder', shortLabel: 'Shoulder' })
const path = (width: number, extra: Partial<Segment> = {}): Segment => ({ id: 'pt', type: 'path', width, marking: 'none', label: 'Shared path', shortLabel: 'Path', ...extra })

const baseline = street([
  { id: 'vg-l', type: 'verge', width: 0.5, label: 'Margin' },
  unpaved('sh-l'),
  path(10),
  unpaved('sh-r'),
  { id: 'vg-r', type: 'verge', width: 0.5, label: 'Margin' },
])

const nacto = street([
  { ...clear('sh-l'), items: [{ ...lights, offset: 0.3 }] },
  path(11),
  clear('sh-r'),
])

const sanDiego = street([
  verge('vg-l', 10, [...trees, lights]),
  unpaved('sh-l'),
  path(12),
  unpaved('sh-r'),
  verge('vg-r', 10, trees),
])

type Width = '10' | '12' | 'split' | '8'
function commonway(width: Width): StreetConfig {
  const way: Segment[] = width === 'split'
    ? [
        path(10, { label: 'Biking path', shortLabel: 'Biking', mix: ['cyclist', 'child-cyclist'] }),
        { id: 'dv', type: 'verge', width: 3, label: 'Planted divider', shortLabel: 'Divider' },
        { id: 'wk', type: 'sidewalk', width: 6, label: 'Walking path', shortLabel: 'Walking' },
      ]
    : [path(Number(width))]
  return street([
    verge('vg-l', 6, [...trees, lights]),
    clear('sh-l'),
    ...way,
    clear('sh-r'),
    verge('vg-r', 6, [{ type: 'bench', start: 40, offset: 1.5 }, { type: 'tree', spacing: 60, start: 70, offset: 3.5 }]),
  ], [crossing])
}

const dutch = street([
  { id: 'vg-l', type: 'verge', width: 3.3, label: 'Grass verge', shortLabel: 'Verge', items: [{ type: 'fence', offset: 0.5 }] },
  path(11.5, { marking: 'path-center-white', label: 'Two-way path', shortLabel: 'Path' }),
  { id: 'vg-r', type: 'verge', width: 3.3, label: 'Grass verge', shortLabel: 'Verge' },
], [], { left: 'field', right: 'field' })

const lead: Record<Width, string> = {
  '10': 'The path is 10 ft wide, for a short local link.',
  '12': 'The path is 12 ft wide, for a busy one.',
  'split': 'Walkers and riders are split, above 300 people in the busiest hour: a 10 ft biking path, a 3 ft planted divider (typical) and a 6 ft walking path.',
  '8': 'The path is 8 ft wide, only for a short, tight spot.',
}

const data: ViewerData = {
  id: 'LOC-SUP-13',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'width',
      label: 'Path width',
      options: [
        { id: '10', label: '10 ft', advice: 'preferred' },
        { id: '12', label: '12 ft, busy' },
        { id: 'split', label: 'Split', advice: 'preferred' },
        { id: '8', label: '8 ft', advice: 'discouraged', note: 'The Commonway System discourages 8 ft except for a short, tight spot.' },
      ],
      why: { href: '#width', label: 'Path widths' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A path in a county walkway easement, on state minimum widths. From left to right: a 0.5 ft margin, a 2 ft unpaved shoulder, a 10 ft asphalt path with no center line, a 2 ft shoulder and a 0.5 ft margin. The 10 ft and 2 ft are Washington State's minimums, and the 15 ft total is Clackamas County's least right of way. No road crossing is drawn. Right of way: ${total(baseline)} ft.`,
      cite: [2, 8],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO's widths for about 50 riders in the busiest hour. From left to right: 2 ft of clear space, an 11 ft shared path with no center line, and 2 ft of clear space. All paths are lit; lights are drawn in the left clear space at a typical spacing. NACTO accepts 10 ft where use is low. No road crossing is drawn. Right of way: ${total(nacto)} ft.`,
      cite: [3],
      config: nacto,
    },
    {
      id: 'complete-streets',
      description: `A city guide, not Complete Streets coalition policy: San Diego's preferred multi-use path. From left to right: 10 ft of grass and trees, a 2 ft unpaved shoulder, a 12 ft paved path, a 2 ft shoulder and 10 ft of grass and trees. Lights are at a walking scale. Where land is tight the guide allows narrower outer strips. No road crossing is drawn. Right of way: ${total(sanDiego)} ft.`,
      cite: [12],
      config: sanDiego,
    },
    ...(['10', '12', 'split', '8'] as const).map((width): ViewerData['configs'][number] => {
      const config = commonway(width)
      return {
        id: 'commonway',
        when: { width } as Record<string, string>,
        description: `${lead[width]} From left to right: 6 ft of grass and trees, 2 ft of clear shoulder, ${width === 'split' ? 'the biking path, divider and walking path' : 'the asphalt path'}, 2 ft of clear shoulder and 6 ft of grass with a bench. A quiet 20 ft street crosses: the crossing is raised, the path goes first and warning strips mark both edges. No posts and no center line. Design speed is 15 mph at most, 10 before the crossing. Right of way: ${total(config)} ft.`,
        cite: [1, 2],
        config,
      }
    }),
    {
      id: 'dutch',
      description: `A two-way path on a low dike beside the Ziendeweg in Alphen aan den Rijn, the Netherlands, from a preliminary design. From left to right: a 3.3 ft (1.00 m) grass verge with a fence, whose type was undecided, an 11.5 ft (3.50 m) asphalt path with a dashed white center line, and a 3.3 ft (1.00 m) grass verge. People walk on it where there is no footway. The dike's slopes are not drawn. Right of way: ${total(dutch)} ft.`,
      cite: [13],
      config: dutch,
    },
  ],
}

export default data
