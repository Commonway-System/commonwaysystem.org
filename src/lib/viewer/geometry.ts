// Shared by the street renderers (cross-section, top down) and the parent
// viewer: segment labels, widths along the street (shape overrides), and the
// "what changed" comparison. Pure functions, no DOM, so they run during
// prerendering too.
import { formatLength } from './state.js'
import type { BayUse, Change, CurbBay, FeatureType, ItemType, Level, Marking, MeasuredSpan, Segment, SegmentType, ShapeOverride, StreetConfig, StreetFeature, Surface, Units } from './types.js'

export const SEGMENT_LABELS: Record<SegmentType, string> = {
  'sidewalk': 'Sidewalk',
  'frontage-zone': 'Frontage zone',
  'furnishing': 'Furnishing strip',
  'curb': 'Curb',
  'parking': 'Parking lane',
  'bike-lane': 'Bike lane',
  'protected-bike-lane': 'Protected bike lane',
  'buffer': 'Buffer',
  'travel-lane': 'Travel lane',
  'turn-lane': 'Turn lane',
  'transit-lane': 'Transit lane',
  'median': 'Median',
  'shoulder': 'Shoulder',
  'platform': 'Platform',
  'shared-zone': 'Shared surface',
  'path': 'Shared-use path',
  'verge': 'Verge',
  'ditch': 'Ditch',
  'divider': 'Separator',
}

export const ITEM_LABELS: Record<ItemType, string> = {
  'tree': 'Street trees',
  'street-light': 'Street lights',
  'bench': 'Benches',
  'bike-rack': 'Bike racks',
  'bollard': 'Bollards',
  'planter': 'Planters',
  'transit-shelter': 'Transit shelter',
  'sign': 'Signs',
  'barrier': 'Barrier',
  'curb-stop': 'Curb stops',
  'median-barrier': 'Concrete median barrier',
  'guardrail': 'Guardrail',
  'sound-wall': 'Sound wall',
  'fence': 'Fence',
  'railing': 'Railings',
  'utility-pole': 'Utility poles',
  'market-stall': 'Event stalls',
}

/** Items drawn as one continuous run along the street when they have no `spacing`. */
export const RUN_ITEMS: ReadonlySet<ItemType> = new Set<ItemType>(['barrier', 'median-barrier', 'guardrail', 'sound-wall', 'fence', 'railing'])

export const FEATURE_LABELS: Record<FeatureType, string> = {
  'speed-hump': 'Speed hump',
  'speed-table': 'Speed table',
  'speed-cushion': 'Speed cushion',
  'raised-crosswalk': 'Raised crosswalk',
  'crosswalk': 'Crosswalk',
  'phb': 'Pedestrian Hybrid Beacon',
  'rrfb': 'Rectangular Rapid Flashing Beacon',
  'signal': 'Traffic signal',
  'stop-sign': 'Stop sign',
  'modal-filter': 'Modal filter',
  'bus-stop': 'Bus stop',
  'refuge-island': 'Refuge island',
  'driveway': 'Driveway',
  'cross-street': 'Road crossing',
  'closure': 'Street closure',
}

export const OVERRIDE_LABELS: Record<ShapeOverride['type'], string> = {
  'curb-extension': 'Curb extension',
  'pinch-point': 'Pinch point',
  'chicane': 'Chicane',
  'turn-pocket': 'Turn pocket',
  'median-break': 'Median break',
  'median-start': 'Median',
  'wide-bay': 'Wider bay',
  'curb-bay': 'Curb bay',
  'platform': 'Platform',
  'passing-place': 'Passing place',
  'turnaround': 'Turning circle',
}

/** A curb bay's name, and its short name for narrow strips. */
export const BAY_LABELS: Record<BayUse, [string, string]> = {
  'loading': ['Loading bay', 'Loading'],
  'accessible': ['Accessible space', 'Accessible'],
  'drop-off': ['Drop-off bay', 'Drop-off'],
  'parking': ['Parking bay', 'Parking'],
}

/** A bay's name in its own strip: curb space with no painted stalls (a yield street) just has parked cars. */
export function bayLabel(s: Segment, use: BayUse): [string, string] {
  return use === 'parking' && s.marking === 'none' ? ['Parked cars', 'Parked'] : BAY_LABELS[use]
}

