// Lights, buttons and whole faces as SVG strings, in one made-up unit (about a
// pixel): not to scale. Pure, no ids and no measuring, so the build and the
// browser agree. Colors are the classes in viewer-faces.css.
//
// A lit lamp has four signs besides its color: its place on the head, a white
// ring, the glow round it (Muted only) and its words under the picture. A
// flashing one also has a dashed ring and rays.

import type { Art } from './signs'
import type { Device, Face, FaceStep, LampColor, LampSymbol, OneState } from './types'
import { arrow, at, bike, drawSign, hand, n, TURN, walker } from './signs'
import { countOf, DEFAULT_LAMPS, isThen, lampParts, litLamps, stateOf } from './words'

const R = 19
const rect = (x: number, y: number, w: number, h: number, r: number, cls: string) => `<rect class="${cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}"/>`

function rays(cx: number, cy: number, from: number, to: number, count = 12): string {
  let d = ''
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2
    d += `M${n(cx + Math.cos(a) * from)} ${n(cy + Math.sin(a) * from)}L${n(cx + Math.cos(a) * to)} ${n(cy + Math.sin(a) * to)}`
  }
  return `<path class="pvf-ray" d="${d}"/>`
}

function lamp(cx: number, cy: number, color: LampColor, symbol: LampSymbol, lit: 'off' | 'steady' | 'flashing'): string {
  const on = lit !== 'off'
  const paint = on ? `lamp-${color}` : `dim-${color}`
  const mark = symbol === 'ball'
    ? ''
    : symbol === 'bike' ? at(cx - 14.5, cy - 16.5, 29, bike(paint)) : at(cx - 13, cy - 13, 26, arrow(paint), TURN[symbol])
  const glass = `<circle class="${symbol === 'ball' ? `pvf-${paint}` : 'pvf-glass'}" cx="${n(cx)}" cy="${n(cy)}" r="${R}"/>`
  if (!on)
    return `${glass}<circle class="pvf-ring-off" cx="${n(cx)}" cy="${n(cy)}" r="${R}"/>${mark}`
  const ring = `<circle class="pvf-ring${lit === 'flashing' ? ' pvf-dash' : ''}" cx="${n(cx)}" cy="${n(cy)}" r="${R + 2.5}"/>`
  return `<circle class="pvf-glow pvf-lamp-${color}" cx="${n(cx)}" cy="${n(cy)}" r="${R + 8}"/>${glass}${mark}${ring}${lit === 'flashing' ? rays(cx, cy, R + 6, R + 11) : ''}`
}

/** The black plate behind a head, with its yellow reflective border. */
const backplate = (w: number, h: number, border: boolean | undefined) => `${rect(1, 1, w - 2, h - 2, 9, 'pvf-plate pvf-e')}${border ? rect(4, 4, w - 8, h - 8, 7, 'pvf-border') : ''}`

