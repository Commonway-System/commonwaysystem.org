// Signs, signals, lights, barriers and street furniture for a "Side view"
// (cutaway/scene.ts) of an Element. Feet, origin on the ground, y up
// negative, token paints only. Everything is generic: no message on a sign,
// no product a reader could name. Only cutaway/ may import this: exported
// from art/index.ts it would load on the homepage.
import type { CutawayThing } from '../cutaway/types'
import type { Drawn } from './cutaway-front'
import { armOf, isPanel, lengthOf, signalOf, spoutsOf } from '../cutaway/compile'
import { bikeRack } from './items'
import { ellipse, limb, path, r2, rect, rng } from './core'

const O = 'class="o"'
const OW = 'class="ow cw-ow"'
const METAL = 'furn-metal'
const move = (x: number, y: number, s: string) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`
const flip = (d: Drawn, left: boolean): Drawn => left ? { art: `<g transform="scale(-1 1)">${d.art}</g>`, plain: `<g transform="scale(-1 1)">${d.plain}</g>` } : d
const dot = (x: number, y: number, r: number, fill: string, extra = '') => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" style="fill:var(--pvx-${fill})"${extra ? ` ${extra}` : ''}/>`
const pole = (h: number, w = 0.16) => ellipse(0, 0, w * 2.4, 0.06, 'shadow') + rect(-w / 2, -h, w, h, METAL)

// ---------------------------------------------------------------------------
// Signs and signals

/** The outline of a sign panel `s` ft high, its middle at y. */
function panelPath(panel: NonNullable<CutawayThing['panel']>, s: number, y: number, k = 1): string {
  const h = (s / 2) * k
  const pts = (list: [number, number][]) => `M${list.map(([a, b]) => `${r2(a * h)} ${r2(y + b * h)}`).join(' L')} Z`
  const c = Math.SQRT2 - 1
  switch (panel) {
    case 'octagon': return pts([[-c, -1], [c, -1], [1, -c], [1, c], [c, 1], [-c, 1], [-1, c], [-1, -c]])
    case 'diamond': return pts([[0, -1], [1, 0], [0, 1], [-1, 0]])
    case 'triangle': return pts([[-1.12, -1], [1.12, -1], [0, 1]])
    case 'circle': return `M${r2(-h)} ${r2(y)} a${r2(h)} ${r2(h)} 0 1 0 ${r2(2 * h)} 0 a${r2(h)} ${r2(h)} 0 1 0 ${r2(-2 * h)} 0 Z`
    case 'wide': return pts([[-1.6, -1], [1.6, -1], [1.6, 1], [-1.6, 1]])
    default: return pts([[-0.8, -1], [0.8, -1], [0.8, 1], [-0.8, 1]])
  }
}
const WHITE = ['circle', 'tall']
const PANEL_PAINT = { octagon: 'cw-sign-stop', triangle: 'cw-sign-stop', diamond: 'cw-sign-warn', wide: 'cw-sign-guide', circle: 'furn-sign', tall: 'furn-sign' } as const

/** A sign on a post: its panel seen face on, or edge on when it is turned to one side. */
export function signPost(t: CutawayThing): Drawn {
  const panel = t.panel ?? 'tall'
  const s = t.size ?? 2.5
  const low = t.mount ?? 7
  const y = -(low + s / 2)
  if (t.facing) {
    const x = t.facing === 'left' ? -0.16 : 0.08
    return { art: pole(low + s + 0.1) + rect(x, -(low + s), 0.1, s, 'furn-sign-ink', O), plain: `<path class="g-line" d="M0 0 V${r2(-low - s)}"/><rect class="g-solid" x="${x}" y="${r2(-low - s)}" width="0.12" height="${r2(s)}"/>` }
  }
  return {
    art: pole(low + s * 0.75) + path(panelPath(panel, s, y), PANEL_PAINT[panel], OW) + `<path d="${panelPath(panel, s, y, 0.86)}" style="fill:none;stroke:var(--pvx-${WHITE.includes(panel) || panel === 'diamond' ? 'furn-sign-ink' : 'cw-sign-line'});stroke-width:0.08"/>`,
    plain: `<path class="g-line" d="M0 0 V${r2(-low)}"/><path class="g" d="${panelPath(panel, s, y)}"/>`,
  }
}

