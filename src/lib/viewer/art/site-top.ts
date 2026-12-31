// Things that stand in a parking lot, a station forecourt or a parklet, seen
// from above. Feet, centered on the origin, facing down the page (+y) like
// the rest of the top-view art: a parked bike's front wheel, a bench's open
// side and an arrow's head all point at +y.
//
// Everything here is stamped (drawn once, placed with <use>), so it styles
// itself with tokens only: LINE is an outline Drafting ink and Two-ink print
// stroke and Muted does not.
import type { Ids } from './core'
import { ellipse, limb, path, r2, rect, rng } from './core'
import { benchTop, diningTop, planterTop } from './items'
import { crownRadius, shrubTop, treeTop } from './nature'
import { VEHICLE_LENGTH, VEHICLE_WIDTH } from './vehicles'

const LINE = 'stroke:var(--pvx-crown-top);stroke-width:var(--pvx-crown-top-w);vector-effect:non-scaling-stroke;stroke-linejoin:round'
const box = (x: number, y: number, w: number, h: number, fill: string, r = 0) =>
  `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"${r ? ` rx="${r}"` : ''} style="fill:var(--pvx-${fill});${LINE}"/>`
const dot = (x: number, y: number, r: number, fill: string, line = true) =>
  `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" style="fill:var(--pvx-${fill})${line ? `;${LINE}` : ''}"/>`
/** Grows small things on a big site so that they never fall under `px` pixels across. */
const atLeast = (size: number, px: number, S: number, art: string) => {
  const k = Math.max(1, px / (size * S))
  return k > 1.01 ? `<g transform="scale(${r2(k)})">${art}</g>` : art
}

/**
 * A paper-colored edge under dark things in Two-ink print, where asphalt is as dark as they are. Off in the other styles,
 * and unseen on paving, which is paper too.
 */
const casing = (d: string, w: number) =>
  `<path d="${d}" style="display:var(--pvx-d-print);fill:none;stroke:var(--pvx-paper);stroke-width:${r2(w)};stroke-linecap:round;stroke-linejoin:round"/>`
/** Stamped vehicles have no outline of their own in Drafting ink, and here they are what the drawing is about. */
export function outlined(kind: string, art: string): string {
  const [w, l] = [(VEHICLE_WIDTH as Record<string, number>)[kind], (VEHICLE_LENGTH as Record<string, number>)[kind]]
  return w && l ? `${art}<rect x="${r2(-w / 2)}" y="${r2(-l / 2)}" width="${r2(w)}" height="${r2(l)}" rx="${w > 8 ? 0.8 : 1.4}" style="fill:none;${LINE}"/>` : art
}

// ---------------------------------------------------------------------------
// Parked bikes and what holds them

/** A bike without a rider, 5.8 ft long: two wheels, frame, saddle and handlebar, a little heavier than life so it reads. */
export function parkedBikeTop(seed: number, share = false): string {
  const tone = share ? 'bus-stripe' : (['fig-a', 'fig-b', 'fig-gear', 'car-b'] as const)[seed % 4]
  const wheel = (y: number) => rect(-0.13, y, 0.26, 2.15, 'fig-gear', 'rx="0.13"')
  return rect(0.12, -2.7, 0.4, 5.7, 'shadow', 'rx="0.2"') + casing('M0 -2.7V2.7M-0.72 1.35L-0.35 1.6H0.35L0.72 1.35', 0.85) + wheel(-2.9) + wheel(0.75)
    + limb([[0, -1.9], [0, 1.75]], tone, 0.34)
    + limb([[-0.72, 1.35], [-0.35, 1.6], [0.35, 1.6], [0.72, 1.35]], share ? tone : 'fig-gear', 0.2)
    + ellipse(0, -0.95, 0.24, 0.46, 'fig-gear')
    + (share ? rect(-0.42, 1.75, 0.84, 0.75, tone, 'rx="0.15"') : seed % 3 === 0 ? rect(-0.38, -2.75, 0.76, 0.95, 'furn-wood', 'rx="0.1"') : '')
}

