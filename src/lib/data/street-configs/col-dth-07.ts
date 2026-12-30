import type { ConfigEntry, Segment, ShapeOverride, StreetConfig, StreetFeature, ViewerData } from '$lib/viewer/types'

// Downtown Thoroughfare, COL-DTH-07.
// Citation numbers are this page's own References (the CITE table below holds
// every one used, so a renumbering is a change in one place). Sourced widths,
// per side from the building in:
//   Baseline: 8 ft curb lane, the desirable parking width [33]; the rest typical
//     (10 ft sidewalk, 4 ft furnishing strip, 12 ft lanes, the top of the usual
//     range), with PROWAG's detectable warnings [14].
//   NACTO: 10 ft lanes, 7 ft curb lane [6]; 10 ft sidewalk, inside its 8 to
//     12 ft downtown range [15]; 7 ft one-way bike lane, inside its 6 to 9 ft,
//     3 ft buffer beside parking, and 13 ft for a two-way lane [7]. The 3 ft
//     buffer is kept where nothing parks (its minimum there is 2 ft).
//   Complete Streets: the coalition gives no widths [9], so this rung is a CITY
//     GUIDE, Minneapolis's Downtown Core [10]: 2 ft frontage, 8 to 10 ft
//     sidewalk (drawn at 10), 6 ft furnishing, 8 ft curbside zone; its bike
//     lane guide [22]: sidewalk level, 6 to 7 ft one-way (drawn at 6), 10 to
//     12 ft two-way (drawn at 12), a 3 ft buffer from the curb beside parking
//     or loading and typically 2 ft where there is none; 10 ft lanes [40].
//   Commonway System: 2 ft frontage and 10 ft sidewalk [16], 6 ft frontage with
//     dining [17], a detectable edge between walking and riding [22] (1 ft is
//     this publication's width; 0.5 ft is the usual one), 7 ft one-way and
//     12 ft two-way bike lanes [13], 6 ft furnishing strip including the curb
//     [10, 16], 8 ft bays [10, 33], 10 ft lanes, 11 ft for buses [6].
//   Dutch: 6.50 m roadway on an important bus route, brick, no center line
//     [11]; 2.50 m cycle track [32]; sidewalk and strip widths typical.
// Loading bays are 40 ft long [25]; the accessible space is 13 by 24 ft [14];
// parking stops 20 ft before a crosswalk [12].
// Not sourced, drawn as typical: tree, light and post spacing, table spacing,
// where the bays and the crosswalk sit, the curb extensions' and bays' tapers,
// and the 10 ft center turn lane.
//
// The accessible space is drawn on every US rung, since the 13 ft width is a
// federal guideline: the 8 ft (or 7 ft) curb lane widens over its length into
// the furnishing strip, and where that isn't enough, into the sidewalk. A bike
// lane between the two bends with it. On the Commonway System rung the curb is
// planted between the bays, so no curb extension override is needed there; on
// the other rungs the curb lane stays open at street level, with painted bays.
//
// FHWA's crossing table [12] lists raised crosswalks only on two- and
// three-lane streets under 9,000 vehicles a day, so the four-lane choices get
// a marked crosswalk at street level. The refuge island or signal they need
// is said in words: an island needs a median, which this layout doesn't have.
//
// The Dutch reference draws a 30 km/h distributor road (GOW30) that keeps its
// separate cycle tracks. The guide's own ideal is bike lanes on the roadway.
//
// The bus stop choice (Kevin, 2026.12.30) is on the Commonway System rung only:
// a 10 ft boarding island on the left side, past the crossing for traffic going
// that way. The locked rules set the rest: a refuge island first and at least
// 20 ft before the stop, a 24 ft flat table where buses run, and a 5 ft bike lane
// behind the island. Beside the island the sidewalk narrows from 10 to 8 ft; a
// two-way bike lane keeps 12 ft, so the island there is 8 ft.
//
// Every combination is built from the side() and lanes() parts below; segment
// ids are the same in all of them, so "what changed" lines up.