/** The housing of a signal, its bottom at y 0. Nothing is lit: what it shows is the faces' own drawing. */
function head(kind: NonNullable<CutawayThing['head']>): Drawn {
  const lens = (x: number, y: number, r: number) => dot(x, y, r, 'cw-lens', OW)
  const plainLens = (x: number, y: number, r: number) => `<circle class="g-line" cx="${x}" cy="${y}" r="${r}"/>`
  const box = (w: number, h: number) => rect(-w / 2, -h, w, h, 'cw-housing', `rx="0.12" ${O}`)
  const make = (w: number, h: number, spots: [number, number, number][]): Drawn => ({
    art: box(w, h) + spots.map(q => lens(...q)).join(''),
    plain: `<rect class="g" x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="0.12"/>${spots.map(q => plainLens(...q)).join('')}`,
  })
  switch (kind) {
    case 'people': return {
      art: box(1.5, 1.5) + rect(-0.6, -1.35, 1.2, 1.2, 'cw-lens', OW),
      plain: '<rect class="g" x="-0.75" y="-1.5" width="1.5" height="1.5" rx="0.1"/><rect class="g-line" x="-0.55" y="-1.3" width="1.1" height="1.1"/>',
    }
    case 'hybrid': return make(2.6, 2.5, [[-0.65, -1.8, 0.46], [0.65, -1.8, 0.46], [0, -0.7, 0.46]])
    case 'flashing': return { art: box(2.4, 0.55) + rect(-1.08, -0.42, 0.8, 0.28, 'cw-lens', OW) + rect(0.28, -0.42, 0.8, 0.28, 'cw-lens', OW), plain: '<rect class="g" x="-1.2" y="-0.55" width="2.4" height="0.55"/><path class="g-line" d="M-1 -0.27 H-0.3 M0.3 -0.27 H1"/>' }
    case 'bikes': return make(0.95, 2.6, [[0, -2.13, 0.32], [0, -1.3, 0.32], [0, -0.47, 0.32]])
    default: return make(1.35, 3.6, [[0, -2.95, 0.46], [0, -1.8, 0.46], [0, -0.65, 0.46]])
  }
}

/** A signal or beacon: on its pole, or hung from an arm that reaches the way it is `facing`. */
export function signalPost(t: CutawayThing): Drawn {
  const { low, high, arm, kind } = signalOf(t)
  const d = head(kind)
  const wide = arm ? 0.6 : 0.36
  const top = arm ? high + 0.5 : high + 0.2
  const reach = arm ? limb([[0, -(high + 0.35)], [arm + 0.3, -(high + 0.7)]], METAL, 0.32) + rect(arm - 0.06, -(high + 0.6), 0.12, 0.7, METAL) : ''
  return flip({
    art: ellipse(0, 0, wide * 1.6, 0.08, 'shadow') + path(`M${-wide / 2} 0 L${r2(-wide * 0.36)} ${r2(-top)} H${r2(wide * 0.36)} L${wide / 2} 0 Z`, METAL) + rect(-wide * 0.8, -0.6, wide * 1.6, 0.6, METAL, 'rx="0.06"') + reach + move(arm, -low, d.art),
    plain: `<path class="g-line" d="M0 0 V${r2(-top)}${arm ? ` L${r2(arm)} ${r2(-(high + 0.6))} V${r2(-high)}` : ''}"/>${move(arm, -low, d.plain)}`,
  }, t.facing === 'left')
}

// ---------------------------------------------------------------------------
// Lights

