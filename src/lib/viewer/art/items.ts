// Street furniture and pavement markings. Feet, origin at the ground point
// (front views) or the item's center (top views). Top views run along the
// street on the y axis.
//
// Furniture colors are figure-palette tokens (furn-*, viewer-figures.css), so
// each drawing style restyles them: quiet metal and wood in Muted render,
// paper shapes with an ink outline (class "o") or solid ink in Drafting ink,
// solid dark ink in Two-ink print. Pavement markings keep the surface
// palette's paint tokens (p-white), which belong to the street, not the figures.

import type { ItemType } from '../types'
import type { Ids } from './core'
import { ellipse, facing, limb, path, r2, rect } from './core'
import { shrub, shrubTop, tree, treeTop } from './nature'
import { seatedSide, seatedTop } from './people'

/** Drafting ink outlines shapes that carry this class. */
const O = 'class="o"'

/** `toward` is +1 if the arm reaches right (toward the street), -1 if left. */
export function streetLight(toward: 1 | -1): string {
  const t = toward
  let s = ellipse(0, 0, 0.6, 0.1, 'shadow')
  s += path('M-0.22 0 L-0.12 -16.8 L0.12 -16.8 L0.22 0 Z', 'furn-metal')
  s += rect(-0.34, -0.7, 0.68, 0.7, 'furn-metal', 'rx="0.08"')
  s += `<path d="M0 -16.6 Q0 -17.5 ${r2(t * 1.1)} -17.5 L${r2(t * 3.9)} -17.5" style="fill:none;stroke:var(--pvx-furn-metal);stroke-width:0.17;stroke-linecap:round"/>`
  s += path(`M${r2(t * 3.2)} -17.7 L${r2(t * 5)} -17.7 Q${r2(t * 5.25)} -17.45 ${r2(t * 4.85)} -17.25 L${r2(t * 3.4)} -17.25 Z`, 'furn-metal')
  s += rect(Math.min(t * 3.5, t * 4.7), -17.3, 1.2, 0.1, 'furn-lens')
  return s
}

/** How far a street light's arm reaches, in feet, so layout can keep it clear of things. */
export const STREET_LIGHT_REACH = 5.25

export function streetLightTop(toward: 1 | -1): string {
  return `<circle cx="0" cy="0" r="0.35" style="fill:var(--pvx-furn-metal)"/>`
    + limb([[0, 0], [toward * 4.6, 0]], 'furn-metal', 0.18)
    + rect(Math.min(toward * 3.4, toward * 5.1), -0.45, 1.7, 0.9, 'furn-metal', 'rx="0.3"')
}

/** A precast concrete separator, 1.7 ft wide at the base and 2.25 ft tall. */
export function barrier(): string {
  return ellipse(0, 0, 1, 0.1, 'shadow')
    + path('M-0.85 0 L-0.75 -0.3 L-0.35 -2.1 Q-0.3 -2.25 -0.15 -2.25 L0.15 -2.25 Q0.3 -2.25 0.35 -2.1 L0.75 -0.3 L0.85 0 Z', 'furn-concrete', O)
    + path('M0.05 -2.25 L0.15 -2.25 Q0.3 -2.25 0.35 -2.1 L0.75 -0.3 L0.85 0 L0.2 0 Z', 'furn-concrete-dk')
}

/** A low post marking the property line on lawn frontages. */
export function fencePost(): string {
  return rect(-0.18, -3.2, 0.36, 3.2, 'furn-concrete', `rx="0.05" ${O}`) + rect(-0.24, -3.35, 0.48, 0.2, 'furn-concrete', O)
}

/** A precast separator from above, as a run `len` feet long with joints every 10 ft. */
export function barrierTop(len: number): string {
  let s = rect(-0.55, -len / 2 + 0.3, 1.7, len, 'shadow') + rect(-0.85, -len / 2, 1.7, len, 'furn-curb', O)
  for (let y = -len / 2 + 10; y < len / 2; y += 10)
    s += rect(-0.85, y, 1.7, 0.08, 'furn-joint')
  return s
}

const METAL = 'furn-metal'
const WOOD = 'furn-wood'

