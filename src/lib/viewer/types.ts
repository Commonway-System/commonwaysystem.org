// Data model for the Pattern viewer (PatternViewer.svelte and friends).
//
// One data file per pattern or Retrofit Strategy lives in
// src/lib/data/street-configs/<id>.ts and default-exports a ViewerData. The
// page imports it and hands it to <PatternViewer data={...} />, so the data
// is typed and checked by `pnpm run check`, and another page (Stroad showing
// Boulevard, a Retrofit Strategy's before and after) can import the same file
// instead of copying it.
//
// A configuration is drawn from data, never from hand-made artwork. Four layers:
//   1. Segments: strips edge to edge across the street (Streetmix-like:
//      type, width in feet, variant), each able to hold items (trees AND
//      street lights in one furnishing strip).
//   2. Features along the street: things at a spot (speed hump, PHB,
//      crosswalk), placed by distance along the street.
//   3. Shape overrides: features that change segment widths over a stretch
//      (curb extension, pinch point, turn pocket).
//   4. Intersections: legs (each a segment list) plus a junction type.
// Lengths are always stored in feet; the reader's ft/m choice is display only.

import type { Component } from 'svelte'

import type { IntersectionConfig } from './junction/types'
import type { CorridorConfig } from './corridor/types'
import type { NetworkConfig } from './network/types'
import type { ProfileConfig } from './profile/types'
import type { CutawayConfig } from './cutaway/types'
import type { SiteConfig } from './site/types'
import type { FacesConfig } from './faces/types'
import type { Ids } from './art/core'
import type { SceneBox, SceneColumn } from './art/scene'

export type { CorridorConfig, CutawayConfig, FacesConfig, IntersectionConfig, NetworkConfig, ProfileConfig, SiteConfig }

/** Pattern IDs of the Element patterns, e.g. "ELM-PBL-37". Not checked against the routes here. */
export type ElementId = string

// ---------------------------------------------------------------------------
// The ladder

/**
 * Rungs, always shown in this order, lowest first. A view lists only the
 * rungs it has. The reader lands on the highest one present (the Commonway
 * System answer) and steps down to see what the minimum would have been.
 */
export const RUNGS = ['baseline', 'nacto', 'complete-streets', 'commonway'] as const
export type RungId = (typeof RUNGS)[number]

/** Configurations shown for comparison, outside the ladder. */
export const REFERENCES = ['dutch'] as const
export type ReferenceId = (typeof REFERENCES)[number]

/** A Retrofit Strategy's two states: the source pattern and the target pattern. */
export const RETROFIT_STATES = ['before', 'after'] as const
export type RetrofitStateId = (typeof RETROFIT_STATES)[number]

export type ConfigId = RungId | ReferenceId | RetrofitStateId

/** Default labels; a configuration can override its own (Stroad's "build a Boulevard instead"). */
export const CONFIG_LABELS: Record<ConfigId, string> = {
  'baseline': 'Federal / State minimum',
  'nacto': 'NACTO enhancement',
  'complete-streets': 'Complete Streets',
  'commonway': 'Commonway System',
  'dutch': 'Dutch practice',
  'before': 'Before',
  'after': 'After',
}

/** Short labels shown on the ladder buttons; the full label is the tooltip and accessible name. */
export const CONFIG_SHORT_LABELS: Record<ConfigId, string> = {
  'baseline': 'Baseline',
  'nacto': 'NACTO',
  'complete-streets': 'Complete Streets',
  'commonway': 'Commonway System',
  'dutch': 'Dutch',
  'before': 'Before',
  'after': 'After',
}

/** Shorter still, used when the short labels don't fit the ladder's width (full view's side panel, phones). */
export const CONFIG_COMPACT_LABELS: Record<ConfigId, string> = {
  'baseline': 'Base',
  'nacto': 'NACTO',
  'complete-streets': 'Complete',
  'commonway': 'Commonway',
  'dutch': 'Dutch',
  'before': 'Before',
  'after': 'After',
}