/** An upside-down U from above: a 3 ft bar along the bikes, a foot plate at each end. */
export const uRackTop = (): string =>
  rect(-0.02, -1.4, 0.36, 3, 'shadow') + casing('M0 -1.4V1.4', 1) + rect(-0.15, -1.5, 0.3, 3, 'furn-metal', 'rx="0.15"')
  + rect(-0.35, -1.6, 0.7, 0.4, 'furn-metal') + rect(-0.35, 1.2, 0.7, 0.4, 'furn-metal')

/** One bike-share dock `w` ft wide: a low plate with its post, at the front wheel's end. */
export const dockTop = (w: number, depth: number): string =>
  box(-w / 2, depth / 2 - 1.5, w, 1.5, 'furn-concrete') + box(-0.35, depth / 2 - 1.9, 0.7, 1.2, 'furn-metal', 0.15)

/** One place in a two-level rack: the upper tray over the lower bike. */
export const twoTierTop = (w: number, depth: number): string =>
  rect(-w / 2, -depth / 2, 0.14, depth, 'furn-metal') + rect(w / 2 - 0.14, -depth / 2, 0.14, depth, 'furn-metal')
  + rect(-w / 2, depth / 2 - 0.5, w, 0.5, 'furn-metal') + rect(-w / 2, -depth / 2 + 0.6, w, 0.22, 'furn-metal')

/** A bike locker from above, its door (with a handle) at the back wheel's end. */
export const lockerTop = (w: number, depth: number): string =>
  rect(-w / 2 + 0.3, -depth / 2 + 0.3, w, depth, 'shadow') + `<rect x="${r2(-w / 2 + 0.06)}" y="${r2(-depth / 2)}" width="${r2(w - 0.12)}" height="${r2(depth)}" style="fill:var(--pvs-locker);${LINE}"/>`
  + rect(-w / 2 + 0.25, -depth / 2 + 0.25, w - 0.5, 0.3, 'furn-metal') + dot(w * 0.24, -depth / 2 + 1, 0.16, 'furn-metal', false)
  + `<path d="M0 ${r2(-depth / 2 + 1.4)}V${r2(depth / 2 - 0.4)}" style="stroke:var(--pvx-furn-joint);stroke-width:0.14"/>`

// ---------------------------------------------------------------------------
// Things

/** A tree with this crown, a little see-through so what it shades still shows. */
export const siteTree = (ids: Ids, crown: number, seed: number): string =>
  `<g style="opacity:0.84">${treeTop(ids, crown / 2 / crownRadius(1), seed)}</g>`

/** A hoop with a reflective band: a flexible post, white so it reads on asphalt. */
export const flexPostTop = (S: number): string =>
  atLeast(1, 7, S, dot(0.12, 0.12, 0.5, 'shadow', false) + `<circle r="0.42" style="fill:var(--pvx-furn-sign);stroke:var(--pvx-furn-sign-ink);stroke-width:0.16"/>${dot(0, 0, 0.17, 'furn-band', false)}`)

export const postTop = (S: number): string =>
  atLeast(0.8, 5.5, S, dot(0.14, 0.14, 0.4, 'shadow', false) + dot(0, 0, 0.4, 'furn-metal', false) + dot(0, 0, 0.18, 'furn-band', false))

/** A low rubber or concrete stop, across the way a wheel rolls into it. */
export const wheelStopTop = (len: number): string =>
  rect(-len / 2 + 0.2, -0.05, len, 0.5, 'shadow') + `<rect x="${r2(-len / 2)}" y="-0.28" width="${r2(len)}" height="0.56" rx="0.1" style="fill:var(--pvx-furn-band);stroke:var(--pvx-furn-sign-ink);stroke-width:0.08"/>`
  + [0.2, 0.5, 0.8].map(k => rect(-len / 2 + len * k - 0.2, -0.28, 0.4, 0.56, 'furn-sign-ink')).join('')