/** The strip's own name between its bays, where it stays open at street level. */
export const openCurbLabel = (s: Segment) => s.marking === 'none' ? 'Curb space' : 'Curb lane'

/** A lane bikes and cars share both ways: sharrows, or the 'bike-street' variant (a Dutch bicycle street, which has none). */
export function isSharedLane(s: Segment): boolean {
  return s.type === 'travel-lane' && s.direction === 'both' && (s.marking === 'sharrow' || s.variant === 'bike-street')
}

/** A strip's surface: its own `surface`, or the default for its type. */
export function surfaceOf(s: Segment): Surface {
  if (s.surface)
    return s.surface
  if (s.type === 'bike-lane' || s.type === 'protected-bike-lane')
    return 'green'
  if (s.type === 'transit-lane')
    return 'red'
  if (s.type === 'sidewalk' || s.type === 'frontage-zone' || s.type === 'curb' || s.type === 'platform')
    return 'concrete'
  if (s.type === 'shared-zone')
    return 'pavers'
  if (s.type === 'verge' || s.type === 'ditch')
    return 'grass'
  return 'asphalt'
}

/** A strip's pavement marking: its own `marking`, or the default for its type. */
export function markingOf(s: Segment): Marking {
  if (s.marking)
    return s.marking
  if (s.type === 'path')
    return 'path-center'
  return s.type === 'bike-lane' || s.type === 'protected-bike-lane' ? 'bike-symbol' : 'none'
}

const SURFACE_WORDS: Record<Surface, string> = { 'asphalt': 'plain asphalt', 'green': 'green paint', 'red': 'red paint', 'concrete': 'concrete', 'pavers': 'pavers', 'brick': 'brick pavers', 'brick-red': 'red brick pavers', 'gravel': 'gravel', 'grass': 'grass' }
const MARKING_WORDS: Record<Marking, string> = { 'bike-symbol': 'bike lane markings', 'sharrow': 'shared lane markings', 'stalls': 'T marks at each parking stall', 'none': 'no markings', 'path-center': 'a dashed yellow center line', 'path-center-white': 'a dashed white center line' }

/** Length of one parallel parking stall, ft (where a parking lane's marking is 'stalls'). */
export const STALL_LENGTH = 22

/** A buffer at sidewalk level (between a sidewalk-level bike lane and the curb): paved, with no painted stripes or chevrons. */
export const isRaisedBuffer = (s: Segment): boolean => s.type === 'buffer' && levelOf(s) === 'sidewalk'

/** Strips people walk on: a crosswalk paints no stripes there. */
export function isWalkable(s: Segment): boolean {
  return s.type === 'sidewalk' || s.type === 'frontage-zone' || s.type === 'furnishing' || s.type === 'curb' || s.type === 'median' || isRaisedBuffer(s)
    || s.type === 'platform' || s.type === 'shared-zone' || s.type === 'path' || s.type === 'verge' || s.type === 'ditch'
}

/** A railway or streetcar track: a transit lane with the 'rail' variant. */
export const isRail = (s: Segment): boolean => s.type === 'transit-lane' && s.variant === 'rail'

/** A gravel travel lane: paint doesn't stick to it, so nothing is marked on or beside it. */
export const isUnpaved = (s: Segment): boolean => (s.type === 'travel-lane' || s.type === 'turn-lane' || (s.type === 'transit-lane' && !isRail(s))) && surfaceOf(s) === 'gravel'

/** Strips planted with grass or trees rather than paved. */
export const isGrassed = (s: Segment): boolean => s.type === 'furnishing' || s.type === 'median' || ((s.type === 'verge' || s.type === 'ditch') && surfaceOf(s) === 'grass')

/** Detectable warning surfaces are 24 inches deep in the direction of travel (PROWAG R305.1.4). */
export const WARNING_DEPTH = 2

/** A detectable warning on strip i, at its start or end edge, `depth` ft deep (never deeper than the strip). */
export interface CrossingWarning { i: number, edge: 'start' | 'end', depth: number }

/**
 * How a crosswalk meets the strips it crosses, given the strips actually
 * there (in order, by index into the street's segments). Its stripes mark
 * every strip a vehicle or bicycle uses, at any height, and skip the strips
 * people walk on. With detectable warnings, each walkable strip gets one at
 * every edge where the crosswalk leaves it for a crossed strip; on a strip
 * narrower than the warning's depth, the rest goes on the strip behind it.
 */