/** A pole light with its lamp `h` ft up, at the end of an arm, or on top of the pole when `arm` is 0. The lamp aims straight down. */
export function poleLight(h: number, arm: number, left: boolean): Drawn {
  const w = h > 20 ? 0.55 : 0.32
  const post = (top: number) => ellipse(0, 0, w * 1.7, 0.08, 'shadow') + path(`M${-w / 2} 0 L${r2(-w * 0.28)} ${r2(-top)} H${r2(w * 0.28)} L${w / 2} 0 Z`, METAL) + rect(-w * 0.8, -0.8, w * 1.6, 0.8, METAL, 'rx="0.08"')
  if (!arm) {
    // A flat hood over the lens, so nothing shines sideways or up.
    return {
      art: post(h) + path(`M-0.95 ${-h} L-0.55 ${r2(-h - 0.55)} H0.55 L0.95 ${-h} Z`, METAL, O) + rect(-0.6, -h, 1.2, 0.14, 'furn-lens', OW),
      plain: `<path class="g-line" d="M0 0 V${-h}"/><path class="g-solid" d="M-0.95 ${-h} L-0.55 ${r2(-h - 0.55)} H0.55 L0.95 ${-h} Z"/>`,
    }
  }
  return flip({
    art: post(h + 0.2) + `<path d="M0 ${r2(-h)} Q0 ${r2(-h - 0.75)} 1 ${r2(-h - 0.6)} L${r2(arm - 0.6)} ${r2(-h - 0.35)}" style="fill:none;stroke:var(--pvx-${METAL});stroke-width:${r2(w * 0.55)};stroke-linecap:round"/>`
      + path(`M${r2(arm - 1)} ${r2(-h)} V${r2(-h - 0.42)} H${r2(arm + 0.6)} Q${r2(arm + 1)} ${r2(-h - 0.4)} ${r2(arm + 1)} ${r2(-h)} Z`, METAL, O) + rect(arm - 0.7, -h, 1.4, 0.13, 'furn-lens', OW),
    plain: `<path class="g-line" d="M0 0 V${r2(-h - 0.4)} H${r2(arm)}"/><rect class="g-solid" x="${r2(arm - 1)}" y="${r2(-h - 0.4)}" width="2" height="0.4"/>`,
  }, left)
}

// ---------------------------------------------------------------------------
// Barriers

/** Striped black and yellow (or ink and paper), so a barrier's end is seen. */
const stripes = (x: number, y: number, w: number, h: number) => rect(x, y, w, h, 'furn-band', O)
  + Array.from({ length: Math.max(2, Math.round(h / 0.5)) }, (_, i, n = Math.max(2, Math.round(h / 0.5))) => `<path d="M${r2(x)} ${r2(y + ((i + 0.7) * h) / n)} L${r2(x + w)} ${r2(y + ((i + 0.25) * h) / n)} V${r2(y + ((i + 0.7) * h) / n)} L${r2(x)} ${r2(Math.min(y + h, y + ((i + 1.15) * h) / n))} Z" style="fill:var(--pvx-furn-sign-ink)"/>`).join('')

/** A barrier cut across: what a driver would hit is on the side it is `facing`. */
export function barrierCut(t: CutawayThing): Drawn {
  if (t.type === 'concrete-barrier') {
    const h = t.size ?? 32 / 12
    const d = `M-1 0 V-0.25 L-0.5 ${r2(-h * 0.36)} L-0.3 ${r2(-h)} H0.3 L0.5 ${r2(-h * 0.36)} L1 -0.25 V0 Z`
    return { art: ellipse(0, 0, 1.2, 0.08, 'shadow') + path(d, 'furn-concrete', O), plain: `<path class="g" d="${d}"/>` }
  }
  if (t.type === 'cable-barrier') {
    const h = t.size ?? 2.9
    const at = [0.98, 0.8, 0.62].map(k => -h * k)
    return {
      art: ellipse(0, 0, 0.4, 0.06, 'shadow') + rect(-0.13, -h, 0.26, h, METAL, O) + at.map((y, i) => dot(i % 2 ? 0.21 : -0.21, y, 0.09, 'cw-cable', OW)).join(''),
      plain: `<path class="g-line" d="M0 0 V${r2(-h)}"/>${at.map((y, i) => `<circle class="g-solid" cx="${i % 2 ? 0.25 : -0.25}" cy="${r2(y)}" r="0.12"/>`).join('')}`,
    }
  }
  const h = t.size ?? 31 / 12
  // The rail is a folded steel plate a foot deep, held off the post by a block.
  const rail = `M0.78 ${r2(-h)} L0.98 ${r2(-h + 0.2)} L0.8 ${r2(-h + 0.5)} L0.98 ${r2(-h + 0.8)} L0.78 ${r2(-h + 1)}`
  const low = t.lowerRail ? `M0.88 ${r2(-h + 1.15)} V-0.15` : ''
  return flip({
    art: ellipse(0, 0, 0.5, 0.08, 'shadow') + rect(-0.25, -h - 0.05, 0.5, h + 0.05, 'furn-wood', O) + rect(0.25, -h + 0.05, 0.5, 0.9, 'furn-wood', O)
      + (low ? limb([[0.25, -0.75], [0.85, -0.75]], METAL, 0.12) + `<path d="${low}" style="fill:none;stroke:var(--pvx-cw-cable);stroke-width:0.17"/>` : '')
      + `<path d="${rail}" style="fill:none;stroke:var(--pvx-cw-cable);stroke-width:0.17;stroke-linejoin:round"/>`,
    plain: `<path class="g-line" d="M0 0 V${r2(-h)} H0.75"/><path class="g-line" d="${rail}"/>${low ? `<path class="g-line" d="${low} M0 -0.75 H0.85"/>` : ''}`,
  }, t.facing === 'left')
}