function drawOne(d: Device, s: OneState): Art {
  switch (d.type) {
    case 'signal': {
      const lamps = d.lamps ?? DEFAULT_LAMPS
      const lit = litLamps(s)
      const pitch = 62
      const [w, h] = [92, lamps.length * pitch + 26]
      const body = lamps.map((id, i) => {
        const { color, symbol } = lampParts(id, d)
        const on = lit.find(l => l.lamp === id)
        return lamp(w / 2, 13 + pitch * (i + 0.5), color, symbol, !on ? 'off' : on.flashing ? 'flashing' : 'steady')
      }).join('')
      return { w, h, art: `${backplate(w, h, d.border)}${rect(14, 11, w - 28, h - 22, 8, 'pvf-house')}${body}` }
    }
    case 'hybrid': {
      const [w, h] = [156, 150]
      const st = (on: string) => s === on ? 'steady' : s === `${on} flashing` ? 'flashing' : 'off'
      return { w, h, art: `${backplate(w, h, d.border)}<path class="pvf-house" d="M22 12 H134 Q143 12 143 21 V71 L112 101 V129 Q112 138 103 138 H53 Q44 138 44 129 V101 L13 71 V21 Q13 12 22 12 Z"/>${lamp(46, 44, 'red', 'ball', st('red'))}${lamp(110, 44, 'red', 'ball', st('red'))}${lamp(78, 104, 'yellow', 'ball', st('yellow'))}` }
    }
    case 'pedestrian': {
      const [w, h] = [d.countdown ? 172 : 100, 104]
      const shown = typeof s === 'string' ? s : 'dark'
      const flashing = shown.startsWith('hand flashing')
      const sym = shown === 'walk' ? at(17, 17, 66, walker('walk')) : shown.startsWith('hand') ? at(18, 18, 64, hand('hand')) : ''
      const ring = sym ? rect(11, 11, 78, h - 22, 8, `pvf-ring${flashing ? ' pvf-dash' : ''}`) : rect(11, 11, 78, h - 22, 8, 'pvf-ring-off')
      const ray = flashing ? '<path class="pvf-ray" d="M95 28 L91 30 M95 52 H91 M95 76 L91 74 M5 28 L9.5 30 M5 52 H9.5 M5 76 L9.5 74 M28 5 L30 9.5 M50 5 V9.5 M72 5 L70 9.5 M28 99 L30 94.5 M50 99 V94.5 M72 99 L70 94.5"/>' : ''
      return { w, h, art: `${rect(1, 1, w - 2, h - 2, 9, 'pvf-house pvf-e')}${sym}${ring}${ray}${d.countdown ? digits(countOf(s)) : ''}` }
    }
    case 'rapid': {
      const [w, h] = [148, 48]
      const on = s === 'flashing'
      const light = (x: number) => `${rect(x, 15, 42, 18, 3, on ? 'pvf-lamp-yellow' : 'pvf-dim-yellow')}${rect(x - 2, 13, 46, 22, 4, on ? 'pvf-ring pvf-dash' : 'pvf-ring-off')}`
      const ray = (x: number) => `M${x + 4} 10 L${x + 1} 4.5 M${x + 15} 10 V4 M${x + 27} 10 V4 M${x + 38} 10 L${x + 41} 4.5 M${x + 4} 38 L${x + 1} 43.5 M${x + 15} 38 V44 M${x + 27} 38 V44 M${x + 38} 38 L${x + 41} 43.5`
      return { w, h, art: `${rect(1, 1, w - 2, h - 2, 6, 'pvf-house pvf-e')}${light(18)}${light(88)}${on ? `<path class="pvf-ray" d="${ray(18)} ${ray(88)}"/>` : ''}` }
    }
    case 'button': {
      const w = d.sound ? 124 : 70
      const x = (w - 64) / 2
      const arc = (r: number) => `M${n(w / 2 - 34 - r)} ${n(54 - r * 1.5)} Q${n(w / 2 - 40 - r * 1.6)} 54 ${n(w / 2 - 34 - r)} ${n(54 + r * 1.5)} M${n(w / 2 + 34 + r)} ${n(54 - r * 1.5)} Q${n(w / 2 + 40 + r * 1.6)} 54 ${n(w / 2 + 34 + r)} ${n(54 + r * 1.5)}`
      const sound = d.sound ? `<path class="pvf-sound" d="${s === 'walk' ? `${arc(6)} ${arc(13)}` : arc(6)}"/>` : ''
      const light = s === 'pressed' ? `<circle class="pvf-lamp-red" cx="${n(w / 2)}" cy="15" r="4.5"/><circle class="pvf-ring" cx="${n(w / 2)}" cy="15" r="6.5"/>` : `<circle class="pvf-ring-off" cx="${n(w / 2)}" cy="15" r="4.5"/>`
      return { w, h: 100, art: `${sound}${rect(x, 1, 64, 98, 10, 'pvf-house pvf-e')}${light}<circle class="pvf-knob" cx="${n(w / 2)}" cy="58" r="25"/>${at(w / 2 - 17, 41, 34, arrow('k'), TURN[d.arrow ?? 'right'])}` }
    }
    case 'nothing':
      return { w: 120, h: 120, art: '<rect class="pvf-none" x="2" y="2" width="116" height="116" rx="8"/><path class="pvf-none" d="M46 60 H74"/>' }
    case 'sign':
      return drawSign(d.sign)
  }
}

