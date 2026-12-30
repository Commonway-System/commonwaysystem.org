// Small drawings only junctions need: turn arrows, signs and signals laid
// flat so they read from above, yield teeth. Feet, centered, heading down
// the page (+y) like the rest of the top-view art. Palette tokens only; they
// may be stamped, so nothing here relies on a class selector.
import type { LaneArrow } from './types'

const W = 'var(--pvx-p-white)'
const shaft = (d: string) => `<path d="${d}" style="fill:none;stroke:${W};stroke-width:0.75;stroke-linejoin:round"/>`
const head = (d: string) => `<path d="${d}" style="fill:${W}"/>`
const THROUGH = shaft('M0 -4.6V2.4') + head('M-1.45 2.1H1.45L0 5Z')
/** Heading down the page, the driver's left is +x. */
const LEFT = shaft('M0 -4.6V-0.6Q0 1.4 1.6 1.4') + head('M1.4 0V2.8L4.2 1.4Z')
const mirror = (s: string) => `<g transform="scale(-1 1)">${s}</g>`

export function arrowArt(kind: LaneArrow): string {
  const t = kind === 'through' || kind.includes('through') || kind === 'all'
  const l = kind.includes('left') || kind === 'all'
  const r = kind.includes('right') || kind === 'all'
  return (t ? THROUGH : '') + (l ? LEFT : '') + (r ? mirror(LEFT) : '')
}

const RIM = 'stroke:var(--pvj-sign-rim);stroke-width:0.45;stroke-linejoin:round'
const oct = (r: number) => Array.from({ length: 8 }, (_, i) => {
  const a = ((i + 0.5) * Math.PI) / 4
  return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`
}).join('')

// S, T, O, P as strokes, so no font is needed.
const STOP = 'M-1.6 -0.75Q-1.7 -1.05 -2.05 -1.05Q-2.5 -1.05 -2.5 -0.55Q-2.5 -0.1 -2.05 0Q-1.55 0.1 -1.55 0.55Q-1.55 1.05 -2.05 1.05Q-2.45 1.05 -2.55 0.7M-1.2 -1.05H-0.1M-0.65 -1.05V1.05M0.75 -1.05Q0.25 -1.05 0.25 0T0.75 1.05T1.25 0T0.75 -1.05ZM1.7 1.05V-1.05H2.15Q2.6 -1.05 2.6 -0.45T2.15 0.15H1.7'
/** The word shows from this many px per ft up (letters 7 px tall); below it, a plain octagon. */
const WORD_FROM = 3.4
export const stopSign = (px: number) => `<path d="${oct(3.6)}Z" style="fill:var(--pvj-stop);${RIM}"/>${px >= WORD_FROM ? `<path d="${STOP}" style="fill:none;stroke:var(--pvj-stop-ink);stroke-width:0.42"/>` : ''}`

/** Signs lie flat, upright for the reader; about 6 ft across so the shape can be read. */
export const signArt: Record<'yield' | 'signal' | 'beacon', string> = {
  yield: `<path d="M-3.4 -2.6H3.4L0 3.3Z" style="fill:var(--pvj-stop);${RIM}"/><path d="M-1.75 -1.65H1.75L0 1.4Z" style="fill:var(--pvj-stop-ink)"/>`,
  signal: `<rect x="-1.7" y="-4" width="3.4" height="8" rx="1" style="fill:var(--pvj-signal);${RIM}"/><circle cy="-2.4" r="0.95" style="fill:var(--pvj-lamp-r)"/><circle r="0.95" style="fill:var(--pvj-lamp-a)"/><circle cy="2.4" r="0.95" style="fill:var(--pvj-lamp-g)"/>`,
  beacon: `<rect x="-3.4" y="-1.5" width="6.8" height="3" rx="0.8" style="fill:var(--pvj-signal);${RIM}"/><circle cx="-1.6" r="0.9" style="fill:var(--pvj-lamp-a)"/><circle cx="1.6" r="0.9" style="fill:var(--pvj-lamp-a)"/>`,
}

/** The sign for a control, drawn at `px` pixels per foot. */
export const signFor = (kind: string, px: number) => kind === 'stop' ? stopSign(px) : signArt[kind as 'yield']