/** This page's reference numbers. */
const CITE = {
  laneWidth: 6,
  bikeLanes: 7,
  coalition: 9,
  minneapolis: 10,
  gow30: 11,
  crossings: 12,
  florida: 13,
  prowag: 14,
  walkZones: 15,
  boston: 16,
  seattle: 17,
  minneapolisBikes: 22,
  denver: 25,
  maastricht: 32,
  curbLaneWidth: 33,
  minneapolisLanes: 40,
} as const

type Side = 'l' | 'r'
type Curb = 'none' | 'loading' | 'parking-right' | 'parking-both'
type Lanes = 'two' | 'turn' | 'transit' | 'general'
type Dining = 'off' | 'on'
type Bikeway = 'one-way' | 'two-way-left'
type Stop = 'off' | 'on'
type Rung = 'baseline' | 'nacto' | 'complete-streets' | 'commonway'

const CURBS: Curb[] = ['none', 'loading', 'parking-right', 'parking-both']
const LANES: Lanes[] = ['two', 'turn', 'transit', 'general']
const DINING: Dining[] = ['off', 'on']
const BIKEWAYS: Bikeway[] = ['one-way', 'two-way-left']
const STOPS: Stop[] = ['off', 'on']

/** Curb lane, one-way and two-way bike lane widths by rung. */
const CURB_WIDTH: Record<Rung, number> = { 'baseline': 8, 'nacto': 7, 'complete-streets': 8, 'commonway': 8 }
const BIKE_WIDTH: Record<Rung, [number, number]> = { 'baseline': [0, 0], 'nacto': [7, 13], 'complete-streets': [6, 12], 'commonway': [7, 12] }

const parkedOn = (c: Curb, s: Side) => c === 'parking-both' || (c === 'parking-right' && s === 'r')
/** Whether a side has a curb lane or bays at all. */
const curbOn = (c: Curb, s: Side) => parkedOn(c, s) || (c === 'loading' && s === 'r')
const hasBike = (rung: Rung, w: Bikeway, s: Side) => rung !== 'baseline' && (w === 'one-way' || s === 'l')
const isFourLane = (l: Lanes) => l === 'transit' || l === 'general'

// Along the street, ft: the loading bay (its truck stands at the midblock cut), the accessible
// space, and the crosswalk, whose edges are at 195 and 205.
const LOADING = { use: 'loading' as const, at: 76, length: 40 }
const ACCESSIBLE = { use: 'accessible' as const, at: 153, length: 24 }
const ACCESSIBLE_WIDTH = 13
/** The boarding island, and the refuge island the crossing gets with it. */
const STOP = { from: 104, to: 154 }
const REFUGE = { from: 185, to: 215 }

const planting = (s: Side, width: number): Segment => ({ id: `fs-${s}`, type: 'furnishing', width, items: [{ type: 'tree', spacing: 30 }, { type: 'street-light', spacing: 60, start: 15 }] })