/** Two seven-stroke figures; the unlit strokes stay faintly in view, as on a real one. */
function digits(count: number | undefined): string {
  const ON = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg']
  const STROKES: Record<string, string> = { a: 'M5 0H21', b: 'M26 5V23', c: 'M26 33V51', d: 'M5 56H21', e: 'M0 33V51', f: 'M0 5V23', g: 'M5 28H21' }
  const text = count === undefined ? '' : String(Math.min(99, Math.max(0, count))).padStart(2, ' ')
  return [0, 1].map((i) => {
    const on = text[i] && text[i] !== ' ' ? ON[Number(text[i])] : ''
    const x = 100 + i * 36
    const lit = Object.keys(STROKES).filter(k => on.includes(k)).map(k => STROKES[k]).join('')
    const off = Object.keys(STROKES).filter(k => !on.includes(k)).map(k => STROKES[k]).join('')
    return `<g transform="translate(${x} 24)">${off ? `<path class="pvf-seg-off" d="${off}"/>` : ''}${lit ? `<path class="pvf-seg" d="${lit}"/>` : ''}</g>`
  }).join('')
}

export function drawDevice(d: Device, step: FaceStep): Art {
  const s = stateOf(d, step)
  if (!isThen(s))
    return drawOne(d, s)
  const [a, b] = [drawOne(d, s.first), drawOne(d, s.then)]
  const then = (x: number, y: number, size: number, tip: string) => `<text class="pvf-then" x="${n(x)}" y="${n(y)}" text-anchor="middle" font-size="${size}">then</text><path class="pvf-to" d="${tip}"/>`
  // Narrow heads stand side by side; wide ones one above the other, or a phone would shrink both.
  if (a.w <= 100) {
    const gap = 56
    const mid = a.w + gap / 2
    const y = a.h / 2
    return { w: a.w + gap + b.w, h: a.h, art: `${a.art}${then(mid, y - 9, 20, `M${n(mid - 15)} ${n(y + 5)} H${n(mid + 14)} M${n(mid + 7)} ${n(y - 2)} L${n(mid + 15)} ${n(y + 5)} L${n(mid + 7)} ${n(y + 12)}`)}<g transform="translate(${n(a.w + gap)} 0)">${b.art}</g>` }
  }
  const gap = 34
  const [x, y] = [a.w / 2 - 24, a.h + 7]
  return { w: a.w, h: a.h + gap + b.h, art: `${a.art}${then(a.w / 2 + 10, a.h + 23, 18, `M${n(x)} ${n(y)} V${n(y + 19)} M${n(x - 7)} ${n(y + 13)} L${n(x)} ${n(y + 20)} L${n(x + 7)} ${n(y + 13)}`)}<g transform="translate(0 ${n(a.h + gap)})">${b.art}</g>` }
}

const GAP = 8

/** A whole face: its devices down a post, or in rows of three. */
export function drawFace(f: Face, step: FaceStep): Art {
  const all = f.shows.map(d => drawDevice(d, step))
  const per = f.arrange === 'row' ? 3 : 1
  const rows: Art[][] = []
  for (let i = 0; i < all.length; i += per) rows.push(all.slice(i, i + per))
  const rowW = (r: Art[]) => r.reduce((t, a) => t + a.w, 0) + GAP * (r.length - 1)
  const w = Math.max(...rows.map(rowW), 1)
  let y = 0
  let art = ''
  for (const r of rows) {
    const h = Math.max(...r.map(a => a.h))
    let x = (w - rowW(r)) / 2
    for (const a of r) {
      art += `<g transform="translate(${n(x)} ${n(y + (h - a.h) / 2)})">${a.art}</g>`
      x += a.w + GAP
    }
    y += h + GAP
  }
  const h = y - GAP + (f.post ? 40 : 0)
  return { w, h, art: `${f.post ? rect(w / 2 - 4, 12, 8, h - 12, 0, 'pvf-post') : ''}${art}` }
}
