// The scene as SVG markup, in feet, inside a group scaled to pixels. One
// string, the same at build time and in the browser.
import type { Ids } from '../art'
import type { Frame } from './labels'
import type { Coat, Scene, Shape } from './scene'
import { artScale, brickJoints, fillOf, makeStamps, patternDefs } from '../art'
import { f2, type P } from './geom'

const COATS: Record<Coat, [string, string][]> = {
  grass: [['only-ink', 'stipple'], ['only-print', 'ht-t2']],
  red: [['only-ink', 'hatch'], ['only-print', 'ht-d3']],
  gravel: [['only-ink', 'stipple'], ['only-print', 'ht-d1']],
  brick: [['only-print', 'ht-t1']],
  roof: [['only-ink', 'hatch'], ['only-print', 'ht-d1']],
  plaza: [['only-print', 'ht-t1']],
}

export function drawScene(scene: Scene, ids: Ids, f: Frame, center: P = [0, 0]): string {
  const { S } = f
  artScale(ids, undefined, S)
  const stamps = makeStamps(ids)
  let bricks: { def: string, fill: string } | undefined
  let out = ''
  const attrs = (s: Shape) => {
    const st: string[] = s.style ? [s.style] : []
    let a = ''
    if (s.px !== undefined) {
      a += ` stroke-width="${s.px}"`
      if (s.dash)
        a += ` stroke-dasharray="${s.dash.map(n => f2(n * S)).join(' ')}"`
    }
    else if (s.ft !== undefined) {
      a += ` stroke-width="${f2(s.ft)}"`
      if (s.dash)
        a += ` stroke-dasharray="${s.dash.join(' ')}"`
    }
    return st.length ? `${a} style="${st.join(';')}"` : a
  }
  const cls = (s: Shape) => s.px !== undefined ? `j-${s.cls} jl` : s.ft !== undefined ? `j-${s.cls} jb` : s.cls.startsWith('s-') ? s.cls : `j-${s.cls}`
  const emit = (s: Shape, d: string) => {
    out += `<path class="${cls(s)}"${attrs(s)} d="${d}"/>`
    if (s.coat) {
      for (const [only, pat] of COATS[s.coat]) {
        const p = fillOf(ids, pat as 'stipple', 'top')
        out += s.ft !== undefined
          ? `<path class="${only} jb"${attrs({ ...s, style: `stroke:${p}` })} d="${d}"/>`
          : `<path class="${only}" style="fill:${p}" d="${d}"/>`
      }
      if (s.coat === 'brick' && s.ft === undefined) {
        if (!bricks) {
          bricks = brickJoints(ids, Math.max(S, 3))
          // The joints are sized in pixels; this group is in feet.
          bricks.def = bricks.def.replace('patternUnits="userSpaceOnUse"', `patternUnits="userSpaceOnUse" patternTransform="scale(${(1 / S).toFixed(4)})"`)
        }
        out += `<path style="fill:${bricks.fill}" d="${d}"/>`
      }
    }
  }
  // Shapes and art in one drawing order; shapes that look alike share a path.
  const inFrame = (p: P) => Math.abs(p[0] - center[0]) * S < f.w / 2 + 14 * S && Math.abs(p[1] - center[1]) * S < f.h / 2 + 14 * S
  const art = scene.placed.filter(p => inFrame(p.at))
  let k = 0
  const upTo = (z: number) => {
    let g = ''
    for (; k < art.length && art[k].z < z; k++) {
      const p = art[k]
      const grow = p.min && p.min > S ? ` scale(${f2(p.min / S)})` : ''
      g += `<g transform="translate(${f2(p.at[0])} ${f2(p.at[1])})${Math.abs(p.turn) > 0.05 ? ` rotate(${f2(p.turn)})` : ''}${grow}">${stamps.use(p.key, () => p.art(ids, Math.max(S, p.min ?? 0)))}</g>`
    }
    if (g)
      out += `<g class="art art--slice">${g}</g>`
  }
  const { shapes } = scene
  for (let i = 0; i < shapes.length; i++) {
    const s = shapes[i]
    upTo(s.z)
    let d = s.d
    while (i + 1 < shapes.length && alike(s, shapes[i + 1]))
      d += shapes[++i].d
    emit(s, d)
  }
  upTo(Infinity)
  return `${bricks?.def ?? ''}${patternDefs(ids, 'top')}${stamps.defs()}${out}`
}
const alike = (a: Shape, b: Shape) => a.z === b.z && a.cls === b.cls && a.px === b.px && a.ft === b.ft && a.coat === b.coat && a.style === b.style && String(a.dash) === String(b.dash)
