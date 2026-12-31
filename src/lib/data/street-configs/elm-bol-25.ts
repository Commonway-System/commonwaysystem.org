import type { CutawayConfig, CutawayPerson, CutawayThing } from '$lib/viewer/cutaway/types'
import type { P, SiteConfig, SiteFilter } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Bollard, ELM-BOL-25. Citation numbers are this page's own References.
//
// Sourced or decided:
//   5 ft clear gaps where bikes pass [1, 2]; 4 ft accessibility minimum [3];
//   one post or three on a path, never two [2]; at least 39 in high [4];
//   reflective material [6]; 20 ft clear for fire trucks with a removable post
//   out unless the fire department agrees otherwise; a last resort on bike
//   paths [2]; gaps of 4 ft or less against vehicle attacks, bikes then get
//   another way in [9] (page, docs/decisions.md).
// TYPICAL, not sourced: the 10 ft path flaring to 10.7 ft so one post leaves
//   5 ft each side, the 22.1 ft opening for three, post size 0.7 ft, height
//   drawn at 39 in, and both typical versions.

const POST = 0.7
const GAP = 5
const PATH = 10
const AT_POST = 2 * GAP + POST
const OPEN = 4 * GAP + 3 * POST
const HIGH = 3.25

const posts = (count: number, from: P, to: P, lifts: boolean): SiteFilter => ({
  id: 'posts', from, to, count, size: POST, removable: lifts ? 0 : undefined,
  measure: false, label: count === 1 ? 'Post' : 'Posts', rank: 1,
})

// A path: one post, or (typical) two.
const path = (one: boolean): SiteConfig => {
  const wide = one ? AT_POST : PATH
  const flare = (wide - PATH) / 2
  const top = 12 - flare
  const bottom = 12 + PATH + flare
  return {
    kind: 'site',
    size: [40, 30],
    areas: [{ id: 'path', type: 'paving', label: 'Bike path', points: [[0, 10], [13, 10], [18, top - 2], [22, top - 2], [27, 10], [40, 10], [40, 20], [27, 20], [22, bottom - 2], [18, bottom - 2], [13, 20], [0, 20]] }],
    filters: [posts(one ? 1 : 2, [20, top - 2], [20, bottom - 2], one)],
    figures: [
      { who: 'cyclist', at: [8, 17.6], turn: 270 },
      { who: 'cyclist', at: [32, 12.4], turn: 90 },
      { who: 'walker', at: [8, 7], turn: 270 },
    ],
    spans: [{ id: 'gap', from: [16, top - 2], to: [16, top - 2 + (wide - (one ? 1 : 2) * POST) / (one ? 2 : 3)], label: 'Clear gap', rank: 1 }],
  }
}

// A wider opening: three posts, or (typical) a tight row of five.
const opening = (count: number): SiteConfig => ({
  kind: 'site',
  size: [40, 30],
  areas: [{ id: 'path', type: 'paving', label: 'Car-free street', box: [0, 4, 40, OPEN] }],
  filters: [posts(count, [20, 4], [20, 4 + OPEN], false)],
  figures: [
    { who: 'cyclist', at: [8, 4 + OPEN - 3], turn: 270 },
    { who: 'cyclist', at: [32, 7], turn: 90 },
    { who: 'walker', at: [29, 17], turn: 90 },
  ],
  spans: [{ id: 'gap', from: [16, 4], to: [16, 4 + (OPEN - count * POST) / (count + 1)], label: 'Clear gap', rank: 1 }],
})