/** A heavy block that stops a car: concrete, beveled, with a warning stripe toward traffic (+y). */
export const barrierBlockTop = (len: number): string =>
  rect(-len / 2 + 0.35, -0.55, len, 2, 'shadow') + casing(`M${r2(-len / 2)} -1H${r2(len / 2)}V1H${r2(-len / 2)}Z`, 0.7) + `<rect x="${r2(-len / 2)}" y="-1" width="${r2(len)}" height="2" style="fill:var(--pvs-locker);${LINE}"/>` + rect(-len / 2 + 0.35, -0.35, len - 0.7, 0.7, 'furn-joint')
  + `<path d="${Array.from({ length: Math.max(2, Math.round(len / 1.5)) }, (_, i, a = Math.max(2, Math.round(len / 1.5))) => {
    const x = -len / 2 + ((i + 0.25) * len) / a
    return `M${r2(x)} 0.55H${r2(x + len / a / 2)}V0.95H${r2(x)}Z`
  }).join('')}" style="fill:var(--pvx-furn-sign-ink)"/>`

/** A payment or map kiosk: a tall slab with a lit screen on the side it faces. */
export const kioskTop = (S: number): string =>
  atLeast(2.4, 11, S, rect(-0.95, -0.35, 2.4, 1.2, 'shadow') + box(-1.2, -0.6, 2.4, 1.2, 'furn-metal', 0.12) + rect(-0.9, 0.2, 1.8, 0.28, 'furn-lens'))

/** A bus shelter: a see-through roof on a back wall, with a bench. The open side is +y. */
export const shelterTop = (len: number, depth: number): string =>
  rect(-len / 2 + 0.5, -depth / 2 + 0.5, len, depth, 'shadow')
  + `<rect x="${r2(-len / 2)}" y="${r2(-depth / 2)}" width="${r2(len)}" height="${r2(depth)}" style="fill:var(--pvx-furn-glass);stroke:var(--pvx-furn-metal);stroke-width:0.22"/>`
  + rect(-len / 2, -depth / 2, len, 0.45, 'furn-metal') + rect(-len * 0.32, -depth / 2 + 0.8, len * 0.64, 1.3, 'furn-wood', 'rx="0.12"')
  + [0.25, 0.5, 0.75].map(k => rect(-len / 2 + len * k - 0.07, -depth / 2, 0.14, depth, 'furn-metal')).join('')

/** Water in a round basin: a drinking fountain at the default size, a plaza fountain when larger. */
export const fountainTop = (d: number, S: number): string =>
  atLeast(d, 9, S, dot(d * 0.08, d * 0.08, d / 2, 'shadow', false) + dot(0, 0, d / 2, 'furn-concrete') + `<circle r="${r2(d * 0.38)}" style="fill:var(--pvx-water);stroke:var(--pvx-ripple);stroke-width:${r2(d * 0.03)}"/>`
    + `<circle r="${r2(d * 0.22)}" style="fill:none;stroke:var(--pvx-ripple);stroke-width:${r2(d * 0.035)}"/>${dot(0, 0, d * 0.08, 'furn-metal', false)}`)

export const hydrantTop = (S: number): string =>
  atLeast(1.6, 9, S, `<g style="fill:var(--pvj-stop)"><rect x="-0.85" y="-0.2" width="1.7" height="0.4" rx="0.1"/><rect x="-0.2" y="-0.1" width="0.4" height="0.95" rx="0.1"/><circle r="0.52"/></g>${dot(0, 0, 0.2, 'furn-sign', false)}`)

export const binTop = (S: number): string =>
  atLeast(2, 8, S, dot(0.2, 0.2, 1, 'shadow', false) + dot(0, 0, 0.95, 'furn-metal') + dot(0, 0, 0.45, 'fig-gear', false))

/** A post-mounted sign laid flat so it can be seen from above. */
export const signPlate = (S: number): string =>
  atLeast(2.6, 11, S, `<rect x="-1.3" y="-1.3" width="2.6" height="2.6" rx="0.3" style="fill:var(--pvx-furn-sign);stroke:var(--pvx-furn-sign-ink);stroke-width:0.22"/>`
    + `<path d="M-0.75 -0.5H0.75M-0.75 0.05H0.75M-0.75 0.6H0.2" style="fill:none;stroke:var(--pvx-furn-sign-ink);stroke-width:0.22"/>`)

