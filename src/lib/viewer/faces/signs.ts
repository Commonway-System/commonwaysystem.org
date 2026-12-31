// Sign faces, drawn from the public federal shapes (the MUTCD's, simplified).
// Each returns its size and its markup from the top left corner. Words are
// real text in one fixed font (.pvf-w), sized to fit by the width table in
// art/text.ts, so the build and the browser agree.

import { measureText } from '../art/text'
import type { GuideRow, Sign } from './types'

export interface Art { w: number, h: number, art: string }

export const n = (x: number) => String(Math.round(x * 100) / 100)
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The largest size up to `max` at which a word fits `width`. */
const fit = (text: string, width: number, max: number) => Math.min(max, width / measureText(text, { size: 1, weight: 700 }))

export function word(text: string, x: number, y: number, size: number, cls = 'k', anchor = 'middle'): string {
  return `<text class="pvf-w pvf-${cls}" x="${n(x)}" y="${n(y)}" font-size="${n(size)}" text-anchor="${anchor}">${esc(text)}</text>`
}

const box = (x: number, y: number, w: number, h: number, r: number, cls: string) => `<rect class="${cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}"/>`

// ---- Symbols, in a 100 by 100 box, in the color of the class they are given.

const line = (d: string, w: number, cls: string) => `<path class="pvf-l-${cls}" stroke-width="${w}" d="${d}"/>`

export const walker = (cls: string) => `<circle class="pvf-${cls}" cx="55" cy="12" r="9"/>${line('M53 32 L48 56', 17, cls)}${line('M54 29 L66 44 L77 49 M50 29 L35 40 L31 54', 7.5, cls)}${line('M50 56 L62 72 L68 93 M46 56 L41 75 L26 92', 9.5, cls)}`
export const hand = (cls: string) => `<path class="pvf-${cls}" d="M31 50 H75 V72 Q75 94 55 94 H50 Q40 94 34 84 Z"/>${line('M36 52 V22 M47.5 50 V12 M59 50 V14 M70.5 52 V24', 9, cls)}${line('M37 78 L17 57', 10, cls)}`
export const bike = (cls: string) => `${line('M40 66 A17 17 0 1 1 6 66 A17 17 0 1 1 40 66 M94 66 A17 17 0 1 1 60 66 A17 17 0 1 1 94 66', 6, cls)}${line('M23 66 L38 40 H66 L48 66 H23 M38 40 L48 66 M77 66 L63 28 H74 M36 34 L38 40', 5.5, cls)}${line('M29 33 H43', 6, cls)}`
/** Points up; turn it for the other ways. */
export const arrow = (cls: string) => `<path class="pvf-${cls}" d="M50 8 L82 44 H60 V92 H40 V44 H18 Z"/>`
export const at = (x: number, y: number, size: number, art: string, turn = 0) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(size / 100)})${turn ? ` rotate(${turn} 50 50)` : ''}">${art}</g>`
export const TURN = { ahead: 0, left: -90, right: 90 }

// ---- Shapes

const poly = (points: [number, number][], cls: string) => `<path class="${cls}" stroke-linejoin="round" d="M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join(' L')} Z"/>`

function octagon(size: number, inset: number): [number, number][] {
  const [a, b] = [inset, size - inset]
  const cut = (size - 2 * inset) * 0.2929
  return [[a + cut, a], [b - cut, a], [b, a + cut], [b, b - cut], [b - cut, b], [a + cut, b], [a, b - cut], [a, a + cut]]
}

function diamond(inside: string, lime = false): Art {
  const s = 132
  const m = s / 2
  const ring = (i: number): [number, number][] => [[m, i], [s - i, m], [m, s - i], [i, m]]
  return { w: s, h: s, art: `${poly(ring(2), `pvf-${lime ? 'lime' : 'yellow'} pvf-e`)}${poly(ring(8), 'pvf-in')}${inside}` }
}

/** A white or colored plate with an inner line; words stacked down it. */
function plate(w: number, h: number, fill: string, inner: string, inside: string, r = 6): Art {
  return { w, h, art: `${box(1, 1, w - 2, h - 2, r, `pvf-${fill} pvf-e`)}${box(5, 5, w - 10, h - 10, r - 2, inner)}${inside}` }
}

function rule(lines: string[]): Art {
  const wide = Math.max(...lines.map(l => l === '(red)' ? 0 : measureText(l, { size: 19, weight: 700 })))
  const w = Math.max(84, Math.min(118, wide + 26))
  const size = Math.min(...lines.map(l => l === '(red)' ? 19 : fit(l, w - 24, 19)))
  const step = 23
  let y = 14
  const body = lines.map((l) => {
    if (l === '(red)') {
      y += 34
      return `<circle class="pvf-red" cx="${n(w / 2)}" cy="${n(y - 14)}" r="13"/>`
    }
    y += step
    return word(l, w / 2, y - 5, size)
  }).join('')
  return plate(w, y + 14, 'white', 'pvf-in', body)
}