export function crossing(f: StreetFeature, shown: { i: number, s: Segment }[]): { crossed: number[], warnings: CrossingWarning[] } {
  const crossed = shown.filter(x => f.across?.length ? f.across.includes(x.s.id) : !isWalkable(x.s)).map(x => x.i)
  const warnings: CrossingWarning[] = []
  const warn = (n: number, edge: 'start' | 'end') => {
    for (let k = n, left = WARNING_DEPTH; left > 0.05 && shown[k] && isWalkable(shown[k].s); k += edge === 'end' ? -1 : 1) {
      warnings.push({ i: shown[k].i, edge, depth: left })
      left -= shown[k].s.width || left
    }
  }
  if (f.detectableWarnings) {
    for (let n = 0; n < shown.length - 1; n++) {
      const [a, b] = [shown[n], shown[n + 1]]
      if (isWalkable(a.s) && !crossed.includes(a.i) && crossed.includes(b.i))
        warn(n, 'end')
      if (crossed.includes(a.i) && isWalkable(b.s) && !crossed.includes(b.i))
        warn(n + 1, 'start')
    }
  }
  return { crossed, warnings }
}

/** Whether a crosswalk reaches strip i: anywhere for one across the whole street, else only the strips it names and the one on each side. */
export function crosswalkReaches(f: StreetFeature, segments: Segment[], i: number): boolean {
  if (!f.across?.length)
    return true
  const own = f.across.map(id => segments.findIndex(s => s.id === id)).filter(k => k >= 0)
  return i >= Math.min(...own) - 1 && i <= Math.max(...own) + 1
}

/**
 * Whether a stretch along the street overlaps a crosswalk. Nobody may park
 * on a crosswalk (state vehicle codes), so the drawings never put a parked
 * car or a stall mark there.
 */
export function onCrosswalk(features: StreetFeature[] | undefined, from: number, to = from): boolean {
  return (features ?? []).some((f) => {
    if (f.type !== 'crosswalk' && f.type !== 'raised-crosswalk')
      return false
    const half = (f.length ?? 10) / 2
    return to >= f.at - half && from <= f.at + half
  })
}

/** A driveway's opening along the street, ft (its `length`, 12 ft if unset). */
export function drivewaySpan(f: StreetFeature): [number, number] {
  const half = (f.length ?? 12) / 2
  return [f.at - half, f.at + half]
}

/**
 * Indexes of the strips on one side of the street: from that property line
 * in to the first travel, turn or transit lane. A driveway changes only these.
 */
export function sideStrips(segments: Segment[], side: 'left' | 'right' | undefined): number[] {
  const lanes = segments.flatMap((s, i) => s.type === 'travel-lane' || s.type === 'turn-lane' || s.type === 'transit-lane' || s.type === 'shared-zone' ? [i] : [])
  if (!lanes.length)
    return []
  const first = lanes[0]
  const last = lanes.at(-1)!
  return segments.flatMap((_, i) => (side !== 'right' && i < first) || (side !== 'left' && i > last) ? [i] : [])
}

/** The driveways (if any) whose opening covers a spot along the street, on strip i's side. */
export function drivewaysAt(features: StreetFeature[] | undefined, segments: Segment[], i: number, from: number, to = from): StreetFeature[] {
  return (features ?? []).filter((f) => {
    if (f.type !== 'driveway' || !sideStrips(segments, f.side).includes(i))
      return false
    const [d0, d1] = drivewaySpan(f)
    return to >= d0 && from <= d1
  })
}

/**
 * Whether strip i (a parking lane) is kept clear of parking over a stretch:
 * on a crosswalk anywhere, or across a driveway on its side and the
 * driveway's `noParking` distance either side of it.
 */
export function parkingBarred(features: StreetFeature[] | undefined, segments: Segment[], i: number, from: number, to = from): boolean {
  if (onCrosswalk(features, from, to))
    return true
  return (features ?? []).some((f) => {
    if (f.type !== 'driveway' || !sideStrips(segments, f.side).includes(i))
      return false
    const [d0, d1] = drivewaySpan(f)
    const n = f.noParking ?? 0
    return to >= d0 - n && from <= d1 + n
  })
}

