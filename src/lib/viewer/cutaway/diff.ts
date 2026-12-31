import type { Change, Units } from '../types'
import { bedsOf, compileCutaway, formatHeight, formatSpan, formatVolume, slopeText, volumeOf } from './compile'
import type { CutawayConfig, CutawayThing, GroundPiece, Structure } from './types'

// What changed between two side views, by id, for everything with a label:
// ground, buildings with their floors and liners, things (counted where they
// share a name), and measurements that nothing else explains. `marks` names
// what gets the number: 'ground:<id>', 'structure:<id>',
// 'room:<structure>/<floor or liner>', 'thing:<id>', 'height:<id>', 'span:<id>'.

type Floor = Structure['floors'][number]

/** Lower case for use inside a sentence, but "ADA space" stays. */
const lower = (s: string) => /^[A-Z][^A-Z]*(?:\s|$)/.test(s) || s.length === 1 ? s.charAt(0).toLowerCase() + s.slice(1) : s
const GROUND_WORDS: Record<GroundPiece['type'], string> = { 'road': 'roadway', 'parking': 'parking', 'bike-lane': 'a bike lane', 'walk': 'sidewalk', 'platform': 'a platform', 'deck': 'a deck', 'planting': 'planting', 'grass': 'grass', 'track': 'a track', 'floor': 'floor' }
const HUMP_WORDS = { smooth: 'a smooth hump', round: 'a round-topped hump', table: 'a flat-topped table' }
const USE_WORDS: Record<string, string> = { shop: 'shops', home: 'homes', office: 'offices', parking: 'parking', bikes: 'bike parking', open: 'open space' }
const PANEL_WORDS = { 'back': 'a back panel to the ground', 'back-gap': 'a gap under the back panel', 'none': 'no panels' }
const END_WORDS = { blunt: 'a blunt end', buried: 'buried in a slope', terminal: 'an end whose posts snap', cushion: 'a cushion of folding bays' }
/** What a thing's `size` measures. */
const SIZE_WORDS: Partial<Record<CutawayThing['type'], [string, 'height' | 'span']>> = { 'shelter': ['depth', 'span'], 'canopy': ['width', 'span'], 'railing': ['height', 'height'], 'tree': ['height', 'height'], 'planter': ['width', 'span'], 'barrier-block': ['width', 'span'], 'wheel-stop': ['height', 'height'], 'street-light': ['height', 'height'], 'sign': ['panel height', 'height'], 'guardrail': ['height', 'height'], 'concrete-barrier': ['height', 'height'], 'cable-barrier': ['height', 'height'], 'grasses': ['height', 'height'] }

