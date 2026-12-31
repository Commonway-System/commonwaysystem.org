// Everything the faces say in words, and the checker. The drawing's captions,
// "All configurations, in words" and "What changed" all read from here, so
// they can't disagree.

import type { Device, DeviceState, Face, FacesConfig, FaceStep, Lamp, LampColor, LampSymbol, OneState, Sign } from './types'

export const DEFAULT_LAMPS: Lamp[] = ['red', 'yellow', 'green']
const COLORS: string[] = ['red', 'yellow', 'green']
const SYMBOLS: string[] = ['ball', 'bike', 'left', 'right', 'ahead']
const SYMBOL_WORDS: Record<LampSymbol, string> = { ball: '', bike: ' bicycle', left: ' left arrow', right: ' right arrow', ahead: ' arrow straight ahead' }

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
export const lower = (s: string) => /^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s

export type SignalDevice = Extract<Device, { type: 'signal' }>

/** A lamp's color and symbol, on the head it belongs to. */
export function lampParts(lamp: string, head: SignalDevice): { color: LampColor, symbol: LampSymbol } {
  const [color, symbol] = lamp.split('-')
  return { color: color as LampColor, symbol: (symbol ?? head.symbol ?? 'ball') as LampSymbol }
}

export interface Lit { lamp: string, flashing: boolean }

/** The lamps a state lights. */
export function litLamps(state: OneState): Lit[] {
  const list = Array.isArray(state) ? state : state === 'dark' ? [] : [state as string]
  return list.map(s => ({ lamp: s.split(' ')[0], flashing: s.endsWith(' flashing') }))
}

/** The seconds in "hand flashing 12". */
export function countOf(state: OneState): number | undefined {
  const m = typeof state === 'string' ? state.match(/^hand flashing (\d+)$/) : null
  return m ? Number(m[1]) : undefined
}

export const hasState = (d: Device) => d.type !== 'sign' && d.type !== 'nothing'

/** What a device shows when a step leaves it out (the checker reports it). */
export const stateOf = (d: Device, step: FaceStep): DeviceState => step.now?.[d.id] ?? (d.type === 'button' ? 'ready' : 'dark')

export const isThen = (s: DeviceState): s is { first: OneState, then: OneState } => typeof s === 'object' && !Array.isArray(s)

function oneStateWords(d: Device, s: OneState): string {
  if (s === 'dark')
    return 'Dark'
  switch (d.type) {
    case 'signal':
      return cap(litLamps(s).map(({ lamp, flashing }) => {
        const { color, symbol } = lampParts(lamp, d)
        return `${color}${SYMBOL_WORDS[symbol] ?? ''}, ${flashing ? 'flashing' : 'steady'}`
      }).join('; '))
    case 'pedestrian': {
      const n = countOf(s)
      return s === 'walk' ? 'Walking person, steady' : s === 'hand' ? 'Raised hand, steady' : `Raised hand, flashing${n === undefined ? '' : `, ${n} ${n === 1 ? 'second' : 'seconds'} left`}`
    }
    case 'hybrid':
      return s === 'red' ? 'Two red lights, steady' : s === 'red flashing' ? 'Two red lights, flashing in turn' : s === 'yellow' ? 'Yellow, steady' : 'Yellow, flashing'
    case 'rapid':
      return 'Yellow lights, flashing fast'
    case 'button':
      return s === 'pressed' ? 'Pressed, its light is on' : s === 'walk' ? (d.sound ? 'Sounding and vibrating: walk' : 'Not needed now') : (d.sound ? 'Ready, ticking quietly' : 'Ready')
    default:
      return ''
  }
}

/** "Red, steady"; "Yellow, flashing, then yellow, steady". */
export function stateWords(d: Device, s: DeviceState): string {
  return isThen(s) ? `${oneStateWords(d, s.first)}, then ${lower(oneStateWords(d, s.then))}` : oneStateWords(d, s)
}

const WARNING_WORDS: Record<Extract<Sign, { kind: 'warning' }>['shows'], string> = {
  'pedestrian': 'Crossing sign with a walking person',
  'bicycle': 'Warning sign with a bicycle',
  'school': 'School crossing sign with two walking people',
  'curve-left': 'Warning sign with a left curve',
  'curve-right': 'Warning sign with a right curve',
  'stop-ahead': 'Stop ahead sign',
  'signal-ahead': 'Signal ahead sign',
}

const quote = (lines: string[]) => `"${lines.map(l => l === '(red)' ? 'red' : l).join(' ')}"`