/** `len` ft of steel rail between two points on its middle line, folded lengthwise. */
function railRun(x0: number, y0: number, x1: number, y1: number): string {
  const q = (o: number) => `L${r2(x1)} ${r2(y1 + o)}`
  return path(`M${r2(x0)} ${r2(y0 - 0.5)} ${q(-0.5)} ${q(0.5)} L${r2(x0)} ${r2(y0 + 0.5)} Z`, 'cw-rail', O)
    + `<path d="M${r2(x0)} ${r2(y0 - 0.18)} ${q(-0.18)} M${r2(x0)} ${r2(y0 + 0.18)} ${q(0.18)}" style="fill:none;stroke:var(--pvx-cw-rail-fold);stroke-width:0.09"/>`
}

/** A barrier seen along the road, `length` ft of it. */
export function barrierRun(t: CutawayThing): Drawn {
  const len = t.length ?? 25
  const [a, b] = [-len / 2, len / 2]
  if (t.type === 'concrete-barrier') {
    const h = t.size ?? 32 / 12
    let joints = ''
    for (let x = a + 10; x < b - 2; x += 10)
      joints += `M${r2(x)} 0 V${r2(-h)} `
    return {
      art: rect(a, -0.05, len, 0.12, 'shadow') + rect(a, -h, len, h, 'furn-concrete', O) + rect(a, -h * 0.36, len, h * 0.36, 'furn-concrete-dk') + (joints ? `<path d="${joints}" style="stroke:var(--pvx-furn-joint);stroke-width:0.08"/>` : ''),
      plain: `<rect class="g" x="${r2(a)}" y="${r2(-h)}" width="${r2(len)}" height="${r2(h)}"/><path class="g-line" d="M${r2(a)} ${r2(-h * 0.36)} H${r2(b)}"/>`,
    }
  }
  const cable = t.type === 'cable-barrier'
  const step = cable ? 10 : 6.25
  const n = Math.max(1, Math.floor((len - 0.8) / step))
  const h = t.size ?? (cable ? 2.9 : 31 / 12)
  const posts = Array.from({ length: n + 1 }, (_, i) => -(n * step) / 2 + i * step)
  if (cable) {
    const at = [0.98, 0.8, 0.62].map(k => r2(-h * k))
    return {
      art: posts.map(x => rect(x - 0.13, -h, 0.26, h, METAL, O)).join('') + at.map(y => limb([[a, y], [b, y]], 'cw-cable', 0.11)).join(''),
      plain: `<path class="g-line" d="${posts.map(x => `M${r2(x)} 0 V${r2(-h)}`).join(' ')} ${at.map(y => `M${r2(a)} ${y} H${r2(b)}`).join(' ')}"/>`,
    }
  }
  return {
    art: posts.map(x => rect(x - 0.25, -h - 0.05, 0.5, h + 0.05, 'furn-wood', O)).join('') + (t.lowerRail ? rect(a, -h + 1.15, len, h - 1.3, 'cw-rail', O) : '') + railRun(a, -h + 0.5, b, -h + 0.5),
    plain: `<path class="g-line" d="${posts.map(x => `M${r2(x)} 0 V${r2(-h)}`).join(' ')}"/><rect class="g" x="${r2(a)}" y="${r2(-h)}" width="${r2(len)}" height="1"/>${t.lowerRail ? `<rect class="g" x="${r2(a)}" y="${r2(-h + 1.15)}" width="${r2(len)}" height="${r2(h - 1.3)}"/>` : ''}`,
  }
}