function guide(to: 'drive' | 'bike' | 'walk', rows: GuideRow[]): Art {
  const size = 19
  const rowH = 32
  const sym = to === 'drive' ? 0 : 38
  const len = (r: GuideRow) => measureText(r.to, { size, weight: 700 })
  const far = (r: GuideRow) => r.distance ? measureText(r.distance, { size: 16, weight: 700 }) + 16 : 0
  // An arrow sits on the side it points to; ahead goes with left.
  const leftArrow = rows.some(r => r.arrow && r.arrow !== 'right') ? 30 : 0
  const rightArrow = rows.some(r => r.arrow === 'right') ? 30 : 0
  const w = 28 + sym + leftArrow + rightArrow + Math.max(...rows.map(len)) + Math.max(...rows.map(far))
  const h = Math.max(rows.length * rowH + 18, sym ? 56 : 0)
  const x0 = 14 + sym
  const top = (h - rows.length * rowH) / 2
  const body = rows.map((r, i) => {
    const y = top + i * rowH
    const a = r.arrow ? at(r.arrow === 'right' ? w - 14 - 22 : x0, y + 5, 22, arrow('w'), TURN[r.arrow]) : ''
    return `${a}${word(r.to, x0 + leftArrow, y + 23, size, 'w', 'start')}${r.distance ? word(r.distance, w - 14 - rightArrow, y + 22, 16, 'w', 'end') : ''}`
  }).join('')
  const mark = sym ? at(11, h / 2 - 16, 32, to === 'bike' ? bike('w') : walker('w')) : ''
  return plate(w, h, to === 'walk' ? 'blue' : 'green', 'pvf-in-w', mark + body, 8)
}

export function drawSign(s: Sign): Art {
  switch (s.kind) {
    case 'stop': {
      const size = 124
      const sign = `${poly(octagon(size, 1.5), 'pvf-white pvf-e')}${poly(octagon(size, 6), 'pvf-red')}${word('STOP', size / 2, 76, 40, 'w')}`
      return s.allWay
        ? { w: size, h: size + 34, art: `${sign}${box(24, size + 4, 76, 28, 4, 'pvf-red pvf-e')}${box(27, size + 7, 70, 22, 2, 'pvf-in-w')}${word('ALL WAY', size / 2, size + 23, 14, 'w')}` }
        : { w: size, h: size, art: sign }
    }
    case 'yield':
      return { w: 136, h: 120, art: `<path class="pvf-red pvf-e" d="M10 2 H126 Q136 2 131 11 L74 113 Q68 121 62 113 L5 11 Q0 2 10 2 Z"/><path class="pvf-white" d="M31 20 H105 L68 86 Z"/>${word('YIELD', 68, 41, 18, 'r')}` }
    case 'speed-limit':
      return plate(94, 122, 'white', 'pvf-in', `${word('SPEED', 47, 29, 21)}${word('LIMIT', 47, 51, 21)}${word(String(s.mph), 47, 105, 58)}`)
    case 'rule':
      return rule(s.lines)
    case 'no-turn-on-red':
      return rule(['NO', 'TURN', 'ON', 'RED'])
    case 'warning':
      switch (s.shows) {
        case 'pedestrian': return diamond(at(31, 29, 72, walker('k')), s.lime)
        case 'bicycle': return diamond(at(27, 21, 78, bike('k')), s.lime)
        case 'curve-left':
        case 'curve-right': {
          const turn = `<path class="pvf-l-k pvf-butt" stroke-width="11" d="M56 104 V78 Q56 62 70 55 L78 51"/><path class="pvf-k" d="M98 41 L82 67 L70 42 Z"/>`
          return diamond(s.shows === 'curve-right' ? turn : `<g transform="translate(132 0) scale(-1 1)">${turn}</g>`, s.lime)
        }
        case 'stop-ahead':
          return diamond(`<g transform="translate(43 20) scale(.46)">${arrow('k')}</g><g transform="translate(41 63) scale(.4)">${poly(octagon(124, 0), 'pvf-white')}${poly(octagon(124, 6), 'pvf-red')}</g>`, s.lime)
        case 'signal-ahead':
          return diamond(`${box(50, 24, 32, 84, 6, 'pvf-k')}<circle class="pvf-lamp-red" cx="66" cy="40" r="10"/><circle class="pvf-lamp-yellow" cx="66" cy="66" r="10"/><circle class="pvf-lamp-green" cx="66" cy="92" r="10"/>`, s.lime)
        case 'school': {
          const shape = (i: number): [number, number][] => [[62, i], [124 - i, 54 + i * 0.4], [124 - i, 122 - i], [i, 122 - i], [i, 54 + i * 0.4]]
          return { w: 124, h: 122, art: `${poly(shape(2), 'pvf-lime pvf-e')}${poly(shape(8), 'pvf-in')}${at(24, 42, 64, walker('k'))}${at(57, 56, 50, walker('k'))}` }
        }
      }
      break
    case 'warning-text': {
      const step = 23
      const first = 66 - ((s.lines.length - 1) * step) / 2
      // A line has less room the farther it sits from the middle.
      const size = Math.min(22, ...s.lines.map((l, i) => fit(l, 2 * (54 - Math.abs(first + i * step - 66) - 7), 22)))
      return diamond(s.lines.map((l, i) => word(l, 66, first + i * step + size * 0.36, size)).join(''))
    }
    case 'arrow-plaque':
      return plate(84, 48, s.lime ? 'lime' : 'yellow', 'pvf-in', at(23, 5, 38, arrow('k'), s.side === 'left' ? -135 : 135))
    case 'plaque': {
      const w = Math.max(70, Math.min(140, measureText(s.text, { size: 19, weight: 700 }) + 24))
      return plate(w, 38, s.lime ? 'lime' : 'yellow', 'pvf-in', word(s.text, w / 2, 26, fit(s.text, w - 22, 19)))
    }
    case 'street-name': {
      const w = Math.max(110, measureText(s.text, { size: 23, weight: 700 }) + 34)
      return plate(w, 44, 'green', 'pvf-in-w', word(s.text, w / 2, 30, 23, 'w'))
    }
    case 'guide':
      return guide(s.to, s.rows)
    case 'bike-route':
      return plate(110, 84, 'green', 'pvf-in-w', `${at(28, 2, 54, bike('w'))}${word('BIKE ROUTE', 55, 71, 14.5, 'w')}`, 8)
  }
}