// ---------------------------------------------------------------------------
// Layer 1: segments and the items inside them

export type SegmentType =
  | 'sidewalk'
  /** At sidewalk level between a building and the walking zone; `variant: 'dining'` puts outdoor tables on it. */
  | 'frontage-zone'
  | 'furnishing'
  | 'curb'
  | 'parking'
  | 'bike-lane'
  | 'protected-bike-lane'
  | 'buffer'
  | 'travel-lane'
  | 'turn-lane'
  | 'transit-lane'
  | 'median'
  /** A road's paved shoulder. A line separates it from the lane: white, or yellow with `variant: 'inside'` (a divided road's median side). */
  | 'shoulder'
  /** A transit platform or boarding island, at sidewalk height, with a detectable warning strip along each edge beside a lane. */
  | 'platform'
  /** One surface that people walking, biking and driving share (a living street, an alley, a closed street). Say who's there with `mix`. */
  | 'shared-zone'
  /** A path people walk and bike on together. Asphalt with a dashed yellow center line unless `surface` or `marking` says otherwise. */
  | 'path'
  /** Ground beside a road or a path: grass, or gravel with `surface: 'gravel'`. Unlike `furnishing`, nobody's sidewalk zone. */
  | 'verge'
  /** A grass ditch or swale, drawn as a dip in the ground. */
  | 'ditch'
  /** A narrow strip nobody walks or drives on, with no paint: a barrier's footing, a track separator, a gutter. */
  | 'divider'

/** Which way traffic in a segment moves, relative to the drawing (left to right across the street). */
export type Direction = 'inbound' | 'outbound' | 'both'

export type ItemType =
  | 'tree'
  | 'street-light'
  | 'bench'
  | 'bike-rack'
  | 'bollard'
  | 'planter'
  | 'transit-shelter'
  | 'sign'
  | 'barrier'
  | 'curb-stop'
  /** A 3 ft concrete median barrier, a steel guardrail, a 14 ft sound wall, a fence: continuous runs unless `spacing` is set. */
  | 'median-barrier'
  | 'guardrail'
  | 'sound-wall'
  | 'fence'
  /** A bridge railing, 54 in (4.5 ft) high: a continuous run. On a `bridge`, put it in the outermost strip at `offset: -0.5` (left side) or the strip's width + 0.5 (right side), so it stands on the deck's edge and takes no width. */
  | 'railing'
  | 'utility-pole'
  /** A 10 by 10 ft event tent. */
  | 'market-stall'

export interface SegmentItem {
  type: ItemType
  /** Position across the segment, feet from its left edge. Omit to center it. */
  offset?: number
  /** Repeat every this many feet along the street (trees every 30 ft). Omit for a single item. */
  spacing?: number
  /** Feet along the street of the first one (default 0). Lets lights and trees alternate in one strip. */
  start?: number
  elementId?: ElementId
  label?: string
}

/**
 * What a strip's surface is painted or paved with. Defaults by type (see
 * surfaceOf in geometry.ts): bike lanes green, as NACTO recommends; transit
 * lanes red; walks concrete; everything else asphalt. Set it to say
 * otherwise, e.g. 'asphalt' for a bike lane left unpainted. 'brick' and
 * 'brick-red' are brick or permeable pavers, drawn tan and red; no standard
 * sets a color, so the tan is only an illustration.
 * A travel lane with 'gravel' is unpaved: no line, arrow or symbol is drawn on
 * or beside it, so leave crosswalks and sharrows off it.
 */
export type Surface = 'asphalt' | 'green' | 'red' | 'concrete' | 'pavers' | 'brick' | 'brick-red' | 'gravel' | 'grass'