/** Whether a tree on strip i at a spot along the street would block the view at a driveway (inside its opening or its `clearView` distance). */
export function blocksDriveway(features: StreetFeature[] | undefined, segments: Segment[], i: number, at: number): boolean {
  return (features ?? []).some((f) => {
    if (f.type !== 'driveway' || !sideStrips(segments, f.side).includes(i))
      return false
    const [d0, d1] = drivewaySpan(f)
    const n = f.clearView ?? 0
    return at >= d0 - n && at <= d1 + n
  })
}

/** Strips a driveway paves as its apron: planting strips and buffers. */
export const isApronStrip = (s: Segment): boolean => s.type === 'furnishing' || s.type === 'buffer'

/** Clearance between a crosswalk's walkway and a tree or pole beside it in a planting strip, ft. */
export const WALKWAY_CLEARANCE = 2

/**
 * Whether an item in a planting strip at a spot along the street would stand
 * on (or crowd) a crosswalk's walkway, which the crosswalk paves through
 * every planting strip it crosses.
 */
export function onWalkway(features: StreetFeature[] | undefined, at: number): boolean {
  return onCrosswalk(features, at - WALKWAY_CLEARANCE, at + WALKWAY_CLEARANCE)
}

/**
 * A measured span's two ends, ft from the street's left edge, as the widths
 * stand `at` feet along it. Undefined (with a console warning) if it names a
 * segment the street doesn't have.
 */
export function spanEnds(config: StreetConfig, span: MeasuredSpan, at: number = span.at): [number, number] | undefined {
  const widths = widthsAt(config, at)
  const [a, b] = [span.from, span.to].map((end) => {
    const i = config.segments.findIndex(s => s.id === end.segment)
    if (i < 0) {
      console.warn(`Pattern viewer: span "${span.id}" names an unknown segment, "${end.segment}".`)
      return undefined
    }
    const share = end.edge === 'left' ? 0 : end.edge === 'right' ? 1 : 0.5
    return widths.slice(0, i).reduce((t, w) => t + w, 0) + widths[i] * share
  })
  return a === undefined || b === undefined ? undefined : [a, b]
}

/** A cross street's edges, ft along the street. */
export function crossStreetSpan(f: StreetFeature): [number, number] {
  const cs = f.crossStreet
  const half = (f.length ?? (cs?.carries === 'rail' ? ((cs.tracks ?? 1) - 1) * (cs.spacing ?? 14) + 12 : 24)) / 2
  return [f.at - half, f.at + half]
}

/** A feature's name: its own label, or its type's. */
export const featureLabel = (f: StreetFeature): string => f.label ?? (f.crossStreet?.carries === 'rail' ? 'Railroad crossing' : FEATURE_LABELS[f.type])

/** Whether a spot along the street is on a cross street (or within `clear` ft of one); one passing underneath doesn't count. */
export function onCrossStreet(features: StreetFeature[] | undefined, at: number, clear = 0): boolean {
  return (features ?? []).some((f) => {
    if (f.type !== 'cross-street' || f.crossStreet?.grade === 'under')
      return false
    const [a, b] = crossStreetSpan(f)
    return at >= a - clear && at <= b + clear
  })
}

/** Clear gap between a barrier's end and the crosswalk's edge, in feet. */
export const BARRIER_GAP = 1

/**
 * The stretches of [from, to] a continuous barrier covers: it stops short of
 * every crosswalk, since people on the crosswalk walk through it.
 */
export function barrierRuns(features: StreetFeature[] | undefined, from: number, to: number): [number, number][] {
  const cuts = (features ?? [])
    .filter(f => f.type === 'crosswalk' || f.type === 'raised-crosswalk')
    .map(f => [f.at - (f.length ?? 10) / 2 - BARRIER_GAP, f.at + (f.length ?? 10) / 2 + BARRIER_GAP] as [number, number])
    .concat((features ?? []).filter(f => f.type === 'cross-street' && (f.crossStreet?.grade ?? 'level') === 'level').map(f => crossStreetSpan(f)))
    .sort((p, q) => p[0] - q[0])
  const runs: [number, number][] = []
  let a = from
  for (const [c0, c1] of cuts) {
    if (c1 <= a || c0 >= to)
      continue
    if (c0 > a)
      runs.push([a, c0])
    a = Math.max(a, c1)
  }
  if (a < to)
    runs.push([a, to])
  return runs
}