/**
 * How a barrier ends, seen along the road; its tip points the way it is
 * `facing`. Plain shapes on purpose: a striped end, posts and even bays, not
 * any maker's design.
 */
export function barrierEnd(t: CutawayThing, len: number): Drawn {
  const h = t.size ?? 31 / 12
  const [a, b] = [-len / 2, len / 2]
  const y = -h + 0.5
  const posts = (list: number[], w = 0.5) => list.map(x => rect(x - w / 2, -h - 0.05, w, h + 0.05, 'furn-wood', O)).join('')
  const every = (from: number, to: number, n: number) => Array.from({ length: n }, (_, i) => from + ((to - from) * i) / Math.max(1, n - 1))
  const lines = (list: number[]) => list.map(x => `M${r2(x)} 0 V${r2(-h)}`).join(' ')
  const n = Math.max(2, Math.round(len / 6.25))
  let d: Drawn
  if (t.end === 'buried') {
    // The rail runs down behind the last posts, into a rise in the ground.
    const hill = `M${r2(b - len * 0.62)} 0.05 C${r2(b - len * 0.4)} 0 ${r2(b - len * 0.3)} ${r2(-h - 0.5)} ${r2(b - len * 0.12)} ${r2(-h - 0.7)} L${r2(b)} ${r2(-h - 0.8)} V0.05 Z`
    const at = every(a + 0.6, b - len * 0.38, n - 1)
    d = {
      art: posts(at) + railRun(a, y, b - len * 0.2, y) + path(hill, 'cw-soil', O) + `<path d="${hill.replace(/ V0\.05 Z$/, '')}" style="fill:none;stroke:var(--pvx-turf);stroke-width:0.3;stroke-linecap:round"/>`,
      plain: `<path class="g-line" d="${lines(at)}"/><rect class="g" x="${r2(a)}" y="${r2(-h)}" width="${r2(len * 0.6)}" height="1"/><path class="g" d="${hill}"/>`,
    }
  }
  else if (t.end === 'cushion') {
    // Even bays that fold into each other, behind a striped nose.
    const bays = Math.max(3, Math.round(len / 3.5))
    const w = (len - 0.7) / bays
    d = {
      art: rect(a, -0.05, len, 0.12, 'shadow') + Array.from({ length: bays }, (_, i) => rect(a + i * w, -h, w - 0.12, h - 0.35, 'cw-rail', O) + rect(a + i * w, -h * 0.62, w - 0.12, 0.12, 'cw-rail-fold') + rect(a + i * w + w - 0.4, -0.35, 0.28, 0.35, METAL)).join('') + stripes(b - 0.7, -h, 0.7, h - 0.25),
      plain: Array.from({ length: bays }, (_, i) => `<rect class="g" x="${r2(a + i * w)}" y="${r2(-h)}" width="${r2(w - 0.12)}" height="${r2(h - 0.35)}"/>`).join('') + `<rect class="g-solid" x="${r2(b - 0.6)}" y="${r2(-h)}" width="0.6" height="${r2(h - 0.25)}"/>`,
    }
  }
  else if (t.end === 'terminal') {
    // Thinner posts that snap, and a flat plate that slides back along the rail.
    const at = every(a + 0.6, b - 1.4, n)
    d = {
      art: at.map((x, i) => i < 2 ? rect(x - 0.25, -h - 0.05, 0.5, h + 0.05, 'furn-wood', O) : rect(x - 0.18, -h - 0.05, 0.36, h + 0.05, 'furn-wood', O) + dot(x, -0.45, 0.13, 'cw-housing')).join('') + railRun(a, y, b - 0.6, y) + stripes(b - 0.6, -h - 0.25, 0.6, 1.5),
      plain: `<path class="g-line" d="${lines(at)}"/><rect class="g" x="${r2(a)}" y="${r2(-h)}" width="${r2(len - 0.6)}" height="1"/><rect class="g-solid" x="${r2(b - 0.6)}" y="${r2(-h - 0.25)}" width="0.6" height="1.5"/>`,
    }
  }
  else {
    // Blunt: the rail just stops.
    const at = every(a + 0.6, b - 0.8, n)
    d = { art: posts(at) + railRun(a, y, b, y), plain: `<path class="g-line" d="${lines(at)}"/><rect class="g" x="${r2(a)}" y="${r2(-h)}" width="${r2(len)}" height="1"/>` }
  }
  return flip(d, t.facing === 'left')
}