/**
 * The pavement marking drawn in a lane in the top-down views. Defaults by
 * type (markingOf in geometry.ts): bike lanes get the bike lane symbol with
 * an arrow; nothing else is marked. 'sharrow' is the shared lane marking for
 * a travel lane bicycles share with cars (a bicycle boulevard). 'stalls' is
 * for a parking lane: a white T at each stall line (STALL_LENGTH apart), on
 * the edge nearest the travel lane. 'none' set on two neighboring travel
 * lanes also leaves out the line between them and their arrows (a Dutch
 * roadway with no center line).
 */
export type Marking = 'bike-symbol' | 'sharrow' | 'stalls' | 'none'
  /** Paths only: a dashed center line, yellow (US) or white (Dutch). */
  | 'path-center' | 'path-center-white'

/**
 * How high a strip's surface sits. Defaults by type (levelOf in
 * geometry.ts): sidewalks, furnishing strips, medians and curbs at sidewalk
 * level, everything else at road level ('raised' and 'cycle-track' variants
 * at sidewalk level too). 'intermediate' is a raised bike lane, a step below
 * the sidewalk: where it meets a sidewalk the edge is drawn as a narrow
 * sloped edge strip a rider can ride up onto safely; where it meets anything
 * else at sidewalk level, as a short curb.
 */
export type Level = 'road' | 'intermediate' | 'sidewalk'

/**
 * The people drawn on a sidewalk. Normally chosen for you (seeded, and one
 * wheelchair user per drawing); list them only where who's there is the
 * point: children for a School Street, a crowd for a Festival Street.
 */
export type PersonVariant = 'walker' | 'walker-dress' | 'adult-child' | 'wheelchair' | 'cane' | 'stroller' | 'dog-walker' | 'runner'

/**
 * The vehicle drawn in a travel lane, turn lane or parking lane. Normally
 * chosen for you (seeded: mostly sedans, some SUVs; a bus in a transit
 * lane); set it only where what drives there is the point, a delivery truck
 * on an Industrial Collector.
 */
export type LaneVehicle = 'sedan' | 'suv' | 'bus' | 'truck' | 'train'

/** Anyone or anything using a shared surface, a path or a shoulder (see `mix`). */
export type StripUser = PersonVariant | 'cyclist' | 'cargo-bike' | 'child-cyclist' | LaneVehicle

/** What a curb bay is for. */
export type BayUse = 'loading' | 'accessible' | 'drop-off' | 'parking'

/**
 * One bay in a parking lane. A loading bay gets a box truck and the painted
 * word, an accessible one a parked car and the wheelchair symbol, a drop-off
 * bay a car and the word, a parking bay a white T at each stall line.
 */
export interface CurbBay {
  use: BayUse
  /** Middle of the bay, feet along the street. */
  at: number
  /** Feet along the street at the bay's full width. */
  length: number
}

