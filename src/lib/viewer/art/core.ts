// Shared plumbing for the Pattern viewer's illustrated art.
//
// Every art function is pure: it takes numbers (feet, or pixels for
// backgrounds) plus a seed and returns an SVG markup string, which the
// renderers place with {@html} inside a transformed <g>. Nothing here may
// read the clock, Math.random or the DOM: the same inputs must give the same
// markup at build time (prerender) and in the browser, or hydration fails.
//
// Drawn objects use feet with the origin at the point where they stand on
// the ground: front views have y up as negative, top views have +y toward the
// reader (the near end of the street). Colors are CSS custom properties from
// src/lib/theme/styles/viewer.css, so themes and contrast modes apply.

/** Rounds to 2 decimals, which keeps the markup short and stable. */
export const r2 = (n: number): number => Math.round(n * 100) / 100

/** A small, fast seeded PRNG (mulberry32). Returns values in [0, 1). */
export function rng(seed: number): () => number {
  let a = seed | 0
  return () => {
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** FNV-1a over the joined parts: a stable seed from ids ("COL-DEF-01", "commonway", "fs-l"). */
export function seedOf(...parts: (string | number)[]): number {
  let h = 2166136261
  for (const c of parts.join('|')) {
    h ^= c.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Picks one item from a list with a seeded generator. */
export function pick<T>(list: readonly T[], r: () => number): T {
  return list[Math.floor(r() * list.length) % list.length]
}

/** Darkens (k < 0) or lightens (k > 0) a #rrggbb color by a fraction. */
export function shade(hex: string, k: number): string {
  const n = Number.parseInt(hex.slice(1), 16)
  return `#${[n >> 16, (n >> 8) & 255, n & 255]
    .map(c => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k))
    .map(v => v.toString(16).padStart(2, '0'))
    .join('')}`
}

/**
 * A paint value: a palette token name ("soil" becomes var(--pvx-soil)), or a
 * literal #hex / rgba() / url(#id) passed through. Art uses token names
 * only: every color has to follow the theme and the reader's drawing style
 * (Muted render, Drafting ink, Two-ink print), which are palette swaps.
 */
export function paint(v: string): string {
  return /^(?:#|rgb|url|var)/.test(v) ? v : `var(--pvx-${v})`
}

/**
 * Hands out ids for clip paths and patterns, unique within one drawing.
 * The prefix must be unique on the page too (a viewer can show two drawings
 * at once in Compare and full view), so renderers pass $props.id() in.
 */
export interface Ids {
  next: (kind?: string) => string
}

export function makeIds(prefix: string): Ids {
  let n = 0
  const safe = prefix.replace(/[^\w-]/g, '')
  return { next: (kind = 'a') => `${safe}-${kind}${n++}` }
}

// ---------------------------------------------------------------------------
// Markup helpers. Coordinates are whatever space the caller is drawing in.

export const rect = (x: number, y: number, w: number, h: number, fill: string, extra = ''): string =>
  `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(w, 0))}" height="${r2(Math.max(h, 0))}" style="fill:${paint(fill)}"${extra ? ` ${extra}` : ''}/>`

export const ellipse = (cx: number, cy: number, rx: number, ry: number, fill: string, extra = ''): string =>
  `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" style="fill:${paint(fill)}"${extra ? ` ${extra}` : ''}/>`

export const path = (d: string, fill: string, extra = ''): string =>
  `<path d="${d}" style="fill:${paint(fill)}"${extra ? ` ${extra}` : ''}/>`

/** A round-capped stroke through points: limbs, branches, poles, handlebars. */
export const limb = (pts: [number, number][], color: string, width: number): string =>
  `<path d="M${pts.map(p => `${r2(p[0])} ${r2(p[1])}`).join(' L')}" style="fill:none;stroke:${paint(color)};stroke-width:${r2(width)};stroke-linecap:round;stroke-linejoin:round"/>`

/** A straight line in screen space (dimension lines, guides): constant width. */
export const line = (x1: number, y1: number, x2: number, y2: number, color: string, width: number, dash?: string): string =>
  `<path d="M${r2(x1)} ${r2(y1)} L${r2(x2)} ${r2(y2)}" style="fill:none;stroke:${paint(color)};stroke-width:${width}${dash ? `;stroke-dasharray:${dash}` : ''}"/>`

/** Places feet-space art at a pixel point, scaled to pixels per foot. */
export const place = (x: number, y: number, scale: number, inner: string): string =>
  `<g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(scale)})">${inner}</g>`

/** Rotates top-view art drawn for travel toward the reader so it faces away. */
export const facing = (towardReader: boolean, inner: string): string =>
  towardReader ? inner : `<g transform="rotate(180)">${inner}</g>`

/** Ground shadow under a front-view object. */
export const footShadow = (rx: number, ry = 0.15): string => ellipse(0, 0, rx, ry, 'shadow')

/** Escapes text for use inside SVG markup. */
export const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Draw-once, place-many: the first time a key is stamped its markup goes
 * into `defs()` under a unique id, and every placement (that one included)
 * is a <use> of it. For things repeated at a spacing along the street
 * (trees every 30 ft in the top-down views), which are identical because
 * their seed comes from the strip, not the position.
 */
export interface Stamps {
  use: (key: string, draw: () => string) => string
  defs: () => string
}

export function makeStamps(ids: Ids): Stamps {
  const made = new Map<string, string>()
  let defs = ''
  return {
    use(key, draw) {
      let id = made.get(key)
      if (!id) {
        id = ids.next('st')
        made.set(key, id)
        defs += `<g id="${id}">${draw()}</g>`
      }
      return `<use href="#${id}"/>`
    },
    defs: () => (defs ? `<defs>${defs}</defs>` : ''),
  }
}

/**
 * Brick joints seen from above, as a pattern to lay over any fill (the
 * brick color, or white for the bricks of a T mark): a running bond with
 * the long side along the street, which runs down the page (+y). Bricks are
 * 8 by 4 in at `S` px per foot, never under 10 by 5 px so the joints don't
 * turn to a gray blur. Pass `turned` for art that runs left to right.
 */
export function brickJoints(ids: Ids, S: number, turned = false): { def: string, fill: string } {
  const id = ids.next('brick')
  const bl = Math.max((2 / 3) * S, 10)
  const bw = bl / 2
  const j = 0.75
  const joint = (x: number, y: number, w: number, h: number) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"/>`
  const lines = joint(0, 0, j, bl) + joint(bw, 0, j, bl) + joint(0, 0, bw, j) + joint(bw, bl / 2, bw, j)
  const def = `<defs><pattern id="${id}" width="${r2(2 * bw)}" height="${r2(bl)}" patternUnits="userSpaceOnUse"${turned ? ' patternTransform="rotate(90)"' : ''}><g style="fill:var(--pvx-brick-joint)">${lines}</g></pattern></defs>`
  return { def, fill: `url(#${id})` }
}

// ---------------------------------------------------------------------------
// Drawing-style patterns. The three drawing styles (Muted render, Drafting
// ink, Two-ink print; see "Drawing styles" in viewer.css) share one markup,
// so the hatches, stipple and halftone dots that only ink or print shows are
// laid over a shape as an extra element with an only-ink / only-print class,
// filled with one of these patterns. Each drawing gets its own copy (two
// drawings can share a page), made on first use: fillOf() hands back the
// url, patternDefs() the <defs> still to be written out.
//
// Dot and line sizes are screen pixels, so halftone stays legible on a phone.
// Art drawn in feet and scaled (trees, shrubs) asks for the 'front' or 'top'
// space, whose patterns are scaled back down by the pixels-per-foot the
// renderer registered with artScale(); 'px' is for art drawn in pixels.

/** Names of the shared patterns. */
export type PatternName =
  /** Drafting ink: 45-degree ink hatch (tree pits, red surfaces, roofs, separators). */
  | 'hatch'
  /** Drafting ink: fine stipple (planting seen from above). */
  | 'stipple'
  /** Two-ink print: light and medium halftone in the second ink (teal). */
  | 'ht-t1' | 'ht-t2'
  /** Two-ink print: light, medium and dense halftone in the first ink (dark green). */
  | 'ht-d1' | 'ht-d2' | 'ht-d3'
  /** Two-ink print: halftone rows in the ground cut's color, light to dense. */
  | 'ht-c1' | 'ht-c2' | 'ht-c3'
  /** A gravel lane: stones seen from above (Muted), and in the ground cut (every style). */
  | 'gravel' | 'stones'

export type PatternSpace = 'px' | 'front' | 'top'

const dots = (r: number, fill: string, sp = 6) => ({ size: sp, rot: 45, body: `<circle cx="${sp / 2}" cy="${sp / 2}" r="${r}" style="fill:var(--pvx-${fill})"/>` })
const PATTERNS: Record<PatternName, { size: number, rot: number, body: string }> = {
  'hatch': { size: 5, rot: 45, body: '<path d="M0 0V5" style="stroke:var(--pvx-ink);stroke-width:0.8"/>' },
  'stipple': { size: 7, rot: 30, body: '<circle cx="2" cy="2" r="0.8" style="fill:var(--pvx-ink-soft)"/>' },
  'ht-t1': dots(1.3, 'print-2'),
  'ht-t2': dots(2, 'print-2'),
  'ht-d1': dots(1, 'print-1'),
  'ht-d2': dots(1.7, 'print-1'),
  'ht-d3': dots(2.5, 'print-1'),
  'ht-c1': dots(1.2, 'cut'),
  'ht-c2': dots(1.8, 'cut'),
  'ht-c3': dots(2.6, 'cut'),
  'gravel': { size: 23, rot: 17, body: '<g style="fill:var(--pvx-p-joint)"><circle cx="3" cy="4" r="1.3"/><circle cx="15" cy="2.5" r="0.9"/><circle cx="9" cy="13" r="1.5"/><circle cx="20" cy="17" r="1.2"/><circle cx="4" cy="20" r="0.9"/></g><g style="fill:var(--pvx-p-curb)"><circle cx="9" cy="5.5" r="0.9"/><circle cx="19" cy="9" r="1.2"/><circle cx="2.5" cy="12" r="1"/><circle cx="13" cy="20" r="1.1"/></g>' },
  'stones': { size: 9, rot: 20, body: '<g style="fill:var(--pvx-p-gravel)"><circle cx="2" cy="2" r="1.1"/><circle cx="6.5" cy="4" r="0.8"/><circle cx="3.5" cy="7" r="0.9"/></g>' },
}

interface PatternLib {
  made: Map<string, string>
  pending: Record<PatternSpace, string>
  scale: Record<PatternSpace, number>
}
const libs = new WeakMap<Ids, PatternLib>()
function libOf(ids: Ids): PatternLib {
  let l = libs.get(ids)
  if (!l) {
    l = { made: new Map(), pending: { px: '', front: '', top: '' }, scale: { px: 1, front: 10, top: 10 } }
    libs.set(ids, l)
  }
  return l
}

/**
 * Registers the pixels per foot this drawing uses for standing objects
 * (`front`: trees and shrubs in the cross-section) and for art seen from
 * above (`top`: the slice and the Top down view), so patterns inside that
 * art keep their screen size. Call before drawing them.
 */
export function artScale(ids: Ids, front?: number, top?: number): void {
  const l = libOf(ids)
  if (front)
    l.scale.front = front
  if (top)
    l.scale.top = top
}

/** A pattern fill (`url(#id)`) for this drawing, made on first use. */
export function fillOf(ids: Ids, name: PatternName, space: PatternSpace = 'px'): string {
  const l = libOf(ids)
  const key = `${space}|${name}`
  let id = l.made.get(key)
  if (!id) {
    id = ids.next('pt')
    l.made.set(key, id)
    const p = PATTERNS[name]
    const k = space === 'px' ? '' : `scale(${+(1 / l.scale[space]).toFixed(4)}) `
    l.pending[space] += `<pattern id="${id}" width="${p.size}" height="${p.size}" patternUnits="userSpaceOnUse" patternTransform="${k}rotate(${p.rot})">${p.body}</pattern>`
  }
  return `url(#${id})`
}

/**
 * The pattern defs made since the last call, for one space. Each art piece
 * writes out its own space's patterns, so a pattern never sits inside a
 * layer another style or Simplified view hides from the art that uses it.
 */
export function patternDefs(ids: Ids, space: PatternSpace = 'px'): string {
  const l = libOf(ids)
  const out = l.pending[space]
  l.pending[space] = ''
  return out ? `<defs>${out}</defs>` : ''
}

/** A rectangle shown only in one drawing style, filled with a pattern. */
export const overlay = (ids: Ids, style: 'muted' | 'ink' | 'print', name: PatternName, x: number, y: number, w: number, h: number, extra = ''): string =>
  `<rect class="only-${style}" x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(w, 0))}" height="${r2(Math.max(h, 0))}" style="fill:${fillOf(ids, name)}"${extra ? ` ${extra}` : ''}/>`

/**
 * Paint drawn on a green bike lane (the symbol, its arrow, a two-way lane's
 * center dots, a conflict marking's edge dots). Inside this group the white
 * and yellow paint tokens take the palette's on-bike values, which only
 * Two-ink print sets apart: paper-colored paint on its teal lane was under
 * 3:1, so there it is drawn in the dark ink instead.
 */
export const ON_BIKE_STYLE = '--pvx-p-white:var(--pvx-on-bike-white);--pvx-p-yellow:var(--pvx-on-bike-yellow)'
export const onBikePaint = (green: boolean, inner: string): string =>
  green && inner ? `<g style="${ON_BIKE_STYLE}">${inner}</g>` : inner
