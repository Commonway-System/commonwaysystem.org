import { formatDistance } from '../state'
import type { Change, Units } from '../types'
import { compileNetwork, measureNetwork } from './compile'
import type { Area, NetworkConfig, Way, WayKind } from './types'

// What changed between two maps: ways, filters and areas by id, then the two
// trip distances. Things that changed the same way share one line and one
// number ("Added: 10 walking and biking paths"). `marks` names what the map
// lights up: 'way:<id>', 'filter:<id>', 'area:<id>', 'trip:car', 'trip:walk'.

/** What each kind is called, one and many. Also the legend's words. */
export const WAY_WORDS: Record<WayKind, [string, string]> = {
  freeway: ['freeway', 'freeways'],
  arterial: ['arterial', 'arterials'],
  collector: ['collector', 'collectors'],
  local: ['local street', 'local streets'],
  living: ['living street', 'living streets'],
  pedestrian: ['pedestrian street', 'pedestrian streets'],
  path: ['walking and biking path', 'walking and biking paths'],
  rail: ['rail line', 'rail lines'],
}
export const AREA_WORDS: Record<Area['kind'], [string, string]> = {
  park: ['park', 'parks'],
  water: ['water', 'areas of water'],
  square: ['square', 'squares'],
  cell: ['area with no through cars', 'areas with no through cars'],
  dense: ['area with more homes and jobs', 'areas with more homes and jobs'],
  cap: ['freeway cap with a park', 'freeway caps with parks'],
  freed: ['freed land for homes or a park', 'areas of freed land for homes or a park'],
}
/** A line in the street, as "What changed" and the legend say it. */
export const IN_STREET_WORDS: Record<NonNullable<Way['inStreet']>, string> = {
  'bus': 'bus lanes of its own',
  'bus-shared': 'buses sharing the lanes with cars',
  'train': 'tracks of its own for trains',
  'train-shared': 'trains sharing the lanes with cars',
}
export const TRIP_WORDS = { car: 'By car', walk: 'Walking or biking' }