/** A bench seen end-on (it runs along the street): seat 1.5 ft up, back to 2.9 ft. */
export function bench(): string {
  return ellipse(0, 0, 1.0, 0.1, 'shadow')
    + limb([[-0.7, 0], [-0.55, -1.5], [-0.75, -2.9]], METAL, 0.12) + limb([[0.65, 0], [0.6, -1.5]], METAL, 0.12)
    + rect(-0.8, -1.62, 1.55, 0.2, WOOD, 'rx="0.05"') + rect(-0.92, -2.85, 0.22, 1.1, WOOD, 'rx="0.05"')
}

export function benchTop(): string {
  let s = rect(-0.5, -2.3, 1.6, 5, 'shadow', 'rx="0.15"') + rect(-0.8, -2.5, 1.6, 5, WOOD, 'rx="0.15"')
  for (let i = 1; i < 4; i++)
    s += rect(-0.8 + i * 0.4, -2.5, 0.05, 5, 'furn-slat')
  return s
}

/** An inverted-U bike rack, 3 ft tall, seen face-on. */
export function bikeRack(): string {
  return ellipse(0, 0, 1.2, 0.08, 'shadow') + `<path d="M-0.95 0 V-2.4 Q-0.95 -3 0 -3 Q0.95 -3 0.95 -2.4 V0" style="fill:none;stroke:var(--pvx-${METAL});stroke-width:0.16;stroke-linecap:round"/>`
}

export function bikeRackTop(): string {
  return rect(-0.95, 0.1, 1.9, 0.16, 'shadow') + rect(-0.95, -0.08, 1.9, 0.16, METAL, 'rx="0.08"')
}

/** A bollard, 3.3 ft tall, with a reflective band. */
export function bollard(): string {
  return ellipse(0, 0, 0.5, 0.08, 'shadow') + rect(-0.35, -3.3, 0.7, 3.3, METAL, 'rx="0.3"')
    + rect(-0.35, -2.75, 0.7, 0.3, 'furn-band')
}

export function bollardTop(): string {
  return `<circle cx="0.2" cy="0.2" r="0.35" style="fill:var(--pvx-shadow)"/><circle cx="0" cy="0" r="0.35" style="fill:var(--pvx-${METAL})"/>`
}

/** A concrete planter, 3 ft square and 2 ft tall, with a shrub. */
export function planter(ids: Ids, seed: number): string {
  return rect(-1.5, -2, 3, 2, 'furn-concrete', O) + rect(0.3, -2, 1.2, 2, 'furn-concrete-dk') + `<g transform="translate(0 -1.9)">${shrub(ids, 2.6, 2.2, seed)}</g>`
}

export function planterTop(ids: Ids, seed: number): string {
  return rect(-1.2, -1.2, 3, 3, 'shadow') + rect(-1.5, -1.5, 3, 3, 'furn-concrete', O) + shrubTop(ids, 2.4, seed)
}

/** A bus shelter seen end-on: roof at 8.5 ft over a glass back wall and a bench. */
export function transitShelter(toward: 1 | -1): string {
  const back = -toward * 2.3
  return ellipse(0, 0, 2.8, 0.12, 'shadow')
    + rect(Math.min(back, back - toward * 0.1), -8.2, 0.1, 8.2, METAL)
    + rect(back - (toward > 0 ? 0 : 0.15), -7.6, 0.15, 7.2, 'furn-glass')
    + limb([[toward * 2.4, 0], [toward * 2.4, -8.3]], METAL, 0.12)
    + path(`M${-2.8} -8.2 L2.8 -8.6 L2.8 -8.3 L-2.8 -7.9 Z`, METAL)
    + `<g transform="translate(${back + toward * 0.8} 0) scale(0.9)">${bench()}</g>`
}

export function transitShelterTop(): string {
  return rect(-2.4, -5.6, 5.6, 12, 'shadow') + rect(-2.8, -6, 5.6, 12, 'furn-roof', 'opacity="0.85"') + '<rect x="-2.8" y="-6" width="5.6" height="12" style="fill:none;stroke:var(--pvx-furn-metal);stroke-width:0.12"/>'
}