/** One side of the street, from the building in to the travel lanes. */
function side(rung: Rung, s: Side, curb: Curb, bikeway: Bikeway, dining: Dining): Segment[] {
  const cw = rung === 'commonway'
  const tw = bikeway !== 'one-way'
  const bike = hasBike(rung, bikeway, s)
  const frontage: Segment = { id: `fz-${s}`, type: 'frontage-zone', width: dining === 'on' ? 6 : 2, ...(dining === 'on' ? { variant: 'dining' } : {}) }
  const walk: Segment = { id: `sw-${s}`, type: 'sidewalk', width: 10 }
  const lane: Segment = {
    id: `bk-${s}`,
    type: 'protected-bike-lane',
    width: BIKE_WIDTH[rung][tw ? 1 : 0],
    direction: tw ? 'both' : s === 'l' ? 'inbound' : 'outbound',
    ...(cw ? { elementId: 'ELM-PBL-37' } : {}),
    ...(rung === 'nacto'
      ? (tw ? { label: 'Two-way bike lane', shortLabel: 'Bike lane' } : {})
      : { level: cw ? 'intermediate' as const : 'sidewalk' as const, label: tw ? 'Raised two-way bike lane' : 'Raised bike lane', shortLabel: 'Bike lane' }),
  }
  const bays = curb === 'loading' && s === 'r'
  const pk: Segment = {
    id: `pk-${s}`,
    type: 'parking',
    width: CURB_WIDTH[rung],
    ...(cw ? { level: 'intermediate' as const, surface: 'brick' as const } : {}),
    ...(bays ? { bays: [LOADING, ACCESSIBLE], ...(cw ? {} : { betweenBays: 'street' as const }) } : { marking: 'stalls' as const }),
  }
  // A curb extension's planting, zero wide until the override grows it. The
  // Commonway System's bays are planted between, so they need none.
  const extension: Segment[] = (cw && !bays) || rung === 'complete-streets' ? [{ id: `ce-${s}`, type: 'furnishing', width: 0, label: 'Curb extension' }] : []
  const curbLane = curbOn(curb, s) ? [...extension, pk] : []
  switch (rung) {
    case 'baseline':
      return [walk, planting(s, 4), ...curbLane]
    case 'nacto':
      // Flexible posts in the buffer wherever parked cars don't fill the curb lane.
      return [walk, planting(s, 4), ...(bike ? [lane, { id: `buf-${s}`, type: 'buffer' as const, width: 3, ...(parkedOn(curb, s) ? {} : { items: [{ type: 'bollard' as const, spacing: 10, start: 5 }] }) }] : []), ...curbLane]
    case 'complete-streets':
      return [frontage, walk, planting(s, 6), ...(bike ? [lane, { id: `buf-${s}`, type: 'buffer' as const, width: curbOn(curb, s) ? 3 : 2, level: 'sidewalk' as const, surface: 'concrete' as const }] : []), ...curbLane]
    case 'commonway':
      return [frontage, walk, ...(bike ? [{ id: `de-${s}`, type: 'curb' as const, width: 1, variant: 'detectable-edge', label: 'Detectable edge', shortLabel: 'Edge' }, lane] : []), planting(s, 6), ...curbLane]
  }
}

function lanes(rung: Rung, l: Lanes, stop: Stop): Segment[] {
  const width = rung === 'baseline' ? 12 : 10
  const bus = stop === 'on' ? { vehicle: 'bus' as const } : {}
  const inner: Segment[] = [
    { id: 'ln-l', type: 'travel-lane', width, direction: 'inbound', ...(isFourLane(l) ? {} : bus) },
    // Zero wide except at the crossing, where the refuge island opens it.
    ...(stop === 'on' ? [{ id: 'md-c', type: 'buffer' as const, width: 0, level: 'sidewalk' as const, surface: 'pavers' as const, label: 'Refuge island', shortLabel: 'Refuge' }] : []),
    ...(l === 'turn' ? [{ id: 'tn', type: 'turn-lane' as const, width: 10, direction: 'both' as const, label: 'Center turn lane', shortLabel: 'Turn lane' }] : []),
    { id: 'ln-r', type: 'travel-lane', width, direction: 'outbound' },
  ]
  if (l === 'transit')
    return [{ id: 'tl-l', type: 'transit-lane', width: 11, direction: 'inbound', ...bus }, ...inner, { id: 'tl-r', type: 'transit-lane', width: 11, direction: 'outbound' }]
  if (l === 'general')
    return [{ id: 'lx-l', type: 'travel-lane', width: 10, direction: 'inbound', ...bus }, ...inner, { id: 'lx-r', type: 'travel-lane', width: 10, direction: 'outbound' }]
  return inner
}