/** Brick or permeable pavers (either color). */
export const isBrick = (s: Segment): boolean => surfaceOf(s) === 'brick' || surfaceOf(s) === 'brick-red'

export function segmentLabel(s: Segment): string {
  if (s.label)
    return s.label
  if (s.bays?.length)
    return baysLabel(s.bays)
  return s.type === 'frontage-zone' && s.variant === 'dining' ? 'Outdoor dining' : SEGMENT_LABELS[s.type]
}

/** "Loading and accessible bays", from what the bays are for. */
function baysLabel(bays: CurbBay[]): string {
  const uses = [...new Set(bays.map(b => b.use))]
  if (bays.length === 1)
    return BAY_LABELS[uses[0]][0]
  const text = uses.length > 1 ? `${uses.slice(0, -1).join(', ')} and ${uses.at(-1)}` : uses[0]
  return `${text[0].toUpperCase()}${text.slice(1)} bays`
}

// ---------------------------------------------------------------------------
// Curb bays

/** Feet over which a bay between planted stretches narrows to nothing, past each end of its full width. */
export const BAY_TAPER = 4

/** The bay (if any) that covers a spot along the street. */
export const bayAt = (s: Segment, at: number): CurbBay | undefined =>
  s.type === 'parking' ? s.bays?.find(b => at >= b.at - b.length / 2 && at <= b.at + b.length / 2) : undefined

/** Whether the travel lanes lie after strip i (at a higher index), so its curb side is the lower one. */
export const roadAfter = (segments: Segment[], i: number): boolean => sideStrips(segments, 'left').includes(i)

/**
 * The street with each planted strip of curb bays split in two, so the
 * renderers can draw it like any other shape change: the bays' own strip,
 * and a planting strip (`<id>-fill`) on its curb side that takes its place
 * between them. A street with no such bays comes back as it is.
 */
export function resolveBays(config: StreetConfig): StreetConfig {
  const split = (s: Segment) => s.type === 'parking' && !!s.bays?.length && s.betweenBays !== 'street'
  if (!config.segments.some(split))
    return config
  const made: ShapeOverride[] = []
  const segments = config.segments.flatMap((s, i) => {
    if (!split(s))
      return [s]
    const fill: Segment = { id: `${s.id}-fill`, type: 'furnishing', width: s.width, label: 'Curb extension', shortLabel: 'Planting' }
    const bays = s.bays!.map(b => [b.at - b.length / 2, b.at + b.length / 2]).sort((a, b) => a[0] - b[0])
    let from = -1e4
    for (const [n, [b0, b1]] of [...bays, [1e4, 1e4]].entries()) {
      made.push({ id: `${s.id}-gap${n}`, type: 'curb-bay', from, to: b0 - BAY_TAPER, taper: BAY_TAPER, widths: { [s.id]: 0 } })
      if (n < bays.length)
        made.push({ id: `${s.id}-bay${n}`, type: 'curb-bay', from: b0, to: b1, taper: BAY_TAPER, widths: { [fill.id]: 0 } })
      from = b1 + BAY_TAPER
    }
    return roadAfter(config.segments, i) ? [fill, s] : [s, fill]
  })
  return { ...config, segments, overrides: [...made, ...(config.overrides ?? [])] }
}

/**
 * Whether a shape override squeezes a planting strip here to under 60% of
 * its width (an accessible space widened into it): nothing stands on it.
 */
export const isSqueezed = (s: Segment, width: number): boolean => s.type === 'furnishing' && width > 0.05 && width < s.width * 0.6

/** Width of a parked vehicle's own part of a bay, ft; anything wider is the access aisle on the curb side. */
export const BAY_CAR_WIDTH = 8

/** A strip's surface height: its own `level`, or the default for its type. */
export function levelOf(s: Segment): Level {
  if (s.level)
    return s.level
  if (s.type === 'sidewalk' || s.type === 'frontage-zone' || s.type === 'furnishing' || s.type === 'median' || s.type === 'curb' || s.type === 'platform' || s.type === 'shared-zone' || s.type === 'path' || s.type === 'verge' || s.type === 'ditch' || s.variant === 'raised' || s.variant === 'cycle-track')
    return 'sidewalk'
  return 'road'
}

