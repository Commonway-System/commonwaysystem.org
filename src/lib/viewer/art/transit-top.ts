// Trains, vessels, cabins, platform doors, curbside deliveries and work
// zones, seen from above. Same contract as site-top.ts: feet, centered on the
// origin, front toward +y, tokens only. Only site/transit.ts may import this:
// it has to stay off the pages that draw none of it.
import type { Stock } from '../cutaway/types'
import { ellipse, limb, path, r2, rect } from './core'
import { CAR, carWide, GAP, isFreight } from './rolling'
import { outlined } from './site-top'
import { vehicleTop } from './vehicles'

const LINE = 'stroke:var(--pvx-crown-top);stroke-width:var(--pvx-crown-top-w);vector-effect:non-scaling-stroke;stroke-linejoin:round'
/** Pale bodies lie on pale decks and paving, so their edge shows in every style. */
const EDGE = 'stroke:var(--pvs-roof-e);stroke-width:1;vector-effect:non-scaling-stroke;stroke-linejoin:round'
const v = (name: string) => `var(--pvs-${name})`
const range = (n: number) => Array.from({ length: Math.max(0, n) }, (_, i) => i)
/** A box with the outline Drafting ink and Two-ink print draw and Muted doesn't. */
const box = (x: number, y: number, w: number, h: number, fill: string, r = 0) =>
  `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"${r ? ` rx="${r}"` : ''} style="fill:${fill.startsWith('var') ? fill : `var(--pvx-${fill})`};${fill === 'bus-body' ? EDGE : LINE}"/>`
