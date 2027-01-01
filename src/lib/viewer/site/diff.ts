// "What changed" between two versions of a site: everything with a label, by
// id. The marks are the part ids compile.ts gives ('area:shop', 'row:cars').
import type { Change, Units } from '../types'
import type { P, SiteArea, SiteConfig, SiteThing } from './types'
import { formatLength } from '../state'
import { routeLength } from './compile'
import { walkText } from './labels'
import { formatInches } from '../junction/inches'
import { planRamp } from './corners'
import { boundsOf, gangwaySlope, KIT_THINGS, planFilter, planRow, pointsOf, shapeOf } from './plan'

interface Item { /** What it is matched by. */ key: string, marks: string[], label: string, moved?: string, /** What it is measured by: a size, a count. */ size?: string, spot: string, order: number }

const round = (n: number) => Math.round(n * 10) / 10
/** "7 by 34 ft": the short side first. */
function sizeOf(a: SiteArea, units: Units): string {
  const [, , w, h] = boundsOf(shapeOf(a))
  const slope = gangwaySlope(a)
  if (slope !== undefined)
    return `${formatLength(round(Math.max(w, h)), units)} long at a ${slope}% slope`
  const [s, l] = [Math.min(w, h), Math.max(w, h)].map(round)
  return `${formatLength(s, units).replace(/ \w+$/, '')} by ${formatLength(l, units)}`
}
/** What is worth telling about one big thing: a train's cars, how long a fence or a ferry is. */
function kitSize(cfg: SiteConfig, t: SiteThing, units: Units): string | undefined {
  if (t.type === 'train')
    return `${t.cars ?? 1} ${t.cars && t.cars > 1 ? 'cars' : 'car'}`
  const long = Math.max(...cfg.kit!.size(t))
  return long > 5 && t.size ? formatLength(round(long), units) : undefined
}
const many = (t: SiteThing) => pointsOf(t).length
const at = (p: P) => p.map(round).join()

/** Rows and things that share a label in one version are told as one: "Parking: 36 to 46 spaces". */
const shared = (...lists: ({ label?: string }[] | undefined)[]) => new Set(lists.flatMap(l => (l ?? []).map(x => x.label).filter((x, i, a): x is string => !!x && a.indexOf(x) !== i)))

function items(cfg: SiteConfig, units: Units, together: Set<string>, painted: boolean): Map<string, Item> {
  const out = new Map<string, Item>()
  const put = (i: Omit<Item, 'key' | 'marks'> & { mark: string }, key = i.mark) => out.set(key, { ...i, key, marks: [i.mark] })
  for (const a of cfg.areas ?? []) {
    if (a.label)
      put({ mark: `area:${a.id}`, label: a.label, moved: a.moved, size: sizeOf(a, units), spot: at(boundsOf(shapeOf(a)).slice(0, 2) as P), order: a.type === 'building' ? 0 : 1 })
  }
  for (const c of cfg.corners ?? []) {
    if (c.label)
      put({ mark: `corner:${c.id}`, label: c.label, moved: c.moved, spot: at(c.at), order: 1 })
    if (c.measure || c.label)
      put({ mark: `corner:${c.id}`, label: 'Corner radius', size: formatLength(c.radius, units), spot: '', order: 1 }, `radius:${c.id}`)
    if (c.apron?.label)
      put({ mark: `apron:${c.id}`, label: c.apron.label, spot: '', order: 1 })
  }
  for (const r of cfg.ramps ?? []) {
    if (!r.label)
      continue
    const key = `ramp:${together.has(r.label) ? r.label : r.id}`
    const q = out.get(key)
    if (q && together.has(r.label)) {
      q.marks.push(`ramp:${r.id}`)
      q.size = `${Number.parseInt(q.size!) + 1}`
      continue
    }
    put({ mark: `ramp:${r.id}`, label: r.label, moved: r.moved, size: together.has(r.label) ? '1' : `${Math.round(planRamp(r).slope * 10) / 10}% slope`, spot: `${at(r.at)}${r.up}`, order: 2 }, key)
  }
  for (const r of cfg.rows ?? []) {
    if (r.label) {
      const p = planRow(r)
      const key = `row:${together.has(r.label) ? r.label : r.id}`
      const q = out.get(key)
      if (q && together.has(r.label)) {
        q.marks.push(`row:${r.id}`)
        q.size = `${Number.parseInt(q.size!) + p.n} ${p.counts}`
        continue
      }
      put({ mark: `row:${r.id}`, label: r.label, moved: r.moved, size: `${p.n} ${p.counts}`, spot: `${at(r.at)}${r.facing}`, order: 2 }, key)
    }
  }
  for (const t of cfg.things ?? []) {
    if (t.label) {
      const n = many(t)
      const key = `thing:${together.has(t.label) ? t.label : t.id}`
      const old = out.get(key)
      if (old && together.has(t.label)) {
        old.marks.push(`thing:${t.id}`)
        old.size = `${Number.parseInt(old.size!) + n}`
        continue
      }
      const size = n > 1 || together.has(t.label) ? `${n}` : t.type === 'shelter' ? `${formatLength(t.depth ?? 5, units).replace(/ \w+$/, '')} by ${formatLength(t.size ?? 11, units)}` : KIT_THINGS.has(t.type) && cfg.kit ? kitSize(cfg, t, units) : undefined
      put({ mark: `thing:${t.id}`, label: t.label, moved: t.moved, size: size ?? '1', spot: pointsOf(t).map(at).join(';'), order: 4 }, key)
    }
  }
  for (const c of cfg.cables ?? []) {
    if (c.label)
      put({ mark: `cable:${c.id}`, label: c.label, moved: c.moved, size: `${c.towers?.length ?? 0} ${c.towers?.length === 1 ? 'tower' : 'towers'}`, spot: c.line.map(at).join(';'), order: 3 })
  }
  for (const f of cfg.filters ?? []) {
    if (f.label)
      put({ mark: `filter:${f.id}`, label: f.label, moved: f.moved, size: `${f.count}`, spot: at(f.from), order: 3 })
    if (f.label || f.measure)
      put({ mark: `filter:${f.id}`, label: f.measure || 'Clear gap', size: formatLength(round(planFilter(f).gap), units), spot: '', order: 3 }, `gap:${f.id}`)
  }
  for (const s of cfg.streets ?? []) {
    for (const f of s.features ?? []) {
      if (f.label)
        put({ mark: `feature:${s.id}.${f.id}`, label: f.label, size: [f.length && formatLength(f.length, units), painted && (f.marking?.style === 'lines' ? 'two lines' : 'bars')].filter(Boolean).join(' of ') || undefined, spot: '', order: 3 })
    }
    for (const q of s.segments) {
      if (q.label && q.width > 0.05)
        put({ mark: `strip:${s.id}.${q.id}`, label: q.label, size: formatLength(q.width, units), spot: '', order: 3 })
    }
  }
  return out
}