function street(rung: Rung, curb: Curb, l: Lanes, dining: Dining, bikeway: Bikeway, stop: Stop): StreetConfig {
  const island: Segment[] = stop === 'on' ? [{ id: 'ba-l', type: 'sidewalk', width: 0, label: 'Boarding island', shortLabel: 'Island', items: [{ type: 'transit-shelter', spacing: 1000, start: 129 }] }] : []
  const segments = [...side(rung, 'l', curb, bikeway, dining), ...island, ...lanes(rung, l, stop), ...side(rung, 'r', curb, bikeway, dining).reverse()]
  const width = (id: string) => segments.find(s => s.id === id)?.width ?? 0
  const raised = rung === 'commonway' && !isFourLane(l)
  const crosswalk: StreetFeature = { id: 'xw', type: raised ? 'raised-crosswalk' : 'crosswalk', at: 200, length: stop === 'on' && raised ? 24 : 10, detectableWarnings: true }
  const overrides: ShapeOverride[] = []
  if (curb === 'loading') {
    // The accessible space takes what it needs from the furnishing strip, then the sidewalk.
    const need = ACCESSIBLE_WIDTH - width('pk-r')
    const fromStrip = Math.min(need, width('fs-r') - (width('fs-r') > 4 ? 1 : 0))
    const widths: Record<string, number> = { 'pk-r': ACCESSIBLE_WIDTH, 'fs-r': width('fs-r') - fromStrip }
    if (need > fromStrip)
      widths['sw-r'] = width('sw-r') - (need - fromStrip)
    // A bike lane beside the curb lane bends around it, so the change is gentler.
    const bends = rung !== 'commonway' && hasBike(rung, bikeway, 'r')
    overrides.push({ id: 'ax', type: 'wide-bay', from: ACCESSIBLE.at - ACCESSIBLE.length / 2, to: ACCESSIBLE.at + ACCESSIBLE.length / 2, taper: bends ? 10 : 4, widths, label: 'Accessible space, widened toward the sidewalk' })
  }
  // Curb extensions at the crosswalk: parking ends 20 ft before each edge (195 and 205 ft).
  const extended = (['l', 'r'] as Side[]).filter(s => segments.some(sg => sg.id === `ce-${s}`))
  if (extended.length) {
    const widths = Object.fromEntries(extended.flatMap(s => [[`pk-${s}`, 0], [`ce-${s}`, width(`pk-${s}`)]]))
    overrides.push({ id: 'ce', type: 'curb-extension', from: 181, to: 219, taper: 6, widths, elementId: 'ELM-CBE-02' })
  }
  if (stop === 'on') {
    const parked = curb === 'parking-both'
    // The refuge island takes 4 ft of planting from each side, or the turn lane's place
    // (loading bays are planted between, so there it comes from the furnishing strip).
    const strip = (s: Side) => (curb === 'loading' ? ['fs'] : ['ce', 'pk', 'fs']).map(k => `${k}-${s}`).find(id => segments.some(sg => sg.id === id))!
    const taken = (s: Side) => strip(s) === `ce-${s}` ? { [strip(s)]: width(`pk-${s}`) - 4 } : { [strip(s)]: width(strip(s)) - 4 }
    overrides.push(
      { id: 'ri', type: 'median-start', ...REFUGE, taper: 10, widths: l === 'turn' ? { 'md-c': 10, 'tn': 0 } : { 'md-c': 8, ...taken('l'), ...taken('r') }, label: 'Refuge island' },
      {
        id: 'bs',
        type: 'curb-extension',
        ...STOP,
        taper: 8,
        widths: parked ? { 'pk-l': 0, 'fs-l': 4, 'ba-l': 10 } : { 'fs-l': 0, 'sw-l': 8, ...(bikeway === 'one-way' ? { 'bk-l': 5, 'ba-l': 10 } : { 'ba-l': 8 }) },
        label: 'Bus stop',
      },
    )
  }
  const islandCrossings: StreetFeature[] = stop === 'on'
    ? [STOP.from + 6, STOP.to - 6].map((at, k) => ({ id: `ix-${k}`, type: 'raised-crosswalk' as const, at, length: 8, across: ['bk-l'], detectableWarnings: true }))
    : []
  return {
    kind: 'street',
    frontage: { left: 'buildings', right: 'buildings' },
    segments,
    features: [crosswalk, ...islandCrossings],
    ...(overrides.length ? { overrides } : {}),
    sections: [
      { id: 'midblock', label: 'Midblock', at: 80 },
      ...(curb === 'loading' ? [{ id: 'accessible', label: 'At the accessible space', at: ACCESSIBLE.at }] : []),
      ...(stop === 'on' ? [{ id: 'stop', label: 'At the bus stop', at: 129 }] : []),
      { id: 'crossing', label: 'At the crosswalk', at: 200 },
    ],
  }
}

