// Cars and buses seen from the side, for a "Side view" (cutaway/scene.ts) of
// a hump or a wheel stop, where what the wheels stand on is the point. Feet,
// origin on the ground under the middle, y up negative, pointing to +x, token
// paints only. Only cutaway/ may import this: exported from art/index.ts it
// would load on the homepage.
import type { Drawn } from './cutaway-front'
import { SIDE_ON } from '../cutaway/compile'
import { ellipse, path, r2, rect } from './core'
import { carColor } from './vehicles'

const O = 'class="o"'
const OW = 'class="ow cw-ow"'

const wheel = (x: number, r: number) =>
  `<circle cx="${r2(x)}" cy="${-r}" r="${r}" style="fill:var(--pvx-tire)"/><circle cx="${r2(x)}" cy="${-r}" r="${r2(r * 0.58)}" style="fill:var(--pvx-furn-metal)" ${O}/><circle cx="${r2(x)}" cy="${-r}" r="${r2(r * 0.16)}" style="fill:var(--pvx-tire)"/>`
const plainWheel = (x: number, r: number) => `<circle class="g-solid" cx="${r2(x)}" cy="${-r}" r="${r}"/>`

/** A sedan, 15 ft long. The wheels stand on y 0. */
function carSide(seed: number): Drawn {
  const { length, front, rear, wheel: r, clear } = SIDE_ON.car
  const [a, b] = [length / 2 - front, -length / 2 + rear]
  const arch = (x: number) => `L${r2(x + r + 0.18)} ${-clear} A${r2(r + 0.18)} ${r2(r + 0.18)} 0 0 0 ${r2(x - r - 0.18)} ${-clear}`
  const body = `M-7.4 -2.95 Q-7.5 -3.25 -7.1 -3.3 L-5.3 -3.45 L-3.4 -4.6 Q-3 -4.8 -2.4 -4.8 L0.3 -4.8 Q0.9 -4.8 1.4 -4.5 L3.5 -3.2 L6.2 -2.85 Q7.2 -2.7 7.4 -2.1 L7.5 -1.2 Q7.5 ${-clear} 7 ${-clear} ${arch(a)} ${arch(b)} L-7.1 ${-clear} Q-7.5 ${-clear} -7.5 -1.1 Z`
  return {
    art: ellipse(a, 0, 1.5, 0.1, 'shadow') + ellipse(b, 0, 1.5, 0.1, 'shadow') + path(body, carColor(seed), O)
      + rect(-7.45, -1.4, 14.9, 0.85, 'car-low')
      + path('M-4.5 -3.45 L-3.1 -4.32 Q-2.8 -4.48 -2.4 -4.48 L-1.15 -4.48 L-1.15 -3.4 Z', 'car-glass', OW) + path('M-0.85 -4.48 L0.25 -4.48 Q0.75 -4.48 1.15 -4.22 L2.6 -3.3 L-0.85 -3.4 Z', 'car-glass', OW)
      + `<path d="M-1 -4.5 V-1.3 M2.75 -3.25 L2.6 -1.3" style="fill:none;stroke:var(--pvx-car-low);stroke-width:0.07"/>`
      + rect(-0.6, -3, 0.6, 0.14, 'car-low') + rect(6.55, -2.5, 0.75, 0.42, 'furn-lens', `rx="0.12" ${O}`) + rect(-7.42, -2.8, 0.55, 0.5, 'lamp-rear', `rx="0.1" ${O}`)
      + wheel(a, r) + wheel(b, r),
    plain: `<path class="g" d="${body}"/><path class="g-line" d="M-4.5 -3.45 L-3.1 -4.4 H0.5 L2.6 -3.3 Z M-1 -4.4 V-3.4"/>${plainWheel(a, r)}${plainWheel(b, r)}`,
  }
}

/** A city bus, 40 ft long, its doors on the far side. */
function busSide(): Drawn {
  const { length, front, rear, wheel: r, clear } = SIDE_ON.bus
  const h = length / 2
  const [a, b] = [h - front, -h + rear]
  let s = ellipse(a, 0, 2.2, 0.14, 'shadow') + ellipse(b, 0, 2.2, 0.14, 'shadow') + rect(-h, -10.3, length, 10.3 - clear, 'bus-body', `rx="0.6" ${O}`) + rect(-h, -3.6, length, 0.7, 'bus-stripe') + rect(-h + 0.4, -10.7, length * 0.6, 0.45, 'bus-body', O)
  for (let x = -h + 1.2; x < h - 6; x += 5.6)
    s += rect(x, -8.9, 5.1, 3.9, 'car-glass', OW)
  s += path(`M${h - 3.8} -8.9 H${h - 0.3} V-4.6 H${h - 3.8} Z`, 'car-glass', OW) + rect(h - 0.55, -3, 0.5, 0.5, 'furn-lens', O)
  s += [a, b].map(x => `<path d="M${r2(x - r - 0.3)} ${-clear} A${r2(r + 0.3)} ${r2(r + 0.3)} 0 0 1 ${r2(x + r + 0.3)} ${-clear} Z" style="fill:var(--pvx-car-low)"/>`).join('') + wheel(a, r) + wheel(b, r)
  return { art: s, plain: `<rect class="g" x="${-h}" y="-10.3" width="${length}" height="${r2(10.3 - clear)}" rx="0.6"/><rect class="g-line" x="${-h + 1.2}" y="-8.9" width="${length - 2.4}" height="3.9"/>${plainWheel(a, r)}${plainWheel(b, r)}` }
}

export function sideOn(type: 'car' | 'bus', seed: number, right: boolean): Drawn {
  const d = type === 'bus' ? busSide() : carSide(seed)
  const turn = (s: string) => right ? s : `<g transform="scale(-1 1)">${s}</g>`
  return { art: turn(d.art), plain: turn(d.plain) }
}

/** A wheel stop seen from its end, `h` ft high. */
export const wheelStopEnd = (h: number): Drawn => ({
  art: path(`M-0.28 0 L-0.2 ${r2(-h)} L0.2 ${r2(-h)} L0.28 0 Z`, 'furn-band', O) + path(`M-0.1 0 V${r2(-h)} H0.08 V0 Z`, 'furn-sign-ink'),
  plain: `<path class="g-solid" d="M-0.28 0 L-0.2 ${r2(-h)} L0.2 ${r2(-h)} L0.28 0 Z"/>`,
})