// ---------------------------------------------------------------------------
// Furniture

/** A litter bin, open on the side people pass, 32 in up however tall it is. */
export const bin = (h = 3.4): Drawn => ({
  art: ellipse(0, 0, 1.2, 0.08, 'shadow') + path(`M-0.95 -0.1 L-1 ${r2(0.5 - h)} H1 L0.95 -0.1 Z`, 'cw-bin', O) + path(`M-1.05 ${r2(0.5 - h)} Q-1 ${r2(-h)} -0.5 ${r2(-h)} H0.5 Q1 ${r2(-h)} 1.05 ${r2(0.5 - h)} Z`, METAL, O) + rect(-0.55, -2.65, 1.1, 0.45, 'cw-housing', OW) + rect(-0.96, -1.15, 1.92, 0.2, METAL),
  plain: `<path class="g" d="M-0.95 0 L-1 ${r2(0.5 - h)} Q-1 ${r2(-h)} -0.5 ${r2(-h)} H0.5 Q1 ${r2(-h)} 1 ${r2(0.5 - h)} L0.95 0 Z"/><path class="g-line" d="M-0.5 -2.5 H0.5"/>`,
})

/** A drinking fountain: one bowl for each spout height, and a bottle filler on the taller post. */
export function fountain(t: CutawayThing): Drawn {
  const spouts = spoutsOf(t)
  let art = ellipse(0, 0, 1.8, 0.08, 'shadow')
  let plain = ''
  spouts.forEach((z, i) => {
    const x = spouts.length > 1 ? (i ? 0.95 : -0.95) : 0
    const rim = -(z - 0.35)
    // An arc of water over the bowl, from the spout.
    art += rect(x - 0.28, rim + 0.3, 0.56, -rim - 0.3, 'furn-concrete', O) + path(`M${r2(x - 0.72)} ${r2(rim)} H${r2(x + 0.72)} Q${r2(x + 0.6)} ${r2(rim + 0.5)} ${r2(x)} ${r2(rim + 0.55)} Q${r2(x - 0.6)} ${r2(rim + 0.5)} ${r2(x - 0.72)} ${r2(rim)} Z`, METAL, O)
      + rect(x - 0.5, -z, 0.14, 0.38, METAL) + `<path d="M${r2(x - 0.42)} ${r2(-z)} Q${r2(x + 0.05)} ${r2(-z - 0.42)} ${r2(x + 0.35)} ${r2(rim - 0.03)}" style="fill:none;stroke:var(--pvx-cw-drain);stroke-width:0.11;stroke-linecap:round"/>`
    plain += `<path class="g-line" d="M${x} 0 V${r2(rim + 0.4)} M${r2(x - 0.45)} ${r2(rim)} V${r2(-z)} H${r2(x - 0.2)}"/><path class="g" d="M${r2(x - 0.72)} ${r2(rim)} H${r2(x + 0.72)} L${r2(x + 0.35)} ${r2(rim + 0.5)} H${r2(x - 0.35)} Z"/>`
  })
  if (t.bottle) {
    const x = spouts.length > 1 ? 0.95 : 0
    const top = -Math.max(...spouts) - 1.35
    // Behind the tall bowl: a panel with a lit niche and a bottle under its spout.
    art = ellipse(0, 0, 1.8, 0.08, 'shadow') + rect(x - 0.62, top, 1.24, -top, 'cw-dock', `rx="0.12" ${O}`) + rect(x - 0.42, top + 0.18, 0.84, 0.95, 'cw-room-shop', OW) + rect(x - 0.05, top + 0.18, 0.1, 0.16, 'cw-housing') + path(`M${r2(x - 0.1)} ${r2(top + 0.42)} H${r2(x + 0.1)} L${r2(x + 0.17)} ${r2(top + 0.6)} V${r2(top + 1.08)} H${r2(x - 0.17)} V${r2(top + 0.6)} Z`, 'cw-drain', OW) + art
    plain = `<rect class="g" x="${r2(x - 0.62)}" y="${r2(top)}" width="1.24" height="${r2(-top)}"/><rect class="g-line" x="${r2(x - 0.4)}" y="${r2(top + 0.2)}" width="0.8" height="0.9"/>${plain}`
  }
  return flip({ art, plain }, t.facing === 'left')
}