const totalWidth = (c: StreetConfig) => Math.round(c.segments.reduce((t, s) => t + s.width, 0) * 10) / 10
const rightOfWay = (c: StreetConfig) => `Right of way: ${totalWidth(c)} ft.`

interface Said { text: string, cite: number[] }

/** What the curb lane or bays are for, on any US rung. */
function curbText(rung: Rung, curb: Curb, bikeway: Bikeway): Said {
  const cw = rung === 'commonway'
  const w = CURB_WIDTH[rung]
  if (curb === 'none')
    return { text: 'There are no curb bays and no on-street parking.', cite: [] }
  const widthCite = rung === 'nacto' ? CITE.laneWidth : rung === 'baseline' ? CITE.curbLaneWidth : CITE.minneapolis
  const brick = cw ? ', in brick raised partway to sidewalk height' : ''
  if (curb === 'loading') {
    const bends = !cw && hasBike(rung, bikeway, 'r')
    const taken = rung === 'baseline'
      ? 'all of the furnishing strip and 1 ft of the sidewalk'
      : rung === 'nacto' ? 'all of the furnishing strip and 2 ft of the sidewalk, which stays 8 ft wide there' : '5 ft of the furnishing strip, so no trees stand there'
    const between = cw
      ? 'Between the bays, and for 20 ft before the crosswalk, the curb is planted at sidewalk height as a curb extension.'
      : `The rest of the curb lane is drawn empty${rung === 'complete-streets' ? ', and a planted curb extension takes its place at the crosswalk' : ''}.`
    return {
      text: `On the right side, an ${w} ft curb ${cw ? 'zone' : 'lane'} holds two marked bays${brick}: a loading bay 40 ft long, with a box truck in it, and one accessible space 24 ft long and 13 ft wide. The accessible space gets its width from ${taken}${bends ? ', and the bike lane bends around it' : ''}. ${between}`.replace('an 7 ft', 'a 7 ft'),
      cite: [widthCite, CITE.denver, CITE.prowag, ...(rung === 'baseline' ? [] : [CITE.crossings])],
    }
  }
  const both = curb === 'parking-both'
  const where = both ? 'on both sides' : 'on the right side only'
  const end = rung === 'commonway' || rung === 'complete-streets'
    ? 'Parking stops 20 ft before the crosswalk, where a planted curb extension takes its place.'
    : 'Parking should stop 20 ft before the crosswalk, by paint and signs, since no curb is built there.'
  return {
    text: `Short-stay parking, ${w} ft wide${brick}, runs ${where}. The Commonway System ${both ? 'strongly discourages' : 'discourages'} it: loading and accessible spaces come first. Marked parking must include accessible spaces, not drawn here. ${end}`,
    cite: [widthCite, CITE.prowag, CITE.crossings],
  }
}

/** The caution every two-way bike lane carries. */
const TWO_WAY = 'The Commonway System discourages two-way bike lanes: drivers turning across one look for riders coming the usual way and miss the ones coming the other way. The right side has no bike lane.'

/** The bus stop choice, Commonway System rung only. */
function stopText(curb: Curb, bikeway: Bikeway): string {
  const where = curb === 'parking-both'
    ? 'The island takes the place of the parking there.'
    : bikeway === 'one-way'
      ? 'Beside it the bike lane narrows to 5 ft and the sidewalk to 8 ft.'
      : 'It is 8 ft wide rather than 10 because the two-way bike lane keeps its 12 ft, and the sidewalk narrows to 8 ft beside it.'
  return `On the left side the bus stops in its lane at a boarding island${bikeway === 'one-way' || curb === 'parking-both' ? ' 10 ft wide' : ''}, past the crosswalk, and the bike lane passes behind. ${where} Raised crossings near each end of the island take people over the bike lane, and riders yield.`
}

