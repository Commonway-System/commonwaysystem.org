// Trains, vessels, cable cabins, chargers, lockers, work zones and a deer,
// for a "Side view" (cutaway/transit.ts). Feet, origin on the ground under
// the middle, y up negative, pointing to +x, token paints only, each with a
// plain twin for Simplified view. Only cutaway/transit.ts may import this:
// through art/index.ts it would load on the homepage.
import type { CutawayThing, Stock } from '../cutaway/types'
import { DECK } from '../cutaway/compile'
import type { Drawn } from './cutaway-front'
import { sideOn } from './elements-front'
import { ellipse, limb, path, r2, rect } from './core'
import { cargoBike } from './roadside'
import { CABIN, CAR, GAP, isFreight, VESSEL } from './rolling'

const O = 'class="o"'
const OW = 'class="ow cw-ow"'
const METAL = 'furn-metal'
const flip = (d: Drawn, left: boolean): Drawn => left ? { art: `<g transform="scale(-1 1)">${d.art}</g>`, plain: `<g transform="scale(-1 1)">${d.plain}</g>` } : d
const shift = (x: number, y: number, s: string) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`
const g = (d: string) => `<path class="g" d="${d}"/>`
const gl = (d: string) => `<path class="g-line" d="${d}"/>`
const box = (x: number, y: number, w: number, h: number) => `M${r2(x)} ${r2(y)} h${r2(w)} v${r2(h)} h${r2(-w)} Z`
const join = (list: Drawn[]): Drawn => ({ art: list.map(d => d.art).join(''), plain: list.map(d => d.plain).join('') })
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const line = (d: string, paint: string, w: number) => `<path d="${d}" style="fill:none;stroke:var(--pvx-${paint});stroke-width:${w};stroke-linejoin:round"/>`

// ---------------------------------------------------------------------------
// Trains

const bogie = (x: number, r = 1.4): Drawn => ({
  art: rect(x - 4.6, -2.2, 9.2, 0.8, 'cw-shell') + [-3, 3].map(k => `<circle cx="${r2(x + k)}" cy="${-r}" r="${r}" style="fill:var(--pvx-tire)" ${O}/><circle cx="${r2(x + k)}" cy="${-r}" r="${r2(r * 0.45)}" style="fill:var(--pvx-${METAL})"/>`).join(''),
  plain: [-3, 3].map(k => `<circle class="g-solid" cx="${r2(x + k)}" cy="${-r}" r="${r}"/>`).join(''),
})

/** One car from the side; `nose` shapes the end a high-speed train points with. */
function carSide(stock: Stock, nose: -1 | 0 | 1): Drawn {
  const [len, high] = CAR[stock]
  const h = len / 2
  const under = join([bogie(-h + 10), bogie(h - 10)])
  if (stock === 'metro' || stock === 'intercity' || stock === 'high-speed') {
    const body = nose
      ? `M${-h * nose} -2.4 V${-high} H${nose * (h - 22)} Q${nose * (h - 5)} ${-high + 1} ${nose * h} -4 Q${nose * h} -2.4 ${nose * (h - 3)} -2.4 Z`
      : box(-h, -high, len, high - 2.4)
    // Doors at the ends, or three sets to a metro car, with windows between.
    const doors = stock === 'metro' ? [-h * 0.62, 0, h * 0.62] : [-h + 5, h - 5]
    const half = stock === 'metro' ? 2.3 : 1.5
    const clear = (x: number, w: number) => doors.every(d => x + w < d - half - 0.5 || x > d + half + 0.5) && (!nose || (nose > 0 ? x + w < h - 20 : x > -h + 20))
    const wins = range(Math.floor((len - 4) / 6)).map(i => -h + 2.6 + i * 6).filter(x => clear(x, 4.8))
    const open = doors.filter(d => !nose || d * nose < h - 20)
    const sill = high - 8.8
    return join([under, {
      art: path(body, 'bus-body', O) + rect(-h + (nose < 0 ? 4 : 0), -4.9, len - (nose ? 4 : 0), 0.9, 'bus-stripe')
        + wins.map(x => rect(x, -high + 2.2, 4.8, sill, 'car-glass', `rx="0.4" ${OW}`)).join('')
        + open.map(d => rect(d - half, -high + 1.7, 2 * half, high - 4.6, 'cw-door', O) + rect(d - half + 0.35, -high + 2.2, half - 0.5, 4, 'car-glass', OW) + rect(d + 0.15, -high + 2.2, half - 0.5, 4, 'car-glass', OW)).join('')
        + (nose ? path(`M${nose * (h - 19)} ${-high + 1.4} H${nose * (h - 15)} Q${nose * (h - 9)} ${-high + 2} ${nose * (h - 6.5)} ${-high + 4.4} H${nose * (h - 19)} Z`, 'car-glass', OW) : ''),
      plain: g(body) + wins.map(x => gl(box(x, -high + 2.2, 4.8, sill))).join('') + open.map(d => gl(`${box(d - half, -high + 1.7, 2 * half, high - 4.6)} M${r2(d)} ${-high + 1.7} V-2.9`)).join(''),
    }])
  }
  const frame = { art: rect(-h, -3.9, len, 1.3, 'cw-shell', O) + rect(-h - 1.2, -3.5, len + 2.4, 0.5, METAL), plain: gl(`M${-h - 1.2} -3.2 H${h + 1.2}`) }
  const load: Drawn = stock === 'locomotive'
    ? (() => {
        // A long hood with a walkway beside it, and the cab near its front.
        const hood = `M${-h + 2} -3.9 V${-high + 1.2} H${h - 17} V${-high} H${h - 7.5} V-9.4 L${h - 1.5} -8.6 V-3.9 Z`
        return {
          art: path(hood, 'cw-freight', O) + rect(h - 15.6, -high + 1.4, 3.4, 3, 'car-glass', OW) + rect(h - 11.4, -high + 1.4, 3.1, 3, 'car-glass', OW) + range(6).map(i => rect(-h + 5 + i * 5, -high + 3, 3.6, 4.6, 'cw-freight-dk', O)).join('')
            + rect(-h + 2, -5.2, len - 3.5, 0.6, 'bus-stripe') + line(range(8).map(i => `M${r2(-h + 2 + i * 7.2)} -3.9 V-7.2`).join(' ') + ` M${-h + 2} -7.2 H${h - 17}`, METAL, 0.16) + rect(h - 2.3, -8, 0.8, 0.7, 'furn-lens', O),
          plain: g(hood) + gl(box(h - 15.6, -high + 1.4, 7.3, 3)),
        }
      })()
    : stock === 'boxcar'
      ? {
          art: rect(-h, -high, len, high - 3.9, 'cw-freight', O) + line(range(Math.floor(len / 2.6)).map(i => -h + 2 + i * 2.6).filter(x => Math.abs(x) > 5.4).map(x => `M${r2(x)} ${-high + 0.6} V-4.4`).join(' '), 'cw-freight-dk', 0.25) + rect(-5, -high + 0.8, 10, high - 5.1, 'cw-freight-dk', O) + line(`M0 ${-high + 0.8} V-4.3`, 'veh-line', 0.2),
          plain: g(box(-h, -high, len, high - 3.9)) + gl(box(-5, -high + 0.8, 10, high - 5.1)),
        }
      : stock === 'tank-car'
        ? {
            art: rect(-h + 1.5, -high + 1.4, len - 3, high - 5, 'cw-freight-dk', `rx="4.4" ${O}`) + rect(-2.4, -high, 4.8, 1.9, 'cw-freight', O) + line(`M${-h + 12} ${-high + 1.5} V-3.8 M${h - 12} ${-high + 1.5} V-3.8`, 'veh-line', 0.3) + line(`M-8 ${-high + 1.1} H8 M-5.5 ${-high + 1.3} V-3.9 M-4.3 ${-high + 1.3} V-3.9`, METAL, 0.2),
            plain: `<rect class="g" x="${-h + 1.5}" y="${-high + 1.4}" width="${len - 3}" height="${high - 5}" rx="4.4"/>${g(box(-2.4, -high, 4.8, 1.9))}`,
          }
        : {
            art: path(`M${-h} -3.9 V-5.4 H${-h + 8} L${-h + 11} -3.6 H${h - 11} L${h - 8} -5.4 H${h} V-3.9 L${h - 9} -3.6 V-2.6 H${-h + 9} V-3.6 Z`, 'cw-shell', O) + rect(-26.5, -high, 53, 9.5, 'cw-freight', O) + line(range(20).map(i => `M${r2(-25 + i * 2.6)} ${-high + 0.6} V-5.1`).join(' '), 'cw-freight-dk', 0.25),
            plain: g(box(-26.5, -high, 53, 9.5)),
          }
  return join([under, frame, load])
}

/** A whole train. With `behind`, it stands behind a platform: nothing below that height shows. */
export function trainSide(t: CutawayThing): { d: Drawn, length: number, high: number } {
  const stock = t.stock ?? 'metro'
  const n = Math.max(1, t.cars ?? 1)
  const [len, high] = CAR[stock]
  const length = n * len + (n - 1) * GAP
  const left = t.facing === 'left'
  // A locomotive pulls one of its own kind, or is alone: each has its cab forward.
  const cars = range(n).map((i) => {
    const d = carSide(stock, stock !== 'high-speed' ? 0 : i === n - 1 ? 1 : i === 0 && n > 1 ? -1 : 0)
    const x = -length / 2 + len / 2 + i * (len + GAP)
    return { art: shift(x, 0, d.art), plain: shift(x, 0, d.plain) }
  })
  const between = range(n - 1).map(i => -length / 2 + (i + 1) * len + i * GAP)
  const links = { art: between.map(x => isFreight(stock) ? '' : rect(x, -high + 1, GAP, high - 4, 'cw-shell', O)).join(''), plain: between.map(x => gl(`M${r2(x)} -4 h${GAP}`)).join('') }
  return { d: flip(join([links, ...cars]), left), length, high }
}

/** The closed end of a freight car or a locomotive, 10 ft wide. */
export function freightEnd(stock: Stock): Drawn {
  const high = CAR[stock][1]
  const wheels = [-2.35, 2.35].map(x => rect(x - 0.4, -2.9, 0.8, 2.9, 'tire')).join('')
  const round = stock === 'tank-car'
  const shell = round ? `<circle cx="0" cy="${-high / 2 - 1.7}" r="4.9" style="fill:var(--pvx-cw-freight-dk)" ${O}/>` : rect(-5, -high, 10, high - 3, 'cw-freight', O)
  return {
    art: ellipse(0, 0, 5, 0.15, 'shadow') + wheels + rect(-4.6, -3.7, 9.2, 1.1, 'cw-shell', O) + shell + rect(-0.6, -3.5, 1.2, 0.9, METAL, O)
      + (stock === 'locomotive' ? rect(-4.1, -high + 1.2, 3.7, 3, 'car-glass', OW) + rect(0.4, -high + 1.2, 3.7, 3, 'car-glass', OW) + rect(-0.9, -high + 5.2, 1.8, 0.9, 'furn-lens', O) + rect(-5, -6.6, 10, 0.7, 'bus-stripe') : round ? '' : line(`M-5 ${-high + 4} H5 M-5 ${-high + 8} H5`, 'cw-freight-dk', 0.35)),
    plain: gl('M-2.35 0 V-3 M2.35 0 V-3') + (round ? `<circle class="g" cx="0" cy="${-high / 2 - 1.7}" r="4.9"/>` : g(box(-5, -high, 10, high - 3))) + (stock === 'locomotive' ? gl(box(-4.1, -high + 1.2, 8.2, 3)) : ''),
  }
}

/** A funicular car on a slope of `rise` ft per ft: level floors in steps, its frame along the track. */
export function funicular(len: number, rise: number): Drawn {
  const n = Math.max(3, Math.round(len / 7.5))
  const w = len / n
  const foot = (x: number) => -rise * x
  // Each compartment's floor clears the track at its own high end.
  const cells = range(n).map((i) => {
    const x = -len / 2 + i * w
    return { x, y: Math.min(foot(x), foot(x + w)) - 2.4 }
  })
  const roof = (c: { y: number }) => c.y - 8.5
  const outline = `M${r2(cells[0].x)} ${r2(cells[0].y)} ${cells.map(c => `V${r2(roof(c))} H${r2(c.x + w)}`).join(' ')} ${[...cells].reverse().map(c => `V${r2(c.y)} H${r2(c.x)}`).join(' ')} Z`
  const truck = `M${r2(-len / 2)} ${r2(foot(-len / 2) - 1.1)} L${r2(len / 2)} ${r2(foot(len / 2) - 1.1)} V${r2(cells[n - 1].y)} ${[...cells].reverse().map(c => `V${r2(c.y)} H${r2(c.x)}`).join(' ')} Z`
  const wheels = [-len * 0.38, -len * 0.25, len * 0.25, len * 0.38]
  return {
    art: path(truck, 'cw-shell', O) + wheels.map(x => `<circle cx="${r2(x)}" cy="${r2(foot(x) - 1)}" r="1" style="fill:var(--pvx-tire)" ${O}/>`).join('') + path(outline, 'bus-body', O)
      + cells.map((c, i) => rect(c.x + 0.7, c.y - 7.4, w - 1.4, 3.9, 'car-glass', `rx="0.3" ${OW}`) + rect(c.x, c.y - 0.5, w, 0.5, 'bus-stripe') + (i % 2 ? '' : rect(c.x + w / 2 - 0.1, c.y - 7.4, 0.2, 6.9, 'car-low'))).join(''),
    plain: g(outline) + cells.map(c => gl(box(c.x + 0.7, c.y - 7.4, w - 1.4, 3.9))).join('') + wheels.map(x => `<circle class="g-solid" cx="${r2(x)}" cy="${r2(foot(x) - 1)}" r="1"/>`).join(''),
  }
}

// ---------------------------------------------------------------------------
// On the water: y 0 is its surface

/** A hull cut off at the water by color: paler where it is under. */
const hull = (d: string, clip: string, len: number, draft: number) =>
  `<clipPath id="${clip}"><rect x="${-len / 2 - 5}" y="0" width="${len + 10}" height="${draft + 1}"/></clipPath>${path(d, 'cw-hull', O)}<path d="${d}" clip-path="url(#${clip})" style="fill:var(--pvx-cw-hull-low)"/>${line(`M${-len / 2} 0 H${len / 2}`, 'cw-water-line', 0.25)}`

export function vessel(t: CutawayThing, clip: string): Drawn {
  const kind = t.type as keyof typeof VESSEL
  const { draft } = VESSEL[kind]
  const len = t.length ?? VESSEL[kind].length
  const h = len / 2
  const deck = t.floor ?? DECK[kind]!
  const rail = (x0: number, x1: number, y: number) => line(`M${r2(x0)} ${r2(y - 3.4)} H${r2(x1)} ${range(Math.floor((x1 - x0) / 5) + 1).map(i => `M${r2(x0 + i * 5)} ${r2(y)} V${r2(y - 3.4)}`).join(' ')}`, METAL, 0.18)
  const windows = (x0: number, x1: number, y: number, tall: number, step: number) => range(Math.floor((x1 - x0) / step)).map(i => rect(x0 + i * step + 0.6, y, step - 1.2, tall, 'car-glass', `rx="0.3" ${OW}`)).join('')
  if (kind === 'ferry') {
    const d = `M${-h} ${-deck} H${h + 1} Q${h - 2} -1 ${h - 9} ${draft} H${-h + 3} Q${-h} ${draft} ${-h} ${draft - 2} Z`
    const [a, b] = [-h + 7, h - 17]
    return flip({
      art: hull(d, clip, len, draft) + rect(a, -deck - 8.5, b - a, 8.5, 'bus-body', O) + windows(a + 1, b - 5, -deck - 7, 3.6, 5) + rect(b - 4.4, -deck - 7.2, 3.2, 7.2, 'cw-door', O) + rect(a - 2, -deck - 9.2, b - a + 4, 0.8, 'bus-stripe', O)
        + path(`M${b - 15} ${-deck - 9.2} V${-deck - 16.4} H${b - 4} L${b - 2.5} ${-deck - 9.2} Z`, 'bus-body', O) + path(`M${b - 9} ${-deck - 12.2} V${-deck - 15.4} H${b - 4.6} L${b - 3.8} ${-deck - 12.2} Z`, 'car-glass', OW) + rail(-h + 0.5, a, -deck) + rail(b, h - 1, -deck) + rail(a, b - 16, -deck - 9.2) + rect(b - 12, -deck - 20, 0.35, 3.8, METAL),
      plain: g(d) + g(box(a, -deck - 8.5, b - a, 8.5)) + g(box(b - 15, -deck - 16.4, 12, 7.2)) + gl(`M${-h} 0 H${h} ${box(a + 1, -deck - 7, b - a - 6, 3.6)}`),
    }, t.facing === 'left')
  }
  if (kind === 'car-ferry') {
    // The same at both ends, so cars drive on at one and off at the other.
    const d = `M${-h} ${-deck} H${h} L${h - 5} -1 L${h - 24} ${draft} H${-h + 24} L${-h + 5} -1 Z`
    const [a, b] = [-h + 26, h - 26]
    const over = -deck - 16
    const cars = range(Math.floor((len - 14) / 18)).map(i => -h + 16 + i * 18).filter(x => x < h - 8).map(x => shift(x, -deck, sideOn('car', Math.round(x * 7 + 900), true).art)).join('')
    const posts = range(Math.floor((b - a) / 18) + 1).map(i => a + 1 + i * 18)
    return {
      art: hull(d, clip, len, draft) + rect(a, over, b - a, 16, 'cw-under') + cars + posts.map(x => rect(x - 0.6, over, 1.2, 16, 'bus-body', O)).join('') + rect(a, -deck - 3.6, b - a, 0.5, METAL)
        + rect(a, over - 2, b - a, 2.4, 'bus-stripe', O) + rect(a + 2, over - 11.5, b - a - 4, 9.5, 'bus-body', O) + windows(a + 5, b - 5, over - 9, 4, 6.5) + rect(a, over - 12.3, b - a, 0.9, 'bus-stripe', O)
        + [a + 8, b - 20].map(x => path(box(x, over - 21, 12, 8.8), 'bus-body', O) + rect(x + 0.8, over - 19.6, 10.4, 3.2, 'car-glass', OW)).join('') + rect(-5, over - 20, 10, 7.8, 'cw-freight', O) + rect(-5, over - 18, 10, 1.4, 'bus-stripe')
        + rail(-h + 1, a, -deck) + rail(b, h - 1, -deck),
      plain: g(d) + g(box(a, over - 11.5, b - a, 9.5)) + gl(`${box(a, over, b - a, 16)} ${box(a + 5, over - 9, b - a - 10, 4)}`) + g(box(a + 8, over - 21, 12, 8.8)) + g(box(b - 20, over - 21, 12, 8.8)) + range(Math.floor((len - 14) / 18)).map(i => shift(-h + 16 + i * 18, -deck, sideOn('car', 900, true).plain)).join('') + gl(`M${-h} 0 H${h}`),
    }
  }
  const d = `M${-h} ${-deck} H${h} V-1 L${h - 14} ${draft} H${-h + 14} L${-h} -1 Z`
  const n = Math.max(1, Math.floor((len - 6) / 58))
  const cars = range(n).map(i => shift((i - (n - 1) / 2) * 57.5, -deck - 0.5, '§'))
  const kinds = (['boxcar', 'tank-car', 'boxcar'] as const)
  return {
    art: hull(d, clip, len, draft) + rect(-h, -deck, len, 0.5, 'cw-hull-low') + rect(-h + 2, -deck - 0.5, len - 4, 0.5, METAL, O) + cars.map((c, i) => c.replace('§', carSide(kinds[i % 3], 0).art)).join('') + [-h + 1.5, h - 2.5].map(x => rect(x, -deck - 2.4, 1, 2.4, METAL, O)).join(''),
    plain: g(d) + cars.map((c, i) => c.replace('§', carSide(kinds[i % 3], 0).plain)).join('') + gl(`M${-h} 0 H${h}`),
  }
}

// ---------------------------------------------------------------------------
// On a cable: y 0 is the cable

export function cabin(t: CutawayThing): Drawn {
  const big = t.type === 'tram'
  const k = CABIN[t.type as 'gondola']
  const w = t.length ?? k.w
  const [y0, y1] = [k.hang, k.hang + k.h]
  const shell = `M${r2(-w / 2 + 0.5)} ${y0} H${r2(w / 2 - 0.5)} Q${r2(w / 2)} ${y0} ${r2(w / 2)} ${y0 + 1} L${r2(w / 2 - 0.5)} ${y1} H${r2(-w / 2 + 0.5)} L${r2(-w / 2)} ${y0 + 1} Q${r2(-w / 2)} ${y0} ${r2(-w / 2 + 0.5)} ${y0} Z`
  const n = big ? Math.round(w / 4) : 2
  const grip = big ? rect(-6, -0.3, 12, 1, 'cw-shell', O) + [-5, -3, -1, 1, 3, 5].map(x => `<circle cx="${x}" cy="-0.35" r="0.6" style="fill:var(--pvx-${METAL})" ${O}/>`).join('') : rect(-1.3, -0.5, 2.6, 1, 'cw-shell', O)
  const arm: [number, number][][] = big ? [[[0, 0.5], [0, y0 - 2.5], [-w * 0.3, y0]], [[0, y0 - 2.5], [w * 0.3, y0]]] : [[[0, 0], [0, y0]]]
  return {
    art: grip + arm.map(a => limb(a, METAL, big ? 0.6 : 0.4)).join('') + path(shell, 'bus-body', O) + range(n).map(i => rect(-w / 2 + 0.8 + (i * (w - 1.6)) / n, y0 + 1.1, (w - 1.6) / n - 0.35, k.h * 0.5, 'car-glass', `rx="0.25" ${OW}`)).join('') + rect(-w / 2 + 0.4, y1 - 2.1, w - 0.8, 0.8, 'bus-stripe'),
    plain: gl(`M0 0 V${y0} M-1.3 0 H1.3`) + g(shell) + gl(box(-w / 2 + 0.8, y0 + 1.1, w - 1.6, k.h * 0.5)),
  }
}

/** A cable's tower, `h` ft tall, with the wheels the rope runs over at its top. */
export function tower(h: number): Drawn {
  const foot = Math.max(1.6, h * 0.035)
  const mast = `M${r2(-foot)} 0 L-0.8 ${-h + 1} H0.8 L${r2(foot)} 0 Z`
  const rungs = range(Math.floor(h / 8)).map(i => `M${r2(-foot + ((foot - 0.8) * (i + 1) * 8) / h)} ${-(i + 1) * 8} H${r2(foot - ((foot - 0.8) * (i + 1) * 8) / h)}`).join(' ')
  return {
    art: ellipse(0, 0, foot + 2, 0.2, 'shadow') + rect(-foot - 1, -1, 2 * foot + 2, 1.4, 'concrete', O) + path(mast, METAL, O) + line(rungs, 'veh-line', 0.18) + rect(-5, -h + 0.5, 10, 0.9, METAL, O) + [-4.2, -2.5, -0.8, 0.8, 2.5, 4.2].map(x => `<circle cx="${x}" cy="${-h + 0.6}" r="0.7" style="fill:var(--pvx-car-low)" ${O}/>`).join(''),
    plain: g(mast) + gl(`M-5 ${-h + 0.8} H5`),
  }
}

/** A pole beside a track, its arm and insulator holding the wire `mount` ft over the rails. */
export function wireMast(arm: number, mount: number): Drawn {
  return {
    art: ellipse(0, 0, 0.9, 0.12, 'shadow') + rect(-0.7, -0.8, 1.4, 1, 'concrete', O) + rect(-0.35, -mount - 4, 0.7, mount + 4, METAL, O) + (arm ? limb([[0, -mount - 3.4], [arm, -mount - 1.3]], METAL, 0.28) + limb([[0, -mount - 1.3], [arm + 0.6, -mount - 1.3]], METAL, 0.28) + rect(0.5, -mount - 1.7, 0.9, 0.8, 'cw-post', O) + limb([[arm, -mount - 1.3], [arm, -mount]], METAL, 0.16) + `<circle cx="${r2(arm)}" cy="${-mount}" r="0.28" style="fill:var(--pvx-cw-cable)"/>` : ''),
    plain: gl(`M0 0 V${-mount - 4}${arm ? ` M0 ${-mount - 3.4} L${r2(arm)} ${-mount - 1.3} M0 ${-mount - 1.3} H${r2(arm + 0.6)} M${r2(arm)} ${-mount - 1.3} V${-mount}` : ''}`),
  }
}

// ---------------------------------------------------------------------------
// On the platform and the street

export function screenDoors(h: number, len: number | undefined): Drawn {
  if (!len) {
    return {
      art: rect(-0.22, -h, 0.44, h, 'cw-glass', OW) + rect(-0.4, -0.35, 0.8, 0.35, METAL, O) + rect(-0.4, -h, 0.8, h > 7 ? 1.1 : 0.35, METAL, O),
      plain: g(box(-0.22, -h, 0.44, h)),
    }
  }
  // Panes 5 ft wide, with a pair of sliding doors every third.
  const n = Math.max(3, Math.round(len / 5))
  const w = len / n
  const head = h > 7 ? 1.1 : 0.3
  return {
    art: range(n).map((i) => {
      const x = -len / 2 + i * w
      return rect(x, -h + head, w, h - head - 0.3, 'cw-clear', OW) + (i % 3 === 1 ? line(`M${r2(x + w / 2)} ${-h + head} V-0.3`, 'cw-frame', 0.22) + line(box(x, -h + head, w, h - head - 0.3), 'cw-frame', 0.4) : line(`M${r2(x)} ${-h + head} V-0.3`, 'cw-frame', 0.16))
    }).join('') + rect(-len / 2, -h, len, head, METAL, O) + rect(-len / 2, -0.35, len, 0.35, METAL, O),
    plain: gl(`${box(-len / 2, -h, len, h)} ${range(n).map(i => `M${r2(-len / 2 + i * w)} ${-h} V0${i % 3 === 1 ? ` M${r2(-len / 2 + (i + 0.5) * w)} ${-h} V0` : ''}`).join(' ')}`),
  }
}

const wheel = (x: number, r: number) => `<circle cx="${x}" cy="${-r}" r="${r}" style="fill:var(--pvx-tire)"/><circle cx="${x}" cy="${-r}" r="${r2(r * 0.55)}" style="fill:var(--pvx-${METAL})" ${O}/>`

export function vanSide(box26: boolean, left: boolean): Drawn {
  const d = box26
    ? { art: ellipse(0, 0, 12.5, 0.12, 'shadow') + rect(-13, -11.5, 18.5, 9, 'truck-box', O) + rect(-13, -2.9, 25, 0.9, 'cw-shell') + path('M5.9 -2 V-8 H9 Q10 -8 10.6 -6.6 L11.4 -4.9 Q12.9 -4.6 13 -3.6 V-1.4 H5.9 Z', 'truck-box', O) + path('M7 -4.9 V-7.3 H9 Q9.6 -7.3 10 -6.2 L10.5 -4.9 Z', 'car-glass', OW) + rect(12.2, -3.5, 0.7, 0.6, 'furn-lens', O) + wheel(-8, 1.5) + wheel(9.2, 1.5), plain: g('M-13 -2.5 V-11.5 H5.5 V-8 H9 L11.4 -4.9 L13 -3.6 V-1.4 H-13 Z') + gl('M5.5 -8 V-1.4 M7 -4.9 V-7.3 H9.3 L10.5 -4.9 Z') }
    : { art: ellipse(0, 0, 9.6, 0.12, 'shadow') + path('M-9.9 -1 V-8.2 Q-9.9 -8.9 -9.2 -8.9 H4 Q5.4 -8.9 6.2 -7.6 L7.8 -4.9 L9.4 -4.4 Q10 -4.1 10 -3.3 V-1 Z', 'truck-box', O) + path('M3.3 -5 V-8 H4.1 Q5 -8 5.5 -7.2 L6.8 -5 Z', 'car-glass', OW) + line('M2.6 -8.4 V-1.4 M-4 -8.4 V-1.4 M-9.6 -4.4 H2.6', 'veh-line', 0.1) + rect(9.1, -3.9, 0.7, 0.7, 'furn-lens', O) + wheel(-6.3, 1.2) + wheel(6.4, 1.2), plain: g('M-9.9 -1 V-8.9 H4.5 L7.8 -4.9 L10 -4 V-1 Z') + gl('M3.3 -5 V-8 H4.6 L6.8 -5 Z M2.6 -8.9 V-1') }
  const w = box26 ? [-8, 9.2, 1.5] : [-6.3, 6.4, 1.2]
  return flip({ art: d.art, plain: `${d.plain}<circle class="g-solid" cx="${w[0]}" cy="${-w[2]}" r="${w[2]}"/><circle class="g-solid" cx="${w[1]}" cy="${-w[2]}" r="${w[2]}"/>` }, left)
}

export function charger(h: number, left: boolean): Drawn {
  return flip({
    art: ellipse(0, 0, 1, 0.1, 'shadow') + rect(-0.9, -0.3, 1.8, 0.3, 'concrete', O) + rect(-0.65, -h, 1.3, h - 0.3, 'cw-dock', `rx="0.2" ${O}`) + rect(-0.42, -h + 0.5, 0.84, 1, 'furn-lens', O) + line(`M0.65 ${r2(-h * 0.62)} H1 V${r2(-h * 0.3)} Q1.2 -0.3 1.8 -0.5 Q2.5 -0.9 2.2 ${r2(-h * 0.5)}`, 'tire', 0.2) + path(`M0.08 ${r2(-h * 0.62)} L-0.34 ${r2(-h * 0.42)} H-0.05 L-0.14 ${r2(-h * 0.26)} L0.34 ${r2(-h * 0.48)} H0.05 Z`, 'furn-band'),
    plain: g(box(-0.65, -h, 1.3, h)) + gl(`M0.65 ${r2(-h * 0.62)} H1 V-0.6 Q1.6 0 2 -0.8 V${r2(-h * 0.5)}`),
  }, left)
}

export function parcelLocker(w: number, h: number): Drawn {
  const cols = Math.max(3, Math.round(w / 1.6))
  const each = w / cols
  const mid = Math.floor(cols / 2)
  const rows = (c: number) => c % 2 ? [0.3, 0.3, 0.2, 0.2] : [0.18, 0.18, 0.18, 0.23, 0.23]
  let doors = ''
  let d = ''
  for (let c = 0; c < cols; c++) {
    if (c === mid)
      continue
    let y = -h + 0.35
    for (const k of rows(c)) {
      const t = k * (h - 0.65)
      doors += rect(-w / 2 + c * each + 0.12, y + 0.06, each - 0.24, t - 0.12, 'cw-locker-in', O)
      d += box(-w / 2 + c * each + 0.12, y + 0.06, each - 0.24, t - 0.12)
      y += t
    }
  }
  return {
    art: rect(-w / 2 - 0.1, -0.08, w + 0.2, 0.12, 'shadow') + rect(-w / 2, -h, w, h, 'cw-locker', O) + doors + rect(-w / 2 + mid * each + 0.15, -4.3, each - 0.3, 1.1, 'furn-lens', O) + rect(-w / 2 - 0.3, -h - 0.25, w + 0.6, 0.3, 'furn-roof', O),
    plain: g(box(-w / 2, -h, w, h)) + gl(`${d} ${box(-w / 2 + mid * each + 0.15, -4.3, each - 0.3, 1.1)}`),
  }
}

export function barricade(len: number | undefined): Drawn {
  if (!len) {
    return {
      art: ellipse(0, 0, 1.1, 0.08, 'shadow') + limb([[-0.9, -0.1], [0, -3.3], [0.9, -0.1]], METAL, 0.16) + rect(-0.18, -3.5, 0.36, 1.1, 'cw-cone', O) + rect(-0.18, -0.85, 0.36, 0.7, 'cw-cone', O),
      plain: gl('M-0.9 0 L0 -3.4 L0.9 0') + `<path class="g-solid" d="${box(-0.18, -3.5, 0.36, 1.1)} ${box(-0.18, -0.85, 0.36, 0.7)}"/>`,
    }
  }
  // Boards at hand height and near the ground, unbroken, so a cane finds them.
  const stripes = range(Math.floor(len / 1.4)).map(i => -len / 2 + 0.3 + i * 1.4).map(x => `M${r2(x)} -2.4 l0.6 -1.1 h0.5 l-0.6 1.1 Z`).join('')
  const legs = range(Math.max(2, Math.round(len / 6) + 1))
  return {
    art: legs.map(i => rect(-len / 2 + 0.3 + (i * (len - 0.9)) / (legs.length - 1), -3.6, 0.3, 3.6, METAL, O)).join('') + rect(-len / 2, -3.5, len, 1.1, 'cw-cone-band', O) + path(stripes, 'cw-cone') + rect(-len / 2, -0.85, len, 0.7, 'cw-cone', O),
    plain: g(box(-len / 2, -3.5, len, 1.1)) + g(box(-len / 2, -0.85, len, 0.7)) + gl(legs.map(i => `M${r2(-len / 2 + 0.45 + (i * (len - 0.9)) / (legs.length - 1))} 0 V-3.5`).join(' ')),
  }
}

export const cone = (): Drawn => ({
  art: ellipse(0, 0, 0.8, 0.08, 'shadow') + rect(-0.65, -0.16, 1.3, 0.16, 'cw-cone', O) + path('M-0.45 -0.16 L-0.12 -2.35 H0.12 L0.45 -0.16 Z', 'cw-cone', O) + path('M-0.3 -1.15 L-0.21 -1.75 H0.21 L0.3 -1.15 Z', 'cw-cone-band', O),
  plain: g('M-0.65 0 H0.65 L0.45 -0.16 L0.12 -2.35 H-0.12 L-0.45 -0.16 Z') + gl('M-0.3 -1.15 H0.3 M-0.21 -1.75 H0.21'),
})

/** A walkway under a roof that stops what falls: end on, or `len` ft of it from the side. */
export function covered(w: number, len: number | undefined): Drawn {
  const h = 8.6
  const roof = (x: number, wide: number) => rect(x, -h - 1, wide, 1, 'furn-wood', O) + rect(x, -h - 2.6, 0.3, 1.7, 'furn-wood', O) + rect(x + wide - 0.3, -h - 2.6, 0.3, 1.7, 'furn-wood', O)
  if (!len) {
    return {
      art: rect(-w / 2 - 0.4, -h, 0.4, h, METAL, O) + rect(w / 2, -h, 0.4, h, METAL, O) + roof(-w / 2 - 0.9, w + 1.8) + rect(-0.5, -h, 1, 0.25, 'furn-lens', O),
      plain: gl(`M${-w / 2 - 0.2} 0 V${-h} M${w / 2 + 0.2} 0 V${-h}`) + g(box(-w / 2 - 0.9, -h - 1, w + 1.8, 1)),
    }
  }
  const n = Math.max(1, Math.round(len / 8))
  const posts = range(n + 1).map(i => -len / 2 + (i * len) / n)
  return {
    art: posts.map(x => rect(x - 0.2, -h, 0.4, h, METAL, O)).join('') + line(range(n).map(i => `M${r2(posts[i])} ${-h} L${r2(posts[i + 1])} 0`).join(' '), METAL, 0.13) + roof(-len / 2 - 0.5, len + 1),
    plain: gl(posts.map(x => `M${r2(x)} 0 V${-h}`).join(' ')) + g(box(-len / 2 - 0.5, -h - 1, len + 1, 1)),
  }
}

export function deer(left: boolean): Drawn {
  const body = 'M-2.1 -3.2 Q-1 -3.5 0.6 -3.2 L1.3 -4.2 Q1.4 -4.6 1.75 -4.6 L2.4 -4.15 Q2.45 -3.9 2.2 -3.88 L1.8 -3.8 L1.45 -2.7 Q1.3 -2.05 0.9 -2 Q-0.5 -1.8 -1.3 -2.1 Q-2.35 -2.1 -2.1 -3.2 Z'
  const legs: [number, number][][] = [[[1, -2.2], [1.2, -1.1], [1.1, 0]], [[0.7, -2.2], [0.5, -1.1], [0.2, 0]], [[-1.75, -2.5], [-2, -1.25], [-1.8, 0]], [[-1.4, -2.3], [-1.3, -1.2], [-1, 0]]]
  const horns: [number, number][][] = [[[1.6, -4.55], [1.45, -5.2], [1.85, -5.75]], [[1.48, -5.1], [1.1, -5.5]], [[1.45, -4.45], [1.1, -4.75]]]
  const d = (list: [number, number][][]) => list.map(l => `M${l.map(p => p.join(' ')).join(' L')}`).join(' ')
  return flip({
    art: ellipse(0, 0, 2.3, 0.1, 'shadow') + legs.map(l => limb(l, 'cw-deer', 0.24)).join('') + path(body, 'cw-deer') + horns.map(l => limb(l, 'cw-deer', 0.13)).join('') + limb([[-2.1, -3.1], [-2.4, -2.6]], 'cw-deer', 0.25),
    plain: `<path class="g-solid" d="${body}"/>${gl(d([...legs, ...horns]))}`,
  }, left)
}

export const bikeWithBox = (left: boolean): Drawn => flip(cargoBike(), left)
