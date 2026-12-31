// A site's data to a scene in feet, which the junction drawings' code turns
// into markup (junction/draw.ts) and labels (labels.ts here, on top of
// junction/labels.ts). Streets are painted by the junction painters, so a
// street looks the same in both kinds of drawing.
//
// `turned` gives the same site a quarter turn clockwise, for narrow screens:
// every point goes through T and every direction through D, so art turns with
// the site while signs, symbols and words stay upright.
import type { P, SiteArea, SiteConfig, SiteThing } from './types'
import { accessibleSymbol, crosswalkRamp, isVehicle, seatedTop, seedOf, streetLightTop, userTop, vehicleTop } from '../art'
import { barrierBlockTop, benchFacing, binTop, dockTop, doorMark, flexPostTop, fountainTop, hydrantTop, kioskTop, lockerTop, outlined, paintedArrow, parkedBikeTop, planterBox, postTop, roofUnit, shelterTop, signPlate, siteShrub, siteTree, tableTop, twoTierTop, uRackTop, wheelStopTop } from '../art/site-top'
import { crossing, isGrassed } from '../geometry'
import { putCar, putRider, putWalker } from '../junction/arms'
import { disc, inside, meet, poly, roundCorners, turnOf } from '../junction/geom'
import { bikeStencil, paintArrows, paintBars, paintItems, paintLines, paintMedian, paintParked, paintRamps, paintStrips, paintWarning, patch } from '../junction/paint'
import { Draw, type Coat, type Scene, Z } from '../junction/scene'
import { dirOfLane, isBike, isLane, isWalk, roadSpan, type Strand } from '../junction/strand'
import { bayOf, boundsOf, boxPoints, DIR, edgeDistance, type Ground, type Bay, planSite, pointsOf, type RowPlan, sideOf, type SitePlan, type StreetPlan, within } from './plan'

/** What the shared drawing order (junction/scene.ts, Z) doesn't have: ground under the streets, and everything laid on top of them. */
const G = {
  grass: 1,
  paveEdge: 2,
  pave: 3,
  drive: 14.5,
  floor: 60.9,
  track: 61,
  planting: 61.4,
  walk: 61.5,
  plaza: 61.6,
  deck: 61.7,
  bay: 61.8,
  joint: 61.95,
  edge: 62,
  warning: 62.1,
  paint: 62.2,
  lines: 62.5,
  wall: 62.8,
  shadow: 62.9,
  roof: 63,
  door: 63.4,
  canopy: 74,
} as const

/** A building's name, written on its roof where it fits. */
export interface Roof { id: string, label: string, sub?: string, rank: number, pts: P[] }
export interface Compiled {
  scene: Scene
  roofs: Roof[]
  w: number
  h: number
}

const seen = new WeakMap<SiteConfig, Compiled[]>()
export function compile(cfg: SiteConfig, turned = false): Compiled {
  const both = seen.get(cfg) ?? []
  seen.set(cfg, both)
  return both[+turned] ??= build(planSite(cfg), turned)
}

/** Lines `step` ft apart across a shape, at an angle in degrees, cut off at its edges. */
export function hatchLines(pts: P[], angle: number, step: number): [P, P][] {
  const r = (angle * Math.PI) / 180
  const [c, s] = [Math.cos(r), Math.sin(r)]
  const flat = pts.map(([x, y]): P => [x * c + y * s, y * c - x * s])
  const ys = flat.map(p => p[1])
  const [lo, hi] = [Math.min(...ys), Math.max(...ys)]
  const n = Math.floor((hi - lo - 0.01) / step)
  const first = lo + (hi - lo - n * step) / 2
  const out: [P, P][] = []
  for (let k = 0; k <= n; k++) {
    const y = first + k * step
    const xs = flat.flatMap((p, i) => {
      const q = flat[(i + 1) % flat.length]
      return (p[1] > y) !== (q[1] > y) ? [p[0] + ((y - p[1]) * (q[0] - p[0])) / (q[1] - p[1])] : []
    }).sort((a, b) => a - b)
    for (let i = 0; i + 1 < xs.length; i += 2) {
      if (xs[i + 1] - xs[i] > 0.4)
        out.push([[xs[i] * c - y * s, xs[i] * s + y * c], [xs[i + 1] * c - y * s, xs[i + 1] * s + y * c]])
    }
  }
  return out
}
/** A clockwise shape drawn `d` ft further in. */
export function inset(pts: P[], d: number): P[] {
  const edge = pts.map((a, i) => {
    const b = pts[(i + 1) % pts.length]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const u: P = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    return { p: [a[0] - u[1] * d, a[1] + u[0] * d] as P, u }
  })
  return edge.map((e, i) => {
    const q = edge[(i - 1 + edge.length) % edge.length]
    return meet(q.p, q.u, e.p, e.u) ?? e.p
  })
}
const middleOf = (pts: P[]): P => {
  const [x, y, w, h] = boundsOf(pts)
  const c: P = [x + w / 2, y + h / 2]
  if (inside(pts, c))
    return c
  // An L or a ring: the widest spot found on a coarse grid.
  let best: P = pts[0]
  let room = -1
  for (let i = 1; i < 12; i++) {
    for (let j = 1; j < 12; j++) {
      const q: P = [x + (w * i) / 12, y + (h * j) / 12]
      const r = inside(pts, q) ? edgeDistance(pts, q) : -1
      if (r > room) {
        best = q
        room = r
      }
    }
  }
  return best
}

