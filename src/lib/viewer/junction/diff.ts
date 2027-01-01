// "What changed", from the parts the renderer really drew (scene.ts), so the
// list can't disagree with the picture.
import type { Change, Units } from '../types'
import type { Fact, Part } from './scene'
import type { IntersectionConfig } from './types'
import { formatLength } from '../state'
import { compile } from './compile'

/** The leg a part belongs to: 'crosswalk:E' and 'strip:E:walk-l' both belong to 'leg:E'. */
const legOf = (id: string) => id.replace(/^(.*\.)?[^:.]+:([A-Z]+).*$/, (_, piece, leg) => `${piece ?? ''}leg:${leg}`)

export function factText(f: Fact, units: Units): string {
  return f.ft !== undefined ? formatLength(f.ft, units) : f.text ?? ''
}
const tail = (p: Part, units: Units) => {
  const f = p.facts.find(x => x.show || !x.name)
  const t = f && factText(f, units)
  return t ? `, ${t}` : ''
}

export function diffJunctions(current: IntersectionConfig, previous: IntersectionConfig, units: Units): Change[] {
  if (current.changes)
    return current.changes.map((c, i) => ({ n: i + 1, kind: c.kind, text: c.text, segments: [], marks: c.marks ?? [] }))
  const [now, was] = [current, previous].map(c => new Map(compile(c).scene.parts.map(p => [p.id, p] as const)))
  const groups = new Map<string, { kind: Change['kind'], ids: string[], parts: Part[], say: (name: string, many: boolean) => string }>()
  const put = (kind: Change['kind'], p: Part, key: string, say: (name: string, many: boolean) => string) => {
    const k = `${kind}|${p.label}|${key}`
    const g = groups.get(k)
    if (g) {
      g.ids.push(p.id)
      g.parts.push(p)
    }
    else {
      groups.set(k, { kind, ids: [p.id], parts: [p], say })
    }
  }
  const lost = (id: string, other: Map<string, Part>) => id.includes(':') && !id.includes('leg:') && /:[NESW]{1,2}(?::|$)/.test(id) && !/^(?:.*\.)?(?:corner|island|apron):/.test(id) && !other.has(legOf(id))
  for (const p of now.values()) {
    if (lost(p.id, was))
      continue
    const q = was.get(p.id)
    if (!q) {
      put('added', p, tail(p, units), name => `Added: ${name}${tail(p, units)}`)
      continue
    }
    const bits = p.facts.flatMap((f) => {
      const g = q.facts.find(x => x.name === f.name)
      const [a, b] = [g && factText(g, units), factText(f, units)]
      return a && b && a !== b ? [`${f.name ? `${f.name} ` : ''}${a} to ${b}`] : []
    })
    const renamed = q.label !== p.label
    if (bits.length || renamed)
      put('changed', p, `${q.label}|${bits.join()}`, (name, many) => `${renamed && many ? q.many ?? q.label : renamed ? q.label : name}: ${[...(renamed ? [`now ${lower(name)}`] : []), ...bits].join(', ')}`)
  }
  for (const q of was.values()) {
    if (!now.has(q.id) && !lost(q.id, now))
      put('removed', q, tail(q, units), name => `Removed: ${name}${tail(q, units)}`)
  }
  // Corners of the same radius, only named for another spot (a side road
  // split by islands, say), are not news: don't list them as added and removed.
  for (const [k, g] of [...groups]) {
    const twin = k.replace(/^added\|/, 'removed|')
    if (g.kind === 'added' && groups.has(twin) && g.ids.every(id => /^(?:.*\.)?corner:/.test(id))) {
      groups.delete(k)
      groups.delete(twin)
    }
  }
  // The junction itself first, then what each street gained or lost.
  const strip = (g: { ids: string[] }) => g.ids.every(id => id.includes('strip:')) ? 1 : 0
  return [...groups.values()].sort((a, b) => strip(a) - strip(b)).map((g, i) => {
    const many = g.parts.length > 1 && !strip(g)
    return { n: i + 1, kind: g.kind, text: g.say(many ? g.parts[0].many ?? g.parts[0].label : g.parts[0].label, many), segments: [], marks: g.ids } as Change
  })
}
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)