/** Segments above the road surface (sidewalk level or a step below it): outside the curb-to-curb roadway. */
export function isRaised(s: Segment): boolean {
  return levelOf(s) !== 'road'
}

const LEVEL_WORDS: Record<Level, string> = { 'road': 'at road level', 'intermediate': 'raised partway to sidewalk height', 'sidewalk': 'at sidewalk level' }

export function totalWidth(config: StreetConfig, at?: number): number {
  return widthsAt(config, at).reduce((a, b) => a + b, 0) + (config.undrawn ?? [0, 0]).reduce((a, b) => a + b, 0)
}

/**
 * Each segment's width at a distance along the street, with shape overrides
 * applied (a curb extension widening the sidewalk and removing parking
 * there). Tapers interpolate linearly.
 */
export function widthsAt(config: StreetConfig, at?: number): number[] {
  return config.segments.map((seg) => {
    let width = seg.width
    if (at === undefined)
      return width
    for (const o of config.overrides ?? []) {
      const target = o.widths[seg.id]
      if (target === undefined)
        continue
      const taper = o.taper ?? 0
      let t = 0
      if (at >= o.from && at <= o.to)
        t = 1
      else if (taper > 0 && at < o.from && at > o.from - taper)
        t = (at - (o.from - taper)) / taper
      else if (taper > 0 && at > o.to && at < o.to + taper)
        t = (o.to + taper - at) / taper
      if (t > 0)
        width = width + (target - width) * t
    }
    return width
  })
}

/** Distances along the street where any segment's width changes slope: enough points to draw every edge as a polyline. */
export function breakpoints(config: StreetConfig, length: number): number[] {
  const xs = new Set<number>([0, length])
  for (const o of config.overrides ?? []) {
    const taper = o.taper ?? 0
    for (const x of [o.from - taper, o.from, o.to, o.to + taper]) {
      if (x > 0 && x < length)
        xs.add(x)
    }
  }
  return [...xs].sort((a, b) => a - b)
}

// ---------------------------------------------------------------------------
// What changed between two configurations

function itemTypes(s?: Segment) {
  return [...new Set((s?.items ?? []).map(i => i.type))]
}

/**
 * Compares two street configurations by segment, feature and override id.
 * Identical descriptions (both travel lanes going from 12 to 10 ft) share one
 * number, so the drawing and the list stay short.
 */
