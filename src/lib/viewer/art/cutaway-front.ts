// Things seen in a "Side view" of a place (cutaway/scene.ts): parked bikes
// side on, racks and lockers, a bus and a train cut open at the door, a
// shelter, and what is inside a shop, a home or an office. Feet, origin at the
// ground point in the middle, y up negative, token paints only, like the rest
// of art/. Every piece has a plain twin for Simplified view.
//
// The few tokens the street drawings don't have (cw-*) are in
// styles/viewer-cutaway.css.

import type { CutawayThing } from '../cutaway/types'
import type { Ids } from './core'
import { ellipse, limb, path, r2, rect, rng } from './core'
import { bench, bollard, curbStop, dining, sign, streetLight } from './items'
import { shrub, tree } from './nature'
import { pedestrianSide, seatedSide } from './people'
import { plainDining, plainItem, plainPedestrianSide } from './plain'

const O = 'class="o"'
const OW = 'class="ow cw-ow"'
const GEAR = 'fig-gear'
const METAL = 'furn-metal'
const flip = (mirrored: boolean, s: string) => mirrored ? `<g transform="scale(-1 1)">${s}</g>` : s
const move = (x: number, y: number, s: string) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`

export interface Drawn { art: string, plain: string }

// ---------------------------------------------------------------------------
// Bikes and what holds them

const wheel = (x: number) => `<circle cx="${x}" cy="-1.12" r="1.05" style="fill:none;stroke:var(--pvx-${GEAR});stroke-width:0.14"/><circle cx="${x}" cy="-1.12" r="0.12" style="fill:var(--pvx-${GEAR})"/>`

/** A bike standing by itself, pointing to +x: 5.8 ft long, 3.5 ft to the handlebar. */
export function parkedBike(): string {
  return wheel(-1.75) + wheel(1.75)
    + limb([[-1.75, -1.12], [-0.25, -0.98], [-0.72, -2.95], [-1.75, -1.12]], GEAR, 0.13)
    + limb([[-0.62, -2.6], [1.15, -2.75], [-0.25, -0.98]], GEAR, 0.13)
    + limb([[-1.0, -3.1], [-0.45, -3.1]], GEAR, 0.2)
    + limb([[0.8, -3.5], [1.02, -3.48], [1.15, -2.75], [1.75, -1.12]], GEAR, 0.13)
}

/** A bike-share bike: low step-through frame, chain guard, fenders and a front basket. */
function shareBike(): string {
  return wheel(-1.7) + wheel(1.7)
    + path('M-2.95 -1.0 A1.28 1.28 0 0 1 -0.75 -1.85 L-0.95 -1.65 A1.05 1.05 0 0 0 -2.72 -1.0 Z', 'cw-share', O)
    + limb([[-1.7, -1.12], [-0.3, -0.95], [-0.8, -2.95]], 'cw-share', 0.3) + limb([[-0.3, -0.95], [0.75, -1.5], [1.2, -2.7]], 'cw-share', 0.34)
    + limb([[-1.05, -3.12], [-0.45, -3.12]], GEAR, 0.22)
    + limb([[0.75, -3.65], [1.05, -3.6], [1.2, -2.7], [1.7, -1.12]], GEAR, 0.15)
    + path('M1.35 -3.4 L2.35 -3.4 L2.15 -2.55 L1.45 -2.55 Z', 'cw-basket', O)
}

/** A tube drawn as an outline, so it reads behind a bike in every style. */
const tube = (pts: [number, number][], width = 0.3) => limb(pts, METAL, width) + limb(pts, 'cw-tube', width * 0.5)

const plainBike = '<circle class="g-line" cx="-1.7" cy="-1.1" r="1.1"/><circle class="g-line" cx="1.7" cy="-1.1" r="1.1"/><path class="g-line" d="M-1.7 -1.1 L-0.75 -2.7 H1.1 L-0.25 -1 H-1.7 M-0.25 -1 L-0.8 -3.1 M-1.1 -3.1 H-0.5 M1.7 -1.1 L1 -3.45 H0.7"/>'

/** An upside-down U rack with a bike leaned on it, frame against both legs. */
function bikeRackSide(): Drawn {
  const u = 'M-1 0 V-2.5 Q-1 -3 -0.5 -3 H0.6 Q1.1 -3 1.1 -2.5 V0'
  return {
    art: ellipse(0, 0, 2.9, 0.1, 'shadow')
      + `<path d="${u}" style="fill:none;stroke:var(--pvx-${METAL});stroke-width:0.32"/><path d="${u}" style="fill:none;stroke:var(--pvx-cw-tube);stroke-width:0.16"/>` + parkedBike(),
    plain: `<path class="g-line" d="${u}" stroke-width="2"/>${plainBike}`,
  }
}

/** A low dock holding a bike-share bike by its front wheel. */
function bikeDock(): Drawn {
  return {
    art: ellipse(0, 0, 3.1, 0.1, 'shadow') + rect(0.6, -0.16, 2.6, 0.16, METAL) + shareBike()
      + path('M2.15 -0.1 L2.35 -2.45 Q2.4 -2.75 2.7 -2.75 L2.95 -2.75 Q3.2 -2.75 3.2 -2.5 L3.2 -0.1 Z', 'cw-dock', O) + rect(2.55, -2.45, 0.4, 0.22, 'furn-lens', O),
    plain: `${plainBike}<path class="g" d="M2.2 0 L2.4 -2.7 H3.2 V0 Z"/>`,
  }
}

/** Two bikes, one over the other: the upper one on a tray that slides out and down. */
function twoTier(): Drawn {
  const up = 4.3
  const post = (x: number) => rect(x - 0.12, -(up + 0.2), 0.24, up + 0.2, METAL)
  const tray = (y: number) => rect(-2.95, y, 5.9, 0.22, 'cw-tray', O)
  return {
    art: ellipse(0, 0, 3.2, 0.1, 'shadow') + post(2.75) + post(-0.1) + tray(-0.3) + move(0, -0.28, parkedBike())
      + tray(-up - 0.2) + limb([[-2.95, -up - 0.1], [-3.35, -up + 0.55]], METAL, 0.16) + limb([[0, -up + 0.05], [2.6, -2.6]], METAL, 0.12)
      + move(0, -up - 0.18, parkedBike()),
    plain: `<path class="g-line" d="M2.75 0 V-${up} M-0.1 0 V-${up}"/>${plainBike}<rect class="g" x="-2.95" y="-${up}" width="5.9" height="0.25"/>${move(0, -up, plainBike)}`,
  }
}

/** A bike locker from the side, cut open: a box with a sloped roof and its door at the end. */
function locker(): Drawn {
  const box = 'M-3.3 0 V-4.1 L3.3 -4.4 V0 Z'
  return {
    art: ellipse(0, 0, 3.6, 0.1, 'shadow') + path(box, 'cw-locker', O) + path('M-3.05 -0.2 V-3.85 L3.05 -4.13 V-0.2 Z', 'cw-locker-in', O)
      + move(-0.05, -0.2, parkedBike()) + rect(-3.4, -4.05, 0.24, 4.05, METAL) + rect(-3.6, -2.4, 0.22, 0.45, METAL),
    plain: `<path class="g" d="${box}"/>${plainBike}<path class="g-line" d="M-3.6 -2.2 H-3.3"/>`,
  }
}

// ---------------------------------------------------------------------------
// Buses and trains, cut open at the door

/**
 * A bus cut across at its front door, looking ahead to the windshield: the
 * floor is a dark line at its real height, open to the outside on the `door`
 * side (1 right, -1 left), with someone about to step off and the driver
 * on the other side.
 */
function busCut(floor: number, door: 1 | -1, seed: number): Drawn {
  const f = -floor
  const lintel = Math.max(f - 6.7, -9.7)
  let s = ellipse(0, 0, 4.6, 0.2, 'shadow') + rect(-4, -Math.max(0.9, floor * 0.7), 1, Math.max(0.9, floor * 0.7), 'tire', 'rx="0.2"') + rect(3, -Math.max(0.9, floor * 0.7), 1, Math.max(0.9, floor * 0.7), 'tire', 'rx="0.2"')
  // Inside: the far end of the bus, with its windshield, dashboard and driver.
  s += rect(-4.1, -10.1, 8.2, 10.1 - floor, 'cw-inside')
  s += path(`M-3.35 ${r2(f - 2.7)} L-3.2 -8.7 Q-3.15 -9 -2.8 -9 L2.8 -9 Q3.15 -9 3.2 -8.7 L3.35 ${r2(f - 2.7)} Z`, 'cw-ahead', OW)
  s += rect(-0.06, -9, 0.12, 9 + f - 2.7, 'cw-frame')
  s += rect(-3.5, f - 2.75, 7, 0.75, 'cw-seat', O)
  s += limb([[-2.55, f - 3], [-1.35, f - 3.35]], GEAR, 0.14)
  s += rect(-2.5, f - 4.3, 1.25, 1.6, 'fig-b', 'rx="0.4"') + ellipse(-1.88, f - 4.75, 0.34, 0.42, 'fig-b') + rect(-2.7, f - 3.7, 1.65, 3, 'cw-seat', `rx="0.25" ${O}`)
  s += rect(-1.98, f - 0.8, 0.2, 0.8, METAL)
  // Grab pole by the door, and someone at the floor's height.
  s += rect(2.95, lintel + 0.1, 0.12, f - lintel - 0.1, 'furn-band', O)
  // The shell where it is cut: roof, the closed side with its window, the frame over the door, the floor.
  s += path('M-4.25 -9.5 Q-4.25 -10.5 -3.3 -10.5 L3.3 -10.5 Q4.25 -10.5 4.25 -9.5 L4.25 -9.4 L3.95 -9.4 Q3.95 -10 3.4 -10 L-3.4 -10 Q-3.95 -10 -3.95 -9.4 L-4.25 -9.4 Z', 'cw-shell', O)
  s += rect(-4.25, -9.45, 0.32, 0.9, 'cw-shell', O) + rect(-4.19, -8.55, 0.2, 8.55 + f - 2.6, 'furn-glass', OW) + rect(-4.25, f - 2.6, 0.32, 2.6, 'cw-shell', O)
  if (lintel > -9.4)
    s += rect(3.93, -9.45, 0.32, lintel + 9.45, 'cw-shell', O)
  s += rect(-4.25, f, 8.5, Math.max(floor - 0.65, 0.35), 'cw-shell', O) + rect(-4.25, f, 8.5, 0.12, 'cw-floor')
  // Mirrors, out past both sides ahead.
  for (const k of [-1, 1])
    s += limb([[k * 4.2, -9.1], [k * 4.7, -9]], METAL, 0.1) + rect(k * 4.75 - 0.25, -9, 0.5, 1.25, METAL, 'rx="0.12"')
  const rider = move(door * 1.25, f, pedestrianSide(seed % 2 ? 'walker-dress' : 'walker', seed, door > 0))
  const p = `<path class="g-line" d="M-4.25 ${f} V-9.7 Q-4.25 -10.5 -3.4 -10.5 H3.4 Q4.25 -10.5 4.25 -9.7 V${r2(lintel)}"/><rect class="g-line" x="-3.3" y="-9.2" width="6.6" height="${r2(9.2 + f - 2.7)}" rx="0.3"/><rect class="g" x="-4.25" y="${f}" width="8.5" height="0.4"/><rect class="g-solid" x="-3.9" y="-0.7" width="0.9" height="0.7"/><rect class="g-solid" x="3" y="-0.7" width="0.9" height="0.7"/>`
  return { art: flip(door < 0, s) + rider, plain: flip(door < 0, p) + move(door * 1.25, f, plainPedestrianSide('walker', door > 0)) }
}

/** A train cut across at a door, looking along the car: seats either side of the aisle, the floor open to the platform. */
function trainCut(floor: number, door: 1 | -1, seed: number): Drawn {
  const f = -floor
  const lintel = Math.max(f - 6.8, -10.9)
  let s = ellipse(0, 0, 4.4, 0.15, 'shadow')
  // Wheels on the rails, and the frame between them.
  s += rect(-2.75, -Math.min(floor * 0.8, 2.3), 0.6, Math.min(floor * 0.8, 2.3), 'tire', 'rx="0.1"') + rect(2.15, -Math.min(floor * 0.8, 2.3), 0.6, Math.min(floor * 0.8, 2.3), 'tire', 'rx="0.1"') + rect(-2.2, -Math.min(floor * 0.5, 1.4), 4.4, 0.4, 'tire')
  s += rect(-4.2, -11.4, 8.4, 11.4 - floor, 'cw-inside')
  // The far end: a door between cars with a window each side.
  s += rect(-1.15, f - 6.7, 2.3, 6.7, 'cw-door', O) + rect(-0.75, f - 6.1, 1.5, 3, 'cw-ahead', OW)
  s += rect(-3.4, f - 6.2, 1.7, 2.9, 'cw-ahead', OW) + rect(1.7, f - 6.2, 1.7, 2.9, 'cw-ahead', OW)
  s += rect(-3.75, f - 3.5, 2.1, 3, 'cw-seat', `rx="0.25" ${O}`) + rect(-3.3, f - 0.5, 0.2, 0.5, METAL) + rect(-2.2, f - 0.5, 0.2, 0.5, METAL)
  s += rect(2.95, lintel + 0.1, 0.12, f - lintel - 0.1, 'furn-band', O)
  s += path('M-4.4 -10.2 Q-4.4 -12 -2.6 -12 L2.6 -12 Q4.4 -12 4.4 -10.2 L4.08 -10.2 Q4.05 -11.4 2.8 -11.4 L-2.8 -11.4 Q-4.05 -11.4 -4.08 -10.2 Z', 'cw-shell', O)
  s += rect(-4.4, -10.25, 0.34, 10.25 + f - 6.2, 'cw-shell', O) + rect(-4.33, f - 6.2, 0.2, 3.2, 'furn-glass', OW) + rect(-4.4, f - 3, 0.34, 3, 'cw-shell', O)
  if (lintel > -10.2)
    s += rect(4.06, -10.25, 0.34, lintel + 10.25, 'cw-shell', O)
  s += rect(-4.4, f, 8.8, Math.max(Math.min(0.8, floor - 0.5), 0.3), 'cw-shell', O) + rect(-4.4, f, 8.8, 0.12, 'cw-floor')
  const rider = move(door * 1.2, f, pedestrianSide(seed % 2 ? 'walker' : 'walker-dress', seed, door > 0))
  const p = `<path class="g-line" d="M-4.4 ${r2(f)} V-10.2 Q-4.4 -12 -2.6 -12 H2.6 Q4.4 -12 4.4 -10.2 V${r2(lintel)}"/><rect class="g-line" x="-1.1" y="${r2(f - 6.7)}" width="2.2" height="6.7"/><rect class="g-line" x="-3.4" y="${r2(f - 6.2)}" width="1.7" height="2.9"/><rect class="g" x="-4.4" y="${r2(f)}" width="8.8" height="0.5"/><rect class="g-solid" x="-2.75" y="-1.6" width="0.6" height="1.6"/><rect class="g-solid" x="2.15" y="-1.6" width="0.6" height="1.6"/>`
  return { art: flip(door < 0, s) + rider, plain: flip(door < 0, p) + move(door * 1.2, f, plainPedestrianSide('walker', door > 0)) }
}

// ---------------------------------------------------------------------------
// Shelters, posts, planters

/**
 * A bus shelter seen from its end, `w` ft from back to front, open toward +x:
 * a clear back panel to the ground, one that stops a foot above it, or a roof
 * on posts alone.
 */
function shelter(w: number, panels: 'back' | 'back-gap' | 'none'): Drawn {
  const b = -w / 2
  const gap = panels === 'back-gap' ? 1 : 0.15
  let s = ellipse(0, 0, w / 2 + 0.3, 0.12, 'shadow')
  s += rect(b + 0.1, -8, 0.18, 8, METAL) + rect(-b - 0.55, -8, 0.18, 8, METAL)
  if (panels !== 'none')
    s += rect(b - 0.02, -7.4, 0.42, 7.4 - gap, 'cw-glass', OW)
  s += path(`M${r2(b - 0.35)} -7.95 L${r2(-b + 0.1)} -8.35 L${r2(-b + 0.1)} -8.65 L${r2(b - 0.35)} -8.25 Z`, 'furn-roof', O)
  s += move(b + 1.35, 0, bench())
  const p = `<path class="g" d="M${r2(b - 0.3)} -8.3 L${r2(-b)} -8.6 V-8.3 L${r2(b - 0.3)} -8 Z"/><path class="g-line" d="M${r2(b + 0.2)} 0 V-8 M${r2(-b - 0.4)} 0 V-8.3 M${r2(b + 0.6)} -1.5 H${r2(b + 2)} M${r2(b + 0.8)} -1.5 V0 M${r2(b + 1.8)} -1.5 V0"/>${panels === 'none' ? '' : `<rect class="g" x="${r2(b)}" y="-7.4" width="0.4" height="${r2(7.4 - gap)}"/>`}`
  return { art: s, plain: p }
}

/** A platform canopy `w` ft across: one post under the middle, or two once it is wide. */
function canopy(w: number): Drawn {
  const h = w / 2
  const posts = w > 16 ? [-w * 0.3, w * 0.3] : [0]
  const roof = `M${r2(-h)} -11.2 L0 -10.5 L${r2(h)} -11.2 L${r2(h)} -11.5 L0 -10.95 L${r2(-h)} -11.5 Z`
  return {
    art: ellipse(0, 0, 0.9, 0.1, 'shadow') + posts.map(x => rect(x - 0.2, -10.8, 0.4, 10.8, METAL) + limb([[x, -8.8], [x - Math.min(2.4, h * 0.5), -10.8]], METAL, 0.18) + limb([[x, -8.8], [x + Math.min(2.4, h * 0.5), -10.8]], METAL, 0.18)).join('') + path(roof, 'furn-roof', O),
    plain: posts.map(x => `<path class="g-line" d="M${r2(x)} 0 V-10.6"/>`).join('') + `<path class="g" d="${roof}"/>`,
  }
}

/** A heavy planter `w` ft across and 2 ft tall. */
function planterBox(ids: Ids, w: number, seed: number): Drawn {
  const n = Math.max(1, Math.round(w / 2.6))
  const each = (w - 0.3) / n
  let s = ellipse(0, 0, w / 2 + 0.2, 0.1, 'shadow')
  for (let i = 0; i < n; i++)
    s += move(-w / 2 + 0.15 + (i + 0.5) * each, -1.85, shrub(ids, each, 2.1, seed + i))
  return {
    art: s + rect(-w / 2, -2, w, 2, 'furn-concrete', O) + rect(w * 0.15, -2, w * 0.35, 2, 'furn-concrete-dk') + rect(-w / 2 - 0.08, -2.1, w + 0.16, 0.22, 'furn-concrete', O),
    plain: `<circle class="g-canopy" cx="0" cy="-3" r="${r2(Math.min(1.4, w / 2))}"/><rect class="g" x="${r2(-w / 2)}" y="-2" width="${r2(w)}" height="2"/>`,
  }
}

/** A concrete block, 2.7 ft tall, with a slot for the forklift. */
const block = (w: number): Drawn => ({
  art: ellipse(0, 0, w / 2 + 0.2, 0.1, 'shadow') + path(`M${r2(-w / 2)} 0 L${r2(-w / 2 + 0.12)} -2.7 L${r2(w / 2 - 0.12)} -2.7 L${r2(w / 2)} 0 Z`, 'furn-concrete', O) + path(`M${r2(w * 0.12)} -2.7 L${r2(w / 2 - 0.12)} -2.7 L${r2(w / 2)} 0 L${r2(w * 0.12)} 0 Z`, 'furn-concrete-dk') + rect(-w * 0.25, -0.35, w * 0.5, 0.35, 'car-low'),
  plain: `<rect class="g" x="${r2(-w / 2)}" y="-2.7" width="${r2(w)}" height="2.7"/>`,
})

/** A flexible post, 3 ft tall, with two reflective bands and a flat base. */
const flexPost = (): Drawn => ({
  art: rect(-0.4, -0.14, 0.8, 0.14, 'tire', 'rx="0.05"') + rect(-0.15, -3, 0.3, 2.9, 'cw-post', `rx="0.12" ${O}`) + rect(-0.15, -2.75, 0.3, 0.3, 'furn-band', O) + rect(-0.15, -2.2, 0.3, 0.3, 'furn-band', O),
  plain: '<rect class="g" x="-0.15" y="-3" width="0.3" height="3" rx="0.12"/><path class="g-line" d="M-0.4 0 H0.4"/>',
})

/** A railing seen end on: a post, a top rail and the ends of the rails between. */
function railingEnd(h: number): Drawn {
  let s = rect(-0.3, -0.12, 0.6, 0.12, METAL) + rect(-0.11, -h, 0.22, h, METAL) + rect(-0.28, -h, 0.56, 0.24, METAL, 'rx="0.08"')
  for (let y = 0.75; y < h - 0.4; y += 0.8)
    s += rect(-0.2, -y, 0.4, 0.14, METAL)
  return { art: s, plain: `<path class="g-line" d="M0 0 V${-h} M-0.45 ${-h} H0.45 M-0.25 ${r2(-h * 0.66)} H0.25 M-0.25 ${r2(-h * 0.33)} H0.25"/>` }
}

/** A payment and map kiosk, 7 ft tall. */
const kiosk = (): Drawn => ({
  art: ellipse(0, 0, 1.5, 0.1, 'shadow') + rect(-1.2, -7, 2.4, 7, 'cw-dock', `rx="0.15" ${O}`) + rect(-0.9, -6.6, 1.8, 2.6, 'furn-sign', OW) + rect(-0.55, -3.6, 1.1, 0.8, 'car-glass', OW) + rect(-0.35, -2.5, 0.7, 0.12, 'furn-sign'),
  plain: '<rect class="g" x="-1.2" y="-7" width="2.4" height="7" rx="0.15"/><rect class="g-line" x="-0.85" y="-6.5" width="1.7" height="2.5"/>',
})

/** Any thing but a car or truck, which the shared vehicle art draws. */
export function cutawayItem(ids: Ids, t: CutawayThing, seed: number, door: 1 | -1 = 1, floor = 1.17): Drawn {
  const left = t.facing === 'left'
  const turned = (d: Drawn): Drawn => ({ art: flip(left, d.art), plain: flip(left, d.plain) })
  switch (t.type) {
    case 'bus': return busCut(floor, door, seed)
    case 'train': return trainCut(floor, door, seed)
    case 'tree': {
      const h = t.size ?? 20
      return { art: tree(ids, h, seed), plain: `<g transform="scale(${r2(h / 19)})">${plainItem('tree', 1)}</g>` }
    }
    case 'planter': return planterBox(ids, t.size ?? 3, seed)
    case 'barrier-block': return block(t.size ?? 2)
    case 'flex-post': return flexPost()
    case 'bollard': return { art: bollard(), plain: plainItem('bollard', 1) }
    case 'wheel-stop': return { art: curbStop(), plain: plainItem('curb-stop', 1) }
    case 'street-light': return { art: streetLight(left ? -1 : 1), plain: plainItem('street-light', left ? -1 : 1) }
    case 'sign': return { art: sign(), plain: plainItem('sign', 1) }
    case 'bench': return turned({ art: bench(), plain: '<path class="g-line" d="M-0.75 -2.9 L-0.6 -1.5 L-0.7 0 M-0.8 -1.5 H0.7 L0.65 0"/>' })
    case 'table': return { art: dining(seed), plain: plainDining() }
    case 'railing': return railingEnd(t.size ?? 3)
    case 'kiosk': return kiosk()
    case 'shelter': return turned(shelter(t.size ?? 5, t.panels ?? 'back'))
    case 'canopy': return canopy(t.size ?? 12)
    case 'bike-rack': return turned(bikeRackSide())
    case 'bike-dock': return turned(bikeDock())
    case 'two-tier': return turned(twoTier())
    case 'locker': return turned(locker())
    default: return { art: '', plain: '' }
  }
}

// ---------------------------------------------------------------------------
// What is inside a room, kept plain. Origin at the left end of the floor.

const GOODS = ['cw-goods-a', 'cw-goods-b'] as const

/** `w` by `h` ft of shop, home, office or bike room, seen from the side. */
export function room(use: 'shop' | 'home' | 'office' | 'bikes', w: number, h: number, seed: number): Drawn {
  const r = rng(seed)
  let art = ''
  let plain = ''
  if (use === 'shop') {
    // Shelves along the back wall, a counter, and two people.
    const high = Math.min(7, h - 2)
    const n = Math.max(1, Math.floor((w - 1.5) / 5.5))
    const each = (w - 1.5) / n
    for (let i = 0; i < n; i++) {
      const x = 0.75 + i * each
      art += rect(x + 0.2, -high, each - 0.4, high, 'cw-fit', O)
      for (let k = 0; k < 3; k++) {
        const y = -high + 0.35 + (k * (high - 0.6)) / 3
        const sh = (high - 0.6) / 3 - 0.3
        art += rect(x + 0.5, y, each - 1, sh, 'cw-room-shop', OW)
        for (let q = x + 0.7; q < x + each - 1.2; q += 0.95) {
          const gh = sh * (0.45 + r() * 0.4)
          art += rect(q, y + sh - gh, 0.7, gh, GOODS[Math.floor(r() * 2)])
        }
      }
      plain += `<path class="g-line" d="M${r2(x + 0.2)} 0 V${-high} H${r2(x + each - 0.2)} V0 M${r2(x + 0.2)} ${r2(-high / 2)} H${r2(x + each - 0.2)}"/>`
    }
    for (let x = 4; x < w - 2; x += 9)
      art += rect(x - 0.05, -h, 0.1, h - high - 0.9, METAL) + path(`M${r2(x - 0.7)} ${r2(-high - 0.55)} L${r2(x - 0.3)} ${r2(-high - 1.1)} H${r2(x + 0.3)} L${r2(x + 0.7)} ${r2(-high - 0.55)} Z`, 'furn-lens', O)
    if (w >= 14) {
      const cx = w * 0.62
      art += move(cx + 1.2, 0, pedestrianSide('walker', seed + 3, false)) + rect(cx - 2.6, -3.3, 5.2, 3.3, 'cw-counter', O) + rect(cx - 2.8, -3.5, 5.6, 0.25, 'cw-fit', O) + rect(cx - 0.4, -4.2, 0.9, 0.7, 'car-glass', 'rx="0.08"')
      art += move(cx - 4.6, 0, pedestrianSide('walker-dress', seed + 1, true))
      plain += `<rect class="g" x="${r2(cx - 2.6)}" y="-3.4" width="5.2" height="3.4"/>${move(cx - 4.6, 0, plainPedestrianSide('walker', true))}`
    }
  }
  else if (use === 'home' || use === 'office') {
    const step = use === 'home' ? 15 : 8.5
    const n = Math.max(1, Math.floor((w - 1) / step))
    const each = w / n
    for (let i = 0; i < n; i++) {
      const cx = (i + 0.5) * each
      if (use === 'home') {
        // A window over a sofa, and a lamp.
        art += rect(cx - 2.4, -7.3, 4.8, 3.3, 'window', OW) + rect(cx - 0.07, -7.3, 0.14, 3.3, 'cw-fit')
        art += rect(cx - 3.3, -2.9, 6.6, 1.9, 'cw-sofa', `rx="0.35" ${O}`) + rect(cx - 3.7, -2.1, 7.4, 1.75, 'cw-sofa', `rx="0.3" ${O}`) + rect(cx - 3.2, -0.35, 0.3, 0.35, METAL) + rect(cx + 2.9, -0.35, 0.3, 0.35, METAL)
        if (each > 12)
          art += rect(cx + 4.9, -5.4, 0.12, 5.4, METAL) + rect(cx + 4.4, -0.12, 1.1, 0.12, METAL) + path(`M${r2(cx + 4.2)} -5 L${r2(cx + 4.55)} -6.2 H${r2(cx + 5.35)} L${r2(cx + 5.7)} -5 Z`, 'furn-lens', O)
        plain += `<rect class="g-line" x="${r2(cx - 2.4)}" y="-7.3" width="4.8" height="3.3"/><rect class="g" x="${r2(cx - 3.6)}" y="-2.6" width="7.2" height="2.6" rx="0.3"/>`
      }
      else {
        // A desk with a screen and someone at it, under a band of window.
        art += rect(cx - each / 2 + 0.6, -7.4, each - 1.2, 2.2, 'window', OW)
        art += move(cx - 1.7, 0, limb([[0, 0], [0, -1.5]], METAL, 0.14) + rect(-0.6, -1.65, 1.2, 0.18, 'cw-fit') + seatedSide(seed + i, true))
        art += rect(cx - 0.9, -2.6, 3.6, 0.2, 'cw-fit', O) + rect(cx + 2.4, -2.5, 0.16, 2.5, METAL) + rect(cx + 1.4, -4, 0.2, 1.3, 'car-glass') + rect(cx + 1.3, -2.8, 0.8, 0.15, METAL)
        plain += `<path class="g-line" d="M${r2(cx - 0.9)} -2.6 H${r2(cx + 2.7)} V0 M${r2(cx + 1.4)} -2.7 V-4 M${r2(cx - 2.3)} -1.6 H${r2(cx - 1.1)} M${r2(cx - 1.7)} -1.6 V0"/>`
      }
    }
  }
  else {
    // Two-level racks with an aisle between each pair.
    const d = twoTier()
    for (let x = 0; x + 7.5 <= w; x += 22) {
      for (const [at, turned] of [[x + 4, true], [x + 18, false]] as const) {
        if (at + 3.5 > w)
          continue
        art += move(at, 0, flip(turned, d.art))
        plain += move(at, 0, flip(turned, d.plain))
      }
    }
  }
  return { art, plain }
}