export interface Segment {
  /** Stable within a pattern's data file: the "what changed" comparison matches segments by id. */
  id: string
  type: SegmentType
  /** Feet. */
  width: number
  /**
   * Free-form refinement of the type ("painted", "raised", "flex-post"). Three are drawn:
   * 'dining' on a frontage zone, and 'detectable-edge' on a curb strip (a narrow
   * strip a foot or a cane can feel, between walking and riding), and 'bike-street' on a
   * two-way travel lane with no sharrows that is still meant for bikes first.
   */
  variant?: string
  direction?: Direction
  items?: SegmentItem[]
  /** Overrides the type's default label in the drawing. */
  label?: string
  /** The name used where the strip is too narrow for `label` ("Bike lane" for "Raised bike lane"). */
  shortLabel?: string
  elementId?: ElementId
  /** Citation numbers from the page's own References list. */
  cite?: number[]
  /** Paint or paving; defaults by type. */
  surface?: Surface
  /** Pavement marking in the top-down views; defaults by type. */
  marking?: Marking
  /** Surface height; defaults by type. */
  level?: Level
  /** Sidewalks: the people drawn, in order across the strip (only as many as fit). */
  people?: PersonVariant[]
  /** Lanes: the vehicle drawn in the cross-section and its slice. */
  vehicle?: LaneVehicle
  /**
   * Shared zones, paths and shoulders: who's on the strip, in order across
   * it (only as many as fit; those in the left half head toward the reader).
   * The top-down view scatters the same people along the street. [] draws nobody.
   */
  mix?: StripUser[]
  /** Bike lanes and shoulders: the line beside the travel lane is dashed (a Dutch edge strip, an advisory lane). */
  line?: 'dashed'
  /** Shoulders: a rumble strip along the travel lane, broken by a `gap` ft opening every `every` ft for bikes (omit both for none). */
  rumble?: { gap?: number, every?: number }
  /**
   * Parking lanes only: the strip is a bay only over these stretches, and
   * planted at sidewalk height everywhere else, like a curb extension (so a
   * street with bays needs no curb extension override at its crosswalk). A
   * shape override over the same stretch can still widen a bay.
   */
  bays?: CurbBay[]
  /** With `bays`: what lies between them. 'street' leaves the curb lane open at its own level, with the bays only painted. */
  betweenBays?: 'planting' | 'street'
  /**
   * The bigger thing this strip belongs to, in lower case ("freeway, two
   * lanes each way"). When every strip with the same `partOf` arrives or goes
   * together, "What changed" gives them one line with their total width, and
   * the cross-section one number, instead of one for each strip.
   */
  partOf?: string
}

// ---------------------------------------------------------------------------
// Layer 2: features along the street

export type FeatureType =
  | 'speed-hump'
  | 'speed-table'
  | 'speed-cushion'
  | 'raised-crosswalk'
  | 'crosswalk'
  | 'phb'
  | 'rrfb'
  | 'signal'
  | 'stop-sign'
  | 'modal-filter'
  | 'bus-stop'
  | 'refuge-island'
  | 'driveway'
  /** A road crossing the whole drawing (a path, a freeway); `length` is its width. See `crossStreet`. */
  | 'cross-street'
  /** Barriers across the street that close it to cars; name the strips in `across`, and the opening left for bikes and wheelchairs in `gap`. */
  | 'closure'

/** How a road crosses the drawn path or road. */
export interface CrossStreet {
  /** 'level' (default): paths, sidewalks and bike lanes cross it on a marked crossing. 'over': it passes above on a bridge. 'under': it passes below. */
  grade?: 'level' | 'over' | 'under'
  /** Level crossings: who gives way, shown with yield triangles (default the road). */
  yields?: 'road' | 'path'
  /** Level crossings: the crossing is raised to the path's height. */
  raised?: boolean
  /** Level crossings: a refuge island this many ft wide in the middle of the road. */
  refuge?: number
  /**
   * What the crossing carries: a road (default), a walking and biking bridge
   * or underpass, or railroad tracks. A level 'rail' crossing draws itself
   * from the strips it crosses: smooth panels wherever people walk, bike or
   * drive, ballast and ties elsewhere, stop lines, detectable warnings on the
   * walks, the X-and-two-R's marking, posts with flashing lights, and gates.
   * Leave out `length`; `yields`, `raised` and `refuge` don't apply.
   */
  carries?: 'road' | 'path' | 'rail'
  /** Rail: how many tracks (default 1), and how far apart their centers are, ft (default 14). */
  tracks?: number
  spacing?: number
  /** Rail, level crossings: gates for drivers and bike lanes (default), for people walking too, or lights only. */
  gates?: 'drivers' | 'everyone' | 'none'
  /** Rail, level crossings: a train is passing, with the gates down and a car waiting each way where there's room behind the stop line. Otherwise a dashed line shows where each gate comes down. */
  train?: boolean
  /**
   * Level road crossings: the street's own sidewalk and one-way bike lane
   * along each side, ft wide. The feature's `length` is the whole width,
   * these included; what is left is its two car lanes.
   */
  walk?: number
  bike?: number
  /**
   * Level road crossings over drawn rail strips (a railroad beside a trail):
   * the rails run on across the road on crossing panels, with the warnings,
   * stop lines, gates and lights a 'rail' crossing draws (`gates`, `train`).
   */
  acrossTracks?: boolean
}

