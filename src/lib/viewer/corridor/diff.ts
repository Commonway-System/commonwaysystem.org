import { featureLabel, segmentLabel } from '../geometry'
import { formatLength } from '../state'
import type { Change, Segment, StreetFeature, Units } from '../types'
import { lengthText } from './layout'
import type { CorridorConfig, RoadSign, Stretch } from './types'

// What changed between two corridors, by id: one entry to a stretch, with its
// speed, length and strips together, then what stands in or across the road.
// Marks explain the drawing rather than change the road, so they never count.
// `marks` names what gets the number: 'stretch:<id>' (beside its name),
// 'feature:<id>', 'island:<stretch>', 'circle:<stretch>', 'sign:<id>'.

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)
const signWords = (s: RoadSign) => s.type === 'town' ? 'town sign' : s.type === 'speed-ahead' ? `Reduced Speed Limit Ahead sign (${s.mph} mph)` : `${s.mph} mph speed limit sign`

/** "11 ft", "10 ft" -> "11 to 10 ft". */
const fromTo = (a: string, b: string) => {
  const unit = b.match(/ [a-z/]+$/)?.[0]
  return `${unit && a.endsWith(unit) ? a.slice(0, -unit.length) : a} to ${b}`
}
/** Strips people walk, ride, drive or park on, and the median between them. */
const USED = new Set<Segment['type']>(['sidewalk', 'path', 'shared-zone', 'bike-lane', 'protected-bike-lane', 'parking', 'shoulder', 'travel-lane', 'turn-lane', 'transit-lane', 'platform', 'median'])