export function signWords(s: Sign): string {
  switch (s.kind) {
    case 'stop': return s.allWay ? 'Stop sign, "All way"' : 'Stop sign'
    case 'yield': return 'Yield sign'
    case 'speed-limit': return `Speed limit sign, ${s.mph}`
    case 'rule': return `Sign, ${quote(s.lines)}`
    case 'no-turn-on-red': return 'No turn on red sign'
    case 'warning': return WARNING_WORDS[s.shows]
    case 'warning-text': return `Warning sign, ${quote(s.lines)}`
    case 'arrow-plaque': return 'Arrow plate pointing to the crossing'
    case 'plaque': return `Plate, "${s.text}"`
    case 'street-name': return `Street name sign, "${s.text}"`
    case 'bike-route': return 'Bike route sign'
    case 'guide': {
      const kind = { drive: 'Guide sign for drivers', bike: 'Bike guide sign', walk: 'Walking guide sign' }[s.to]
      return `${kind}: ${s.rows.map(r => [r.to, r.arrow && { left: 'left', right: 'right', ahead: 'straight ahead' }[r.arrow], r.distance].filter(Boolean).join(', ')).join('; ')}`
    }
  }
}

/** What a device is called, without what it shows. */
export function deviceName(d: Device): string {
  if (d.name)
    return d.name
  switch (d.type) {
    case 'signal': return d.symbol === 'bike' ? 'Bicycle signal' : 'Traffic signal'
    case 'pedestrian': return 'Pedestrian signal'
    case 'hybrid': return 'Hybrid beacon'
    case 'rapid': return 'Flashing beacon'
    case 'button': return 'Push button'
    case 'sign': return signWords(d.sign)
    case 'nothing': return 'No light or sign'
  }
}

/** Parts a device may or may not have, as "What changed" names them. */
export function deviceExtras(d: Device): string[] {
  return [
    ...('border' in d && d.border ? ['yellow reflective border'] : []),
    ...(d.type === 'pedestrian' && d.countdown ? ['countdown'] : []),
    ...(d.type === 'button' && d.sound ? ['sound and vibration'] : []),
  ]
}

const withExtras = (d: Device) => {
  const extras = deviceExtras(d)
  return extras.length ? `${deviceName(d)} with ${extras.map(e => e === 'sound and vibration' ? e : `a ${e}`).join(' and ')}` : deviceName(d)
}

/** "Step 2 of 5: Walk", or undefined where there is only one. */
export function stepHeading(c: FacesConfig, i: number): string | undefined {
  const t = c.steps[i]?.title
  return c.steps.length > 1 ? `Step ${i + 1} of ${c.steps.length}${t ? `: ${t}` : ''}` : t
}