function build(p: SitePlan, turned: boolean): Compiled {
  const { cfg, w, h } = p
  const b = new Draw()
  const T = (q: P): P => turned ? [h - q[1], q[0]] : q
  const D = (d: P): P => turned ? [-d[1], d[0]] : d
  const way = (d: P) => turnOf(D(d))
  const all = (pts: P[]) => pts.map(T)
  const roofs: Roof[] = []
  const on = (q: P) => q[0] >= 0 && q[1] >= 0 && q[0] <= w && q[1] <= h

  if (cfg.ground === 'paving')
    b.fill(0, 's-travel-lane', all(boxPoints([-9, -9, w + 18, h + 18])))
  else if (cfg.ground === 'walk')
    b.fill(0, 's-sidewalk', all(boxPoints([-9, -9, w + 18, h + 18])))

  for (const s of p.streets) paintStreet(s)
  for (const { a, pts } of p.areas) paintArea(a, pts)
  for (const r of p.rows) paintRow(r)
  for (const t of cfg.things ?? []) paintThing(t)
  for (const [i, f] of (cfg.figures ?? []).entries()) {
    const turn = way([0, 1]) + (f.turn ?? 0)
    if (f.seated && !isVehicle(f.who))
      b.put(Z.mover + 1, T(f.at), turn, `seated-${i % 3}`, () => `<g transform="rotate(90)">${seatedTop(i % 3, true)}</g>`)
    else
      b.put(isVehicle(f.who) ? Z.mover : Z.mover + 1, T(f.at), turn, `fig-${f.who}-${i % 4}`, () => userTop(f.who, i % 4, true))
  }

  ;(cfg.routes ?? []).forEach((r, i) => {
    b.scene.trips.push({ id: r.id, n: i + 1, label: r.label, line: roundCorners(all(r.line), Math.min(8, w / 25)) })
    const mid = T(r.line[Math.floor(r.line.length / 2)])
    b.part({ id: `route:${r.id}`, label: r.label, facts: [], at: mid, outline: ' ', rank: 0 })
  })
  for (const s of cfg.spans ?? []) {
    const [a, z] = [T(s.from), T(s.to)]
    const ft = Math.round(Math.hypot(z[0] - a[0], z[1] - a[1]) * 10) / 10
    b.scene.dims.push({ a, b: z, ft, rank: s.rank ?? 2, label: s.label })
    // Near one end, so a number's leader doesn't cross the measurement in the middle.
    if (s.label)
      b.part({ id: `span:${s.id}`, label: s.label, facts: [], at: [a[0] + (z[0] - a[0]) * 0.88, a[1] + (z[1] - a[1]) * 0.88], outline: poly([a, z], false), rank: 0 })
  }

  const { scene } = b
  for (const q of scene.placed.filter(q => q.z === Z.mover)) {
    // 'parked-0' is the street painter's suv, its other cars are sedans.
    const kind = /(sedan|suv|bus|train|truck)/.exec(q.key)?.[1] ?? (q.key === 'parked-0' ? 'suv' : q.key.startsWith('parked-') ? 'sedan' : '')
    const draw = q.art
    if (kind)
      q.art = (ids, px) => outlined(kind, draw(ids, px))
  }
  scene.shapes.sort((x, y) => x.z - y.z)
  scene.placed.sort((x, y) => x.z - y.z)
  return { scene, roofs, w: turned ? h : w, h: turned ? w : h }

  // ---- Streets

  function paintStreet(s: StreetPlan) {
    const raw = s.st
    const st: Strand = { ...raw, at: (u, v) => T(raw.at(u, v)), head: u => D(raw.head(u)) }
    const [lo, hi] = [0, st.hi]
    const segs = st.segs
    const bands = st.bands(0)
    const edge = bands.at(-1)!.v1
    const roadway = segs.some(q => isLane(q) || q.type === 'parking')
    const [r0, r1] = roadSpan(segs)
    const [c0, c1] = [bands[r0].v0, bands[r1].v1]
    const mid = (i: number) => (bands[i].v0 + bands[i].v1) / 2
    const side = (i: number) => mid(i) < (c0 + c1) / 2 ? -1 : 1

    const feats = (s.s.features ?? []).map((f) => {
      const len = f.length ?? (f.type === 'driveway' ? 20 : 10)
      return { f, u: s.u(f.at), len, a: s.u(f.at) - len / 2, z: s.u(f.at) + len / 2 }
    })
    const cross = feats.filter(f => f.f.type !== 'driveway')
    const drives = feats.filter(f => f.f.type === 'driveway')
    /** Whether something on the site is in the way at a spot of the street. */
    const taken = (u: number, v: number, pad: number) => p.blocks.some(q => within(q, raw.at(u, v), pad))
    const offDrive = (u: number, i: number, more: number) => !drives.some(d => (d.f.side === 'left' ? -1 : 1) === side(i) && u > d.a - more && u < d.z + more)
    const offCross = (u: number, more: number) => !cross.some(d => u > d.a - more && u < d.z + more)

    b.fill(Z.walk, 's-verge', patch(st, lo, hi, 0, edge), 'grass')
    if (roadway) {
      b.fill(Z.road, 's-travel-lane', patch(st, lo, hi, c0, c1))
      b.scene.busy.push(patch(st, lo, hi, c0, c1))
      // Curbs, open at driveways only in the sense that cars ramp over them: the line stays, thinner, like the junction driveways.
      for (const [e, sd] of [[c0, -1], [c1, 1]] as const) {
        const cuts = [lo, ...drives.filter(d => (d.f.side === 'left' ? -1 : 1) === sd).sort((x, y) => x.a - y.a).flatMap(d => [d.a, d.z]), hi]
        for (let k = 0; k < cuts.length; k += 2)
          b.line(Z.curb, s.s.curbless ? 'ed' : 'curb', [st.at(cuts[k], e), st.at(cuts[k + 1], e)], s.s.curbless ? 1.6 : 3.4)
      }
    }
    paintStrips(b, st, () => [lo, hi])
    // Seen from close up, the shared painter's sidewalk joints turn into bars.
    if (Math.max(w, h) < 130)
      b.scene.shapes.filter(q => q.cls === 'jt').forEach((q) => { q.dash = [0.09, 4.91] })
    const gaps = cross.map((c): [number, number] => [c.a - (c.f.type === 'raised-crosswalk' ? 6 : 0.5), c.z + (c.f.type === 'raised-crosswalk' ? 6 : 0.5)])
    paintLines(b, st, lo, hi, 0, segs.length - 1, gaps)
    segs.forEach((q, i) => {
      if (q.type === 'median')
        paintMedian(b, st, i, lo, hi, cross.map(c => [c.a, c.z]), true)
    })

    // Driveways: the sidewalk and any raised bike lane run straight across at their own level.
    for (const d of drives) {
      const left = d.f.side === 'left'
      b.fill(G.drive, 'u-drive', patch(st, d.a, d.z, left ? -0.2 : c1, left ? c0 : edge + 0.2))
      const [x0, x1] = left ? [0, c0] : [c1, edge]
      if (d.f.label)
        b.part({ id: `feature:${s.s.id}.${d.f.id}`, label: d.f.label, facts: [], at: st.at(d.u, left ? c0 - 2 : c1 + 2), or: [st.at(d.u, (x0 + x1) / 2)], outline: poly(patch(st, d.a, d.z, x0, x1)), rank: 2 })
    }
    for (const c of cross) {
      const { crossed, warnings } = crossing({ type: c.f.type, id: c.f.id, at: 0 }, bands.filter(x => x.v1 - x.v0 > 0.05).map(x => ({ i: x.i, s: x.s })))
      // Paved from the curb to the sidewalk on each side.
      for (const x of bands) {
        if (isGrassed(x.s) || x.s.type === 'median')
          b.fill(x.s.type === 'median' ? Z.islandEdge + 0.5 : Z.paving + 0.6, 's-sidewalk', patch(st, c.a - 0.5, c.z + 0.5, x.v0, x.v1))
      }
      const spans: [number, number][] = []
      for (const x of bands.filter(q => crossed.includes(q.i) && q.s.type !== 'median')) {
        const g = spans.at(-1)
        if (g && Math.abs(g[1] - x.v0) < 0.1)
          g[1] = x.v1
        else
          spans.push([x.v0, x.v1])
      }
      for (const [x, y] of spans) {
        if (c.f.type === 'raised-crosswalk' && x >= c0 - 0.1 && y <= c1 + 0.1) {
          b.fill(Z.table, 'tb', patch(st, c.a, c.z, x, y))
          paintRamps(b, st, c.a, c.z, x, y)
        }
        paintBars(b, st, c.a, c.z, x, y, 'bars')
      }
      if (!s.s.curbless) {
        for (const q of warnings) {
          const x = bands[q.i]
          paintWarning(b, st, c.a, c.z, q.edge === 'start' ? x.v0 : x.v1, q.edge === 'start' ? 1 : -1)
        }
      }
      if (c.f.label)
        b.part({ id: `feature:${s.s.id}.${c.f.id}`, label: c.f.label, facts: [], at: st.at(c.u, c0 + (c1 - c0) * 0.7), or: [st.at(c.u, c0 + (c1 - c0) * 0.3)], outline: poly(patch(st, c.a, c.z, c0, c1)), rank: 2 })
    }

    paintItems(b, st, () => [lo, hi], 1, (u, q) => {
      const x = bands.find(z => z.s === q)!
      return offCross(u, 5) && offDrive(u, x.i, 5) && !taken(u, (x.v0 + x.v1) / 2, 1)
    })

    // Marks: once or twice along the piece shown, clear of crossings and of what the site puts in the street.
    const [a, z] = [s.from, s.to]
    const clear = (u: number, v: number, more: number, pad = 1) => u > a + more * 0.6 && u < z - more * 0.6 && offCross(u, more) && !taken(u, v, pad)
    const marks: P[] = []
    const spot = (from: number, v: number, more: number, pad = 1) => Array.from({ length: 80 }, (_, j) => from + (j % 2 ? 1 : -1) * j * 1.5).find(u => clear(u, v, more, pad))
    for (const k of z - a > 200 ? [0.24, 0.76] : [0.32]) {
      segs.forEach((q, i) => {
        const u = spot(a + (z - a) * (side(i) < 0 ? 1 - k : k), mid(i), 8)
        if (u === undefined)
          return
        marks.push([u, mid(i)])
        if (isBike(q))
          bikeStencil(b, st, u, mid(i), q.width, q, side(i))
        else if (isLane(q) && z - a > 100)
          paintArrows(b, st, u, u, {}, (_, n) => n === i)
      })
    }
    segs.forEach((q, i) => {
      if (q.type !== 'parking')
        return
      const stops = [
        ...cross.map((c): [number, number] => [c.a - 20, c.z + 20]),
        ...drives.filter(d => (d.f.side === 'left' ? -1 : 1) === side(i)).map((d): [number, number] => [d.a - 5, d.z + 5]),
        ...p.blocks.concat(p.areas.filter(x => x.a.type === 'walk' || x.a.type === 'plaza').map(x => boundsOf(x.pts))).flatMap((x): [number, number][] => {
          const [m, n] = [s.find([x[0], x[1]]), s.find([x[0] + x[2], x[1] + x[3]])]
          const [v0, v1] = [Math.min(m.v, n.v), Math.max(m.v, n.v)]
          return v1 > bands[i].v0 + 0.5 && v0 < bands[i].v1 - 0.5 ? [[Math.min(m.u, n.u) - 2, Math.max(m.u, n.u) + 2]] : []
        }),
      ].sort((x, y) => x[0] - y[0])
      let from = lo
      for (const [x, y] of [...stops, [hi, hi]]) {
        if (x - from > 20)
          paintParked(b, st, i, from, x - 14)
        from = Math.max(from, y)
      }
    })
    if (s.s.cast !== 'none')
      cast()
    if (s.s.name)
      b.scene.names.push({ text: s.s.name, at: st.at((a + z) / 2, (c0 + c1) / 2), u: D(s.s.along === 'x' ? [1, 0] : [0, 1]) })
    // Strips the data names on purpose count for "What changed" and may be labeled.
    segs.forEach((q, i) => {
      if (!q.label || q.width < 0.05)
        return
      const id = `strip:${s.s.id}.${q.id}`
      const shape = poly(patch(st, Math.max(a, lo), Math.min(z, hi), bands[i].v0, bands[i].v1))
      b.part({ id, label: q.label, facts: [], at: st.at(a + (z - a) * 0.5, mid(i)), or: [0.15, 0.3, 0.7, 0.85].map(k => st.at(a + (z - a) * k, mid(i))), outline: shape, rank: 3 })
    })

    function cast() {
      const put = (from: number, step: number, v: number, more: number, pad: number, go: (u: number, j: number) => void) => {
        for (let k = from, j = 0; k < z - a; k += step, j++) {
          const u = [0, 5, -5, 10, -10, 16, -16].map(q => a + k + q).find(q => clear(q, v, more, pad) && !marks.some(m => Math.abs(m[1] - v) < 2 && Math.abs(m[0] - q) < more + 6))
          if (u !== undefined)
            go(u, j)
        }
      }
      // A short piece still gets a car in each lane.
      const start = (k: number) => z - a < 110 ? (z - a) * k : 110 * k
      for (const x of bands) {
        const m = mid(x.i)
        const back = dirOfLane(x.s) === 'inbound' || (isBike(x.s) && !x.s.direction && side(x.i) < 0)
        const dir = D(raw.head(0).map(n => back ? -n : n) as P)
        if (x.s.type === 'travel-lane' && x.s.width > 7)
          put(start(back ? 0.68 : 0.36) + (x.i * 7) % 12, 118, m, 9, 2, (u, j) => putCar(b, st.at(u, m), dir, x.i + j * 3))
        if (isBike(x.s) && x.s.width > 2.5)
          put(start(back ? 0.3 : 0.7), 150, m, 5, 0.5, (u, j) => putRider(b, st.at(u, x.s.direction === 'both' ? m + (j % 2 ? -1 : 1) * x.s.width / 4 : m), dir, x.i + j))
        if (isWalk(x.s) && x.s.type === 'sidewalk' && x.s.width > 3.5) {
          const people = x.s.people ?? (['walker', 'stroller', 'walker-dress', 'wheelchair', 'adult-child'] as const)
          put(start(x.i % 2 ? 0.2 : 0.42), 46, m, 3, 1, (u, j) => {
            const fwd = (j + x.i) % 2 === 0
            putWalker(b, st.at(u, m + (fwd ? 1 : -1)), D(raw.head(0).map(n => fwd ? n : -n) as P), x.i + j, people[(x.i + j) % people.length])
          })
        }
      }
    }
  }

  // ---- Areas

  /** The outline of a shape where it meets something of another kind, in runs. */
  function rims(a: SiteArea, pts: P[], cls: (g: Ground) => string | undefined) {
    let run: { c?: string, pts: P[] } = { pts: [] }
    const flush = () => {
      if (run.c && run.pts.length > 1)
        b.line(run.c === 'curb' ? G.edge : G.joint, run.c, all(run.pts), run.c === 'curb' ? 2 : 1.1)
    }
    pts.forEach((q, i) => {
      const e = pts[(i + 1) % pts.length]
      const l = Math.hypot(e[0] - q[0], e[1] - q[1])
      if (l < 0.01)
        return
      const d: P = [(e[0] - q[0]) / l, (e[1] - q[1]) / l]
      const n = Math.max(1, Math.round(l))
      for (let k = 0; k < n; k++) {
        const [s0, s1] = [(l * k) / n, (l * (k + 1)) / n]
        const m = (s0 + s1) / 2
        const out: P = [q[0] + d[0] * m + d[1] * 0.45, q[1] + d[1] * m - d[0] * 0.45]
        const c = on(out) ? cls(p.ground(out, a).kind) : undefined
        const end: P = [q[0] + d[0] * s1, q[1] + d[1] * s1]
        if (c !== run.c) {
          flush()
          run = { c, pts: [[q[0] + d[0] * s0, q[1] + d[1] * s0], end] }
        }
        // Only corners and run ends are kept.
        else if (k)
          run.pts[run.pts.length - 1] = end
        else
          run.pts.push(end)
      }
    })
    flush()
  }

  function paintArea(a: SiteArea, pts: P[]) {
    const shape = all(pts)
    const [, , bw, bh] = boundsOf(pts)
    const long = bw >= bh
    const coat: Coat | undefined = a.surface === 'red' || a.surface === 'brick-red' ? 'red' : a.surface === 'gravel' ? 'gravel' : a.surface === 'brick' ? 'brick' : a.surface === 'grass' ? 'grass' : undefined
    const sf = a.surface ? ` sf-${a.surface}` : ''
    const strokes = (z: number, cls: string, angle: number, step: number, px: number) => hatchLines(pts, angle, step).forEach(l => b.line(z, cls, all(l), px))
    const raised = (g: Ground) => g === 'road' ? 'curb' : g === 'soft' ? 'ed' : undefined

    switch (a.type) {
      case 'grass':
        b.fill(G.grass, 's-verge', shape, 'grass')
        break
      case 'paving':
        b.fill(G.pave, `s-travel-lane${sf}`, shape, coat)
        rims(a, pts, g => g === 'soft' ? 'curb' : undefined)
        break
      case 'planting':
        b.fill(G.planting, 's-furnishing', shape, 'grass')
        rims(a, pts, g => g === 'soft' ? undefined : g === 'road' ? 'curb' : 'ed')
        break
      case 'walk':
        b.fill(G.walk, `s-sidewalk${sf}`, shape, coat)
        strokes(G.joint, 'sj', long ? 90 : 0, 5, 1)
        rims(a, pts, raised)
        break
      case 'plaza':
        b.fill(G.plaza, `s-sidewalk${a.surface ? sf : ' u-plaza'}`, shape, coat ?? 'plaza')
        strokes(G.joint, 'sj', 0, 6, 1)
        strokes(G.joint, 'sj', 90, 6, 1)
        rims(a, pts, raised)
        break
      case 'deck':
        b.fill(G.deck, 'shade', shape.map(([x, y]): P => [x + 0.5, y + 0.5]))
        b.fill(G.deck + 0.01, 'u-deck', shape)
        strokes(G.joint, 'u-board', long ? 0 : 90, 0.55, 0.9)
        pts.forEach((q, i) => {
          const e = pts[(i + 1) % pts.length]
          if (!a.open?.includes(sideOf(q, e))) {
            const line = all([q, e])
            b.line(G.wall, 'u-rail-c', line, 4.6)
            b.line(G.wall + 0.01, 'u-rail', line, 2.6)
            const n = Math.max(1, Math.round(Math.hypot(e[0] - q[0], e[1] - q[1]) / 5))
            for (let k = 0; k <= n; k++) {
              const at: P = [q[0] + ((e[0] - q[0]) * k) / n, q[1] + ((e[1] - q[1]) * k) / n]
              b.fill(G.wall + 0.02, 'u-post', all(boxPoints([at[0] - 0.24, at[1] - 0.24, 0.48, 0.48])))
            }
          }
        })
        break
      case 'track': {
        b.fill(G.track, 's-verge sf-gravel', shape, 'gravel')
        const [x, y] = boundsOf(pts)
        const n = a.tracks ?? 1
        for (let k = 0; k < n; k++) {
          const c = ((long ? bh : bw) * (k + 0.5)) / n
          const line = (o: number): P[] => long ? [[x, y + c + o], [x + bw, y + c + o]] : [[x + c + o, y], [x + c + o, y + bh]]
          b.band(G.track + 0.1, 'tie', all(line(0)), 8.4, [0.8, 1.4])
          for (const o of [-2.35, 2.35]) b.band(G.track + 0.2, 'rail', all(line(o)), 0.5)
        }
        break
      }
      case 'room': {
        b.fill(G.floor, 'u-floor', shape)
        pts.forEach((q, i) => {
          const e = pts[(i + 1) % pts.length]
          const l = Math.hypot(e[0] - q[0], e[1] - q[1])
          const at = (s: number): P => [q[0] + ((e[0] - q[0]) * s) / l, q[1] + ((e[1] - q[1]) * s) / l]
          const open = (a.doors ?? []).filter(d => edgeDistance([q, e], d.at) < 1).map((d) => {
            const s = ((d.at[0] - q[0]) * (e[0] - q[0]) + (d.at[1] - q[1]) * (e[1] - q[1])) / l
            return [s - (d.width ?? 4) / 2, s + (d.width ?? 4) / 2]
          }).sort((x, y) => x[0] - y[0])
          const cuts = [0, ...open.flat(), l]
          for (let k = 0; k < cuts.length; k += 2) {
            if (cuts[k + 1] - cuts[k] > 0.1)
              b.line(G.wall, 'u-wall', all([at(cuts[k]), at(cuts[k + 1])]), 3.6)
          }
        })
        doors(a, pts)
        b.scene.busy.push(shape)
        break
      }
      case 'marked':
        if (a.surface)
          b.fill(G.paint, `s-travel-lane${sf}`, shape, coat)
        strokes(G.paint + 0.01, 'wh', 45, 3, 1.4)
        b.line(G.paint + 0.01, 'wh', shape, 1.8, undefined, true)
        break
      case 'building': {
        b.fill(G.shadow, 'shade', shape.map(([x, y]): P => [x + 1.6, y + 1.6]))
        b.fill(G.roof, 'u-roof', shape, 'roof')
        b.line(G.roof + 0.1, 'u-roof-e', shape, 2.2, undefined, true)
        if (Math.min(bw, bh) > 12) {
          b.line(G.roof + 0.1, 'u-roof-i', all(inset(pts, 1.8)), 1, undefined, true)
          const [x, y] = boundsOf(pts)
          const spots: P[] = long ? [[0.16, 0.3], [0.84, 0.68]] : [[0.32, 0.14], [0.68, 0.86]]
          spots.forEach(([i, j], k) => {
            const q: P = [x + bw * i, y + bh * j]
            if (bw * bh > 1800 && inside(pts, q) && edgeDistance(pts, q) > 7)
              b.put(G.roof + 0.2, T(q), 0, `unit-${k}`, () => roofUnit(seedOf('unit', k)))
          })
        }
        doors(a, pts)
        break
      }
      case 'canopy':
        b.fill(G.canopy, 'u-canopy', shape)
        strokes(G.canopy + 0.1, 'u-rib', long ? 90 : 0, Math.max(8, Math.max(bw, bh) / 12), 0.9)
        b.line(G.canopy + 0.2, 'u-canopy-e', shape, 1.6, undefined, true)
        break
    }
    for (const side of a.warning ?? []) {
      pts.forEach((q, i) => {
        const e = pts[(i + 1) % pts.length]
        if (sideOf(q, e) !== side)
          return
        const [x, y] = DIR[side]
        b.fill(G.warning, 'dw', all([q, e, [e[0] - x * 2, e[1] - y * 2], [q[0] - x * 2, q[1] - y * 2]]))
      })
    }
    if (!a.label)
      return
    const id = `area:${a.id}`
    const [x, y] = boundsOf(pts)
    // The label points at the area itself, not at a car, a tree or another area lying on it.
    const bare = (q: P) => a.type === 'building' || a.type === 'canopy' || ((p.ground(q).area === a || a.type === 'room' || a.type === 'deck')
      && !p.rows.some(r => within(r.box, q, 1))
      && !(cfg.things ?? []).some(t => pointsOf(t).some(m => Math.hypot(m[0] - q[0], m[1] - q[1]) < Math.max(1.5, (t.size ?? (t.type === 'tree' ? 24 : 3)) / 2 + 0.5))))
    const mid = middleOf(pts)
    const grid = Array.from({ length: 81 }, (_, k): P => [x + (bw * ((k % 9) + 1)) / 10, y + (bh * (Math.floor(k / 9) + 1)) / 10])
    const free = [mid, ...grid].filter(q => inside(pts, q) && bare(q)).sort((m, n) => Math.hypot(m[0] - mid[0], m[1] - mid[1]) - Math.hypot(n[0] - mid[0], n[1] - mid[1]))
    const at = free[0] ?? mid
    const spots = free.filter((_, k) => k && k % Math.max(1, Math.floor(free.length / 9)) === 0).slice(0, 9)
    if (a.type === 'building')
      roofs.push({ id, label: a.label, sub: a.sub, rank: a.rank ?? 1, pts: shape })
    b.part({ id, label: a.sub ? `${a.label} · ${a.sub}` : a.label, facts: [], at: T(at), or: all(spots), outline: poly(shape), rank: a.rank ?? 2 })
  }

  function doors(a: SiteArea, pts: P[]) {
    for (const [k, d] of (a.doors ?? []).entries()) {
      const i = pts.map((q, n) => n).sort((m, n) => edgeDistance([pts[m], pts[(m + 1) % pts.length]], d.at) - edgeDistance([pts[n], pts[(n + 1) % pts.length]], d.at))[0]
      const [q, e] = [pts[i], pts[(i + 1) % pts.length]]
      const l = Math.hypot(e[0] - q[0], e[1] - q[1])
      const into: P = [-(e[1] - q[1]) / l, (e[0] - q[0]) / l]
      const width = d.width ?? (a.type === 'building' ? 6 : 4)
      b.put(G.door, T(d.at), way(into), `door-${a.type === 'room' ? 0 : width}`, (_, px) => doorMark(a.type === 'room' ? 0 : width, px))
      const out: P = [d.at[0] - into[0] * 3, d.at[1] - into[1] * 3]
      b.scene.keep.push([T([out[0] - 2.5, out[1] - 2.5]), T([out[0] + 2.5, out[1] + 2.5])])
      if (d.label)
        b.part({ id: `door:${a.id}.${k}`, label: d.label, facts: [], at: T([d.at[0] - into[0] * 1.5, d.at[1] - into[1] * 1.5]), outline: disc(T(d.at), 5), rank: a.rank ?? 2 })
    }
  }

  // ---- Rows

  function paintRow(r: RowPlan) {
    const { row, pitch, depth, aisle, run, nose, at } = r
    const turn = way(nose)
    const shape = all(boxPoints(r.box))
    const ks = Array.from({ length: row.count }, (_, k) => k)
    const lean = ((row.angle ?? 0) * Math.PI) / 180
    const spin = ([x, y]: P): P => [x * Math.cos(lean) - y * Math.sin(lean), x * Math.sin(lean) + y * Math.cos(lean)]
    const [n2, r2] = [spin(nose), spin(run)]
    const near = (k: number, u: number, v: number): P => {
      const c = at(k)
      return [c[0] + r2[0] * u + n2[0] * v, c[1] + r2[1] * u + n2[1] * v]
    }
    b.scene.busy.push(shape)

    if (row.type === 'parking' || row.type === 'accessible') {
      const g = p.ground(at(0))
      if (!g.area && !g.street)
        b.fill(G.pave + 0.5, 's-travel-lane', shape)
      const line = (k: number, u: number) => b.line(G.lines, 'wh', all([at(k, u, -depth / 2), at(k, u, depth / 2)]), 1.6)
      for (const k of ks) {
        line(k, -pitch / 2)
        if (aisle || k === row.count - 1)
          line(k, pitch / 2)
        if (aisle) {
          const box = boundsOf([at(k, pitch / 2, -depth / 2), at(k, pitch / 2 + aisle, depth / 2)])
          hatchLines(boxPoints(box), 45, 2.6).forEach(l => b.line(G.lines, 'wh', all(l), 1.3))
          if (k === row.count - 1)
            line(k, pitch / 2 + aisle)
        }
      }
      // Nose to nose with another row: the line between them.
      if (p.ground(at(0, 0, depth / 2 + 1)).kind === 'road')
        b.line(G.lines, 'wh', all([at(0, -pitch / 2, depth / 2), at(row.count - 1, pitch / 2 + aisle, depth / 2)]), 1.6)
      for (const k of ks) {
        const c = seedOf(row.id, k) % 5
        if (r.full(k))
          b.put(Z.mover, T(at(k, 0, 0.4)), turn, `lot-${c === 2 || c === 4 ? 'suv' : 'sedan'}-${c}`, () => vehicleTop(c === 2 || c === 4 ? 'suv' : 'sedan', c, true))
        else if (row.type === 'accessible') {
          // Over any tree: which spaces these are has to show.
          b.put(Z.tree + 2, T(at(k)), 0, 'access', () => `<g transform="scale(1.35)">${accessibleSymbol()}</g>`)
          const [x, y] = T(at(k))
          b.scene.keep.push([[x - 3, y - 3], [x + 3, y + 3]])
        }
      }
    }
    else if (row.type === 'sawtooth') {
      b.fill(G.bay, 's-travel-lane', shape)
      const bays: Bay[] = ks.map(k => bayOf(r, k))
      bays.forEach((y, k) => {
        b.fill(G.bay + 0.05, 's-sidewalk', all([...y.curb.slice(0, 2), y.tooth[4]]))
        b.fill(G.bay + 0.05, 's-sidewalk', all([y.curb[1], y.curb[2], y.tooth[3]]))
        b.line(G.edge, 'curb', all(y.curb), 2.4)
        if (r.full(k))
          b.put(Z.mover, T(y.bus.at), way(y.bus.way), 'bus', () => vehicleTop('bus', 1, true))
      })
    }
    else {
      const degrees = turn + (row.angle ?? 0)
      for (const k of ks) {
        if (row.type === 'rack') {
          b.put(Z.thing + 0.1, T(at(k)), degrees, 'u-rack', uRackTop)
          for (const j of [0, 1]) {
            const c = seedOf(row.id, k, j) % 6
            if (r.full(2 * k + j))
              b.put(Z.thing + 0.2, T(near(k, j ? 0.68 : -0.68, j ? 0.3 : -0.1)), degrees, `bike-p${c}`, () => parkedBikeTop(c))
          }
        }
        else if (row.type === 'dock') {
          b.put(Z.thing + 0.1, T(at(k)), degrees, `dock-${pitch}`, () => dockTop(pitch, depth))
          if (r.full(k))
            b.put(Z.thing + 0.2, T(near(k, 0, depth / 2 - 3.7)), degrees, 'bike-s', () => parkedBikeTop(1, true))
        }
        else if (row.type === 'two-tier') {
          const c = seedOf(row.id, k) % 6
          if (r.full(k))
            b.put(Z.thing + 0.1, T(at(k, 0, k % 2 ? 0.45 : -0.35)), turn, `bike-p${c}`, () => parkedBikeTop(c))
          b.put(Z.thing + 0.2, T(at(k)), turn, `tier-${pitch}`, () => twoTierTop(pitch, depth))
        }
        else {
          b.put(Z.thing + 0.1, T(at(k)), turn, `locker-${pitch}`, () => lockerTop(pitch, depth))
        }
      }
    }
    if (!row.label)
      return
    const picks = [...new Set([Math.floor(row.count / 2), 0, row.count - 1, Math.floor(row.count / 4), Math.floor((row.count * 3) / 4)])]
    // Clear of the painted symbol in the middle of an accessible space.
    const spot = (k: number) => row.type === 'accessible' ? at(k, 0, -depth * 0.36) : at(k)
    b.part({ id: `row:${row.id}`, label: row.label, facts: [], at: T(spot(picks[0])), or: picks.slice(1).map(k => T(spot(k))), outline: poly(shape), rank: row.rank ?? 2 })
  }

  // ---- Things

  function paintThing(t: SiteThing) {
    const spots = pointsOf(t)
    const turn = way(DIR[t.facing ?? 'down']) + (t.turn ?? 0)
    spots.forEach((q, i) => {
      const at = T(q)
      const sd = seedOf(t.id, i) % 3
      const put = (z: number, key: string, art: Parameters<Draw['put']>[4], upright = false) => b.put(z, at, upright ? 0 : turn, `${t.type}-${key}`, art)
      switch (t.type) {
        case 'tree': return put(Z.tree, `${t.size ?? 24}-${sd}${t.seeThrough ? '-s' : ''}`, ids => t.seeThrough ? `<g opacity="0.5">${siteTree(ids, t.size ?? 24, sd + 1)}</g>` : siteTree(ids, t.size ?? 24, sd + 1), true)
        case 'shrub': return put(Z.thing, `${t.size ?? 4}-${sd}`, ids => siteShrub(ids, sd, t.size ?? 4), true)
        case 'planter': return put(Z.thing, `${t.size ?? 3}-${sd}`, ids => planterBox(ids, sd, t.size ?? 3))
        case 'bench': return put(Z.thing, '', benchFacing)
        case 'table': return put(Z.thing, `${seedOf(t.id, i) % 4}`, () => tableTop(seedOf(t.id, i) % 4))
        case 'street-light': return put(Z.tree + 1, '', () => `<g transform="rotate(90)">${streetLightTop(1)}</g>`)
        case 'sign': return put(Z.sign, '', (_, px) => signPlate(px), true)
        case 'fountain': return put(Z.thing, `${t.size ?? 2.5}`, (_, px) => fountainTop(t.size ?? 2.5, px))
        case 'bollard': return put(Z.thing, '', (_, px) => postTop(px))
        case 'flex-post': return put(Z.thing + 1, '', (_, px) => flexPostTop(px))
        case 'wheel-stop': return put(Z.thing, `${t.size ?? 6}`, () => wheelStopTop(t.size ?? 6))
        case 'barrier-block': return put(Z.thing, `${t.size ?? 6}`, () => barrierBlockTop(t.size ?? 6))
        case 'kiosk': return put(Z.thing + 1, '', (_, px) => kioskTop(px))
        case 'shelter': return put(Z.mover + 2, `${t.size ?? 11}-${t.depth ?? 5}`, () => shelterTop(t.size ?? 11, t.depth ?? 5))
        case 'hydrant': return put(Z.thing, '', (_, px) => hydrantTop(px))
        case 'bin': return put(Z.thing, '', (_, px) => binTop(px))
        case 'arrow': return put(G.lines, '', paintedArrow)
        case 'speed-hump': {
          const wide = t.size ?? 24
          return put(G.lines, `${wide}`, () => `<rect x="${-wide / 2}" y="-6" width="${wide}" height="12" style="fill:var(--pvj-table)"/><g transform="translate(0 -3)">${crosswalkRamp(wide)}</g><g transform="translate(0 3) rotate(180)">${crosswalkRamp(wide)}</g>`)
        }
      }
    })
    if (!t.label)
      return
    const radius = t.type === 'tree' ? (t.size ?? 24) / 2 : t.type === 'table' ? 3 : Math.max(t.type === 'flex-post' || t.type === 'bollard' ? 1.3 : 2.2, (t.size ?? 0) / 2 + 0.5)
    // Long things are outlined as they lie; the rest get a ring.
    const long = ({ 'shelter': [t.size ?? 11, t.depth ?? 5], 'speed-hump': [t.size ?? 24, 12], 'barrier-block': [t.size ?? 6, 2], 'wheel-stop': [t.size ?? 6, 0.6], 'bench': [5, 1.6], 'planter': [t.size ?? 3, t.size ?? 3] } as Partial<Record<SiteThing['type'], P>>)[t.type]
    const ring = (q: P) => {
      if (!long)
        return disc(T(q), radius)
      const [x, y] = [long[0] / 2 + 0.6, long[1] / 2 + 0.6]
      const [c, s] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)]
      const m = T(q)
      return poly(([[-x, -y], [x, -y], [x, y], [-x, y]] as P[]).map(([i, j]): P => [m[0] + i * c - j * s, m[1] + i * s + j * c]))
    }
    const mid = Math.floor(spots.length / 2)
    b.part({ id: `thing:${t.id}`, label: t.label, facts: [], at: T(spots[mid]), or: all(spots.filter((_, i) => i !== mid)), outline: spots.map(ring).join(''), rank: t.rank ?? 2 })
  }
}

/** Length of a route, ft, as drawn: from its first point to its last. */
export const routeLength = (line: P[]): number => line.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - line[i][0], q[1] - line[i][1]), 0)