function crosswalkText(rung: Rung, l: Lanes, stop: Stop): Said {
  const warnings = `${rung === 'baseline' ? 'Yellow' : 'The crosswalk stripes continue across every bike lane, and yellow'} detectable warning strips mark where people step off the sidewalk.`
  if (rung !== 'commonway')
    return { text: `The crosswalk is painted, at street level. ${warnings}`, cite: [CITE.prowag] }
  if (stop === 'on')
    return {
      text: `${isFourLane(l) ? 'The crosswalk is marked but not raised, because federal guidance lists raised crosswalks only on two- and three-lane streets under 9,000 vehicles a day.' : 'The crosswalk is a raised table 24 ft long, gentle enough for buses.'} A refuge island ${l === 'turn' ? '10' : '8'} ft wide lets people cross one direction of traffic at a time. ${warnings}`,
      cite: [CITE.crossings, CITE.prowag],
    }
  return isFourLane(l)
    ? { text: `The crosswalk is marked but not raised: federal guidance lists raised crosswalks only on two- and three-lane streets under 9,000 vehicles a day. A four-lane street needs a signal or a refuge island at its crossings; neither is drawn. ${warnings}`, cite: [CITE.crossings, CITE.prowag] }
    : { text: `The crosswalk is raised to sidewalk height, with a short ramp on each side that slows drivers. ${warnings}`, cite: [CITE.crossings, CITE.prowag] }
}

const LANE_TEXT: Record<Lanes, string> = {
  two: 'Two 10 ft travel lanes, one each way, at 20 mph.',
  turn: 'Three lanes at 20 mph: a 10 ft travel lane each way and a 10 ft center turn lane, a typical width.',
  transit: 'Four lanes at 20 mph: a 10 ft travel lane each way in the middle, and an 11 ft transit lane each way on the outside.',
  general: 'Four 10 ft general travel lanes at 20 mph, two each way. The Commonway System strongly discourages this. It needs a serious, documented exception, because more lanes are harder to cross on foot. Cut the through traffic or move it to another street first. A street that needs 6 to 8 lanes is an Arterial, not a Collector.',
}

function describe(rung: Rung, curb: Curb, l: Lanes, dining: Dining, bikeway: Bikeway, stop: Stop): Said {
  const tw = bikeway !== 'one-way'
  const cb = curbText(rung, curb, bikeway)
  const xw = crosswalkText(rung, l, stop)
  const join = (parts: string[], cite: number[]): Said => ({ text: [...parts, cb.text, xw.text, stop === 'on' ? stopText(curb, bikeway) : rung === 'commonway' ? '' : 'Bus stops are not drawn.'].filter(Boolean).join(' '), cite: [...cite, ...cb.cite, ...xw.cite] })
  switch (rung) {
    case 'baseline':
      return join(['A plain downtown street at 20 mph, drawn from typical widths rather than sourced ones: two 12 ft travel lanes, one each way, and on each side a 10 ft sidewalk and a 4 ft furnishing strip with street trees. There is no bike lane.'], [])
    case 'nacto': {
      const posts = curb === 'none' || curb === 'loading' ? 'with flexible posts' : 'kept clear for opening car doors'
      const buffer = curb === 'parking-right' && !tw
        ? 'a 3 ft buffer, with flexible posts on the left and kept clear for opening car doors on the right'
        : `a 3 ft buffer ${tw && curb !== 'parking-both' ? 'with flexible posts' : posts}`
      const bike = tw
        ? `The bike lanes are combined into one two-way protected bike lane on the left side, 13 ft wide, the least NACTO asks for, at street level behind ${buffer}, with a dotted yellow center line. ${TWO_WAY}`
        : `Each side gets a one-way protected bike lane 7 ft wide, at street level behind ${buffer}.`
      return join([`The baseline street, changed only where NACTO's guides say so, at 20 mph. The two travel lanes narrow to 10 ft. ${bike} The 10 ft sidewalk is inside NACTO's 8 to 12 ft downtown range. The 4 ft furnishing strip with street trees is a typical width.`], [CITE.laneWidth, CITE.bikeLanes, CITE.walkZones])
    }
    case 'complete-streets': {
      const parkedSides = (['l', 'r'] as Side[]).filter(s => curbOn(curb, s) && hasBike(rung, bikeway, s))
      const bikeSides = tw ? 1 : 2
      const buffer = parkedSides.length === 0
        ? 'A 2 ft paved buffer separates it from the curb'
        : parkedSides.length === bikeSides ? 'A 3 ft paved buffer separates it from the curb lane' : 'A paved buffer separates it from the curb: 3 ft beside the curb lane, 2 ft on the other side'
      const bike = tw
        ? `The bike lanes are combined into one two-way bike lane on the left side, at sidewalk level, 12 ft wide, with a dotted yellow center line. ${buffer}. ${TWO_WAY}`
        : `Each side has a one-way bike lane at sidewalk level, 6 ft wide. ${buffer}.`
      return join([`A city guide, not the Complete Streets coalition's: the coalition sets no widths, so this draws Minneapolis's guide for its downtown core, at this page's 20 mph. Two 10 ft travel lanes, one each way. Each side has a 2 ft frontage zone along the buildings, a 10 ft sidewalk and a 6 ft furnishing strip with street trees, which keeps people walking and riding apart. ${bike}`], [CITE.coalition, CITE.minneapolis, CITE.minneapolisBikes, CITE.minneapolisLanes])
    }
    case 'commonway': {
      const front = dining === 'on'
        ? 'Each side has a 6 ft frontage zone with outdoor dining tables along the buildings, and a 10 ft sidewalk kept clear for walking.'
        : 'Each side has a 2 ft frontage zone along the buildings and a 10 ft sidewalk kept clear for walking.'
      const edge = 'A 1 ft strip that a foot or a cane can feel separates walking from riding.'
      const bike = tw
        ? `The bike lanes are combined into one two-way bike lane on the left side, next to the sidewalk and raised partway to its height, 12 ft wide, with a dotted yellow center line. ${TWO_WAY} ${edge}`
        : `Next to the sidewalk runs a one-way bike lane on each side, 7 ft wide, raised partway to sidewalk height. ${edge}`
      return join([`${LANE_TEXT[l]} ${front} ${bike} A 6 ft furnishing strip with street trees, curb included, lies between it and the road.`.replace('lies between it and the road', tw ? 'lines the road on both sides' : 'lies between the bike lane and the road'), 'This layout is a Commonway System decision.'], [CITE.laneWidth, CITE.boston, ...(dining === 'on' ? [CITE.seattle] : []), CITE.florida, CITE.minneapolisBikes, CITE.minneapolis])
    }
  }
}

