import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { Segment, ViewerData } from '$lib/viewer/types'

// Traffic Barrier, ELM-TRB-23. Citation numbers are this page's own References.
//
// Sourced or decided:
//   mainly highways and rural roads; slower road first (Commonway's own step),
//   then remove, move, break away, shield [3]; room behind: cable 6 to 10 ft,
//   steel guardrail 5 ft (3 to 4 with closer posts), concrete set in the ground
//   none [4]; lower rail on curves and ramps (Commonway's own rule), 42% of
//   guardrail deaths in 2005 [7]; cable median results [8]; Sweden and the
//   Dutch ranking [9].
// TYPICAL, not sourced: lane, shoulder and median widths, the drop's depth,
//   the barrier's height and place, and the "without a lower rail" version.

type Kind = 'guardrail' | 'concrete' | 'cable'

// ---- Cut across the road, looking the way drivers go.

const cut = (kind: Kind, lower = true): CutawayConfig => {
  if (kind === 'guardrail') {
    return {
      kind: 'cutaway',
      ground: [
        { id: 'ln', type: 'road', width: 11, z: 0, label: 'Travel lane', shortLabel: 'Lane' },
        { id: 'sh', type: 'road', width: 5, z: 0, label: 'Shoulder' },
        { id: 'gr', type: 'grass', width: 11, z: 0, curb: { right: 'sloped' } },
        { id: 'drop', type: 'grass', width: 6, z: -4, label: 'Steep drop', shortLabel: 'Drop' },
      ],
      things: [
        { id: 'car', type: 'car', x: 5.5, on: 'ln', facing: 'left' },
        { id: 'bar', type: 'guardrail', x: 17, on: 'gr', facing: 'left', lowerRail: lower, label: lower ? 'Guardrail, lower rail' : 'Guardrail' },
      ],
      spans: [{ id: 'room', from: 18, to: 23, z: 4.5, label: 'Room behind', rank: 1 }],
      detail: { x: 17, z: 1.4, radius: 1.6 },
    }
  }
  const median = kind === 'cable' ? 20 : 2
  const mid = 5 + 11 + 4 + median / 2
  return {
    kind: 'cutaway',
    ground: [
      { id: 'os', type: 'road', width: 5, z: 0 },
      { id: 'ln0', type: 'road', width: 11, z: 0 },
      { id: 'is0', type: 'road', width: 4, z: 0 },
      { id: 'md', type: kind === 'cable' ? 'grass' : 'road', width: median, z: 0, label: kind === 'cable' ? 'Grass median' : undefined },
      { id: 'is', type: 'road', width: 4, z: 0 },
      { id: 'ln', type: 'road', width: 11, z: 0, label: 'Travel lane', shortLabel: 'Lane' },
      { id: 'sh', type: 'road', width: 5, z: 0 },
    ],
    things: [
      { id: 'car0', type: 'car', x: 10.5, on: 'ln0' },
      { id: 'car', type: 'car', x: 5 + 11 + 8 + median + 5.5, on: 'ln', facing: 'left' },
      { id: 'bar', type: kind === 'cable' ? 'cable-barrier' : 'concrete-barrier', x: mid, on: 'md', label: kind === 'cable' ? 'Cable barrier' : 'Concrete wall' },
    ],
    spans: kind === 'cable' ? [{ id: 'room', from: mid, to: mid + 10, z: 5.8, label: 'Room to bend', rank: 1 }] : [],
  }
}

// ---- From above: the same road. The barrier runs off both edges, so no end shows.

const lane = (id: string, direction: 'inbound' | 'outbound'): Segment => ({ id, type: 'travel-lane', width: 11, direction })
const shoulder = (id: string, width: number): Segment => ({ id, type: 'shoulder', width })