/** A post-mounted sign, plate 2 ft square at 7 ft, seen face-on. */
export function sign(): string {
  return ellipse(0, 0, 0.4, 0.06, 'shadow') + rect(-0.08, -8, 0.16, 8, METAL)
    + rect(-1, -9.6, 2, 2, 'furn-sign', `rx="0.12" ${O}`) + `<rect x="-0.9" y="-9.5" width="1.8" height="1.8" rx="0.08" style="fill:none;stroke:var(--pvx-furn-sign-ink);stroke-width:0.1"/>`
    + rect(-0.6, -9.0, 1.2, 0.18, 'furn-sign-ink') + rect(-0.6, -8.55, 1.2, 0.18, 'furn-sign-ink')
}

export function signTop(): string {
  return `<circle cx="0" cy="0" r="0.12" style="fill:var(--pvx-${METAL})"/>` + rect(-1, -0.06, 2, 0.12, 'furn-sign-ink')
}

/** A wheel stop: a low concrete block 6 ft long, 0.5 ft tall, seen end-on. */
export function curbStop(): string {
  return path('M-0.4 0 L-0.3 -0.5 L0.3 -0.5 L0.4 0 Z', 'furn-concrete', O)
}

export function curbStopTop(): string {
  return rect(-3, -0.25, 6, 0.5, 'furn-curb', O) + rect(-3, 0.25, 6, 0.1, 'shadow')
}

/** A concrete median barrier, 3 ft tall and 2 ft wide at the base. */
export function medianBarrier(): string {
  return ellipse(0, 0, 1.2, 0.1, 'shadow')
    + path('M-1 0 L-1 -0.25 L-0.55 -1.1 L-0.3 -3 L0.3 -3 L0.55 -1.1 L1 -0.25 L1 0 Z', 'furn-concrete', O)
    + path('M0.05 -3 L0.3 -3 L0.55 -1.1 L1 -0.25 L1 0 L0.25 0 Z', 'furn-concrete-dk')
}

/** A steel guardrail seen end-on: a post with the rail on the traffic side. */
export function guardrail(toward: 1 | -1): string {
  return ellipse(0, 0, 0.5, 0.08, 'shadow') + rect(-0.25, -2.5, 0.5, 2.5, 'furn-wood', O)
    + rect(toward > 0 ? 0.25 : -0.6, -2.6, 0.35, 1.1, METAL, 'rx="0.1"')
}

/** A sound wall seen end-on, 14 ft tall. */
export function soundWall(): string {
  return ellipse(0, 0, 0.9, 0.1, 'shadow') + rect(-0.4, -14, 0.8, 14, 'furn-concrete', O) + rect(0.05, -14, 0.35, 14, 'furn-concrete-dk') + rect(-0.6, -14.4, 1.2, 0.5, 'furn-concrete', O)
}

/** A fence seen end-on, 4 ft tall. */
export const fence = (): string => rect(-0.12, -4, 0.24, 4, METAL, 'rx="0.05"') + rect(-0.2, -4.15, 0.4, 0.2, METAL)

/** A bridge railing seen end-on, 54 in tall: a post, a top rail and the ends of the rails between. */
export const railing = (): string => rect(-0.35, -0.15, 0.7, 0.15, METAL) + rect(-0.11, -4.4, 0.22, 4.4, METAL) + rect(-0.3, -4.5, 0.6, 0.26, METAL, 'rx="0.1"')
  + [-3.5, -2.6, -1.7, -0.8].map(y => rect(-0.22, y - 0.08, 0.44, 0.16, METAL)).join('')

/** A wooden utility pole, 21 ft drawn (real ones are taller), with a crossarm across the street. */
export const utilityPole = (): string => ellipse(0, 0, 0.6, 0.1, 'shadow') + rect(-0.35, -21, 0.7, 21, 'furn-wood', O) + rect(-2.6, -19.8, 5.2, 0.35, 'furn-wood', O)

/** An event tent, 10 ft square: a peaked canopy on two poles over a table. */
export function marketStall(): string {
  return ellipse(0, 0, 5, 0.12, 'shadow') + limb([[-4.6, 0], [-4.6, -7.2]], METAL, 0.16) + limb([[4.6, 0], [4.6, -7.2]], METAL, 0.16)
    + rect(-3.4, -2.7, 6.8, 0.25, 'furn-wood') + rect(-3.3, -2.5, 6.6, 2.1, 'awning', O)
    + path('M-5 -7.2 L-2.2 -9.6 L0 -11 L2.2 -9.6 L5 -7.2 Z', 'awning', O) + rect(-5, -7.25, 10, 0.8, 'furn-concrete', O)
}