export function diffNetworks(current: NetworkConfig, previous: NetworkConfig, units: Units): Change[] {
  const groups = new Map<string, { kind: Change['kind'], marks: string[], names: string[], words: [string, string], say: (name: string) => string }>()
  const put = (kind: Change['kind'], key: string, mark: string, name: string | undefined, words: [string, string], say: (name: string) => string) => {
    const g = groups.get(`${kind}|${key}`) ?? { kind, marks: [], names: [], words, say }
    groups.set(`${kind}|${key}`, g)
    g.marks.push(mark)
    if (name)
      g.names.push(name)
  }
  /** "10 walking and biking paths", or "Elm Street (local street)" for a single one with a name of its own. */
  const nameOf = (g: { marks: string[], names: string[], words: [string, string] }) => {
    if (g.marks.length > 1)
      return `${g.marks.length} ${g.words[1]}`
    const [own, word] = [g.names[0], g.words[0]]
    // A name that already says what it is ("New path", "Freeway") needs no more.
    return !own ? word : own.toLowerCase().includes(word.split(' ').at(-1)!) && !word.endsWith('street') ? own : `${own} (${word})`
  }
  const byId = <T extends { id: string }>(list: T[] | undefined) => new Map((list ?? []).map(x => [x.id, x] as const))
  const shape = (x: { points: unknown, curve?: boolean, closed?: boolean }) => JSON.stringify([x.points, !!x.curve, !!x.closed])
  const added = (name: string) => `Added: ${name}`
  const removed = (name: string) => `Removed: ${name}`

  const [ways, were] = [byId(current.ways), byId(previous.ways)]
  const called = (list: Map<string, Way>, ids: string[] = []) => [...new Set(ids.map(id => list.get(id)).map(w => w?.label ?? (w ? `the ${WAY_WORDS[w.kind][0]}` : '')))].filter(Boolean).join(' and ')
  for (const w of ways.values()) {
    const old = were.get(w.id)
    const words = WAY_WORDS[w.kind]
    if (!old) {
      const past = w.under?.length ? ` under ${called(ways, w.under)}` : w.over?.length ? ` over ${called(ways, w.over)}` : ''
      const transit = w.transit ? ', with buses or trains' : w.inStreet ? `, with ${IN_STREET_WORDS[w.inStreet]}` : ''
      put('added', `${w.kind}${past}${transit}`, `way:${w.id}`, w.label, words, name => `Added: ${name}${past}${transit}`)
      continue
    }
    const bits: string[] = []
    if (old.kind !== w.kind)
      bits.push(`now %${w.kind}`)
    const turned = shape({ ...old, points: [...old.points].reverse() }) === shape(w)
    // A dead end carried on to another street: "no longer a dead end" says it.
    if (shape(old) !== shape(w) && !turned && !(old.deadEnd && !w.deadEnd))
      bits.push('new line on the map')
    if (!!old.oneWay !== !!w.oneWay)
      bits.push(w.oneWay ? 'now one-way for cars' : 'now two-way')
    else if (w.oneWay && turned)
      bits.push('one-way for cars the other way')
    if ((old.deadEnd ?? '') !== (w.deadEnd ?? ''))
      bits.push(w.deadEnd ? 'now a dead end for cars' : 'no longer a dead end')
    for (const [now, was, word] of [[w.under, old.under, 'under'], [w.over, old.over, 'over']] as const) {
      const [a, b] = [now?.filter(id => !was?.includes(id)), was?.filter(id => !now?.includes(id) && ways.has(id))]
      if (a?.length)
        bits.push(`now goes ${word} ${called(ways, a)}`)
      if (b?.length)
        bits.push(`no longer goes ${word} ${called(ways, b)}`)
    }
    if (!!old.transit !== !!w.transit)
      bits.push(w.transit ? 'now with buses or trains' : 'no longer with buses or trains')
    if (old.inStreet !== w.inStreet)
      bits.push(w.inStreet ? `now with ${IN_STREET_WORDS[w.inStreet]}` : 'no longer with buses or trains')
    if (!!old.fireRoute !== !!w.fireRoute)
      bits.push(w.fireRoute ? 'now %fire' : 'no longer a fire route')
    if (bits.length)
      put('changed', `${old.kind}|${bits.join()}`, `way:${w.id}`, old.label, WAY_WORDS[old.kind], name => `${name}: ${bits.join(', ')}`)
  }
  for (const w of were.values()) {
    if (!ways.has(w.id))
      put('removed', w.kind, `way:${w.id}`, w.label, WAY_WORDS[w.kind], removed)
  }

  const [filters, filtersWere] = [byId(current.filters), byId(previous.filters)]
  const FILTER: [string, string] = ['filter, closed to cars', 'filters, closed to cars']
  for (const f of filters.values()) {
    const old = filtersWere.get(f.id)
    if (!old)
      put('added', 'filter', `filter:${f.id}`, undefined, FILTER, added)
    else if (String(old.at) !== String(f.at))
      put('changed', 'filter', `filter:${f.id}`, undefined, ['filter', 'filters'], name => `${name}: moved`)
  }
  for (const f of filtersWere.values()) {
    if (!filters.has(f.id))
      put('removed', 'filter', `filter:${f.id}`, undefined, FILTER, removed)
  }

  const [stations, stationsWere] = [byId(current.stations), byId(previous.stations)]
  const STATION: [string, string] = ['station', 'stations']
  const SIGNAL: [string, string] = ['crossing with a signal', 'crossings with a signal']
  for (const s of stations.values()) {
    const old = stationsWere.get(s.id)
    const own = `Station ${s.name}`
    if (!old)
      put('added', 'station', `station:${s.id}`, own, STATION, added)
    else if (String(old.at) !== String(s.at))
      put('changed', 'station', `station:${s.id}`, own, STATION, name => `${name}: moved`)
    if (s.signal && !old?.signal)
      put('added', 'signal', `signal:${s.id}`, undefined, SIGNAL, added)
    else if (!s.signal && old?.signal)
      put('removed', 'signal', `signal:${s.id}`, undefined, SIGNAL, removed)
  }
  for (const s of stationsWere.values()) {
    if (!stations.has(s.id))
      put('removed', 'station', `station:${s.id}`, `Station ${s.name}`, STATION, removed)
  }

  const [areas, areasWere] = [byId(current.areas), byId(previous.areas)]
  for (const a of areas.values()) {
    const old = areasWere.get(a.id)
    if (!old)
      put('added', `area|${a.kind}`, `area:${a.id}`, a.label, AREA_WORDS[a.kind], added)
    else if (old.kind !== a.kind)
      put('changed', `area|${old.kind}|${a.kind}`, `area:${a.id}`, old.label, AREA_WORDS[old.kind], name => `${name}: now ${AREA_WORDS[a.kind][0]}`)
    else if (shape(old) !== shape(a))
      put('changed', `area|${a.kind}|shape`, `area:${a.id}`, a.label, AREA_WORDS[a.kind], name => `${name}: new shape`)
  }
  for (const a of areasWere.values()) {
    if (!areas.has(a.id))
      put('removed', `area|${a.kind}`, `area:${a.id}`, a.label, AREA_WORDS[a.kind], removed)
  }

  const out: Omit<Change, 'n'>[] = [...groups.values()].map((g) => {
    const many = g.marks.length > 1
    // "4 local streets: now living streets", but "Elm Street (local street): now a living street".
    const text = g.say(nameOf(g)).replace('%fire', many ? 'fire routes kept clear' : 'a fire route kept clear').replace(/%(\w+)/, (_, k: WayKind) => many ? WAY_WORDS[k][1] : `${/^[aeiou]/.test(k) ? 'an' : 'a'} ${WAY_WORDS[k][0]}`)
    return { kind: g.kind, text: /: \w/.test(text) ? text.charAt(0).toUpperCase() + text.slice(1) : text, segments: [], marks: g.kind === 'removed' ? [] : g.marks }
  })

  const [a, b] = [measureNetwork(current), measureNetwork(previous)]
  const trip = (n: NetworkConfig) => !!(compileNetwork(n).from && compileNetwork(n).to)
  if (trip(current) && trip(previous)) {
    for (const [key, now, was] of [['car', a.car, b.car], ['walk', a.walkBike, b.walkBike]] as const) {
      if (key === 'car' && (current.trip?.walkOnly || previous.trip?.walkOnly))
        continue
      const [x, y] = [now, was].map(d => d === undefined ? undefined : formatDistance(d, units))
      if (x === y)
        continue
      const text = !x ? `${TRIP_WORDS[key]}: no way through now, ${y} before` : !y ? `${TRIP_WORDS[key]}: now ${x}, no way through before` : `${TRIP_WORDS[key]}: ${y} to ${x}`
      out.push({ kind: 'changed', text, segments: [], marks: [`trip:${key}`] })
    }
  }
  return out.map((c, i) => ({ n: i + 1, ...c }))
}
