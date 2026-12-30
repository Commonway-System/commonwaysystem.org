import art from './art-def-01'
import { measureProfile } from '$lib/viewer/profile/compile'
import type { ProfileConfig } from '$lib/viewer/profile/types'
import type { ConfigEntry, ConfigId, Segment, StreetConfig, ViewerData } from '$lib/viewer/types'

// Grade-Separated Walk and Bike Crossing, INT-GSW-16, and Walk and Bike
// Overpass, INT-OVP-17 (int-ovp-17.ts). One walking and biking path crosses
// the Default Arterial (urban, one lane each way, art-def-01.ts, same
// version), under it or over it. Both pages offer both, so the climbs can be
// compared. NACTO has no underpass or bridge layout, so it is left out.
// Citation numbers are each page's own References (CITES below).
//
// Sourced or decided, underpass: headroom 10 ft (TxDOT, WisDOT, the page);
// Dutch 2.50 m (8.2 ft) with the road raised about 2 m (6.6 ft); inside width
// 14 ft (TxDOT 14 to 16), 16 ft (San Diego 14 to 16; Commonway, a 12 ft path
// with 2 ft each side); Dutch path 3.50 m (11.5 ft); slope 5% (TxDOT, San
// Diego); Commonway raises the road the whole way, so the path stays level.
// Overpass: clearance 17.5 ft (TxDOT, the page; Commonway sets none of its
// own), Dutch 4.50 m (14.8 ft, CROW as the page gives it); width 14 ft
// (WisDOT, San Diego); railing 54 in (the page; WisDOT prefers it), Dutch
// 1.30 m (4.3 ft).
// TYPICAL (not sourced): 3 ft of structure between the clearance and the
// surface above; San Diego's headroom and clearance (its guide gives none for
// these); the Dutch slope (5%), the Dutch 6.6 ft sidewalk; the San Diego
// railing; the 1 to 2 ft strips beside the path; the grass around it in the plan; the path's place in the plan.
//
// The drawing can't show: flared or sloping walls, a screen over the road, a median pier, stairs,
// switchback shapes, or the road's own approach ramps.

const PATH_AT = 120
const DEPTH = 3

type Rung = 'baseline' | 'complete-streets' | 'commonway' | 'dutch'
type Way = 'under' | 'over'
export type Page = 'gsw' | 'ovp'
const RUNG_IDS: Rung[] = ['baseline', 'complete-streets', 'commonway', 'dutch']
const WAYS: Way[] = ['under', 'over']

const road = (id: Rung): Segment[] => {
  const e = art.configs.find(c => c.id === (id as ConfigId) && (!c.when || (c.when.place === 'urban' && c.when.lanes === 'one')))!
  return (e.config as StreetConfig).segments.filter(s => s.width > 0)
}
/** No trees under a bridge deck. */
const treeless = (segments: Segment[]) => segments.map(s => ({ ...s, items: s.items?.filter(i => i.type !== 'tree') }))
/** Daylight into an underpass through a gap in the median. */
const openMedian = (segments: Segment[]) => segments.map((s): Segment => s.id === 'md' ? { id: 'md', type: s.type, width: s.width, variant: 'open', label: 'Open median', shortLabel: 'Open' } : s)

export function profileFor(rung: Rung, way: Way): ProfileConfig {
  const dutch = rung === 'dutch'
  const base = { kind: 'profile' as const, path: way, label: 'Arterial', depth: DEPTH, grade: 5, pathWidth: dutch ? 11.5 : 12 }
  if (way === 'over')
    return { ...base, segments: treeless(road(rung)), headroom: dutch ? 14.8 : 17.5, railing: dutch ? 4.3 : 4.5 }
  return {
    ...base,
    segments: rung === 'complete-streets' || rung === 'commonway' ? openMedian(road(rung)) : road(rung),
    headroom: dutch ? 8.2 : 10,
    level: rung === 'commonway' ? 13 : dutch ? 6.6 : 0,
  }
}

const roadWidth = (rung: Rung) => Math.round(road(rung).reduce((t, s) => t + s.width, 0) * 10) / 10

