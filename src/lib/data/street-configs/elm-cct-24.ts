import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteArea, SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Crash Cushion / End Terminal, ELM-CCT-24. Citation numbers are this page's
// own References. Generic shapes only: no product is named or imitated, and the
// state's approved list decides (docs/decisions.md, 2026-12-29).
//
// Sourced or decided:
//   bury the end in a cut slope where the roadside allows [1]; a crash-tested
//   terminal where a guardrail end in the clear zone can be hit head-on,
//   traffic counted both ways [1]; concrete ends: buried, terminal or cushion;
//   a sloped concrete end outside the clear zone or at 25 mph or less [2];
//   MASH [3]; state lists change [4]; side and shallow hits [5]; prompt repair
//   [5]; low-maintenance cushions at 25,000 a day or more, etc. [6].
// TYPICAL, not sourced: lane and shoulder widths, how long each end is, where
//   the barrier stands, and the bare ends of the "typical" versions.

type End = 'buried' | 'terminal' | 'cushion'
type Drawn = End | 'blunt'
const concrete = (end: End) => end === 'cushion'
const NAME: Record<Drawn, string> = { blunt: 'Bare end', buried: 'End buried in a slope', terminal: 'Crash-tested terminal', cushion: 'Crash cushion' }
const LONG: Record<Drawn, number> = { blunt: 12, buried: 25, terminal: 25, cushion: 20 }

// ---- Along the road: the barrier, its end, and a car that has left the lane.

const side = (end: Drawn, wall: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [{ id: 'g', type: 'grass', width: 62, z: 0, label: 'Roadside, seen along the road' }],
  things: [
    { id: 'run', type: wall ? 'concrete-barrier' : 'guardrail', side: true, x: 9, on: 'g', length: 18, label: wall ? 'Concrete barrier' : 'Guardrail' },
    // A bare concrete end is the wall itself, stopping.
    ...(end === 'blunt' && wall
      ? [{ id: 'end', type: 'concrete-barrier' as const, side: true, x: 24, on: 'g', length: 12, label: NAME.blunt }]
      : [{ id: 'end', type: 'barrier-end' as const, end, x: 18 + LONG[end] / 2, on: 'g', length: LONG[end], label: NAME[end] }]),
    { id: 'car', type: 'car', side: true, facing: 'left', x: 53, on: 'g' },
  ],
})

// ---- From above: the end faces the drivers in the near lane.

const TIP = 55
const plan = (end: Drawn, wall: boolean): SiteConfig => {
  const y = 39
  const long = end === 'blunt' ? 0 : LONG[end]
  const from = TIP + long
  const run = (x0: number, x1: number): SiteThing => wall
    ? { id: 'run', type: 'barrier-block', at: [(x0 + x1) / 2, y], size: x1 - x0, label: 'Concrete barrier', rank: 2 }
    : { id: 'run', type: 'guardrail', at: [(x0 + x1) / 2, y], facing: 'left', size: x1 - x0, label: 'Guardrail', rank: 2 }
  const things: SiteThing[] = [run(from, 130)]
  if (end === 'cushion')
    things.push({ id: 'end', type: 'cushion', at: [TIP + long / 2, y], facing: 'left', size: long, label: NAME.cushion, rank: 1 })
  else if (end !== 'blunt')
    things.push({ id: 'end', type: 'guardrail', at: [TIP + long / 2, y], facing: 'left', size: long, label: NAME[end], rank: 1 })
  const areas: SiteArea[] = end === 'buried'
    ? [{ id: 'slope', type: 'planting', box: [TIP - 8, 37, 22, 13], radius: 5, label: 'Cut slope', rank: 1 }]
    : []
  return {
    kind: 'site',
    size: [130, 54],
    streets: [{
      id: 'rd', along: 'x', at: 4, curbless: true, cast: 'none',
      segments: [
        { id: 'os', type: 'shoulder', width: 5 },
        { id: 'ln0', type: 'travel-lane', width: 11, direction: 'inbound' },
        { id: 'ln', type: 'travel-lane', width: 11, direction: 'outbound' },
        { id: 'sh', type: 'shoulder', width: 5 },
      ],
    }],
    areas: [
      ...areas,
      ...(end === 'blunt' ? [{ id: 'mark', type: 'marked' as const, box: [TIP - 5, 37, 8, 4] as [number, number, number, number], label: NAME.blunt, rank: 1 as const }] : []),
    ],
    things,
    figures: [{ who: 'sedan', at: [22, 27.5], turn: 270 }],
  }
}