function entries(rung: Rung): ConfigEntry[] {
  const cw = rung === 'commonway'
  return CURBS.flatMap(curb => (cw ? LANES : LANES.slice(0, 1)).flatMap(l => (cw ? DINING : DINING.slice(0, 1)).flatMap(dining => (rung === 'baseline' ? BIKEWAYS.slice(0, 1) : BIKEWAYS).flatMap(bikeway => (cw ? STOPS : STOPS.slice(0, 1)).map((stop) => {
    const config = street(rung, curb, l, dining, bikeway, stop)
    const when: Record<string, string> = { curb, ...(cw ? { lanes: l, dining, stop } : {}), ...(rung === 'baseline' ? {} : { bikeway }) }
    const d = describe(rung, curb, l, dining, bikeway, stop)
    return {
      id: rung,
      ...(rung === 'complete-streets' ? { label: 'Complete Streets (city guide: Minneapolis)', shortLabel: 'Complete Streets' } : {}),
      description: `${d.text} ${rightOfWay(config)}`,
      cite: [...new Set(d.cite)],
      config,
      when,
    }
  })))))
}

const dutchSide = (s: Side): Segment[] => [
  { id: `sw-${s}`, type: 'sidewalk', width: 10 },
  { id: `bk-${s}`, type: 'protected-bike-lane', width: 8.2, direction: s === 'l' ? 'inbound' : 'outbound', variant: 'cycle-track', surface: 'red', label: 'Cycle track' },
  { id: `fs-${s}`, type: 'furnishing', width: 4, items: [{ type: 'tree', spacing: 30 }] },
]
// One 21.3 ft roadway, drawn as its two halves with no line between them.
const dutchLane = (s: Side): Segment => ({ id: `ln-${s}`, type: 'travel-lane', width: 10.65, direction: s === 'l' ? 'inbound' : 'outbound', surface: 'brick', marking: 'none', label: 'Half of the roadway', shortLabel: 'Roadway' })
const dutch: StreetConfig = {
  kind: 'street',
  frontage: { left: 'buildings', right: 'buildings' },
  segments: [...dutchSide('l'), dutchLane('l'), dutchLane('r'), ...dutchSide('r').reverse()],
}