/** A table with two chairs, some of them taken. */
export function tableTop(seed: number): string {
  return diningTop(seed, (['left', 'both', 'right', 'none'] as const)[seed % 4])
}

/** A seat facing +y: the bench art runs along the page, so it is turned, with a back on the far side. */
export const benchFacing = (): string => `<g transform="rotate(90)">${benchTop()}</g>${rect(-2.5, -0.95, 5, 0.28, 'furn-metal')}`

export const planterBox = (ids: Ids, seed: number, size: number): string => `<g transform="scale(${r2(size / 3)})">${planterTop(ids, seed)}</g>`
export const siteShrub = (ids: Ids, seed: number, size: number): string => shrubTop(ids, size, seed)

// ---------------------------------------------------------------------------
// Buildings and ground

/** An entrance: a bold sill on the building's edge and a triangle pointing in at it (+y is into the building). */
export function doorMark(w: number, S: number): string {
  // Between 9 and 18 px across, whatever the scale.
  const k = Math.min(Math.max(1, 9 / (3.2 * S)), 18 / (3.2 * S))
  const t = 1.6 * k
  return `<rect x="${r2(-w / 2)}" y="${r2(-0.35 * k)}" width="${r2(w)}" height="${r2(0.8 * k)}" style="fill:var(--pvs-door)"/>`
    + `<path d="M${r2(-t)} ${r2(-0.9 * k - t * 1.5)}H${r2(t)}L0 ${r2(-0.9 * k)}Z" style="fill:var(--pvs-door);stroke:var(--pvs-door-case);stroke-width:${r2(0.25 * k)};stroke-linejoin:round"/>`
}

/** Rooftop units and a hatch, so a roof can't be taken for paving. */
export function roofUnit(seed: number): string {
  const r = rng(seed)
  const w = 5 + r() * 3
  const line = 'stroke:var(--pvj-roof-line);stroke-width:0.3'
  return rect(-w / 2 + 0.8, -1.9 + 0.8, w, 4.4, 'shadow') + `<rect x="${r2(-w / 2)}" y="-2.2" width="${r2(w)}" height="4.4" style="fill:var(--pvs-unit);${line}"/>`
    + `<circle cx="${r2(-w / 4)}" r="1.2" style="fill:none;${line}"/><circle cx="${r2(w / 4)}" r="1.2" style="fill:none;${line}"/>`
}

/** A painted arrow, 10 ft long. */
export const paintedArrow = (): string => path('M-0.35 -5H0.35V1.6H1.5L0 5L-1.5 1.6H-0.35Z', 'p-white')

// ---------------------------------------------------------------------------
// Humps, tables and cushions: `w` ft across the lane, `d` ft along the street

/** White triangles on a slope `len` ft long whose high side is +y, their points uphill, as many as fit in `w`. */
function climb(w: number, y: number, len: number, up: 1 | -1): string {
  const n = Math.max(1, Math.round(w / 5))
  const half = Math.min(0.9, (w / n) * 0.3)
  const reach = Math.min(len * 0.34, 1.8)
  return Array.from({ length: n }, (_, i) => {
    const x = -w / 2 + ((i + 0.5) * w) / n
    return `M${r2(x - half)} ${r2(y - up * reach)}H${r2(x + half)}L${r2(x)} ${r2(y + up * reach)}Z`
  }).join('')
}
const raised = (w: number, d: number) => rect(-w / 2 + 0.25, -d / 2 + 0.25, w, d, 'shadow') + `<rect x="${r2(-w / 2)}" y="${r2(-d / 2)}" width="${r2(w)}" height="${r2(d)}" style="fill:var(--pvj-table);${LINE}"/>`
/** Slopes drawn as thin lines closing up toward the top, so the shape shows without color. */
const contours = (w: number, ys: number[]) => `<path d="${ys.map(y => `M${r2(-w / 2)} ${r2(y)}H${r2(w / 2)}`).join('')}" style="fill:none;stroke:var(--pvs-contour);stroke-width:1;vector-effect:non-scaling-stroke"/>`