export interface StreetFeature {
  id: string
  type: FeatureType
  /** Feet along the street. */
  at: number
  /** Feet along the street the feature occupies (a speed table, a bus stop). */
  length?: number
  /** Segment ids the feature spans; omit for the whole width. */
  across?: string[]
  /**
   * Crosswalks only: a detectable warning surface (truncated domes, 2 ft
   * deep) on each walkable strip where the crosswalk leaves it, as US
   * accessibility guidelines require at curb ramps (PROWAG R205, R305).
   */
  detectableWarnings?: boolean
  /** Crosswalks only: high-visibility bars (the default) or two lines, matching the junction plan's `marking`. */
  marking?: 'bars' | 'lines'
  /**
   * Driveways only: the side of the street it serves (omit for both). Its
   * strips on that side, from the property line to the travel lanes, are
   * changed over its length: a planting strip or buffer is paved as the
   * driveway apron, a ramp between its neighbors' heights; sidewalks and
   * bike lanes keep their own level and run straight across.
   */
  side?: 'left' | 'right'
  /** Driveways only: feet either side of the driveway kept clear of parking (no parked car or stall mark). */
  noParking?: number
  /** Driveways only: feet either side of the driveway kept clear of trees, so drivers and riders see each other. */
  clearView?: number
  /** Cross streets only. */
  crossStreet?: CrossStreet
  /** Closures: ft left open for bikes and wheelchairs. Modal filters: the least clear ft between posts, spread evenly across (default a post every 5 ft). */
  gap?: number
  /** Driveways only: a dashed green conflict marking, with dotted white edge lines, where a bike lane crosses. */
  conflictMarking?: boolean
  elementId?: ElementId
  label?: string
  cite?: number[]
}

// ---------------------------------------------------------------------------
// Layer 3: features that change the street's shape over a stretch

/** 'wide-bay' widens a curb bay (an accessible space). 'curb-bay' is made by resolveBays() from a strip's `bays`; don't write it by hand. */
export type OverrideType = 'curb-extension' | 'pinch-point' | 'chicane' | 'turn-pocket' | 'median-break' | 'median-start' | 'wide-bay' | 'curb-bay' | 'platform' | 'passing-place' | 'turnaround'

export interface ShapeOverride {
  id: string
  type: OverrideType
  /** Feet along the street where the change is complete. */
  from: number
  to: number
  /** Feet of transition before `from` and after `to` (default 0, a hard edge). */
  taper?: number
  /** New widths by segment id over the stretch; 0 removes a segment there. */
  widths: Record<string, number>
  elementId?: ElementId
  label?: string
  cite?: number[]
}

/** A named spot where the cross-section can be cut ("Midblock", "At the curb extension"). */
export interface CutSection {
  id: string
  label: string
  /** Feet along the street. */
  at: number
}

/**
 * What lies past the property line on each side, drawn as context only (the
 * description carries the meaning): lawns and shrubs, buildings up to the
 * line (storefronts, awnings, upper floors), a parking lot edge, or open
 * rural land, or woods.
 */
export type FrontageType = 'lawn' | 'buildings' | 'parking-lot' | 'field' | 'woods'

/**
 * A dead end's turning circle, or a T-shaped hammerhead when `bar` is set,
 * drawn over the right end of the top-down view.
 * Everything past it is lawn, apart from the path through the end. To cut a
 * cross-section through it, add a 'turnaround' override at `at` with the
 * widths there (it isn't drawn or named in the top-down view).
 */