const base = 'A typical example of a barrier with an untreated end, not from a source.'

const data: ViewerData = {
  id: 'ELM-CCT-24',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'road', label: 'On the road', kind: 'site-plan' },
  ],
  facets: [{
    id: 'end',
    label: 'End',
    default: 'buried',
    options: [
      { id: 'buried', label: 'Buried in a slope', advice: 'preferred', note: 'Where the roadside allows, this leaves nothing to hit end-on.' },
      { id: 'terminal', label: 'Terminal' },
      { id: 'cushion', label: 'Cushion' },
    ],
  }],
  configs: [
    ...(['buried', 'terminal'] as const).map(end => ({
      id: 'baseline' as const,
      when: { end },
      label: 'Bare end',
      description: `${base} A guardrail stops beside a rural road, its end inside the strip kept free for cars that leave the road. A bare barrier end can spear a vehicle that hits it head-on. Washington State requires a crash-tested terminal wherever a guardrail end like this can be hit head-on, counting traffic from both directions. Burying the end in a slope is better still. The lane widths and positions drawn are typical.`,
      cite: [1],
      config: plan('blunt', false),
      cutaway: side('blunt', false),
    })),
    {
      id: 'baseline',
      when: { end: 'cushion' },
      label: 'Bare end',
      description: `${base} A concrete barrier stops beside a rural road where a car leaving the lane can hit it head-on. Concrete does not give, so it stops a vehicle dead. Such an end needs a buried end, a guardrail terminal or a crash cushion. A simple sloped concrete end is accepted only outside the strip kept free for cars that leave the road, where traffic cannot hit it head-on, or at 25 mph or less. The widths drawn are typical.`,
      cite: [2],
      config: plan('blunt', true),
      cutaway: side('blunt', true),
    },
    {
      id: 'commonway',
      when: { end: 'buried' },
      description: 'The best end is no exposed end. Where the roadside allows, the end of the guardrail turns into a cut slope and is buried there, so a car that leaves the road has no end to hit head-on. It takes a slope close enough to reach, so it does not fit everywhere. Where it does not fit and the end can be hit head-on, a crash-tested terminal goes there instead. The guardrail still needs inspection and repair after hits. The lane widths, the slope and the length drawn are typical.',
      cite: [1],
      config: plan('buried', false),
      cutaway: side('buried', false),
    },
    {
      id: 'commonway',
      when: { end: 'terminal' },
      description: 'Where a guardrail end cannot be buried and can be hit head-on, it gets a crash-tested terminal, which takes up the force more slowly than a bare end. No product is shown: states keep lists of approved terminals, the lists change, and the current one decides which fits the speed and space. Tests are not the whole story. A 2015 task force found that one family of terminals had limits in side hits, shallow head-on hits and very hard hits. A damaged terminal needs prompt repair. The shape drawn is generic.',
      cite: [1, 3, 4, 5],
      config: plan('terminal', false),
      cutaway: side('terminal', false),
    },
    {
      id: 'commonway',
      when: { end: 'cushion' },
      description: 'A crash cushion stands in front of a fixed object, here the end of a concrete barrier, and folds to slow a car gradually. No product is shown: the state\'s current list of approved devices decides which fits the speed and space. The cheapest ones are usually destroyed by one hit. Washington wants a low-maintenance one at 25,000 vehicles a day or more, where more than one hit a year is expected, or where a ramp splits off. A damaged cushion may not work next time, so repair it promptly. The shape drawn is generic.',
      cite: [3, 5, 6],
      config: plan('cushion', true),
      cutaway: side('cushion', true),
    },
  ],
}

export default data