export function diffStreets(current: StreetConfig, previous: StreetConfig, units: Units): Change[] {
  const [was, now] = [totalWidth(previous), totalWidth(current)]
  // A zero-wide strip only appears inside a shape override (a curb
  // extension's planting); the override's own change line covers it.
  // Strips on a cap or a deck over the street count like any others.
  const strips = (c: StreetConfig) => [...c.segments, ...(c.structure?.upper?.segments ?? [])].filter(sg => sg.width > 0)
  current = { ...current, segments: strips(current) }
  previous = { ...previous, segments: strips(previous) }
  const raw: { kind: Change['kind'], text: string, segment?: string, mark?: string }[] = []
  const prevById = new Map(previous.segments.map(s => [s.id, s]))
  const curIds = new Set(current.segments.map(s => s.id))
  const len = (ft: number) => formatLength(ft, units)
  const moved = movedIds(current.segments, previous.segments)
  // Strips of one bigger thing that comes or goes whole share a line (Segment.partOf).
  const whole = (seg: Segment, here: Segment[], there: Set<string>) => {
    const all = here.filter(s => s.partOf === seg.partOf)
    return seg.partOf && !all.some(s => there.has(s.id)) ? `${seg.partOf}, ${len(all.reduce((t, s) => t + s.width, 0))}` : undefined
  }
  const prevIds = new Set(prevById.keys())

  for (const seg of current.segments) {
    const old = prevById.get(seg.id)
    if (!old) {
      const group = whole(seg, current.segments, prevIds)
      raw.push(group ? { kind: 'added', text: `Added: ${group}`, segment: seg.id } : { kind: 'added', text: `Added: ${segmentLabel(seg).toLowerCase()}, ${len(seg.width)}`, segment: seg.id })
      continue
    }
    const parts: string[] = []
    // Outdoor dining and curb bays say what's new on the strip, in their own words.
    const dining = seg.type === 'frontage-zone' && old.type === seg.type && (old.variant ?? '') !== (seg.variant ?? '')
    if (dining)
      parts.push(seg.variant === 'dining' ? 'adds outdoor dining tables' : 'drops the outdoor dining tables')
    else if (old.type !== seg.type || segmentLabel(old) !== segmentLabel(seg))
      parts.push(`now ${(seg.bays?.length ?? 0) > 1 && !seg.label ? '' : /^[aeiou]/i.test(segmentLabel(seg)) && seg.bays ? 'an ' : 'a '}${segmentLabel(seg).toLowerCase()}`)
    else if (JSON.stringify(old.bays) !== JSON.stringify(seg.bays))
      parts.push('bays moved or resized')
    if (seg.bays && old.type === seg.type && (old.bays ? old.betweenBays ?? 'planting' : 'street') !== (seg.betweenBays ?? 'planting'))
      parts.push(seg.betweenBays === 'street' ? 'open curb lane between the bays' : 'planted between the bays')
    if (old.width !== seg.width)
      parts.push(`${len(old.width)} to ${len(seg.width)}`)
    if (!dining && (old.variant ?? '') !== (seg.variant ?? '') && seg.variant)
      parts.push(`now ${seg.variant.replace(/-/g, ' ')}`)
    // Paint and markings, compared as drawn (a type change already says enough).
    if (old.type === seg.type && surfaceOf(old) !== surfaceOf(seg))
      parts.push(isUnpaved(seg) ? `${/gravel/i.test(segmentLabel(seg)) ? '' : 'now gravel, '}with no painted lines` : `now ${SURFACE_WORDS[surfaceOf(seg)]}`)
    if (old.type === seg.type && markingOf(old) !== markingOf(seg))
      parts.push(markingOf(seg) === 'none' ? 'markings removed' : `adds ${MARKING_WORDS[markingOf(seg)]}`)
    if (segmentLabel(old) === segmentLabel(seg) && levelOf(old) !== levelOf(seg))
      parts.push(`now ${LEVEL_WORDS[levelOf(seg)]}`)
    if (moved.has(seg.id))
      parts.unshift(`moved, now ${placeOf(current.segments, seg.id)}`)
    const added = itemTypes(seg).filter(t => !itemTypes(old).includes(t))
    const removed = itemTypes(old).filter(t => !itemTypes(seg).includes(t))
    if (added.length)
      parts.push(`adds ${added.map(t => ITEM_LABELS[t].toLowerCase()).join(' and ')}`)
    if (removed.length)
      parts.push(`drops ${removed.map(t => ITEM_LABELS[t].toLowerCase()).join(' and ')}`)
    if (parts.length)
      raw.push({ kind: 'changed', text: `${segmentLabel(old)}: ${parts.join(', ')}`, segment: seg.id })
  }
  for (const old of previous.segments) {
    if (!curIds.has(old.id))
      raw.push({ kind: 'removed', text: `Removed: ${whole(old, previous.segments, curIds) ?? `${segmentLabel(old).toLowerCase()}, ${len(old.width)}`}` })
  }

  const compareMarks = <T extends { id: string }>(cur: T[], prev: T[], label: (x: T) => string, same: (a: T, b: T) => boolean) => {
    const prevMap = new Map(prev.map(x => [x.id, x]))
    const curSet = new Set(cur.map(x => x.id))
    for (const x of cur) {
      const old = prevMap.get(x.id)
      if (!old)
        raw.push({ kind: 'added', text: `Added: ${label(x).toLowerCase()}`, mark: x.id })
      else if (!same(old, x))
        raw.push({ kind: 'changed', text: `${label(x)}: changed`, mark: x.id })
    }
    for (const old of prev) {
      if (!curSet.has(old.id))
        raw.push({ kind: 'removed', text: `Removed: ${label(old).toLowerCase()}` })
    }
  }
  // The whole street getting wider or narrower (adding parking, say).
  if (Math.abs(was - now) > 0.05)
    raw.push({ kind: 'changed', text: `${current.bridge && previous.bridge ? 'Width between railings' : 'Right of way'}: ${len(was)} to ${len(now)}` })

  // The same freeway at another height.
  const AT_STREET = 'at street level'
  const level = current.structure?.level ?? AT_STREET
  if (level !== (previous.structure?.level ?? AT_STREET) && current.segments.some(s => s.partOf && prevIds.has(s.id)))
    raw.unshift({ kind: 'changed', text: `Freeway: now ${level}` })

  compareMarks(current.features ?? [], previous.features ?? [], featureLabel, (a, b) => JSON.stringify(a) === JSON.stringify(b))
  compareMarks(current.overrides ?? [], previous.overrides ?? [], o => o.label ?? OVERRIDE_LABELS[o.type], (a, b) => JSON.stringify(a) === JSON.stringify(b))

  const changes: Change[] = []
  for (const r of raw) {
    let c = changes.find(x => x.text === r.text)
    if (!c) {
      c = { n: changes.length + 1, kind: r.kind, text: r.text, segments: [], marks: [] }
      changes.push(c)
    }
    if (r.segment)
      c.segments.push(r.segment)
    if (r.mark)
      c.marks.push(r.mark)
  }
  return changes
}