/** Cut across the opening at the posts. */
const cut = (road: number, count: number, one: boolean): CutawayConfig => {
  const edge = 4
  const gap = (road - count * POST) / (count + 1)
  const mid = (k: number) => edge + gap + POST / 2 + k * (gap + POST)
  const things: CutawayThing[] = Array.from({ length: count }, (_, k) => ({ id: `post${k}`, type: 'bollard' as const, x: mid(k), on: 'way', ...(k === 0 ? { label: count === 1 ? 'Post' : 'Posts' } : {}) }))
  const people: CutawayPerson[] = one
    ? [{ who: 'cyclist', x: edge + gap / 2, on: 'way' }, { who: 'wheelchair', x: edge + road - gap / 2, on: 'way' }]
    : [{ who: 'walker', x: 2, on: 'l' }]
  const last = count - 1
  return {
    kind: 'cutaway',
    ground: [
      { id: 'l', type: 'grass', width: edge, z: 0 },
      { id: 'way', type: 'road', width: road, z: 0, label: 'Way through' },
      { id: 'r', type: 'grass', width: edge, z: 0 },
    ],
    things,
    people,
    heights: [{ id: 'h', x: mid(last) + 1.2, from: 0, to: HIGH, label: 'Post height', rank: 1 }],
    spans: [{ id: 'gap', from: edge, to: mid(0) - POST / 2, z: 5.6, label: 'Clear gap', rank: 1 }],
  }
}

const data: ViewerData = {
  id: 'ELM-BOL-25',
  views: [
    { id: 'path', label: 'Top down', kind: 'site-plan' },
    { id: 'side', label: 'Side view', kind: 'cutaway' },
  ],
  facets: [{
    id: 'posts',
    label: 'Posts',
    default: 'one',
    options: [
      { id: 'one', label: 'One, on a path', note: 'On bike paths, posts are a last resort, for places where drivers keep getting in.' },
      { id: 'three', label: 'Three, wider opening' },
    ],
  }],
  configs: [
    {
      id: 'baseline',
      when: { posts: 'one' },
      label: 'Typical, two posts',
      shortLabel: 'Typical',
      description: 'A typical, not sourced, arrangement to avoid: two posts set across a 10 ft bike path. They leave three gaps of about 2.9 ft. That is narrower than the 4 ft that accessibility rules ask for where people walk, so some wheelchairs and cargo bikes may not fit. Riders have to aim carefully, and people riding side by side or passing have nowhere to go. A path should get one post or three, never two, and even one is a last resort, for places where drivers keep getting in.',
      cite: [2, 3],
      config: path(false),
      cutaway: cut(PATH, 2, false),
    },
    {
      id: 'baseline',
      when: { posts: 'three' },
      label: 'Typical, tight row',
      shortLabel: 'Typical',
      description: 'A typical, not sourced, arrangement: a tight row of five posts across a 22.1 ft opening, with gaps of about 3.1 ft. It keeps cars out, but the gaps are under the 4 ft that accessibility rules ask for where people walk, and well under the 5 ft that bikes need. Some wheelchairs and cargo bikes may not get through at all. Gaps of 4 ft or less belong only where a crowd needs protection from a vehicle attack, and then bikes need another way in.',
      cite: [2, 3, 9],
      config: opening(5),
      cutaway: cut(OPEN, 5, false),
    },
    {
      id: 'commonway',
      when: { posts: 'one' },
      description: 'One post in a 10 ft bike path, only where drivers keep getting in. The path widens to 10.7 ft at the post, so each side keeps a 5 ft clear gap. The post is at least 39 in high and carries reflective material, so riders can see it at night. It lifts out for a fire truck. Where fire trucks use this way, they need 20 ft clear, which this path does not have, unless the fire department agrees to less. An ordinary post like this is not a crash barrier. The path widths are typical.',
      cite: [1, 2, 4, 6],
      config: path(true),
      cutaway: cut(AT_POST, 1, true),
    },
    {
      id: 'commonway',
      when: { posts: 'three' },
      description: 'Three posts across a 22.1 ft opening, such as the end of a car-free street, leave four clear gaps of 5 ft each. People walking and biking go straight through, and cars cannot. Each post is at least 39 in high and carries reflective material. With removable posts out, fire trucks have the 20 ft clear they need, unless the fire department agrees otherwise. An ordinary post is not a crash barrier. Where a crowd needs protection from a vehicle attack, gaps stay at 4 ft or less and bikes get another way in.',
      cite: [1, 4, 6, 9],
      config: opening(3),
      cutaway: cut(OPEN, 3, true),
    },
  ],
}

export default data