function plan(rung: Rung, way: Way): StreetConfig {
  const dutch = rung === 'dutch'
  const side = way === 'over' || rung === 'baseline' ? 1 : 2
  const edge = (id: string): Segment => ({ id, type: 'divider', width: side, label: 'Clear edge', shortLabel: 'Edge' })
  // Ground either side of the path, so the road can be seen crossing it.
  const grass = (id: string): Segment => ({ id, type: 'verge', width: 20, label: 'Grass' })
  const shared: Segment = { id: 'pt', type: 'path', width: 12, label: 'Shared path', shortLabel: 'Path', mix: ['cyclist', 'walker', 'cyclist'] }
  return {
    kind: 'street',
    length: 240,
    curbless: true,
    frontage: { left: 'lawn', right: 'lawn' },
    segments: dutch
      ? [
          grass('gr-l'),
          { id: 'pt', type: 'path', width: 11.5, surface: 'red', marking: 'path-center-white', label: 'Two-way bike path', shortLabel: 'Bike path', mix: ['cyclist', 'cyclist'] },
          { id: 'wk', type: 'sidewalk', width: 6.6, label: 'Sidewalk' },
          grass('gr-r'),
        ]
      : [grass('gr-l'), edge('ed-l'), shared, edge('ed-r'), grass('gr-r')],
    features: [{ id: 'xs', type: 'cross-street', at: PATH_AT, length: roadWidth(rung), crossStreet: { grade: way === 'under' ? 'over' : 'under' }, label: way === 'under' ? 'Arterial passes overhead' : 'Arterial below the bridge' }],
  }
}

/** Each page's own References numbers. */
const CITES: Record<Page, Record<Rung, Record<Way, number[]>>> = {
  gsw: {
    'baseline': { under: [2, 8], over: [2, 7, 8] },
    'complete-streets': { under: [15], over: [15] },
    'commonway': { under: [5, 10], over: [7, 8] },
    'dutch': { under: [3, 5], over: [6] },
  },
  ovp: {
    'baseline': { under: [4, 6], over: [2, 4, 6] },
    'complete-streets': { under: [15], over: [15] },
    'commonway': { under: [4, 11], over: [2, 6] },
    'dutch': { under: [5, 8], over: [3] },
  },
}

const feet = (n: number) => `${Math.round(n * 10) / 10} ft`
const climbOf = (rung: Rung, way: Way) => measureProfile(profileFor(rung, way)).climb
const rampOf = (rung: Rung, way: Way) => Math.round(measureProfile(profileFor(rung, way)).ramp)

