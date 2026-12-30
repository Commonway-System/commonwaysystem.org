import type { Segment, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'
import { cableMedian, freeway, grass, inner, lanes, outer, total, VIEWS } from './fre-def-01'

// Expressway, FRE-EXP-02. Citation numbers are this page's own References.
//   Baseline: Florida's rural divided arterial [5]: 12 ft lanes, 10 ft outside
//     shoulders (5 paved), 8 ft inside (4 paved), 40 ft grass median, 40 ft
//     border from the outer lane to the property line.
//   NACTO and Complete Streets: the baseline unchanged; neither gives this road.
//   Commonway System: 12 ft lanes, 12 ft shoulders (10 paved) and the 60 ft
//     median for 60 mph and up from Florida's limited-access chapter [6]; 18 ft
//     of clear grass makes 30 ft with the shoulder, against Washington's 28 ft
//     clear zone at 55 mph [7]; a cable barrier and rumble strips (the
//     publication's own rules); a 16 ft underpass (Texas allows 14 to 16) [9].
//     The 30 ft of trees past the grass is typical and not drawn.
//   Dutch: a 1997 proposal drawing [8]. Lane lines are folded into the strips.
// Typical, not sourced: the side road's width and place.

const sideRoad: StreetFeature = { id: 'side', type: 'cross-street', at: 140, length: 24, crossStreet: { grade: 'level' }, label: 'Side road with stop signs' }
const underpass: StreetFeature = { id: 'side', type: 'cross-street', at: 140, length: 16, crossStreet: { grade: 'under', carries: 'path' }, label: 'Walk and bike underpass' }
const rightTurns: StreetFeature = { id: 'side', type: 'driveway', at: 140, length: 24, label: 'Side road, right turns only' }

const field = { left: 'field', right: 'field' } as const

const baseline = freeway({
  frontage: field,
  segments: [grass('gr-l', 30), outer('l', 10), ...lanes('l', 2), inner('l', 8), grass('md', 24, 'Open grass median', 'Median'), inner('r', 8), ...lanes('r', 2), outer('r', 10), grass('gr-r', 30)],
  features: [sideRoad],
})

function road(feature: StreetFeature): StreetConfig {
  // The clear grass is a planting strip here, so the right turn's apron paves it.
  const clear = (id: string): Segment => feature.type === 'driveway' ? { id, type: 'furnishing', width: 18, label: 'Clear grass', shortLabel: 'Grass' } : grass(id, 18)
  return freeway({
    frontage: field,
    undrawn: [30, 30],
    segments: [clear('gr-l'), outer('l', 12, true), ...lanes('l', 2), inner('l', 8, true), cableMedian(44), inner('r', 8, true), ...lanes('r', 2), outer('r', 12, true), clear('gr-r')],
    features: [feature],
  })
}

const SIDE = {
  closed: { feature: underpass, text: 'The side road is closed to cars at the edge of the highway, and a walking and biking path goes on under the road in a 16 ft wide underpass, with the roadway raised over it. Drivers need another way nearby.' },
  uturn: { feature: rightTurns, text: 'The side road may only turn right. Drivers who want to go left or straight turn right and come back at a median opening 400 to 800 ft away, past the edge of this drawing. For open rural stretches, with written reasons why a roundabout will not work.' },
  stop: { feature: sideRoad, text: 'The side road crosses every lane from a stop sign. This is highly discouraged: drivers have to cross four fast lanes, and crashes get worse as side road traffic grows.' },
}

const commonwayText = (side: keyof typeof SIDE) =>
  `An expressway between cities at 55 mph, the drawing's assumption; design speed equals the posted limit. From one side to the other: trees, not drawn, 18 ft of clear grass, a 12 ft shoulder, two 12 ft lanes and an 8 ft inside shoulder, then 44 ft of grass with a cable barrier, and the same in reverse. Rumble strips run beside the paved shoulders, the quieter wavy kind near homes. ${SIDE[side].text} Right of way: ${total(road(SIDE[side].feature))} ft.`

const dutchSide = (s: 'l' | 'r'): Segment[] => {
  const strips: Segment[] = [
    grass(`gr-${s}`, 18.2, 'Clear verge', 'Verge'),
    { id: `sv-${s}`, type: 'verge', surface: 'gravel', width: 6.4, label: 'Strengthened verge', shortLabel: 'Verge' },
    { ...outer(s, 1.6), label: 'Paved edge', shortLabel: 'Edge' },
  ]
  const paved: Segment = { ...inner(s, 2.6), label: 'Inside paved strip', shortLabel: 'Paved strip' }
  return s === 'l' ? [...strips, ...lanes(s, 2, 10.1), paved] : [paved, ...lanes(s, 2, 10.1), ...strips.reverse()]
}
const dutch = freeway({
  frontage: field,
  segments: [...dutchSide('l'), { id: 'md', type: 'divider', surface: 'gravel', width: 7.2, items: [{ type: 'guardrail' }], label: 'Median with steel guardrail', shortLabel: 'Guardrail' }, ...dutchSide('r')],
})

const data: ViewerData = {
  id: 'FRE-EXP-02',
  views: VIEWS,
  facets: [
    {
      id: 'side',
      label: 'At a side road',
      options: [
        { id: 'closed', label: 'Closed to cars', advice: 'preferred', note: 'A roundabout is the other first choice, near a town or where the road slows. It cannot be drawn on a straight stretch.' },
        { id: 'uturn', label: 'Right turns only' },
        { id: 'stop', label: 'Two-way stop', advice: 'highly-discouraged', note: 'Drivers from the side road cross several fast lanes. Nebraska found side crashes 71% more frequent where the main road had four divided lanes than two.' },
      ],
      why: { href: '#intersections-are-the-weak-point', label: 'Intersections' },
    },
  ],
  configs: [
    {
      id: 'baseline',
      description: `A rural divided highway on Florida's figures, at 55 mph, the drawing's assumption. From one side to the other: 30 ft of clear grass, a 10 ft shoulder, two 12 ft lanes, an 8 ft inside shoulder, 24 ft of open grass, then the same in reverse. A side road crosses all the lanes from a stop sign. No sidewalk, bike lane or barrier is drawn. Right of way: ${total(baseline)} ft.`,
      cite: [5],
      config: baseline,
    },
    {
      id: 'nacto',
      description: `NACTO gives no design for this road, so this drawing repeats the baseline: 30 ft of clear grass, a 10 ft shoulder, two 12 ft lanes and an 8 ft inside shoulder each side of a 24 ft open grass middle, at 55 mph, with a side road crossing from a stop sign. No sidewalk or bike lane is drawn. Right of way: ${total(baseline)} ft.`,
      config: baseline,
    },
    {
      id: 'complete-streets',
      description: `No Complete Streets figure was found for this road, so this repeats the baseline. The National Complete Streets Coalition's exception covers corridors where some users are barred, such as Interstates. It would not excuse an expressway where people may walk or bike. From one side to the other: clear grass, shoulder, two lanes, inside shoulder, open grass, then the same in reverse, at 55 mph, with a side road at a stop sign. Right of way: ${total(baseline)} ft.`,
      cite: [10],
      config: baseline,
    },
    ...(Object.keys(SIDE) as (keyof typeof SIDE)[]).map(side => ({
      id: 'commonway' as const,
      when: { side },
      description: commonwayText(side),
      cite: side === 'closed' ? [6, 7, 9] : [6, 7],
      config: road(SIDE[side].feature),
    })),
    {
      id: 'dutch',
      description: `No adopted Dutch drawing of this road was found. This is the closest: a 1997 proposal for a 62 mph (100 km/h) through road with no street-level intersections at all. From one side to the other: an 18.2 ft (5.55 m) clear verge, a 6.4 ft (1.95 m) strengthened verge, a paved edge, two lanes of about 10.1 ft including lines (9.8 ft, 3.00 m, between them), a paved strip and a 7.2 ft (2.2 m) median with a steel guardrail, then the same in reverse. There is no full emergency shoulder. Clear edge to clear edge: ${total(dutch)} ft.`,
      cite: [8],
      config: dutch,
    },
  ],
}

export default data