const PARKING_NOTE = 'The Commonway System discourages on-street parking here. Loading, accessible spaces and clear sight lines at crosswalks need the curb first.'

const data: ViewerData = {
  id: 'COL-DTH-07',
  views: [
    { id: 'section', label: 'Cross-section', kind: 'cross-section' },
    { id: 'plan', label: 'Top down', kind: 'plan' },
  ],
  facets: [
    {
      id: 'curb',
      label: 'Curb use',
      default: 'loading',
      options: [
        { id: 'none', label: 'Nothing, planting only', advice: 'preferred' },
        { id: 'loading', label: 'Loading and accessible bays, right side', advice: 'preferred' },
        { id: 'parking-right', label: 'Short-stay parking, right side', advice: 'discouraged', note: PARKING_NOTE },
        { id: 'parking-both', label: 'Short-stay parking, both sides', advice: 'highly-discouraged', note: 'The Commonway System strongly discourages parking on both sides. It takes the most space from people walking, riding and unloading.' },
      ],
      why: { href: '#curb-space', label: 'More on curb space' },
    },
    {
      id: 'lanes',
      label: 'Lanes',
      default: 'two',
      options: [
        { id: 'two', label: 'Two', advice: 'preferred' },
        { id: 'turn', label: 'Three, center turn lane' },
        { id: 'transit', label: 'Four, two for transit' },
        { id: 'general', label: 'Four general lanes', advice: 'highly-discouraged', note: 'Only with a serious, documented exception. Four general lanes are harder to cross on foot. Cut the through traffic or move it to another street first. A street that needs 6 to 8 lanes is an Arterial.' },
      ],
      why: { href: '#how-many-lanes', label: 'More on lanes' },
    },
    {
      id: 'stop',
      label: 'Bus stop',
      default: 'off',
      options: [
        { id: 'off', label: 'Off' },
        { id: 'on', label: 'On, boarding island' },
      ],
    },
    {
      id: 'dining',
      label: 'Outdoor dining',
      default: 'off',
      options: [
        { id: 'off', label: 'Off' },
        { id: 'on', label: 'On' },
      ],
      why: { href: '#sidewalks-and-outdoor-dining', label: 'More on outdoor dining' },
    },
    {
      id: 'bikeway',
      label: 'Bike lanes',
      default: 'one-way',
      options: [
        { id: 'one-way', label: 'One-way, both sides', advice: 'preferred' },
        { id: 'two-way-left', label: 'Two-way, left side', advice: 'discouraged', note: 'The Commonway System discourages two-way bike lanes. Drivers turning across one look for riders coming the usual way and miss the ones coming the other way.' },
      ],
      why: { href: '#bike-lanes', label: 'More on bike lanes' },
    },
  ],
  configs: [
    ...entries('baseline'),
    ...entries('nacto'),
    ...entries('complete-streets'),
    ...entries('commonway'),
    {
      id: 'dutch',
      description: `A Dutch distributor road at 30 km/h (about 19 mph) that keeps its separate cycle tracks. CROW's guide for these roads takes red bike lanes on the roadway as its ideal, and keeps separate tracks where they already exist because they are safer. The roadway is brick, 6.50 m (21.3 ft) wide in all, the guide's width for an important bus route; 5.80 m (19 ft) is its minimum. It has no center line, so the drawing shows it as two halves. On each side a red one-way cycle track 2.50 m (8.2 ft) wide, the city of Maastricht's standard, runs next to the sidewalk, behind a planted strip with trees. There is no parking on the roadway. No crosswalk is drawn: people may cross anywhere along the street, and raised crossings encourage them to cross at set places. The 10 ft sidewalks and the 4 ft planted strips are typical widths, not sourced ones. Bus stops are not drawn. ${rightOfWay(dutch)}`,
      cite: [CITE.gow30, CITE.maastricht],
      config: dutch,
    },
  ],
}

export default data