export function marketStallTop(): string {
  const l = 'style="fill:none;stroke:var(--pvx-furn-concrete);stroke-width:0.25"'
  return rect(-4.6, -4.6, 10, 10, 'shadow') + rect(-5, -5, 10, 10, 'awning', O) + `<path d="M-5 -5 L5 5 M5 -5 L-5 5 M-5 0 H5 M0 -5 V5" ${l}/>`
}

/**
 * A continuous item from above, as a run `len` feet long: every kind but the
 * precast separator, which has its own (barrierTop).
 */
export function runTop(type: ItemType, len: number, toward: 1 | -1): string {
  const y = -len / 2
  if (type === 'median-barrier') {
    let s = rect(-0.6, y + 0.4, 2, len, 'shadow') + rect(-1, y, 2, len, 'furn-curb', O) + rect(-0.3, y, 0.6, len, 'furn-joint')
    for (let k = y + 20; k < -y; k += 20)
      s += rect(-1, k, 2, 0.1, 'furn-joint')
    return s
  }
  if (type === 'sound-wall')
    return rect(0, y, 2.4, len, 'shadow') + rect(-0.6, y, 1.2, len, 'furn-curb', O) + rect(-0.15, y, 0.3, len, METAL)
  if (type === 'railing') {
    let s = rect(-0.15, y, 0.3, len, METAL)
    for (let k = y + 4; k < -y; k += 8)
      s += rect(-0.35, k - 0.25, 0.7, 0.5, METAL)
    return s
  }
  if (type === 'guardrail' || type === 'fence') {
    let s = rect(type === 'guardrail' ? toward * 0.3 - 0.2 : -0.12, y, type === 'guardrail' ? 0.4 : 0.24, len, METAL)
    for (let k = y + 3; k < -y; k += type === 'guardrail' ? 6.25 : 10)
      s += rect(-0.4, k, 0.8, 0.5, METAL)
    return s
  }
  return barrierTop(len)
}

// Outdoor dining on a frontage zone: a small table with a chair either side,
// across the strip, 5.2 ft wide in all. One chair is taken, one is empty.

/** Tables along the street, one every this many feet (typical). */
export const DINING_STEP = 7

/** A café chair from the side, facing +x: seat 1.5 ft up, back to 2.8 ft. */
function chair(towardRight: boolean): string {
  const s = limb([[-0.55, 0], [-0.5, -1.5], [-0.65, -2.8]], METAL, 0.11) + limb([[0.45, 0], [0.4, -1.5]], METAL, 0.11)
    + rect(-0.6, -1.6, 1.1, 0.16, WOOD, 'rx="0.05"')
  return towardRight ? s : `<g transform="scale(-1 1)">${s}</g>`
}