/** Someone's bike seen end on, 3.5 ft to the bars. */
const bikeEnd = (lean: number): string => `<g transform="rotate(${lean})">${rect(-0.09, -2.2, 0.18, 2.2, 'fig-gear', 'rx="0.09"')}${rect(-0.07, -3.2, 0.14, 1.1, 'fig-gear')}${limb([[-0.85, -3.35], [-0.3, -3.5], [0.3, -3.5], [0.85, -3.35]], 'fig-gear', 0.16)}${rect(-0.22, -3.25, 0.44, 0.22, 'fig-gear', 'rx="0.08"')}${limb([[-0.5, -1.05], [0.5, -1.2]], 'fig-gear', 0.12)}</g>`
const bikeEndPlain = '<path class="g-line" d="M0 0 V-3.4 M-0.8 -3.4 H0.8 M-0.45 -1.1 H0.45"/>'

/** A wave rack `len` ft long seen face on, with bikes pushed in between its loops: each one is held at a single point, so they lean. */
export function waveRack(len: number, bikes: number): Drawn {
  const loops = 2 * Math.max(1, Math.round((len / 1.3 - 1) / 2)) + 1
  const w = len / loops
  let d = `M${r2(-len / 2)} 0 V-2.2`
  for (let i = 0; i < loops; i++) {
    const x = -len / 2 + i * w
    d += i % 2 ? ` Q${r2(x)} -0.35 ${r2(x + w / 2)} -0.35 Q${r2(x + w)} -0.35 ${r2(x + w)} -2.2` : ` Q${r2(x)} -3 ${r2(x + w / 2)} -3 Q${r2(x + w)} -3 ${r2(x + w)} -2.2`
  }
  d += ` V0`
  const at = Array.from({ length: bikes }, (_, i) => -len / 2 + ((i + 0.5) * len) / Math.max(1, bikes))
  return {
    art: ellipse(0, 0, len / 2 + 0.2, 0.08, 'shadow') + `<path d="${d}" style="fill:none;stroke:var(--pvx-${METAL});stroke-width:0.3;stroke-linejoin:round"/><path d="${d}" style="fill:none;stroke:var(--pvx-cw-tube);stroke-width:0.15;stroke-linejoin:round"/>` + at.map((x, i) => move(x, 0, bikeEnd(i % 2 ? -7 : 9))).join(''),
    plain: `<path class="g-line" d="${d}"/>${at.map((x, i) => `<g transform="translate(${r2(x)} 0) rotate(${i % 2 ? -7 : 9})">${bikeEndPlain}</g>`).join('')}`,
  }
}