export function diffCutaways(current: CutawayConfig, previous: CutawayConfig, units: Units): Change[] {
  const out: { kind: Change['kind'], text: string, marks: string[] }[] = []
  /** Pairs of figures already given, so a measurement doesn't repeat one. */
  const said = new Set<string>()
  const add = (kind: Change['kind'], text: string, ...marks: string[]) => {
    const same = out.find(c => c.text === text && c.kind === kind)
    if (same)
      same.marks.push(...marks)
    else
      out.push({ kind, text, marks })
  }
  const byId = <T extends { id: string }>(list: T[] = []) => new Map(list.map(x => [x.id, x] as const))
  const high = (z: number) => Math.abs(z) < 0.004 ? 'road level' : z < 0 ? `${formatHeight(-z, units)} below the road` : formatHeight(z, units)
  const fromTo = (a: string, b: string) => {
    said.add(`${a}|${b}`)
    return `${a} to ${b}`
  }

  // ---- Ground
  const [ga, gb] = [byId(current.ground), byId(previous.ground)]
  for (const p of ga.values()) {
    const q = gb.get(p.id)
    if (!p.label)
      continue
    const mark = `ground:${p.id}`
    if (!q) {
      add('added', `Added: ${lower(p.label)}, ${formatSpan(p.width, units)} wide`, mark)
      continue
    }
    const parts: string[] = []
    if (Math.abs(p.width - q.width) > 0.04)
      parts.push(`width: ${fromTo(formatSpan(q.width, units), formatSpan(p.width, units))}`)
    if (Math.abs(p.z - q.z) > 0.004)
      parts.push(`height: ${fromTo(high(q.z), high(p.z))}`)
    if (p.type !== q.type || (p.surface ?? '') !== (q.surface ?? ''))
      parts.push(p.type !== q.type ? `now ${GROUND_WORDS[p.type]}, was ${GROUND_WORDS[q.type]}` : `now ${p.surface ? p.surface.replace('-', ' ') : 'its usual surface'}`)
    const [sp, sq] = [slopeText(p), slopeText(q)]
    if (p.hump?.shape !== q.hump?.shape)
      parts.push(p.hump ? `now ${HUMP_WORDS[p.hump.shape]}` : 'now flat')
    else if (p.hump && q.hump && Math.abs(p.hump.height - q.hump.height) > 0.004)
      parts.push(`height: ${fromTo(formatHeight(q.hump.height, units), formatHeight(p.hump.height, units))}`)
    if (sp !== sq && !(p.hump && !q.hump))
      parts.push(sp && sq ? `slope: ${fromTo(sq, sp)}` : sp ? `now sloped ${sp}, was flat` : 'now flat, was sloped')
    const edges = (x: GroundPiece) => [...new Set([x.curb?.left ?? 'upright', x.curb?.right ?? 'upright'])].filter(s => s !== 'upright').join(' and ')
    if (edges(p) !== edges(q))
      parts.push(edges(p) ? `now a ${edges(p)} edge` : 'now an upright edge')
    if (p.rumble?.kind !== q.rumble?.kind)
      parts.push(p.rumble ? `now ${p.rumble.kind} grooves` : 'loses its grooves')
    if (!!p.warning !== !!q.warning)
      parts.push(p.warning ? 'adds a warning strip' : 'loses its warning strip')
    else if (p.warning && (p.warningDepth ?? 2) !== (q.warningDepth ?? 2))
      parts.push(`warning strip: ${fromTo(formatSpan(q.warningDepth ?? 2, units), formatSpan(p.warningDepth ?? 2, units))}`)
    if (p.channel?.depth !== q.channel?.depth)
      parts.push(!q.channel ? `now a channel ${formatHeight(p.channel!.depth, units)} deep` : !p.channel ? 'now flat, not a channel' : `depth: ${fromTo(formatHeight(q.channel.depth, units), formatHeight(p.channel.depth, units))}`)
    if (p.channel && q.channel && p.channel.bottom !== q.channel.bottom)
      parts.push(`bottom: ${fromTo(formatSpan(q.channel.bottom, units), formatSpan(p.channel.bottom, units))}`)
    if (p.liner !== q.liner && (p.layers && q.layers))
      parts.push(p.liner ? `adds a liner${p.liner === 'sides' ? ' at its sides' : ''}` : 'loses its liner')
    if (p.pipe && q.pipe && p.pipe.size !== q.pipe.size)
      parts.push(`pipe: ${fromTo(formatHeight(q.pipe.size, units), formatHeight(p.pipe.size, units))}`)
    else if (!!p.pipe !== !!q.pipe)
      parts.push(p.pipe ? 'adds a drain pipe' : 'loses its drain pipe')
    if (!!p.soaks !== !!q.soaks)
      parts.push(p.soaks ? 'water now soaks into the ground' : 'water no longer soaks into the ground')
    if (!!p.drain !== !!q.drain)
      parts.push(p.drain ? 'adds a drain channel' : 'loses its drain channel')
    if (parts.length) {
      const [first, ...rest] = parts
      add('changed', `${p.label}${/^(?:width|height|slope):/.test(first) ? ` ${first}` : `: ${first}`}${rest.map(t => `, ${t.replace(':', '')}`).join('')}`, mark)
    }
  }
  for (const q of gb.values()) {
    if (q.label && !ga.has(q.id))
      add('removed', `Removed: ${lower(q.label)}, ${formatSpan(q.width, units)} wide`)
  }

  // ---- Layers under the ground, by piece and id.
  const [na, nb] = [current, previous].map(c => new Map(bedsOf(compileCutaway(c).pieces).map(b => [b.id, b] as const)))
  for (const b of na.values()) {
    const was = nb.get(b.id)
    if (!b.l.label)
      continue
    if (!was)
      add('added', `Added: ${lower(b.l.label)}, ${formatHeight(b.l.depth, units)} deep`, `layer:${b.id}`)
    else if (was.l.what !== b.l.what || was.l.label !== b.l.label)
      add('changed', `${was.l.label ?? 'Layer'}: now ${lower(b.l.label)}${Math.abs(was.l.depth - b.l.depth) > 0.004 ? `, ${fromTo(formatHeight(was.l.depth, units), formatHeight(b.l.depth, units))} deep` : ''}`, `layer:${b.id}`)
    else if (Math.abs(was.l.depth - b.l.depth) > 0.004)
      add('changed', `${b.l.label} depth: ${fromTo(formatHeight(was.l.depth, units), formatHeight(b.l.depth, units))}`, `layer:${b.id}`)
  }
  for (const b of nb.values()) {
    if (b.l.label && !na.has(b.id))
      add('removed', `Removed: ${lower(b.l.label)}, ${formatHeight(b.l.depth, units)} deep`)
  }
  for (const v of current.volumes ?? []) {
    const was = previous.volumes?.find(q => q.id === v.id)
    const [a, b] = [was && formatVolume(volumeOf([...nb.values()], was), units), formatVolume(volumeOf([...na.values()], v), units)]
    if (a && a !== b)
      add('changed', `${v.label ?? 'Soil'}: ${fromTo(a, b)}`, ...v.of.map(id => `layer:${id}`))
  }

  // ---- Buildings
  const [sa, sb] = [byId(current.structures), byId(previous.structures)]
  const name = (s: Structure) => s.label ?? 'Building'
  for (const s of sa.values()) {
    const old = sb.get(s.id)
    if (!old) {
      if (s.label)
        add('added', `Added: ${lower(s.label)}`, `structure:${s.id}`)
      continue
    }
    if (Math.abs(s.width - old.width) > 0.04)
      add('changed', `${name(s)} width: ${fromTo(formatSpan(old.width, units), formatSpan(s.width, units))}`, `structure:${s.id}`)
    if (s.floors.length !== old.floors.length)
      add('changed', `${name(s)}: ${old.floors.length} to ${s.floors.length} floors`, `structure:${s.id}`)
    const [fa, fb] = [byId(s.floors), byId(old.floors)]
    // Floors that go flat (or sloped) together are one change.
    const slopes = (f: Floor, was: Floor) => (f.slope ?? 0) === (was.slope ?? 0) ? '' : !f.slope ? `now flat, was sloped ${Math.abs(was.slope!)}%` : !was.slope ? `now sloped ${Math.abs(f.slope)}%, was flat` : `slope ${Math.abs(was.slope)}% to ${Math.abs(f.slope)}%`
    const together = new Map<string, string[]>()
    for (const f of fa.values()) {
      const was = fb.get(f.id)
      const tilt = was && slopes(f, was)
      if (tilt)
        together.set(tilt, [...together.get(tilt) ?? [], `room:${s.id}/${f.id}`])
    }
    for (const [tilt, marks] of together) {
      if (marks.length < 2)
        together.delete(tilt)
      else
        add('changed', `Floors: ${tilt}`, ...marks)
    }
    for (const f of fa.values()) {
      const was = fb.get(f.id)
      const mark = `room:${s.id}/${f.id}`
      if (!was) {
        if (f.label)
          add('added', `Added: ${lower(f.label)}`, mark)
        continue
      }
      // A floor without a name of its own still counts when its slope or height changes.
      const label = f.label ?? `${USE_WORDS[f.use].replace(/^./, c => c.toUpperCase())} floor`
      const parts: string[] = []
      const tilt = slopes(f, was)
      if (tilt && !together.has(tilt))
        parts.push(tilt)
      if (Math.abs(f.height - was.height) > 0.04)
        parts.push(`height ${fromTo(formatHeight(was.height, units), formatHeight(f.height, units))}`)
      if (f.use !== was.use)
        parts.push(`now ${USE_WORDS[f.use]}, was ${USE_WORDS[was.use]}`)
      if (parts.length)
        add('changed', `${label}: ${parts.join(', ')}`, mark)
    }
    for (const f of fb.values()) {
      if (f.label && !fa.has(f.id) && ![...fa.values()].some(x => x.label === f.label))
        add('removed', `Removed: ${lower(f.label)}`)
    }
    const [la, lb] = [byId(s.liners), byId(old.liners)]
    for (const l of la.values()) {
      const was = lb.get(l.id)
      const label = l.label ?? USE_WORDS[l.use].replace(/^./, c => c.toUpperCase())
      if (!was)
        add('added', `Added: ${lower(label)}`, `room:${s.id}/${l.id}`)
      else if (l.use !== was.use)
        add('changed', `${label}: now ${USE_WORDS[l.use]}, was ${USE_WORDS[was.use]}`, `room:${s.id}/${l.id}`)
      else if (Math.abs(l.width - was.width) > 0.04)
        add('changed', `${label} depth: ${fromTo(formatSpan(was.width, units), formatSpan(l.width, units))}`, `room:${s.id}/${l.id}`)
    }
    for (const l of lb.values()) {
      if (!la.has(l.id))
        add('removed', `Removed: ${lower(l.label ?? USE_WORDS[l.use])}`)
    }
  }
  for (const s of sb.values()) {
    if (s.label && !sa.has(s.id))
      add('removed', `Removed: ${lower(s.label)}`)
  }

  // ---- Things: counted by name, compared by id.
  const [ta, tb] = [byId(current.things), byId(previous.things)]
  const group = (m: Map<string, CutawayThing>, label: string) => [...m.values()].filter(t => t.label === label)
  const labels = [...new Set([...ta.values(), ...tb.values()].flatMap(t => t.label ? [t.label] : []))]
  for (const label of labels) {
    const [a, b] = [group(ta, label), group(tb, label)]
    // A thing kept under a new name is one change, told where its new name comes up.
    const renamed = (m: Map<string, CutawayThing>, t: CutawayThing) => { const q = m.get(t.id); return q?.label && q.label !== label && q.type === t.type ? q : undefined }
    const marks = a.map(t => `thing:${t.id}`)
    if (a.length && !b.length) {
      const was = renamed(tb, a[0])
      if (was)
        add('changed', `${was.label}: now ${lower(label)}`, ...marks)
      else
        add('added', `Added: ${lower(label)}${a.length > 1 ? ` (${a.length})` : ''}`, ...marks)
    }
    else if (b.length && !a.length) {
      if (!renamed(ta, b[0]))
        add('removed', `Removed: ${lower(label)}${b.length > 1 ? ` (${b.length})` : ''}`)
    }
    else if (a.length !== b.length) {
      add('changed', `${label}: ${b.length} to ${a.length}`, ...marks)
    }
    for (const t of a) {
      const was = tb.get(t.id)
      if (!was || was.type !== t.type)
        continue
      const size = SIZE_WORDS[t.type]
      if (size && t.size !== was.size && t.size && was.size) {
        const say = (n: number) => size[1] === 'height' ? formatHeight(n, units) : formatSpan(n, units)
        add('changed', `${label} ${size[0]}: ${fromTo(say(was.size), say(t.size))}`, `thing:${t.id}`)
      }
      if (t.mount !== was.mount && t.mount && was.mount)
        add('changed', `${label}, height of the bottom: ${fromTo(formatHeight(was.mount, units), formatHeight(t.mount, units))}`, `thing:${t.id}`)
      if (!!t.lowerRail !== !!was.lowerRail)
        add('changed', `${label}: ${t.lowerRail ? 'adds' : 'loses'} a lower rail`, `thing:${t.id}`)
      if (t.end !== was.end && t.end && was.label === t.label)
        add('changed', `${label}: now ${END_WORDS[t.end]}`, `thing:${t.id}`)
      if (!!t.bottle !== !!was.bottle)
        add('changed', `${label}: ${t.bottle ? 'adds' : 'loses'} a bottle filler`, `thing:${t.id}`)
      if ((t.spouts?.length ?? 2) !== (was.spouts?.length ?? 2))
        add('changed', `${label}: ${was.spouts?.length ?? 2} to ${t.spouts?.length ?? 2} spout heights`, `thing:${t.id}`)
      if (t.type === 'shelter' && (t.panels ?? 'back') !== (was.panels ?? 'back'))
        add('changed', `${label}: now has ${PANEL_WORDS[t.panels ?? 'back']}`, `thing:${t.id}`)
      if (t.floor !== undefined && was.floor !== undefined && Math.abs(t.floor - was.floor) > 0.004)
        add('changed', `${label} floor height: ${fromTo(formatHeight(was.floor, units), formatHeight(t.floor, units))}`, `thing:${t.id}`)
    }
  }

  // ---- Measurements with a name, where the figures aren't given above.
  for (const [now, was, kind, say] of [[current.heights, previous.heights, 'height', formatHeight], [current.spans, previous.spans, 'span', (ft: number, u: Units) => formatSpan(ft, u)]] as const) {
    const old = byId<{ id: string, from: number, to: number, label?: string }>(was)
    for (const m of (now ?? []) as { id: string, from: number, to: number, label?: string, inches?: boolean }[]) {
      const q = old.get(m.id)
      if (!q || !m.label)
        continue
      const [a, b] = [say(Math.abs(q.to - q.from), units, m.inches), say(Math.abs(m.to - m.from), units, m.inches)]
      if (a !== b && !said.has(`${a}|${b}`))
        add('changed', `${m.label}: ${a} to ${b}`, `${kind}:${m.id}`)
    }
  }
  return out.map((c, i) => ({ n: i + 1, kind: c.kind, text: c.text, segments: [], marks: c.marks }))
}