export interface Turnaround {
  /** The circle's (or the bar's) center, ft along the street. */
  at: number
  /** Curb to curb, ft: the circle's diameter, or the hammerhead's full length across the street. */
  diameter: number
  /** Makes it a hammerhead: how wide the bar across the end is, ft. */
  bar?: number
  /** A hammerhead's inside corner radius, ft. */
  corner?: number
  /** The planted island's diameter, ft. */
  island?: number
  /** The sidewalk around the circle, ft. */
  walk?: number
  /** The walking and biking path on through the end, ft wide. */
  link?: number
}

/** One end of a measured span: a segment's left edge, center (default) or right edge. */
export interface SpanEnd {
  segment: string
  edge?: 'left' | 'center' | 'right'
}

/**
 * A distance across the strips, measured and drawn with end ticks and a plate
 * (the number a drawing is about). The figure is worked out from the widths at
 * `at`, overrides included, never typed, and shows with the Dimensions toggle.
 * The top-down view draws it at `at`; the cross-section draws it when the
 * distance at the cut is the same as at `at`. Not part of "What changed".
 * In the top-down view, choose an `at` to the right of the strip labels.
 */
export interface MeasuredSpan {
  id: string
  /** Feet along the street. */
  at: number
  from: SpanEnd
  to: SpanEnd
  /** A few words before the figure ("Set back"). */
  label?: string
}

/** What a structure's art is given: the laid-out strips, in pixels. `b.S` is px per ft across, `b.gs` px per ft up and down. */
export interface StructureView {
  b: SceneBox
  cols: SceneColumn[]
  upper: SceneColumn[]
}

/**
 * A freeway below or above the street, cross-section only. Don't write one by
 * hand: call sunken(), capped() or elevated() from `$lib/viewer/art/freeway`
 * in the data file. The art comes along inside it, so pages that don't use
 * one (the homepage) never load it.
 *
 * `segments` stay one row of strips from property line to property line. A
 * trench lowers the ones between two of them. `upper` is a second row over
 * some of them: a cap's park, or an elevated freeway's deck. It gets its own
 * names, widths and zone band, above the street's. The top-down slice shows
 * what is seen from above: the upper row, and the street strips beside it.
 *
 * Set `curbless`. Leave out cuts at a crosswalk, curb bays and `spans`, and
 * offer no 'plan' view: the top-down view knows nothing of the levels.
 */
export interface Structure {
  /** Where the freeway is ("about 22 ft below the street"), for "What changed" between two of them. */
  level: string
  trench?: { between: [string, string], depth: number }
  upper?: {
    segments: Segment[]
    /** The first and last strips it covers; the widths must add up to the same. */
    over: [string, string]
    /** Ft above the street (0 for a cap). */
    height: number
    /** Names its total width ("On the cap"). */
    title: string
  }
  /** Drawn over the soil, under the strips. */
  ground: (ids: Ids, v: StructureView) => string
  /** Drawn over the strips, behind people and vehicles. */
  deck: (ids: Ids, v: StructureView) => string
  /** People at street level beyond the cut, at x px. */
  figures?: (v: StructureView) => { x: number, art: string, plain: string }[]
  /** Laid over the top-down slice, whose top is `y`, height `h` and middle `at` ft along the street. */
  fromAbove?: (ids: Ids, v: StructureView, f: { y: number, h: number, at: number }) => string
  /** A measured height, with the Dimensions toggle: ft from a strip's left edge (it may be outside the strip), between two levels in ft above the street. */
  height?: { at: [string, number], from: number, to: number, label?: string }
}