export function diffSites(current: SiteConfig, previous: SiteConfig, units: Units): Change[] {
  const lines: { kind: Change['kind'], text: string, marks: string[], order: number }[] = []
  const put = (order: number, kind: Change['kind'], text: string, ...marks: string[]) => {
    const same = lines.find(l => l.text === text && l.kind === kind)
    if (same)
      same.marks.push(...marks)
    else
      lines.push({ kind, text, marks, order })
  }
  const together = shared(current.rows, previous.rows, current.ramps, previous.ramps, current.things, previous.things)
  /** Whether how crosswalks are painted is part of the story. */
  const painted = [current, previous].some(c => c.streets?.some(s => s.features?.some(f => f.marking)))
  const [now, was] = [items(current, units, together, painted), items(previous, units, together, painted)]
  /** How many places a new row brings is worth saying; a new thing's size or number is not. */
  const tail = (i: Item) => i.size && i.key.startsWith('row:') ? `, ${i.size}` : ''
  for (const i of now.values()) {
    const q = was.get(i.key)
    if (!q) {
      put(i.order, 'added', `Added: ${i.label}${tail(i)}`, ...i.marks)
      continue
    }
    const bits: string[] = []
    if (q.label !== i.label)
      bits.push(`now ${lower(i.label)}`)
    if (q.size && i.size && q.size !== i.size)
      bits.push(fromTo(q.size, i.size))
    if (i.moved && i.spot !== q.spot)
      bits.push(i.moved)
    if (bits.length)
      put(i.order, 'changed', `${q.label}: ${bits.join(', ')}`, ...i.marks)
  }
  for (const q of was.values()) {
    if (!now.has(q.key))
      put(q.order + 5, 'removed', `Removed: ${q.label}${tail(q)}`, ...q.marks)
  }
  for (const r of current.routes ?? []) {
    const q = previous.routes?.find(x => x.id === r.id)
    const [a, b] = [q, r].map(x => x?.measure ? walkText(routeLength(x.line), units) : '')
    if (a && b && a !== b)
      put(4.5, 'changed', `${r.label}: ${fromTo(a, b)}`, `route:${r.id}`)
  }
  for (const s of current.spans ?? []) {
    const q = previous.spans?.find(x => x.id === s.id)
    const [a, b] = [q, s].map(x => x && (x.inches ? formatInches(Math.hypot(x.to[0] - x.from[0], x.to[1] - x.from[1]), units) : formatLength(round(Math.hypot(x.to[0] - x.from[0], x.to[1] - x.from[1])), units)))
    if (s.label && a && b && a !== b)
      put(4.5, 'changed', `${s.label}: ${fromTo(a, b)}`, `span:${s.id}`)
  }
  return lines.sort((a, b) => a.order - b.order).map((l, i) => ({ n: i + 1, kind: l.kind, text: l.text, segments: [], marks: l.marks }))
}
/** "24 spaces", "18 spaces" -> "24 to 18 spaces"; sizes in two directions keep both units. */
const fromTo = (a: string, b: string) => {
  const unit = b.match(/ [a-z/]+$/)?.[0]
  return `${unit && a.endsWith(unit) && !/ by | long /.test(a) ? a.slice(0, -unit.length) : a} to ${b}`
}
const lower = (s: string) => /^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s