/** Rises and falls over its whole length. */
export const speedHumpTop = (w: number, d: number): string =>
  raised(w, d) + contours(w, [-0.36, -0.2, 0.2, 0.36].map(k => k * d)) + `<path d="${climb(w, -d * 0.28, d * 0.4, 1)}${climb(w, d * 0.28, d * 0.4, -1)}" style="fill:var(--pvx-p-white)"/>`

/** A flat top between two ramps. */
export const speedTableTop = (w: number, d: number, ramp: number): string =>
  raised(w, d) + `<rect x="${r2(-w / 2)}" y="${r2(-d / 2 + ramp)}" width="${r2(w)}" height="${r2(d - 2 * ramp)}" style="fill:var(--pvs-table-top)"/>` + contours(w, [-d / 2 + ramp, d / 2 - ramp])
  + `<path d="${climb(w, -d / 2 + ramp / 2, ramp, 1)}${climb(w, d / 2 - ramp / 2, ramp, -1)}" style="fill:var(--pvx-p-white)"/>`

/** One cushion: a small raised pad with sloped sides all round. */
export function speedCushionTop(w: number, d: number): string {
  const [ix, iy] = [Math.min(1, w * 0.18), Math.min(2, d * 0.22)]
  const [x, y] = [w / 2, d / 2]
  return raised(w, d) + `<rect x="${r2(-x + ix)}" y="${r2(-y + iy)}" width="${r2(w - 2 * ix)}" height="${r2(d - 2 * iy)}" style="fill:var(--pvs-table-top)"/>`
    + `<path d="M${r2(-x)} ${r2(-y)}l${r2(ix)} ${r2(iy)}h${r2(w - 2 * ix)}l${r2(ix)} ${r2(-iy)}M${r2(-x)} ${r2(y)}l${r2(ix)} ${r2(-iy)}h${r2(w - 2 * ix)}l${r2(ix)} ${r2(iy)}M${r2(-x + ix)} ${r2(-y + iy)}V${r2(y - iy)}M${r2(x - ix)} ${r2(-y + iy)}V${r2(y - iy)}" style="fill:none;stroke:var(--pvs-contour);stroke-width:1;vector-effect:non-scaling-stroke"/>`
    + `<path d="${climb(w * 0.6, -y + iy + 0.9, 3, 1)}${climb(w * 0.6, y - iy - 0.9, 3, -1)}" style="fill:var(--pvx-p-white)"/>`
}

/** Around a post that lifts out: a dashed ring, dark on pale, so it shows on asphalt and paving alike. */
export function liftRing(size: number, S: number): string {
  const r = r2(Math.max(size / 2 + 0.7, 9 / S))
  const ring = (color: string, w: number, more: string) => `<circle cx="0" cy="0" r="${r}" style="fill:none;stroke:var(--${color});stroke-width:${w}px;vector-effect:non-scaling-stroke${more}"/>`
  return ring('pvx-text-bg', 4.2, '') + ring('pvx-text', 1.8, ';stroke-dasharray:4 3')
}

/** A crash cushion: folding bays that narrow toward a striped nose at +y. No maker's shape. */
export function cushionTop(len: number): string {
  const [n, y0] = [Math.max(3, Math.round(len / 3.2)), -len / 2]
  const w = (y: number) => 1.3 - (0.35 * (y - y0)) / len
  let s = `<path d="M${r2(-w(y0))} ${r2(y0)} H${r2(w(y0))} L${r2(w(-y0))} ${r2(-y0)} H${r2(-w(-y0))} Z" style="fill:var(--pvs-cushion);${LINE}"/>`
  for (let k = 1; k < n; k++) {
    const y = y0 + (len * k) / n
    s += limb([[-w(y) - 0.1, y], [w(y) + 0.1, y]], 'furn-metal', 0.18)
  }
  const e = -y0
  return `${s}<rect x="-1.1" y="${r2(e - 0.9)}" width="2.2" height="0.9" style="fill:var(--pvx-p-yellow);${LINE}"/>${limb([[-0.7, e - 0.1], [-0.1, e - 0.8]], 'furn-sign-ink', 0.25)}${limb([[0.2, e - 0.1], [0.8, e - 0.8]], 'furn-sign-ink', 0.25)}`
}