export interface StreetConfig {
  kind: 'street'
  segments: Segment[]
  /**
   * The street is on a bridge. The strips are the deck from railing to railing
   * (give the outer two a `railing`), with a 1 ft concrete edge drawn outside
   * them. The cross-section shows a slab on girders, a pier and water instead
   * of ground, and the top-down views show water past both edges. The total is
   * named "Between railings". Leave out `frontage`, trees and planting strips.
   */
  bridge?: boolean
  /** A freeway below or above the street (see Structure). */
  structure?: Structure
  /** Past the property lines; lawn on both sides if omitted. */
  frontage?: { left?: FrontageType, right?: FrontageType }
  /** No curbs anywhere: every strip is drawn at one height (rural roads, paths, freeways, curbless streets). */
  curbless?: boolean
  turnaround?: Turnaround
  /** Right of way left off the left and right edges because the road is too wide to draw, ft. The total in the drawing still counts it. */
  undrawn?: [number, number]
  features?: StreetFeature[]
  overrides?: ShapeOverride[]
  spans?: MeasuredSpan[]
  /** Length shown in plan views, feet (renderer default if omitted). */
  length?: number
  /** Cut points offered by the cross-section view; the first is the default. */
  sections?: CutSection[]
}

// ---------------------------------------------------------------------------
// Layer 4: intersections

// The model and its comments live in junction/types.ts (top-down junctions)
// and profile/types.ts (side views along a path that goes under or over).

export type Configuration = StreetConfig | IntersectionConfig | NetworkConfig | CorridorConfig | ProfileConfig | SiteConfig | CutawayConfig | FacesConfig

// ---------------------------------------------------------------------------
// Facets: other ways the same configuration can vary (on-street parking,
// where the bike lane sits, density tier, time of day). Shown as a row of
// buttons each. A facet applies to a configuration when at least one of that
// configuration's entries names it in `when`; on any other configuration its
// buttons are disabled with a note ("Doesn't apply to ..."). Build the many
// combinations with a small function in the data file rather than by hand
// (see col-def-01.ts), and keep segment ids stable across all of them.

/**
 * How the system rates a facet option. Preferred options get a check mark;
 * discouraged ones a warning triangle and, when chosen, a caution-colored
 * button and their `note`; highly discouraged ones a stop-sign octagon, a
 * red button and a bolder note. Unrated options show nothing extra.
 */
export type FacetAdvice = 'preferred' | 'discouraged' | 'highly-discouraged'

export interface FacetOption {
  id: string
  label: string
  advice?: FacetAdvice
  /** Shown under the buttons while this option is chosen: why it's discouraged, in a sentence or two. */
  note?: string
}

export interface Facet {
  id: string
  label: string
  options: FacetOption[]
  /** Option id; the first option if omitted. */
  default?: string
  /** Where a note links for the full reasoning (a heading on the page). */
  why?: { href: string, label: string }
  /** The one view (its id) this choice changes: it is offered only there. Omit when it matters in every view. */
  view?: string
}

/**
 * What compare mode sets beside the configuration on show: another
 * configuration, or the same one with one facet set to another option,
 * written "facet:option" (in the URL too, ?compare=parking:both).
 */
export type CompareTarget = ConfigId | `${string}:${string}`

// ---------------------------------------------------------------------------
// Configuration entries, views, and the whole data file

export interface ConfigEntry {
  id: ConfigId
  /**
   * The text alternative for this configuration, shown under the drawing and
   * announced when it changes. Write it so it stands on its own: it is the
   * only form a screen reader, the text-only page and the markdown copy get.
   */
  description: string
  /** What the top-down view draws (and, on street pages, every view). */
  config?: Configuration
  /** Intersection pages: the street the cross-section view cuts, at its crossing. Omit to cut `config`. */
  section?: StreetConfig
  /** Under- and overpasses: the side view along the path, for a view of kind 'profile'. */
  profile?: ProfileConfig
  /** Facilities: the side view, for a view of kind 'cutaway'; `config` is the site from above. */
  cutaway?: CutawayConfig
  /** Elements: a second top-down drawing, a few feet across, for a view of kind 'site-close' ("Up close") beside the 'site-plan' one that `config` fills. */
  close?: SiteConfig
  /** Signals, beacons and signs: what people see, step by step, for a view of kind 'faces' (faces/types.ts). */
  faces?: FacesConfig
  /** Overrides CONFIG_LABELS[id]. */
  label?: string
  /** Overrides the short name on the ladder button when `label` is set (the full label stays the tooltip). */
  shortLabel?: string
  cite?: number[]
  /** A related page to send the reader to (Stroad's top rung links to Boulevard). */
  link?: { href: string, label: string }
  /**
   * Facet values this entry applies to. Omitted facets match any value, so
   * an entry with no `when` is the one used whatever the reader picks.
   */
  when?: Record<string, string>
}

