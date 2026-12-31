// Turns several streets' own strip lists into the one list a corridor needs,
// plus each stretch's widths, so no width is typed twice:
//
//   const road = joinStreets({ country: rural.segments, town: mainStreet.segments })
//   segments: road.segments
//   stretches: [{ id: 'rural', widths: road.widths.country, ... }, { id: 'town', widths: road.widths.town, ... }]
//
// Strips with the same id are one strip that changes width. If two streets use
// one id for things that look different (a painted lane and an unpainted one,
// a strip with trees and one without),
// the second gets its own id, 'ln-l.town'; use road.id('town', 'ln-l') to name it.

import { isLane } from '../junction/strand'
import type { Segment } from '../types'

export interface Joined<K extends string> {
  segments: Segment[]
  /** Every strip's width on each street, 0 where the street doesn't have it. */
  widths: Record<K, Record<string, number>>
  /** What a street's own strip is called in the joined list. */
  id: (street: K, own: string) => string
}

const looks = (s: Segment) => JSON.stringify([s.type, s.surface, s.marking, s.level, s.variant, s.direction, s.line, s.label, s.items?.map(i => [i.type, i.spacing])])

/** Left of the center line, whatever parts the two directions, and right of it. */
function parts(segs: Segment[]): [Segment[], Segment[], Segment[]] {
  const last = segs.findLastIndex(s => isLane(s) && s.direction === 'inbound')
  const first = segs.findIndex(s => isLane(s) && s.direction === 'outbound')
  if (last < 0 || first < last)
    throw new Error('Corridor drawing: joinStreets() needs a lane each way, inbound lanes first. Split a shared lane into two halves with marking: \'none\'.')
  return [segs.slice(0, last + 1), segs.slice(last + 1, first), segs.slice(first)]
}

/** Merges two lists in order: shared strips line up, and what only one has goes in beside its neighbor. */
function merge(a: Segment[], b: Segment[]): Segment[] {
  const out = [...a]
  // From the lanes outward, so a street's own strips land beside its lanes.
  let at = out.length
  for (const s of [...b].reverse()) {
    const i = out.findIndex(q => q.id === s.id)
    if (i >= 0)
      at = i
    else
      out.splice(at, 0, s)
  }
  return out
}
/** Lanes, then shoulders, then everything else, counting from the center line. */
const inward = (list: Segment[]): Segment[] => {
  const rank = (s: Segment) => isLane(s) ? 2 : s.type === 'shoulder' ? 1 : 0
  return list.map((s, i) => ({ s, i })).sort((p, q) => rank(p.s) - rank(q.s) || p.i - q.i).map(x => x.s)
}

export function joinStreets<K extends string>(streets: Record<K, Segment[]>): Joined<K> {
  const keys = Object.keys(streets) as K[]
  const seen = new Map<string, string>()
  const names = new Map<string, string>()
  const lists = keys.map((k) => {
    return streets[k].filter(s => s.width > 0).map((s): Segment => {
      let id = s.id
      if (seen.has(id) && seen.get(id) !== looks(s)) {
        // Another street may already have made the same second version.
        const twin = [...seen].find(([q, l]) => q.startsWith(`${s.id}.`) && l === looks(s))
        id = twin?.[0] ?? `${s.id}.${k}`
      }
      seen.set(id, looks(s))
      names.set(`${k}|${s.id}`, id)
      return { ...s, id }
    })
  })
  let [left, middle, right]: [Segment[], Segment[], Segment[]] = [[], [], []]
  for (const l of lists) {
    const [a, m, z] = parts(l)
    left = merge(left, a)
    middle = merge(middle, m)
    right = merge(right, [...z].reverse())
  }
  const segments = [...inward(left), ...middle, ...inward(right).reverse()]
  const widths = Object.fromEntries(keys.map((k, n) => [k, Object.fromEntries(segments.map(s => [s.id, lists[n].find(q => q.id === s.id)?.width ?? 0]))])) as Joined<K>['widths']
  return { segments, widths, id: (k, own) => names.get(`${k}|${own}`) ?? own }
}