const article = (s: string) => /^(?:no|a|an|the|two|three|\d|")\b/i.test(s) ? s : `${/^[aeiou]/i.test(s) ? 'an' : 'a'} ${s}`
const stop = (s: string) => /[.!?]"?$/.test(s) ? s : `${s}.`

/** One step as sentences. `full` names borders and countdowns too (the first step of the written list). */
export function stepSentences(c: FacesConfig, i: number, full = false): string {
  const step = c.steps[i]
  const faces = c.faces.map((f) => {
    const parts = f.shows.map((d) => {
      const name = article(lower(full ? withExtras(d) : deviceName(d)))
      return hasState(d) ? `${name}: ${lower(stateWords(d, stateOf(d, step)))}` : name
    })
    return `${stop(`${f.who} ${parts.join('; ')}`)}${full && f.note ? ` ${stop(f.note)}` : ''}`
  })
  return [...faces, step.means].join(' ')
}

/** Every step, for "All configurations, in words". */
export function facesInWords(c: FacesConfig): { head?: string, text: string }[] {
  return c.steps.map((_, i) => ({ head: stepHeading(c, i), text: stepSentences(c, i, i === 0) }))
}

// ---------------------------------------------------------------------------

const ALLOWED: Partial<Record<Device['type'], RegExp>> = {
  pedestrian: /^(?:dark|walk|hand|hand flashing(?: \d{1,2})?)$/,
  hybrid: /^(?:dark|yellow|yellow flashing|red|red flashing)$/,
  rapid: /^(?:dark|flashing)$/,
  button: /^(?:ready|pressed|walk)$/,
}

function checkState(d: Device, s: OneState): string | undefined {
  if (d.type === 'signal') {
    const lamps = d.lamps ?? DEFAULT_LAMPS
    const off = litLamps(s).find(l => !(lamps as string[]).includes(l.lamp))
    return off && `has no lamp "${off.lamp}" (it has ${lamps.join(', ')})`
  }
  if (typeof s !== 'string' || !ALLOWED[d.type]?.test(s))
    return `can't show "${s}"`
  if (d.type === 'pedestrian' && countOf(s) !== undefined && !d.countdown)
    return 'shows seconds but has no `countdown`'
}

function checkSign(s: Sign): string | undefined {
  if (s.kind === 'speed-limit' && (s.mph % 5 || s.mph < 5))
    return 'speed limits come in steps of 5 mph'
  if (s.kind === 'warning-text' && (!s.lines.length || s.lines.length > 3 || s.lines.some(l => l.length > 9)))
    return 'a diamond holds one to three lines of up to 9 letters'
  if (s.kind === 'rule' && (!s.lines.length || s.lines.length > 6 || s.lines.some(l => l.length > 14)))
    return 'a rule sign holds one to six lines of up to 14 letters'
  if ((s.kind === 'plaque' || s.kind === 'street-name') && s.text.length > 18)
    return 'more than 18 letters is too small to read'
  if (s.kind === 'guide' && (!s.rows.length || s.rows.length > 3))
    return 'a guide sign has one to three destinations'
  if (s.kind === 'guide' && s.rows.some(r => (r.to + (r.distance ?? '')).length > 22))
    return 'a destination and its distance over 22 letters are too small to read'
}

/** Mistakes in a config, as sentences; an empty list means none were found. */
export function checkFaces(c: FacesConfig): string[] {
  const out: string[] = []
  const twice = (what: string, ids: string[]) => {
    for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) out.push(`${what} "${id}" is used twice`)
  }
  const devices = c.faces.flatMap((f: Face) => f.shows)
  twice('face id', c.faces.map(f => f.id))
  twice('device id', devices.map(d => d.id))
  twice('step id', c.steps.map(s => s.id))
  if (!c.faces.length)
    out.push('there are no faces')
  if (!c.steps.length)
    out.push('there are no steps; a still picture needs one, for what it means')
  if (c.steps.length > 8)
    out.push(`${c.steps.length} steps are too many to follow; 8 at most`)
  for (const f of c.faces) {
    if (!f.shows.length)
      out.push(`face "${f.id}" shows nothing; use a device of type 'nothing'`)
    if (!f.who.trim())
      out.push(`face "${f.id}" doesn't say who sees it`)
    if (f.shows.length > 1 && f.shows.some(d => d.type === 'nothing'))
      out.push(`face "${f.id}": 'nothing' stands alone`)
  }
  for (const d of devices) {
    if (d.type === 'signal') {
      const lamps = d.lamps ?? DEFAULT_LAMPS
      if (!lamps.length || lamps.length > 5)
        out.push(`"${d.id}" needs one to five lamps`)
      twice(`lamp on "${d.id}"`, lamps)
      for (const l of lamps) {
        const p = lampParts(l, d)
        if (!COLORS.includes(p.color) || !SYMBOLS.includes(p.symbol))
          out.push(`"${d.id}": no such lamp "${l}"`)
      }
    }
    const bad = d.type === 'sign' && checkSign(d.sign)
    if (bad)
      out.push(`"${d.id}": ${bad}`)
  }
  c.steps.forEach((s, i) => {
    const at = `step ${i + 1} ("${s.id}")`
    if (!s.means.trim())
      out.push(`${at} doesn't say what it means`)
    else if (!/[.!?]$/.test(s.means) || /[.!?]\s+[A-Z]/.test(s.means))
      out.push(`${at}: "means" is one sentence with its period`)
    for (const id of Object.keys(s.now ?? {})) {
      const d = devices.find(x => x.id === id)
      if (!d)
        out.push(`${at} names "${id}", which no face shows`)
      else if (!hasState(d))
        out.push(`${at}: "${id}" never changes, so leave it out of \`now\``)
    }
    for (const d of devices.filter(hasState)) {
      const st = s.now?.[d.id]
      if (st === undefined) {
        out.push(`${at} doesn't say what "${d.id}" shows`)
        continue
      }
      for (const one of isThen(st) ? [st.first, st.then] : [st]) {
        const bad = checkState(d, one)
        if (bad)
          out.push(`${at}: "${d.id}" ${bad}`)
      }
    }
  })
  return out
}