export type ViewKind = 'cross-section' | 'plan' | 'perspective' | 'intersection-plan' | 'profile' | 'network-map' | 'corridor-strip' | 'site-plan' | 'site-close' | 'cutaway' | 'faces' | 'image'

export interface ViewSpec {
  /** Used in the URL (?view=plan), so keep it short and stable. */
  id: string
  /** The tab label. */
  label: string
  kind: ViewKind
  /** Offer compare mode on this view (default true when there are two or more configurations). */
  compare?: boolean
  /** Still image shown where the live view can't run (no JS, no WebGL, print). Needed for canvas/3D views. */
  poster?: string
  /** For kind 'image'. */
  src?: string
  alt?: string
  /** For kind 'image', which has no configurations: the text shown under it. */
  description?: string
}

export interface ViewerData {
  /** The Pattern ID or Retrofit Strategy ID this file belongs to. */
  id: string
  views: ViewSpec[]
  configs: ConfigEntry[]
  facets?: Facet[]
  /** Which configuration a reader lands on; the highest rung (or "after") if omitted. */
  defaultConfig?: ConfigId
  /** The partner offered first in compare mode; the lowest rung (or "before") if omitted. */
  defaultCompare?: ConfigId
  /** The drawing code for this file's view kinds. Never written by hand: viewerRenderers() in vite.config.ts adds it. */
  renderers?: Partial<Record<ViewKind, Component<RendererProps>>>
  /** Added the same way: the "what changed" code, by the kind of configuration it compares. */
  differs?: Record<string, (current: any, previous: any, units: Units) => Change[]>
  /** Added the same way, only for files with a `faces` view: its steps in words. */
  facesInWords?: (config: FacesConfig) => { head?: string, text: string }[]
}

// ---------------------------------------------------------------------------
// What every view renderer receives (SVG and canvas/3D alike)

export type Units = 'ft' | 'm'

/** Drawing style, a reader preference; switched by CSS on html[data-art]. */
export type ArtStyle = 'muted' | 'ink' | 'print'

export interface Annotations {
  labels: boolean
  dimensions: boolean
  /** Highlight what differs from `changedFrom` (amber, plus numbered callouts). */
  changes: boolean
  /** Cross-section only: the aligned top-down slice under the section. */
  slice: boolean
}

/** One numbered "what changed" callout (built by diffStreets in geometry.ts). */
export interface Change {
  /** Callout number shown in the drawing and in the list. */
  n: number
  kind: 'added' | 'changed' | 'removed'
  text: string
  /** Segment ids the callout points at (empty for removals and along-street features). */
  segments: string[]
  /** Feature or override ids, for the top-down view; on a network map, `way:`, `filter:`, `area:` and `trip:` ids; along a road, the ids in corridor/diff.ts. */
  marks: string[]
}

export interface RendererProps {
  view: ViewSpec
  entry: ConfigEntry
  /** The configuration one rung down, for the "what changed" highlight; undefined on the lowest rung. */
  changedFrom?: ConfigEntry
  units: Units
  annotations: Annotations
  expanded: boolean
  /** Cut point id (a CutSection id) for cross-sections; top-down views mark every cut. */
  cut?: string
  /** What differs from `changedFrom`, numbered; empty when highlighting is off. */
  changes: Change[]
  /** id of the element holding this configuration's text description (for aria-describedby). */
  descriptionId: string
  /** Accessible name for the drawing. */
  label: string
}