const shape = (d: string, fill: string) => `<path d="${d}" style="fill:${fill.startsWith('var') ? fill : `var(--pvx-${fill})`};${fill === 'bus-body' ? EDGE : LINE}"/>`
/** A line `px` screen pixels wide, whatever the scale. */
const thin = (d: string, color: string, px: number) => `<path d="${d}" style="fill:none;stroke:${color};stroke-width:${px}px;vector-effect:non-scaling-stroke"/>`
/** Grows small things on a big site so that they never fall under `px` pixels across. */
const atLeast = (size: number, px: number, S: number, art: string) => {
  const k = Math.max(1, px / (size * S))
  return k > 1.01 ? `<g transform="scale(${r2(k)})">${art}</g>` : art
}
const at = (x: number, y: number, s: string) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`

// ---------------------------------------------------------------------------
// Trains

/** One car's roof; `nose` is the end that is shaped or has a cab: 1 toward +y, -1 away. */
function carTop(stock: Stock, nose: -1 | 0 | 1): string {
  const [len] = CAR[stock]
  const [w, h] = [carWide(stock) / 2, len / 2]
  const unit = (y: number, l: number, k = 0.55) => box(-w * k, y - l / 2, 2 * w * k, l, v('unit-dark'), 0.3)
  if (!isFreight(stock)) {
    const fast = stock === 'high-speed'
    const n = nose || 1
    const body = fast && nose
      ? `M${-w} ${-n * h} H${w} V${n * (h - 20)} Q${w - 0.3} ${n * (h - 3)} 0 ${n * h} Q${-w + 0.3} ${n * (h - 3)} ${-w} ${n * (h - 20)} Z`
      : `M${-w + 0.8} ${-h} H${w - 0.8} Q${w} ${-h} ${w} ${-h + 0.8} V${h - 0.8} Q${w} ${h} ${w - 0.8} ${h} H${-w + 0.8} Q${-w} ${h} ${-w} ${h - 0.8} V${-h + 0.8} Q${-w} ${-h} ${-w + 0.8} ${-h} Z`
    // The roof's gutters, its air conditioning and the glass over the cab.
    return shape(body, 'bus-body')
      + [-1, 1].map(k => rect(k * (w - 1.1) - 0.2, -h + (fast && nose < 0 ? 23 : 1.5), 0.4, len - (fast && nose ? 24.5 : 3), 'bus-stripe')).join('')
      + [-0.55, 0, 0.55].filter(k => !(fast && nose && k * nose > 0.3)).map(k => unit(k * h, 9)).join('')
      + (nose ? fast ? shape(`M${-w * 0.62} ${n * (h - 15)} H${w * 0.62} L${w * 0.42} ${n * (h - 9)} H${-w * 0.42} Z`, 'car-glass') : box(-w + 1, n * (h - 1.1) - 0.8, 2 * w - 2, 1.6, 'car-glass', 0.3) : '')
  }
  const deck = rect(-w * 0.5, -h - 1, w, len + 2, 'furn-metal')
  const [a, b] = [v('freight'), v('freight-dk')]
  if (stock === 'locomotive') {
    const n = nose || 1
    return deck + box(-w, -h, 2 * w, len, b) + box(-w * 0.58, n > 0 ? -h + 2 : -h + 17, w * 1.16, len - 19, a) + box(-w, n > 0 ? h - 16 : -h + 7, 2 * w, 9, a) + range(3).map(i => `<circle cx="0" cy="${r2(-n * (h - 9 - i * 9))}" r="2.1" style="fill:${b};${LINE}"/>`).join('') + box(-w + 0.8, n * (h - 7.6) - 0.5, 2 * w - 1.6, 1, 'car-glass')
  }
  if (stock === 'tank-car')
    return deck + box(-w, -h + 1.5, 2 * w, len - 3, b, 4) + `<circle r="2" style="fill:${a};${LINE}"/>` + rect(-0.4, -h + 6, 0.8, len / 2 - 9, 'furn-metal') + rect(-0.4, 3, 0.8, len / 2 - 9, 'furn-metal')
  if (stock === 'container-car')
    return deck + box(-w + 0.4, -h, 2 * w - 0.8, len, 'furn-metal') + box(-4, -26.5, 8, 53, a) + thin(range(12).map(i => `M-3.6 ${r2(-24.2 + i * 4.4)} H3.6`).join(''), b, 1)
  return deck + box(-w, -h, 2 * w, len, a) + thin(range(Math.floor(len / 5)).map(i => `M${-w + 0.4} ${r2(-h + 3 + i * 5)} H${w - 0.4}`).join(''), b, 1) + rect(-0.9, -h, 1.8, len, 'furn-metal')
}

export const trainLength = (stock: Stock, cars: number): number => cars * CAR[stock][0] + (cars - 1) * GAP

/** A whole train, its front at +y. A locomotive leads only itself: put the cars behind it as their own train. */
export function trainTop(stock: Stock, cars: number): string {
  const [len, whole] = [CAR[stock][0], trainLength(stock, cars)]
  const w = carWide(stock)
  return rect(-w / 2 + 0.7, -whole / 2 + 0.7, w, whole, 'shadow', 'rx="1"')
    + range(cars - 1).map(i => box(-w * 0.34, -whole / 2 + (i + 1) * len + i * GAP - 0.4, w * 0.68, GAP + 0.8, isFreight(stock) ? 'furn-metal' : v('unit-dark'))).join('')
    + range(cars).map(i => at(0, -whole / 2 + len / 2 + i * (len + GAP), carTop(stock, i === cars - 1 ? 1 : i === 0 && !isFreight(stock) ? -1 : stock === 'locomotive' ? 1 : 0))).join('')
}

/** Glass wall with sliding doors along a platform's edge, its track side at +y: panes of 5 ft, every third a pair of doors. */
export function screenDoorsTop(len: number): string {
  const n = Math.max(3, Math.round(len / 5))
  const w = len / n
  const doors = range(n).filter(i => i % 3 === 1).map(i => -len / 2 + i * w)
  return box(-len / 2, -0.5, len, 1, 'furn-sign-ink') + doors.map(x => box(x, -0.75, w, 1.5, 'furn-sign')).join('') + thin(doors.map(x => `M${r2(x + w / 2)} -0.75V0.75`).join(''), 'var(--pvx-furn-sign-ink)', 1.2)
}

// ---------------------------------------------------------------------------
// On the water

export const rippleTop = (): string => thin('M-5 0q1.7 -1.5 3.4 0t3.4 0t3.4 0', 'var(--pvx-ripple)', 1.3)

export function vesselTop(kind: 'ferry' | 'car-ferry' | 'barge', len: number, beam: number): string {
  const [w, h] = [beam / 2, len / 2]
  const wake = (d: string) => `<path d="${d}" transform="translate(1.2 1.2)" style="fill:var(--pvx-shadow)"/>`
  if (kind === 'ferry') {
    const d = `M${-w} ${-h + 2} Q${-w} ${-h} ${-w + 2} ${-h} H${w - 2} Q${w} ${-h} ${w} ${-h + 2} V${h * 0.42} Q${w * 0.9} ${h * 0.8} 0 ${h} Q${-w * 0.9} ${h * 0.8} ${-w} ${h * 0.42} Z`
    const [y0, y1] = [-h + 8, h * 0.5]
    return wake(d) + shape(d, v('hull')) + `<path d="${d}" transform="scale(${r2(1 - 1.6 / w)} ${r2(1 - 1.6 / h)})" style="fill:${v('vessel-deck')}"/>`
      + box(-w + 2.6, y0, 2 * w - 5.2, y1 - y0, 'bus-body', 1) + rect(-w + 2.6, y0 + 1, 0.7, y1 - y0 - 2, 'bus-stripe') + rect(w - 3.3, y0 + 1, 0.7, y1 - y0 - 2, 'bus-stripe')
      // Seats on the upper deck, then the wheelhouse.
      + range(Math.floor((y1 - y0 - 17) / 4)).map(i => rect(-w * 0.52, y0 + 3 + i * 4, w * 0.4, 1.3, 'furn-wood') + rect(w * 0.12, y0 + 3 + i * 4, w * 0.4, 1.3, 'furn-wood')).join('')
      + box(-w * 0.5, y1 - 12.5, w, 10, 'bus-body', 0.8) + shape(`M${-w * 0.42} ${y1 - 5.6} H${w * 0.42} L${w * 0.34} ${y1 - 3.2} H${-w * 0.34} Z`, 'car-glass')
  }
  if (kind === 'car-ferry') {
    // The same at both ends, with lanes of cars on the open decks.
    const d = `M${-w} ${-h + 18} Q${-w * 0.9} ${-h + 5} ${-w * 0.55} ${-h} H${w * 0.55} Q${w * 0.9} ${-h + 5} ${w} ${-h + 18} V${h - 18} Q${w * 0.9} ${h - 5} ${w * 0.55} ${h} H${-w * 0.55} Q${-w * 0.9} ${h - 5} ${-w} ${h - 18} Z`
    const cabin = h * 0.56
    const lanes = Math.max(2, Math.floor((beam * 0.62) / 9.5))
    const cars = range(lanes).flatMap(i => range(Math.floor((h - cabin - 4) / 18.5)).flatMap(j => [-1, 1].map((k) => {
      const c = (i * 3 + j * 2 + (k > 0 ? 1 : 0)) % 5
      return at((i - (lanes - 1) / 2) * 9.5, k * (cabin + 10.5 + j * 18.5), outlined('sedan', vehicleTop('sedan', c, true)))
    })))
    return wake(d) + shape(d, v('hull')) + `<path d="${d}" transform="scale(${r2(1 - 1.8 / w)} ${r2(1 - 1.8 / h)})" style="fill:${v('vessel-deck')}"/>` + cars.join('')
      + box(-w + 3, -cabin, 2 * w - 6, 2 * cabin, 'bus-body', 1.5) + rect(-w + 3, -cabin + 2, 1, 2 * cabin - 4, 'bus-stripe') + rect(w - 4, -cabin + 2, 1, 2 * cabin - 4, 'bus-stripe')
      + [-1, 1].map(k => box(-9, k * (cabin - 9) - 5, 18, 10, 'bus-body', 1) + box(-8, k * (cabin - 5) - 0.9, 16, 1.8, 'car-glass')).join('') + box(-5, -5, 10, 10, v('freight'), 1)
  }
  const d = `M${-w} ${-h} H${w} V${h} H${-w} Z`
  const tracks = Math.max(1, Math.floor((beam - 3) / 13))
  const row = Math.max(1, Math.floor((len - 6) / 58))
  return wake(d) + shape(d, v('hull')) + rect(-w + 1.5, -h + 1.5, beam - 3, len - 3, v('vessel-deck')) + range(tracks).map((i) => {
    const x = (i - (tracks - 1) / 2) * 13
    return [-2.35, 2.35].map(o => rect(x + o - 0.25, -h + 1.5, 0.5, len - 3, 'furn-metal')).join('') + range(row).map(j => at(x, (j - (row - 1) / 2) * 57.5, carTop((i + j) % 3 === 1 ? 'tank-car' : 'boxcar', 0))).join('')
  }).join('')
}

// ---------------------------------------------------------------------------
// On a cable: the cable runs along y

export function cabinTop(kind: 'gondola' | 'tram', S: number): string {
  const [w, l] = kind === 'tram' ? [11, 20] : [6.5, 7]
  return atLeast(l, 13, S, rect(-w / 2 + 1, -l / 2 + 1, w, l, 'shadow', 'rx="1"') + box(-w / 2, -l / 2, w, l, 'bus-body', 1) + box(-w / 2 + 0.8, l / 2 - 1.5, w - 1.6, 0.9, 'car-glass', 0.2) + box(-w / 2 + 0.8, -l / 2 + 0.6, w - 1.6, 0.9, 'car-glass', 0.2) + rect(-0.6, -l * 0.28, 1.2, l * 0.56, 'furn-metal'))
}

/** A mast with arms out to the ropes, `gauge` ft apart. */
export const towerTop = (gauge: number): string =>
  rect(-1.6, -1.6, 5, 5, 'shadow') + box(-gauge / 2 - 2, -0.8, gauge + 4, 1.6, 'furn-metal') + [-1, 1].map(k => box(k * gauge / 2 - 0.9, -3.4, 1.8, 6.8, 'furn-metal', 0.4)).join('')
  + `<circle r="2.5" style="fill:${v('unit')};${LINE}"/><circle r="1.1" style="fill:var(--pvx-furn-metal)"/>`

// ---------------------------------------------------------------------------
// At the curb, in a work zone, on a land bridge

export const vanTop = (): string =>
  rect(-3.1, -9.6, 7, 20, 'shadow', 'rx="0.9"') + box(-3.5, -10, 7, 20, v('van'), 0.9) + shape('M-3 5.4 H3 L2.6 7.7 H-2.6 Z', 'car-glass') + thin('M-2.6 -9.2V4.4M2.6 -9.2V4.4M0 -10V-8.6', v('tread'), 1)
  + rect(-4.1, 5.6, 0.6, 1, v('van')) + rect(3.5, 5.6, 0.6, 1, v('van')) + rect(-3, 9.5, 1, 0.4, 'lamp-front') + rect(2, 9.5, 1, 0.4, 'lamp-front')
export const boxTruckTop = (): string => outlined('truck', vehicleTop('truck', 1, true))

/** A bolt on its top says what it is; the cord hangs on the side cars park. */
export const chargerTop = (S: number): string =>
  atLeast(2.4, 15, S, rect(-0.9, -0.5, 2.4, 1.7, 'shadow') + limb([[0.7, 0.4], [1.5, 1.1], [1.2, 1.9], [0.3, 1.6]], 'fig-gear', 0.22) + box(-1.2, -0.85, 2.4, 1.7, 'furn-sign-ink', 0.2) + path('M0.25 -0.65 L-0.6 0.15 H-0.05 L-0.25 0.65 L0.6 -0.15 H0.05 Z', 'furn-sign'))

export const parcelTop = (len: number): string =>
  rect(-len / 2 + 0.4, -0.85, len, 2.5, 'shadow') + box(-len / 2, -1.25, len, 2.5, v('locker')) + box(-len / 2, 0.75, len, 0.5, 'bus-stripe')
  + thin(range(Math.round(len / 1.5) - 1).map((i) => `M${r2(-len / 2 + (i + 1) * len / Math.round(len / 1.5))} -1.25V1.25`).join(''), 'var(--pvx-furn-joint)', 1) + box(-0.75, 0.55, 1.5, 0.9, 'furn-sign-ink')

/** 8.5 ft long, its box in front of the rider. */
export const cargoBikeTop = (): string =>
  rect(0.15, -3.9, 0.5, 8.4, 'shadow', 'rx="0.2"') + limb([[0, -3.9], [0, 4.1]], 'fig-gear', 0.3) + rect(-0.16, -4.25, 0.32, 2.2, 'tire', 'rx="0.15"') + rect(-0.14, 3, 0.28, 1.6, 'tire', 'rx="0.14"')
  + box(-1.25, -0.4, 2.5, 3.3, 'furn-wood', 0.15) + rect(-0.95, -0.1, 1.9, 2.7, 'furn-slat') + limb([[-1.1, -1], [-0.45, -0.75], [0.45, -0.75], [1.1, -1]], 'fig-gear', 0.22) + ellipse(0, -2.5, 0.26, 0.5, 'fig-gear')

/** A kick scooter, 3.6 ft long. */
export const scooterTop = (): string =>
  rect(0.1, -1.6, 0.5, 3.4, 'shadow', 'rx="0.2"') + limb([[0, -1.7], [0, 1.7]], v('scooter-edge'), 0.95) + limb([[-0.75, 1.15], [0.75, 1.15]], v('scooter-edge'), 0.6) + box(-0.27, -1.35, 0.54, 2.3, 'bus-stripe', 0.15) + rect(-0.13, -1.85, 0.26, 0.7, 'tire', 'rx="0.1"') + rect(-0.13, 1.15, 0.26, 0.7, 'tire', 'rx="0.1"') + limb([[0, 0.9], [0, 1.4]], 'fig-gear', 0.2) + limb([[-0.75, 1.15], [0.75, 1.15]], 'fig-gear', 0.24)

export const coneTop = (S: number): string =>
  atLeast(1.3, 8, S, rect(-0.5, -0.5, 1.4, 1.4, 'shadow') + box(-0.65, -0.65, 1.3, 1.3, v('cone')) + `<circle r="0.45" style="fill:${v('cone-band')}"/><circle r="0.24" style="fill:${v('cone')}"/>`)

/** Striped boards on feet, across the way people come at it. */
export function barricadeTop(len: number, S: number): string {
  const deep = Math.max(1, 5 / S)
  const n = Math.max(2, Math.round(len / 1.6))
  const w = len / n
  return rect(-len / 2 + 0.3, -deep / 2 + 0.3, len, deep, 'shadow') + [-1, 1].map(k => rect(k * (len / 2 - 0.9) - 0.2, -deep * 0.9, 0.4, deep * 1.8, 'furn-metal')).join('')
    + box(-len / 2, -deep / 2, len, deep, v('cone-band')) + `<path d="${range(n).map(i => `M${r2(-len / 2 + i * w)} ${r2(deep / 2)}L${r2(-len / 2 + (i + 0.35) * w)} ${r2(-deep / 2)}h${r2(w * 0.5)}L${r2(-len / 2 + (i + 0.5) * w)} ${r2(deep / 2)}Z`).join('')}" style="fill:${v('cone')}"/>`
}

/** A fence `len` ft long, running along y. */
export const fenceTop = (len: number): string =>
  thin(`M0.5 ${r2(-len / 2)}V${r2(len / 2)}`, 'var(--pvx-shadow)', 3) + thin(`M0 ${r2(-len / 2)}V${r2(len / 2)}`, v('fence'), 1.8)
  + thin(range(Math.round(len / 10) + 1).map(i => `M-0.9 ${r2(-len / 2 + (i * len) / Math.max(1, Math.round(len / 10)))}h1.8`).join(''), v('fence'), 1.8)

/** A deer from above, 5.5 ft long, its head at +y. */
export const deerTop = (S: number): string =>
  atLeast(5.5, 15, S, ellipse(0.35, -0.3, 0.85, 2, 'shadow') + `<ellipse cy="-0.7" rx="0.8" ry="1.95" style="fill:${v('deer')};${LINE}"/>` + `<path d="M-0.38 0.7 L-0.24 1.9 H0.24 L0.38 0.7 Z" style="fill:${v('deer')}"/><ellipse cy="2.3" rx="0.36" ry="0.72" style="fill:${v('deer')}"/><path d="M-0.28 2 L-0.85 1.75 M0.28 2 L0.85 1.75" style="stroke:${v('deer')};stroke-width:0.32;stroke-linecap:round"/>`
    + `<path d="M-0.15 1.85 Q-1.1 1.3 -1.05 0.55 M-0.85 1.2 L-1.5 1.05 M0.15 1.85 Q1.1 1.3 1.05 0.55 M0.85 1.2 L1.5 1.05" style="fill:none;stroke:${v('deer')};stroke-width:0.17;stroke-linecap:round"/>` + ellipse(0, -2.6, 0.24, 0.35, 'furn-sign'))