/** A cargo bike with a box in front of the rider, 8.3 ft long, pointing to +x. */
export function cargoBike(): Drawn {
  const wheel = (x: number, r: number) => `<circle cx="${x}" cy="${-r - 0.07}" r="${r}" style="fill:none;stroke:var(--pvx-fig-gear);stroke-width:0.16"/>`
  return {
    art: ellipse(0, 0, 4.1, 0.1, 'shadow') + wheel(-3, 1.05) + wheel(3.3, 0.8)
      + limb([[-3, -1.12], [-1.4, -0.95], [-1.9, -2.95], [-3, -1.12]], 'fig-gear', 0.15) + limb([[-1.4, -0.95], [-0.4, -0.7], [2.4, -0.7], [2.9, -1.6], [3.3, -0.87]], 'fig-gear', 0.18) + limb([[-0.55, -3.5], [-0.35, -0.75]], 'fig-gear', 0.14) + limb([[-0.95, -3.6], [-0.5, -3.55]], 'fig-gear', 0.16) + limb([[-2.2, -3.1], [-1.6, -3.1]], 'fig-gear', 0.22)
      + path('M-0.1 -2.6 H2.7 L2.45 -0.85 H0.15 Z', 'furn-wood', O) + rect(-0.18, -2.72, 2.96, 0.18, 'furn-slat'),
    plain: '<circle class="g-line" cx="-3" cy="-1.1" r="1.05"/><circle class="g-line" cx="3.3" cy="-0.85" r="0.8"/><path class="g-line" d="M-3 -1.1 L-1.9 -2.9 L-0.4 -0.75 H2.4 L3.3 -0.85 M-0.4 -0.75 L-0.55 -3.5 H-1"/><path class="g" d="M-0.1 -2.6 H2.7 L2.45 -0.85 H0.15 Z"/>',
  }
}

/** Tall grasses `w` ft across and `h` ft high, for a bioswale or a stormwater planter. */
export function grasses(w: number, h: number, seed: number): Drawn {
  const r = rng(seed)
  const n = Math.max(5, Math.round(w * 5))
  let blades = ''
  let plain = ''
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + ((i + 0.5) * w) / n
    const lean = (r() - 0.5) * 0.9
    const tall = h * (0.6 + r() * 0.4)
    const d = `M${r2(x)} 0 Q${r2(x + lean * 0.2)} ${r2(-tall * 0.6)} ${r2(x + lean)} ${r2(-tall)}`
    blades += `<path d="${d}" style="fill:none;stroke:var(--pvx-${i % 3 ? 'cw-blade' : 'cw-blade-b'});stroke-width:0.13;stroke-linecap:round"/>`
    if (i % 3 === 0)
      plain += `${d} `
  }
  return { art: blades, plain: `<path class="g-line" d="${plain.trim()}"/>` }
}

/** The planting on the raised end of an island: low, so drivers and people see each other. */
export function lowPlants(w: number, seed: number): Drawn {
  const n = Math.max(2, Math.round(w / 0.9))
  const r = rng(seed)
  const each = w / n
  return {
    art: Array.from({ length: n }, (_, i) => ellipse(-w / 2 + (i + 0.5) * each, -0.12, each * 0.6, 0.35 + r() * 0.2, i % 2 ? 'groundcover' : 'cw-blade', O)).join(''),
    plain: `<path class="g" d="M${r2(-w / 2)} 0 ${Array.from({ length: n }, () => `q${r2(each / 2)} -1 ${r2(each)} 0`).join(' ')} Z"/>`,
  }
}

/** The things of this file; undefined for the ones the street drawings already have. */
export function roadside(t: CutawayThing, seed: number): Drawn | undefined {
  switch (t.type) {
    case 'sign': return isPanel(t) ? signPost(t) : undefined
    case 'signal': return signalPost(t)
    case 'street-light': return t.size ? poleLight(t.size, armOf(t), t.facing === 'left') : undefined
    case 'guardrail':
    case 'concrete-barrier':
    case 'cable-barrier': return t.side ? barrierRun(t) : barrierCut(t)
    case 'barrier-end': return barrierEnd(t, lengthOf(t))
    case 'bin': return bin(t.size)
    case 'fountain': return fountain(t)
    case 'wave-rack': return waveRack(lengthOf(t), t.bikes ?? 3)
    case 'grasses': return grasses(lengthOf(t), t.size ?? 2.5, seed)
    case 'bike-rack': return t.bike === 'none' ? { art: bikeRack(), plain: '<path class="g-line" d="M-1 0 V-2.4 Q-1 -3 0 -3 Q1 -3 1 -2.4 V0"/>' } : t.bike === 'cargo' ? flip(cargoBike(), t.facing === 'left') : undefined
    default: return undefined
  }
}