const plan = (kind: Kind): SiteConfig => {
  if (kind === 'guardrail') {
    return {
      kind: 'site',
      size: [120, 58],
      streets: [{ id: 'rd', along: 'x', at: 4, curbless: true, cast: 'none', segments: [shoulder('os', 5), lane('ln0', 'inbound'), lane('ln', 'outbound'), shoulder('sh', 5)] }],
      areas: [{ id: 'drop', type: 'marked', box: [0, 43, 120, 15], label: 'Steep drop', rank: 1 }],
      things: [{ id: 'bar', type: 'guardrail', at: [60, 37], facing: 'left', size: 120, label: 'Guardrail', rank: 1 }],
      figures: [{ who: 'sedan', at: [35, 28], turn: 270 }],
      spans: [{ id: 'room', from: [85, 38], to: [85, 43], label: 'Room behind', rank: 1 }],
    }
  }
  const cable = kind === 'cable'
  const median = cable ? 20 : 2
  const top = 2
  const mid = top + 5 + 11 + 4 + median / 2
  const height = top * 2 + 40 + median
  const things: SiteThing[] = cable
    ? [{ id: 'bar', type: 'bollard', size: 1, at: Array.from({ length: 20 }, (_, i): [number, number] => [3 + i * 6, mid]), label: 'Cable barrier', rank: 1 }]
    : [{ id: 'bar', type: 'barrier-block', at: [60, mid], size: 120, label: 'Concrete wall', rank: 1 }]
  const areas: SiteArea[] = cable ? [{ id: 'wire', type: 'marked', box: [0, mid - 0.2, 120, 0.4] }] : []
  return {
    kind: 'site',
    size: [120, height],
    streets: [
      { id: 'a', along: 'x', at: top, curbless: true, cast: 'none', segments: [shoulder('os', 5), lane('ln0', 'inbound'), shoulder('is0', 4), { id: 'md', type: cable ? 'verge' : 'median', width: median }, shoulder('is', 4), lane('ln', 'outbound'), shoulder('sh', 5)] },
    ],
    areas,
    things,
    figures: [{ who: 'sedan', at: [80, top + 10.5], turn: 90 }, { who: 'sedan', at: [35, height - top - 10.5], turn: 270 }],
    spans: cable ? [{ id: 'room', from: [63, mid], to: [63, mid + 10], label: 'Room to bend', rank: 1 }] : [],
  }
}

const first = 'Ask first whether the road could run slower, then whether the hazard can be removed, moved or made to break away. A barrier is the last step, mainly on highways and rural roads.'

const data: ViewerData = {
  id: 'ELM-TRB-23',
  views: [
    { id: 'side', label: 'Up close', kind: 'cutaway' },
    { id: 'road', label: 'On the road', kind: 'site-plan' },
  ],
  facets: [{
    id: 'type',
    label: 'Type',
    default: 'guardrail',
    options: [{ id: 'guardrail', label: 'Guardrail' }, { id: 'concrete', label: 'Concrete' }, { id: 'cable', label: 'Cable' }],
  }],
  configs: [
    {
      id: 'baseline',
      label: 'No lower rail',
      description: 'A typical steel guardrail on a rural road, not from a source: one rail on posts, beside a steep drop. A car that hits it is turned back before the drop. The rail leaves the posts bare underneath, where a sliding motorcyclist can strike them. In 2005, motorcyclists were 42% of United States guardrail deaths but about 3% of vehicles. About 5 ft behind the rail is left for it to bend. The lane and shoulder widths drawn are typical, and each end of a barrier needs its own treatment, which this drawing does not show.',
      cite: [4, 7],
      config: plan('guardrail'),
      cutaway: cut('guardrail', false),
    },
    {
      id: 'commonway',
      when: { type: 'guardrail' },
      description: `${first} Here a steel guardrail stands beside a steep drop, with 5 ft behind it to bend, or 3 to 4 ft with closer posts. On curves and ramps, Commonway's own rule adds a lower rail, which keeps a sliding motorcyclist away from the posts. No crash results for lower rails were found. The drawing shows a short piece of the rail; its ends need their own treatment. The widths are typical.`,
      cite: [1, 3, 4],
      config: plan('guardrail'),
      cutaway: cut('guardrail'),
    },
    {
      id: 'commonway',
      when: { type: 'concrete' },
      description: `${first} Here a concrete wall set in the ground divides opposing traffic on a highway. It needs no room behind it, since it does not bend. Precast concrete that is not anchored needs 6 ft, and anchored precast 2 ft. It is crash-tested for a level that matches the speed and the largest vehicle expected. Its ends need their own treatment, not shown here. The lane and shoulder widths drawn are typical.`,
      cite: [3, 4, 6],
      config: plan('concrete'),
      cutaway: cut('concrete'),
    },
    {
      id: 'commonway',
      when: { type: 'cable' },
      description: `${first} Here steel cable runs down a wide grass median, with 10 ft to bend; it needs 6 to 10 ft. In Illinois and Kentucky, adding it raised total crashes about 27% but cut injury crashes 22 to 24%. Where many motorcyclists ride or curves are sharp, designers compare it with a protected guardrail. The median and lane widths drawn are typical.`,
      cite: [3, 4, 8, 9],
      config: plan('cable'),
      cutaway: cut('cable'),
    },
  ],
}

export default data