function describe(rung: Rung, way: Way): string {
  const climb = feet(climbOf(rung, way))
  const ramp = rampOf(rung, way)
  const wide = feet(roadWidth(rung))
  const other = way === 'under'
    ? `An overpass for the same street would climb ${feet(climbOf(rung, 'over'))}, on ramps of about ${rampOf(rung, 'over')} ft.`
    : climbOf(rung, 'under')
      ? `An underpass for the same street climbs ${feet(climbOf(rung, 'under'))}, on ramps of about ${rampOf(rung, 'under')} ft.`
      : 'An underpass with the road raised over a level path climbs 0 ft.'
  if (way === 'under') {
    switch (rung) {
      case 'baseline':
        return `An underpass, from Texas and Wisconsin figures. The Arterial (${wide}) stays at ground level and the path does all the work. A person walks or rides down a 5 percent ramp about ${ramp} ft long, passes under the road, and climbs the same ramp on the far side: a climb of ${climb}. No one stops for traffic. Inside, 10 ft of headroom and 14 ft of width, with flared entrances (not drawn) and lights. The 3 ft of bridge is typical. ${other}`
      case 'complete-streets':
        return `An underpass under Raleigh's ${wide} street, with widths and lighting from San Diego's city guide, not coalition policy. The road stays at ground level. A person goes down about ${ramp} ft at 5 percent, passes under, and climbs ${climb} back out. No one stops for traffic. It is 16 ft wide (San Diego asks for 14 to 16, and more past 60 ft long), with a gap in the median for daylight. The 10 ft headroom is typical. ${other}`
      case 'commonway':
        return `An underpass with the road raised 13 ft, so the path stays level: a climb of ${climb}. A person walks or rides straight through, with no ramp and no stop, and sees the far exit on the way in. The street's ${wide} carries over on the bridge, and drivers climb instead, on approach ramps about 260 ft long each side (typical, not drawn). Inside, 16 ft wide with 10 ft of headroom, daylight through the median, and no niches. Walls that slope outward are not drawn. ${other}`
      case 'dutch':
        return `A Dutch bicycle underpass that splits the change. The road rises 6.6 ft (about 2 m), and the path dips ${climb}, on ramps about ${ramp} ft long. A person rides down, passes under with 8.2 ft (2.5 m) of headroom, and climbs ${climb} back up, with no stop. The bike path is 11.5 ft (3.5 m), with a sidewalk beside it, drawn at 6.6 ft. The sidewalk width and the 5 percent slope are typical. Walls slope outward in the source; drawn straight. ${other}`
    }
  }
  switch (rung) {
    case 'baseline':
      return `A bridge over the Arterial (${wide}), from Texas and Wisconsin figures, with the road left at ground level. A person climbs a 5 percent ramp about ${ramp} ft long, crosses ${climb} up, and comes down another ramp: a climb of ${climb}. No one stops for traffic. The bridge clears trucks by 17.5 ft and is 14 ft wide, with a 54 in railing. A screen over the road, where thrown objects are a risk, is not drawn. ${other}`
    case 'complete-streets':
      return `A bridge over Raleigh's ${wide} street, with widths from San Diego's city guide, not coalition policy. A person climbs about ${ramp} ft of ramp at 5 percent, crosses and comes down: a climb of ${climb}. No one stops for traffic. San Diego asks for at least 14 ft of width where people bike. The 17.5 ft clearance and 54 in railing are typical here, since that guide gives neither. ${other}`
    case 'commonway':
      return `A bridge over the Arterial (${wide}). The Commonway System discourages this on a bike route. A person climbs a ramp about ${ramp} ft long at 5 percent, crosses and comes down: a climb of ${climb}. No one stops for traffic. The 12 ft path has 1 ft each side, with a 54 in railing. The 17.5 ft clearance is Texas's figure. ${other}`
    case 'dutch':
      return `A Dutch bicycle bridge over a city street in Utrecht's layout, with the road at ground level. A person rides up a ramp about ${ramp} ft long, crosses and rides down: a climb of ${climb}. No one stops for traffic. The bridge clears the road by 14.8 ft (4.50 m), with an 11.5 ft (3.5 m) bike path, a sidewalk (6.6 ft, typical) and a railing 4.3 ft (1.30 m) high. The 5 percent slope is typical. ${other}`
  }
}

export function gradeSeparation(page: Page): ViewerData {
  const first: Way = page === 'gsw' ? 'under' : 'over'
  const why = page === 'gsw'
    ? { href: '#design-notes', label: 'Why underpass first' }
    : { href: '#when-an-overpass-is-the-right-call', label: 'When an overpass is right' }
  return {
    id: page === 'gsw' ? 'INT-GSW-16' : 'INT-OVP-17',
    views: [
      { id: 'side', label: 'Side view', kind: 'profile' },
      { id: 'plan', label: 'Top down', kind: 'plan' },
    ],
    facets: [{
      id: 'way',
      label: 'Under or over',
      default: first,
      options: [
        { id: 'under', label: 'Underpass', advice: 'preferred' },
        { id: 'over', label: 'Overpass', advice: 'discouraged', note: 'The Commonway System discourages a bridge over a street-level road on a bike route. People climb much farther.' },
      ],
      why,
    }],
    configs: RUNG_IDS.flatMap(rung => WAYS.map((way): ConfigEntry => ({
      id: rung,
      when: { way },
      description: describe(rung, way),
      cite: CITES[page][rung][way],
      config: plan(rung, way),
      profile: profileFor(rung, way),
    }))),
  }
}

export default gradeSeparation('gsw')