/**
 * Which kept segments changed places. The segments both lists share are
 * matched in order (a heaviest common subsequence); whatever falls outside
 * the match moved. Travel modes weigh least, so when a bike lane and a
 * planting strip swap, the bike lane is the one reported as moved.
 */
const STAY_WEIGHT: Partial<Record<SegmentType, number>> = { 'sidewalk': 4, 'frontage-zone': 3, 'travel-lane': 4, 'turn-lane': 4, 'transit-lane': 4, 'median': 3, 'furnishing': 2, 'buffer': 2, 'curb': 2, 'parking': 1.5 }

function movedIds(current: Segment[], previous: Segment[]): Set<string> {
  const prevIds = new Set(previous.map(s => s.id))
  const curIds = new Set(current.map(s => s.id))
  const a = current.filter(s => prevIds.has(s.id))
  const b = previous.filter(s => curIds.has(s.id))
  const wt = (s: Segment) => STAY_WEIGHT[s.type] ?? 1
  const n = a.length
  const m = b.length
  const dp = Array.from({ length: n + 1 }, () => Array.from<number>({ length: m + 1 }).fill(0))
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i].id === b[j].id
        ? dp[i + 1][j + 1] + wt(a[i])
        : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const kept = new Set<string>()
  for (let i = 0, j = 0; i < n && j < m;) {
    if (a[i].id === b[j].id) {
      kept.add(a[i].id)
      i++
      j++
    }
    else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++
    }
    else {
      j++
    }
  }
  return new Set(a.filter(s => !kept.has(s.id)).map(s => s.id))
}

/**
 * "between the sidewalk and the furnishing strip", from the segment's
 * neighbors, the one nearer its own property line first, so a lane that
 * moved the same way on both sides gets the same words (and one number).
 */
function placeOf(segments: Segment[], id: string): string {
  const i = segments.findIndex(s => s.id === id)
  const total = segments.reduce((t, s) => t + s.width, 0)
  const center = segments.slice(0, i).reduce((t, s) => t + s.width, 0) + segments[i].width / 2
  const name = (s?: Segment) => s ? `the ${segmentLabel(s).toLowerCase()}` : 'the property line'
  const pair = [name(segments[i - 1]), name(segments[i + 1])]
  if (center > total / 2)
    pair.reverse()
  return `between ${pair[0]} and ${pair[1]}`
}

/**
 * Moves label positions apart so neighbors keep at least `gap` between
 * them, each staying as close to where it wants to be as it can, inside
 * [lo, hi]. Input must be sorted ascending.
 */
export function spread(xs: number[], gap: number, lo: number, hi: number): number[] {
  const a = [...xs]
  for (let i = 1; i < a.length; i++) a[i] = Math.max(a[i], a[i - 1] + gap)
  if (a.length)
    a[a.length - 1] = Math.min(a[a.length - 1], hi)
  for (let i = a.length - 2; i >= 0; i--) a[i] = Math.min(a[i], a[i + 1] - gap)
  if (a.length && a[0] < lo) {
    const shift = lo - a[0]
    for (let i = 0; i < a.length; i++) a[i] += shift * (1 - i / a.length)
  }
  return a
}