export function diffCorridors(current: CorridorConfig, previous: CorridorConfig, units: Units): Change[] {
  const lines: { kind: Change['kind'], text: string, marks: string[], order: number }[] = []
  const put = (order: number, kind: Change['kind'], text: string, ...marks: string[]) => {
    const same = lines.find(l => l.text === text && l.kind === kind)
    if (same)
      same.marks.push(...marks)
    else
      lines.push({ kind, text, marks, order })
  }
  const byId = <T extends { id: string }>(list: T[] | undefined) => new Map((list ?? []).map(x => [x.id, x] as const))
  const compare = <T extends { id: string }>(order: number, now: T[] | undefined, was: T[] | undefined, words: (x: T) => string, mark: (x: T) => string, look: (x: T) => unknown, quiet = false) => {
    const [a, b] = [byId(now), byId(was)]
    for (const x of a.values()) {
      const old = b.get(x.id)
      if (!old)
        put(order, 'added', `Added: ${words(x)}`, mark(x))
      else if (!quiet && JSON.stringify(look(x)) !== JSON.stringify(look(old)))
        put(order, 'changed', words(x) === words(old) ? `Changed: ${words(x)}` : `${words(old).replace(/^./, c => c.toUpperCase())}: now ${words(x)}`, mark(x))
    }
    for (const x of b.values()) {
      if (!a.has(x.id))
        put(order, 'removed', `Removed: ${words(x)}`)
    }
  }
  const nameIn = (c: CorridorConfig, s: Stretch): string => {
    if (s.name)
      return s.name
    const i = c.stretches.indexOf(s)
    const [before, after] = [c.stretches.slice(0, i).findLast(q => q.name), c.stretches.slice(i + 1).find(q => q.name)]
    return s.circle ? 'Roundabout' : before ? `Stretch after ${before.name}` : after ? `Stretch before ${after.name}` : 'This road'
  }
  const mph = (s: Stretch) => units === 'm' && s.kmh ? `${s.kmh} km/h` : s.speed ? `${s.speed} mph` : ''

  // What people use across a stretch, by its label, and its trees. Grass, ditches,
  // buffers and edges change along with it, so listing them would bury the rest.
  const across = (c: CorridorConfig, s: Stretch) => {
    const m = new Map<string, { type: Segment['type'], n: number, widths: number[] }>()
    const count = (k: string, type: Segment['type'], w: number) => {
      const e = m.get(k) ?? { type, n: 0, widths: [] }
      m.set(k, { ...e, n: e.n + 1, widths: [...e.widths, w] })
    }
    for (const q of c.segments) {
      const w = s.widths?.[q.id] ?? q.width
      if (w < 0.05)
        continue
      if (USED.has(q.type))
        count(q.type === 'travel-lane' && !q.label ? 'Lane' : segmentLabel(q), q.type, w)
      if (!s.bare?.includes(q.id) && q.items?.some(x => x.type === 'tree'))
        count('Tree', 'furnishing', 0)
    }
    return m
  }
  const many = (k: string, n: number) => lower(n > 1 && !k.endsWith('s') ? `${k}s` : k)
  /** "11 ft", or "11 and 12 ft" where they differ. */
  const say = (ws: number[]) => {
    const all = [...new Set([...ws].sort((p, q) => p - q).map(w => formatLength(Math.round(w * 10) / 10, units)))]
    const unit = all.at(-1)!.match(/ [a-z]+$/)?.[0] ?? ''
    return all.every(x => x.endsWith(unit)) ? all.map(x => x.slice(0, unit ? -unit.length : undefined)).join(' and ') + unit : all.join(' and ')
  }
  /** "Curbs, sidewalks, trees added", "lanes 11 to 10 ft", "lanes now 11 and 12 ft", "parking lane removed". */
  const strips = (s: Stretch, old: Stretch): string[] => {
    if (s.circle || old.circle)
      return []
    const [a, b] = [across(current, s), across(previous, old)]
    const added = [...a].filter(([k]) => !b.has(k)).map(([k, x]) => many(k, x.n))
    const removed = [...b].filter(([k]) => !a.has(k)).map(([k, x]) => many(k, x.n))
    if (!!s.curbless !== !!old.curbless)
      (s.curbless ? removed : added).unshift('curbs')
    const changed = [...a].flatMap(([k, x]) => {
      const y = b.get(k)
      if (!y || x.type === 'furnishing')
        return []
      const n = x.n === y.n ? '' : x.type.endsWith('-lane') && x.type !== 'bike-lane' ? `${y.n} to ${x.n} ${many(k, 2)}` : `${many(k, x.n)} on ${x.n === 1 ? 'one side' : 'both sides'}`
      const [now, then] = [say(x.widths), say(y.widths)]
      return [n, now === then ? '' : `${many(k, x.n)} ${`${then}${now}`.includes(' and ') ? `now ${now}` : fromTo(then, now)}`].filter(Boolean)
    })
    return [added.length ? `${added.join(', ')} added` : '', changed.join(', '), removed.length ? `${removed.join(', ')} removed` : ''].filter(Boolean)
  }

  const was = byId(previous.stretches)
  for (const s of current.stretches) {
    const old = was.get(s.id)
    const mark = `stretch:${s.id}`
    const name = nameIn(current, s)
    if (!old) {
      put(0, 'added', `Added: ${[lower(name), mph(s), lengthText(s, units)].filter(Boolean).join(', ')}`, mark)
      continue
    }
    const bits: string[] = []
    if (mph(s) !== mph(old))
      bits.push(mph(s) && mph(old) ? fromTo(mph(old), mph(s)) : mph(s) ? `now ${mph(s)}` : 'speed now changing')
    const [a, b] = [lengthText(old, units), lengthText(s, units)]
    if (a !== b)
      bits.push(a && b ? fromTo(a, b) : b ? `now ${b}` : 'length no longer given')
    bits.push(...strips(s, old))
    if (bits.length)
      put(0, 'changed', `${name}: ${bits.join('; ')}`, mark)
  }
  const now = byId(current.stretches)
  for (const s of previous.stretches) {
    if (!now.has(s.id))
      put(0, 'removed', `Removed: ${lower(nameIn(previous, s))}`)
  }

  const circles = (c: CorridorConfig) => c.stretches.filter(s => s.circle).map(s => ({ id: s.id, d: s.circle!.diameter ?? 120 }))
  compare(1, circles(current), circles(previous), x => `roundabout, ${formatLength(x.d, units)} across`, x => `circle:${x.id}`, x => x.d)
  const islands = (c: CorridorConfig) => c.stretches.filter(s => s.island).map(s => ({ id: s.id, w: s.island!.width, text: s.island!.label }))
  compare(1, islands(current), islands(previous), x => `${lower(x.text ?? 'Island that shifts drivers')}, ${formatLength(x.w, units)} wide`, x => `island:${x.id}`, x => x.w)
  const features = (c: CorridorConfig) => c.stretches.flatMap(s => s.features ?? []).filter(f => f.label !== '')
  // A feature that isn't named on the drawing (a table under a named crosswalk) isn't listed.
  compare(2, features(current), features(previous), (f: StreetFeature) => lower(f.label || featureLabel(f)), f => `feature:${f.id}`, f => [f.type, f.length])
  // The same sign with another number on it says only the number.
  const signs = byId(previous.signs)
  const kept = (current.signs ?? []).filter((s) => {
    const old = signs.get(s.id)
    const same = !!old && old.type === s.type && !!old.mph && !!s.mph && old.mph !== s.mph
    // A limit sign's new number is news only where its stretch hasn't already said so.
    const told = s.type === 'speed' && lines.some(l => l.marks.includes(`stretch:${s.in}`) && /mph|km/.test(l.text))
    if (same && !told)
      put(3, 'changed', `${s.type === 'speed' ? 'Speed limit' : 'Reduced Speed Limit Ahead'} sign: ${fromTo(`${old.mph} mph`, `${s.mph} mph`)}`, `sign:${s.id}`)
    return !same
  })
  compare(3, kept, (previous.signs ?? []).filter(s => kept.some(q => q.id === s.id) || !current.signs?.some(q => q.id === s.id)), signWords, s => `sign:${s.id}`, s => [s.type, s.mph])

  return lines.sort((p, q) => p.order - q.order).map((l, i): Change => ({ n: i + 1, kind: l.kind, text: l.text, segments: [], marks: l.marks }))
}