const at = (x: number, inner: string, y = 0) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`

export function dining(seed: number): string {
  const left = seed % 2 === 0
  return ellipse(0, 0, 2.6, 0.12, 'shadow') + at(-1.95, chair(true)) + at(1.95, chair(false))
    + at(left ? -1.95 : 1.95, seatedSide(seed, left))
    + limb([[0, -0.05], [0, -2.4]], METAL, 0.14) + limb([[-0.55, -0.05], [0.55, -0.05]], METAL, 0.12)
    + rect(-1.05, -2.5, 2.1, 0.16, WOOD, 'rx="0.05"')
    + rect(-0.35, -2.85, 0.24, 0.35, 'furn-concrete', `rx="0.05" ${O}`) + rect(0.3, -2.8, 0.24, 0.3, 'furn-concrete', `rx="0.05" ${O}`)
}

/** From above: `seated` people are on the left chair, the right one, both or neither. */
export function diningTop(seed: number, seated: 'left' | 'right' | 'both' | 'none'): string {
  // Stamped with <use>, where class selectors don't reach: outlines come from tokens.
  const line = 'stroke:var(--pvx-crown-top);stroke-width:var(--pvx-crown-top-w);vector-effect:non-scaling-stroke'
  const seat = (x: number) => `<rect x="${r2(x - 0.65)}" y="-0.65" width="1.3" height="1.3" rx="0.2" style="fill:var(--pvx-furn-slat);${line}"/>` + rect(x < 0 ? x - 0.75 : x + 0.6, -0.65, 0.15, 1.3, METAL)
  let s = ellipse(0.25, 0.25, 1.1, 1.1, 'shadow') + seat(-1.95) + seat(1.95)
  s += `<circle cx="0" cy="0" r="1.1" style="fill:var(--pvx-furn-curb);${line}"/>`
  if (seated === 'left' || seated === 'both')
    s += at(-1.85, seatedTop(seed, true))
  if (seated === 'right' || seated === 'both')
    s += at(1.85, seatedTop(seed + 1, false))
  return s
}

/** Who sits at the table at a spot along the street: seeded, the same in every view. */
export function diners(seed: number, n: number): 'left' | 'right' | 'both' | 'none' {
  return (['left', 'none', 'both', 'right'] as const)[(seed + n) % 4]
}

/**
 * Any street item in front view. `toward` is +1 when the street is to the
 * item's right (a light's arm, a shelter's open side), -1 when to its left.
 */
export function streetItem(ids: Ids, type: ItemType, seed: number, toward: 1 | -1): string {
  switch (type) {
    case 'tree': return tree(ids, 22, seed)
    case 'street-light': return streetLight(toward)
    case 'barrier': return barrier()
    case 'bench': return bench()
    case 'bike-rack': return bikeRack()
    case 'bollard': return bollard()
    case 'planter': return planter(ids, seed)
    case 'transit-shelter': return transitShelter(toward)
    case 'sign': return sign()
    case 'curb-stop': return curbStop()
    case 'median-barrier': return medianBarrier()
    case 'guardrail': return guardrail(toward)
    case 'sound-wall': return soundWall()
    case 'fence': return fence()
    case 'railing': return railing()
    case 'utility-pole': return utilityPole()
    case 'market-stall': return marketStall()
  }
}

/** Any street item from above. Barriers are drawn as runs with barrierTop(). */
export function streetItemTop(ids: Ids, type: ItemType, seed: number, toward: 1 | -1): string {
  switch (type) {
    case 'tree': return treeTop(ids, 22, seed)
    case 'street-light': return streetLightTop(toward)
    case 'barrier': return barrierTop(10)
    case 'bench': return benchTop()
    case 'bike-rack': return bikeRackTop()
    case 'bollard': return bollardTop()
    case 'planter': return planterTop(ids, seed)
    case 'transit-shelter': return transitShelterTop()
    case 'sign': return signTop()
    case 'curb-stop': return curbStopTop()
    case 'median-barrier':
    case 'guardrail':
    case 'sound-wall':
    case 'railing':
    case 'fence': return runTop(type, 10, toward)
    case 'utility-pole': return `<circle cx="0" cy="0" r="0.5" style="fill:var(--pvx-furn-wood)"/>` + rect(-2.6, -0.18, 5.2, 0.36, WOOD)
    case 'market-stall': return marketStallTop()
  }
}

// ---------------------------------------------------------------------------
// Pavement markings, in top view. Drawn for travel up the page (away from the
// reader) and turned with facing() for travel toward the reader.

const STENCIL = 'fill:none;stroke:var(--pvx-p-white);stroke-linecap:round;stroke-linejoin:round'

function bicycle(width: number): string {
  return `<circle cx="-1.05" cy="0" r="0.72" style="${STENCIL};stroke-width:${width}"/><circle cx="1.05" cy="0" r="0.72" style="${STENCIL};stroke-width:${width}"/>`
    + `<path d="M-1.05 0 L-0.3 -0.95 L0 0 Z M-0.3 -0.95 L0.75 -0.95 L1.05 0 M0 0 L0.75 -0.95 M0.75 -0.95 L0.62 -1.25 L0.9 -1.3 M-0.3 -0.95 L-0.42 -1.2 M-0.65 -1.22 L-0.2 -1.22" style="${STENCIL};stroke-width:${width}"/>`
}

/**
 * The bike lane symbol (MUTCD bicycle symbol): a bicycle in side view,
 * stretched 2.3 times along the lane so it reads upright to a rider coming
 * toward it. Pair it with laneArrow() ahead of it for the riding direction.
 * About 3.6 ft across and 4.9 ft long.
 */
export function bikeLaneSymbol(towardReader: boolean): string {
  return facing(!towardReader, `<g transform="scale(1 2.3)">${bicycle(0.2)}</g>`)
}

/**
 * A shared lane marking (sharrow) for lanes where bicycles and cars share
 * the lane: the bicycle with two chevrons ahead of it pointing the way.
 * About 3.6 ft across and 9.5 ft long.
 */
export function sharrow(towardReader: boolean): string {
  const chev = (y: number) => `<path d="M-1.4 ${r2(y + 1.1)} L0 ${r2(y)} L1.4 ${r2(y + 1.1)} L1.4 ${r2(y + 1.8)} L0 ${r2(y + 0.7)} L-1.4 ${r2(y + 1.8)} Z" style="fill:var(--pvx-p-white)"/>`
  return facing(!towardReader, `<g transform="translate(0 2.3) scale(1 2.3)">${bicycle(0.2)}</g>${chev(-4.6)}${chev(-2.7)}`)
}

// Words and symbols painted in a curb bay sit on a dark plate, so they read
// on brick as well as on asphalt in every drawing style. Drawn upright for
// the reader; centered on the origin, in feet.

/** A word painted along the street, `h` ft tall; `turned` reads up the page (the slice, where the street runs up and down). */
export function bayWord(word: string, h: number, turned: boolean): string {
  const w = bayWordLength(word, h)
  const s = rect(-w / 2, -h * 0.72, w, h * 1.44, 'p-asphalt', `rx="${r2(h * 0.15)}" ${O}`)
    + `<text x="0" y="${r2(h * 0.36)}" text-anchor="middle" font-size="${r2(h)}" font-weight="700" textLength="${r2(w - h * 0.7)}" lengthAdjust="spacingAndGlyphs" style="fill:var(--pvx-p-white)">${word}</text>`
  return turned ? `<g transform="rotate(-90)">${s}</g>` : s
}

/** Length of a painted word on its plate, ft. */
export const bayWordLength = (word: string, h: number): number => h * (word.length * 0.72 + 0.7)

/** The wheelchair symbol of an accessible space on its plate, 4.4 ft square. */
export function accessibleSymbol(): string {
  const st = 'style="fill:none;stroke:var(--pvx-p-white);stroke-width:0.32;stroke-linecap:round;stroke-linejoin:round"'
  return rect(-2.2, -2.2, 4.4, 4.4, 'p-asphalt', `rx="0.3" ${O}`)
    + `<circle cx="-0.25" cy="-1.45" r="0.34" style="fill:var(--pvx-p-white)"/>`
    + `<path d="M-0.25 -0.85 L-0.15 0.3 H0.8 L1.2 1.35 L1.5 1.25 M-0.2 -0.35 H0.7" ${st}/><path d="M-0.6 -0.2 A1.1 1.1 0 1 0 0.85 0.95" ${st}/>`
}

/** One ramp of a raised crosswalk across a lane `w` ft wide: its two ends, and white triangles pointing up it (+y is uphill). */
export const RAMP_LENGTH = 6
export function crosswalkRamp(w: number): string {
  const h = RAMP_LENGTH / 2
  const n = Math.max(1, Math.round(w / 5))
  let d = ''
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + ((i + 0.5) * w) / n
    d += `M${r2(x - 0.9)} ${r2(-h + 0.8)} H${r2(x + 0.9)} L${r2(x)} ${r2(h - 0.8)} Z `
  }
  return rect(-w / 2, -h, w, 2 * h, 'shadow') + rect(-w / 2, -h, w, 0.25, 'p-curb') + `<path d="${d.trim()}" style="fill:var(--pvx-p-white)"/>`
}

/** A straight-ahead lane arrow, `len` feet long. */
export function laneArrow(len: number, towardReader: boolean): string {
  const h = len / 2
  return facing(!towardReader, `<path d="M-0.25 ${r2(h)} L0.25 ${r2(h)} L0.25 ${r2(-h + 2.2)} L1 ${r2(-h + 2.2)} L0 ${r2(-h)} L-1 ${r2(-h + 2.2)} L-0.25 ${r2(-h + 2.2)} Z" style="fill:var(--pvx-p-white)"/>`)
}
