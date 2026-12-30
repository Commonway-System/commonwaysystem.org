// Kind 1: streets meeting at corners. Works out where every edge, crossing
// and stop line falls, then paints the middle; arms.ts paints each leg.
import type { CornerId, Ground, LegsJunction } from './types'
import type { Arm, Ctx, Plan, Side } from './arms'
import { treeTop } from '../art'
import { surfaceOf } from '../geometry'
import { castArm, crossAt, crosswalkOf, makeStrand, nearEdges, paintArm, paintBikeCrossing, paintTrack, planLeg, putCar, putRider, putWalker, reachOf, readLegs, tracksOf } from './arms'
import { add, arcCw, arcTo, dot, type P, poly, right, roundCorners, sub, unit } from './geom'
import { coatOf, paintRamps, paintTeeth, paintWarning, patch, surfaceClass } from './paint'
import { Draw, Z } from './scene'
import { isBike, isLane, laneSpan, roadSpan } from './strand'

/** The corner between leg i (its right side) and the next leg clockwise (its left side). */
interface Corner {
  id: CornerId
  i: number
  j: number
  /** Where the two curb lines meet, and the rounding there. No radius where the street runs straight past. */
  c?: P
  r: number
  t: number
  ctr?: P
  /** Radius of the curb behind a truck apron. */
  r2: number
}

export const cornerName = (a: string, b: string): CornerId => {
  const k = a + b
  return ({ NE: 'NE', ES: 'SE', SW: 'SW', WN: 'NW' } as Record<string, CornerId>)[k] ?? `${a}-${b}`
}

/** Rounds the meeting of two curb lines: where it starts on each, and its center. */
export function fillet(c: P, ui: P, uj: P, r: number) {
  const phi = Math.acos(Math.max(-1, Math.min(1, dot(ui, uj))))
  return { t: r / Math.tan(phi / 2), ctr: add(c, unit(add(ui, uj)), r / Math.sin(phi / 2)) }
}

export function buildLegs(cfg: LegsJunction, ctx: Ctx, prefix = '', lift = 0): { draw: Draw, arms: Arm[] } {
  const b = new Draw(lift, prefix)
  const { o } = ctx
  const W = (p: P): P => add(o, p)
  const plans = readLegs(cfg).map(r => planLeg(r))
  const n = plans.length
  const prot = cfg.protected ? { setback: 14, apron: 0, ...(cfg.protected === true ? {} : cfg.protected) } : undefined
  const next = (i: number) => (i + 1) % n
  const prev = (i: number) => (i - 1 + n) % n
  const turn = (i: number, j: number) => ((plans[j].bearing - plans[i].bearing) % 360 + 360) % 360 || 360
  /** The leg next to leg i on one side, unless the street runs straight past there. */
  const beside = (i: number, side: Side) => {
    const j = side > 0 ? next(i) : prev(i)
    const a = side > 0 ? turn(i, j) : turn(j, i)
    return n > 1 && a < 172 ? j : undefined
  }
  const E = plans.map(p => ({ [-1]: nearEdges(p, -1), 1: nearEdges(p, 1) } as Record<Side, ReturnType<typeof nearEdges>>))
  /** With protected corners cars keep to their lanes near the junction, whatever lies between them and the curb. */
  const inRoadBikes = plans.map((p) => {
    const [r0, r1] = roadSpan(p.segs)
    return p.segs.some((s, i) => isBike(s) && s.width > 0 && i >= r0 && i <= r1)
  })
  const edgeV = (i: number, side: Side) => prot && inRoadBikes[i] ? E[i][side].lane : E[i][side].curb
  const natural = plans.map((p) => {
    const st = { hi: 0, bands: p.endless.bands } as unknown as Arm['st']
    return tracksOf(p.segs, st, !!prot)
  })

  // Corners.
  const corners: Corner[] = plans.map((p, i) => {
    const j = next(i)
    const id = cornerName(p.id, plans[j].id)
    const flat: Corner = { id, i, j, r: 0, t: 0, r2: 0 }
    if (n < 2 || turn(i, j) > 178)
      return flat
    const [ui, uj] = [p.u, plans[j].u]
    const u = crossAt(plans[j], edgeV(j, -1), p, edgeV(i, 1))
    if (u === undefined)
      return flat
    const c = add([ui[0] * u, ui[1] * u], right(ui), edgeV(i, 1))
    // A driveway's opening flares only in its ramp: the street's own curb runs straight.
    const r = p.spec.driveway || plans[j].spec.driveway ? 0 : (typeof cfg.radius === 'number' ? cfg.radius : cfg.radius?.[id]) ?? 15
    return { ...flat, c, r, ...fillet(c, ui, uj, r), r2: r + (prot?.apron ? prot.apron / 0.414 : 0) }
  })
  /** The corner on one side of leg i, and where its rounding ends along the leg. */
  const cornerAt = (i: number, side: Side) => corners[side > 0 ? i : prev(i)]
  const tangent = (i: number, side: Side) => {
    const k = cornerAt(i, side)
    return k.c && beside(i, side) !== undefined ? dot(k.c, plans[i].u) + k.t : 0
  }
  const avg = (a: number[]) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : undefined

  // Across each leg: the crossed street's curb line, the bike crossing, the crosswalk, the stop line.
  const across = plans.map((p, i) => {
    const near = ([-1, 1] as const).flatMap((side) => {
      const j = beside(i, side)
      return j === undefined ? [] : [{ j, s: (-side) as Side }]
    })
    const at = (f: (q: typeof near[number]) => number | undefined) => near.flatMap((q) => {
      const v = f(q)
      const u = v === undefined ? undefined : crossAt(plans[q.j], v, p, 0)
      return u === undefined ? [] : [u]
    })
    const curb = Math.max(0, ...at(q => edgeV(q.j, q.s)))
    const trackU = avg(at(q => natural[q.j][q.s]?.v))
    const w = Math.max(0, ...near.map(q => natural[q.j][q.s]?.w ?? 0))
    const cont = !!p.spec.continuous
    let bike: number | undefined
    if (trackU !== undefined && w)
      bike = prot && !cont ? Math.max(trackU, Math.max(...at(q => E[q.j][q.s].lane)) + prot.setback + w / 2) : trackU
    const spec = crosswalkOf(cfg, p.spec)
    const walkU = avg(at(q => E[q.j][q.s].walk))
    const walkW = Math.max(0, ...near.map(q => E[q.j][q.s].walkW))
    const width = cont ? walkW || 8 : spec?.width ?? 10
    let u0 = spec?.setback !== undefined && !cont ? curb + spec.setback : walkU !== undefined ? Math.max(walkU - width / 2, cont ? 0 : curb + 1) : curb + 4
    if (bike !== undefined && !cont && spec?.setback === undefined)
      u0 = Math.max(u0, bike + w / 2 + (prot ? 2 : 1))
    const drive = !!p.spec.driveway
    const xw = spec || cont ? { u0, u1: u0 + width, marking: cont ? 'none' as const : spec?.marking ?? 'bars' as const, raised: cont || !!spec?.raised || !!cfg.raised, warnings: spec?.warnings ?? !drive, beacon: spec?.beacon, setback: u0 - curb } : undefined
    const byRule = cfg.control === 'signal' ? 'signal' : cfg.control === 'all-way-stop' ? 'stop' : cfg.control === 'two-way-stop' && p.street !== 'main' ? 'stop' : cfg.control === 'yield' && p.street !== 'main' ? 'yield' : 'none'
    const control = p.spec.control ?? (drive ? 'none' : cont ? 'yield' : byRule)
    const edge = xw ? xw.u1 : curb
    const box = p.spec.bikeBox ? p.spec.bikeBox + 3 : 0
    const line = p.spec.stopLine
    return { curb, bike, w, xw, control, cont, stop: edge + (cont ? 9 : box || (line || (line === 0 ? 0 : 4))) + (spec?.raised && !cfg.raised && !line ? 4 : 0), hasLine: line !== false && control !== 'none' }
  })

  /** Beside a driveway: how far out the trees and posts on that side stop. */
  const clearOf = (i: number): Arm['clear'] => {
    for (const side of [-1, 1] as const) {
      const j = beside(i, side)
      const d = j === undefined ? undefined : plans[j].spec.driveway
      if (d) {
        const half = Math.abs(edgeV(j!, (-side) as Side))
        return { side, trees: half + (d.clear?.trees ?? 0), posts: half + (d.clear?.posts ?? 0) }
      }
    }
  }

  /** At a T, the side of a through leg that no street joins. */
  const past = (i: number): Arm['past'] => {
    const x = across[i]
    const bare = ([-1, 1] as const).filter(side => beside(i, side) === undefined)
    return n > 2 && bare.length === 1 && !cfg.raised ? { side: bare[0], to: x.xw ? Math.max(0, x.xw.u0 - 1) : x.stop } : undefined
  }

  // The arms.
  const arms: Arm[] = plans.map((p: Plan, i) => {
    const x = across[i]
    const hi = Math.max(reachOf(p, ctx), x.stop + 8)
    const st = makeStrand(p, o, hi, (x.xw?.u1 ?? x.curb) + 12, cfg.curbless || p.curbless)
    const road = roadSpan(p.segs)
    const lanes = laneSpan(p.segs)
    const pinch = prot && inRoadBikes[i] ? (x.xw?.u1 ?? x.curb) + 3 : -1
    const edge = (side: Side, u: number) => {
      const bs = st.bands(u)
      const wide = side > 0 ? bs[road[1]].v1 : bs[road[0]].v0
      if (pinch < 0 || u >= pinch + 7)
        return wide
      const slim = side > 0 ? bs[lanes[1]].v1 : bs[lanes[0]].v0
      return u <= pinch ? slim : slim + ((wide - slim) * (u - pinch)) / 7
    }
    if (pinch >= 0) {
      const old = st.stations
      st.stations = (a, z) => [...new Set([...old(a, z), ...[pinch, pinch + 7].filter(u => u > a && u < z)])].sort((q, r) => q - r)
    }
    const curb = (side: Side, u: number) => {
      const k = cornerAt(i, side)
      const d = tangent(i, side) - u
      const flare = k.r && d > 0 ? k.r - Math.sqrt(Math.max(0, k.r ** 2 - Math.min(d, k.r) ** 2)) : 0
      return edge(side, u) + side * flare
    }
    const tracks = tracksOf(p.segs, st, !!prot)
    for (const side of [-1, 1] as const) {
      const j = beside(i, side)
      const t = tracks[side]
      if (t) {
        const own = natural[i][side]?.v ?? t.v
        t.near = j !== undefined && across[j].bike !== undefined && turn(i, j) % 90 === 0 ? side * across[j].bike! : own
      }
    }
    const bendFrom = (x.xw?.u1 ?? 0) + 2
    if (Object.keys(tracks).length) {
      const old = st.stations
      const more = Array.from({ length: 9 }, (_, k) => bendFrom + k * 3.5)
      st.stations = (q, z) => [...new Set([...old(q, z), ...more.filter(u => u > q && u < z)])].sort((p1, p2) => p1 - p2)
    }
    const outerFrom = (side: Side) => beside(i, side) === undefined ? 0 : Math.max((x.xw?.u1 ?? x.curb) + (x.cont ? 0 : 1), tangent(i, side) - (x.xw ? 4 : 0))
    const mi = p.segs.findIndex(s => s.type === 'median')
    const mb = mi < 0 ? undefined : st.bands(0)[mi]
    const mw = mb ? mb.v1 - mb.v0 : 0
    const through = (cfg.medianThrough === 'main' && p.street === 'main') || (cfg.medianThrough === 'side' && p.street === 'side')
    const nose = x.xw ? (mw >= 5.5 ? Math.max(x.xw.u0 - 5, x.curb + 1.5) : x.xw.u1 + 2) : x.curb + 3
    return {
      id: p.id,
      street: p.street,
      spec: p.spec,
      name: p.name,
      bearing: p.bearing,
      u: p.u,
      segs: p.segs,
      st,
      road,
      lanes,
      curb,
      xw: x.xw,
      stop: x.stop,
      hasLine: x.hasLine,
      tracks,
      outer: { [-1]: outerFrom(-1), 1: outerFrom(1) } as Arm['outer'],
      past: past(i),
      clear: clearOf(i),
      inner: pinch >= 0 ? pinch + 7 : x.xw ? x.xw.u1 + 1 : Math.max(tangent(i, -1), tangent(i, 1)),
      control: x.control,
      median: through ? 0 : nose,
      bend: (side: Side, u: number) => {
        const t = tracks[side]
        const own = natural[i][side]?.v
        if (!t || own === undefined)
          return 0
        const k = Math.max(0, Math.min(1, 1 - (u - bendFrom) / 28))
        return (Math.abs(t.near) - Math.abs(own)) * k * k * (3 - 2 * k)
      },
    }
  })
  arms.forEach((a, i) => {
    const x = across[i]
    if (x.bike === undefined)
      return
    const [v0, v1] = [a.curb(-1, x.bike), a.curb(1, x.bike)]
    a.bx = { u: x.bike, w: x.w, v0, v1, line: [a.st.at(x.bike, v0), a.st.at(x.bike, v1)], setback: x.bike - x.w / 2 - x.curb }
  })

  // The ground: sidewalk area, one piece per leg and one for the middle.
  const row = (i: number, side: Side, u: number) => {
    const bs = arms[i].st.bands(u)
    return (side > 0 ? bs[bs.length - 1].v1 : bs[0].v0) + side * arms[i].bend(side, u)
  }
  arms.forEach((_, i) => {
    for (const side of [-1, 1] as const)
      E[i][side].row = row(i, side, 0)
  })
  const open = plans.map((_, i) => across[i].cont ? i : -1).filter(i => i >= 0)
  /**
   * The back edge of the sidewalk round a corner, `set` ft further back. The plain corner, unless a wide
   * curb rounding would cut into the sidewalk: then an arc that keeps the sidewalk's own width.
   */
  const backEdge = (k: Corner, set = 0): P[] | undefined => {
    const q0 = rowMeet(k.i, k.j)
    if (!q0 || !k.ctr || !k.r || prot || open.includes(k.i) || open.includes(k.j))
      return undefined
    const [ui, uj] = [plans[k.i].u, plans[k.j].u]
    const q = add(add(q0, ui, set), uj, set)
    const ctr = W(k.ctr)
    const deep = (i: number, side: Side) => Math.abs(E[i][side].row - edgeV(i, side))
    // The 2 ft warning strips at the curb come on top of the width people walk in.
    const pads = [k.i, k.j].some(i => across[i].xw?.warnings) ? 2 : 0
    const w = Math.min(Math.max(E[k.i][1].walkW, E[k.j][-1].walkW) + pads, deep(k.i, 1), deep(k.j, -1))
    const R = k.r - w - set
    const d = sub(q, ctr)
    if (w < 1 || R < 1 || Math.hypot(...d) <= R + 0.05)
      return undefined
    // Where the straight back edges reach the arc.
    const reach = (u: P) => {
      const m = dot(d, u)
      const h = m * m - dot(d, d) + R * R
      return h < -1e-6 || m > 0 ? undefined : -m - Math.sqrt(Math.max(0, h))
    }
    const [ti, tj] = [reach(ui), reach(uj)]
    return ti === undefined || tj === undefined ? undefined : arcTo(ctr, add(q, ui, ti), add(q, uj, tj))
  }
  const paved = plans.map(p => p.segs.some(s => s.type === 'sidewalk' && s.width > 0))
  const ringOf = (list: number[], edgeAt: (i: number, side: Side, u: number) => number, from: (i: number, side: Side) => number, cornerPts: (i: number, j: number) => P[]) => {
    const pts: P[] = []
    list.forEach((i, k) => {
      const { st } = arms[i]
      pts.push(...st.stations(from(i, -1), st.hi).map(u => st.at(u, edgeAt(i, -1, u))))
      pts.push(...st.stations(from(i, 1), st.hi).reverse().map(u => st.at(u, edgeAt(i, 1, u))))
      pts.push(...cornerPts(i, list[(k + 1) % list.length]))
    })
    return pts
  }
  const rowMeet = (i: number, j: number): P | undefined => {
    const u = turn(i, j) > 178 ? undefined : crossAt(plans[j], E[j][-1].row, plans[i], E[i][1].row)
    return u === undefined ? undefined : arms[i].st.at(u, E[i][1].row)
  }
  const all = plans.map((_, i) => i)
  const rowFrom = (i: number, side: Side) => {
    const [a, z] = side > 0 ? [i, next(i)] : [prev(i), i]
    const back = backEdge(corners[a])
    const p = back ? back[side > 0 ? 0 : back.length - 1] : rowMeet(a, z)
    return p ? Math.max(0, dot(sub(p, o), plans[i].u)) : 0
  }
  const rowRing = ringOf(all, row, rowFrom, i => backEdge(corners[i]) ?? [])
  b.fill(Z.walk, paved.some(Boolean) ? 's-sidewalk' : 's-verge', rowRing, paved.some(Boolean) ? undefined : 'grass')
  b.line(Z.walk + 0.2, 'ed', rowRing, 1, undefined, true)
  b.scene.busy.push(rowRing)

  // The roadway: around every leg that isn't crossed by a continuous sidewalk.
  const live = all.filter(i => !open.includes(i))
  const arcOf = (k: Corner): P[] => k.c ? k.r ? arcTo(W(k.ctr!), W(add(k.c, plans[k.i].u, k.t)), W(add(k.c, plans[k.j].u, k.t))) : [W(k.c)] : []
  const roadRing = ringOf(live, (i, side, u) => arms[i].curb(side, u), (i, side) => {
    const j = side > 0 ? next(i) : prev(i)
    return open.includes(j) || beside(i, side) === undefined ? 0 : tangent(i, side)
  }, (i, j) => next(i) === j ? arcOf(corners[i]) : [])
  b.line(Z.curb, st0(arms).curbless ? 'ed' : 'curb', roadRing, 3.4, undefined, true)
  b.fill(Z.road, 's-travel-lane', roadRing)
  // The floor of the junction takes the main street's paving; plain asphalt is the roadway already there.
  const across180 = (i: number) => all.some(q => Math.abs(turn(i, q) - 180) < 8)
  const lead = live.find(i => plans[i].street === 'main') ?? live.find(across180) ?? live[0]
  const floor = lead === undefined ? undefined : plans[lead].segs.find(s => isLane(s) && s.width > 0)
  if (floor && !cfg.raised && live.length > 1 && surfaceOf(floor) !== 'asphalt') {
    const pts: P[] = []
    live.forEach((i) => {
      const { st, curb, inner, xw } = arms[i]
      const same = plans[i].segs.some(s => isLane(s) && surfaceOf(s) === surfaceOf(floor))
      const parks = plans[i].segs.some(s => s.type === 'parking' && s.width > 0)
      const to = Math.max(tangent(i, -1), tangent(i, 1), same ? Math.max(inner, parks && xw ? xw.u1 + 4 : 0) : 0)
      const us = (side: Side) => [...new Set([beside(i, side) === undefined || !live.includes(side > 0 ? next(i) : prev(i)) ? 0 : tangent(i, side), to])]
      pts.push(...us(-1).map(u => st.at(u, curb(-1, u))), ...us(1).reverse().map(u => st.at(u, curb(1, u))))
      if (live.includes(next(i)))
        pts.push(...arcOf(corners[i]))
    })
    b.fill(Z.strip, surfaceClass(floor), pts, coatOf(floor))
  }

  // Corners: parts, islands, lots.
  corners.forEach((k) => {
    const [i, j] = [k.i, k.j]
    lot(b, cfg.ground, k.id, rowMeet(i, j), arms[i], arms[j], row(i, 1, 60), row(j, -1, 60), undefined, set => backEdge(k, set))
    if (!k.c || open.includes(i) || open.includes(j))
      return
    const c = W(k.c)
    const m = add(W(k.ctr!), unit(sub(c, W(k.ctr!))), k.r)
    b.part({ id: `corner:${k.id}`, label: 'Corner', many: 'Corners', facts: [{ name: 'radius', ft: k.r, show: true }], at: k.r ? m : c, rank: 6 })
    if (!prot || !arms[i].bx || !arms[j].bx)
      return
    // The corner island, between the turning cars and the two bike crossings.
    const [ui, uj] = [plans[i].u, plans[j].u]
    const wi = arms[i].bx!.u - arms[i].bx!.w / 2 - 0.4
    const wj = arms[j].bx!.u - arms[j].bx!.w / 2 - 0.4
    const on = (a: P, u: number, d: P, v: number): P => W(add([a[0] * u, a[1] * u], right(d), v))
    const [vi, vj] = [edgeV(i, 1), edgeV(j, -1)]
    const A = on(ui, wi, ui, vi)
    const C = on(uj, wj, uj, vj)
    // Inner corner: where the edges of the two bike crossings meet.
    const inner = W(add([ui[0] * wi, ui[1] * wi], uj, wj))
    const shape = (r: number) => roundCorners([c, A, inner, C], [r, 1.6, 5, 1.6], true)
    if (prot.apron) {
      b.fill(Z.apron, 'apron', shape(k.r))
      b.line(Z.islandEdge, 'curb', shape(k.r), 1.2, undefined, true)
      b.part({ id: `apron:${k.id}`, label: 'Truck apron', many: 'Truck aprons', facts: [{ name: 'width', ft: prot.apron, show: true }], at: m, rank: 4 })
    }
    b.fill(Z.island, 's-sidewalk', shape(k.r2))
    b.line(Z.islandEdge, 'curb', shape(k.r2), 1.4, undefined, true)
    b.part({ id: `island:${k.id}`, label: 'Corner island', many: 'Corner islands', facts: [], at: [(c[0] + inner[0]) / 2 + (inner[0] - c[0]) * 0.1, (c[1] + inner[1]) / 2 + (inner[1] - c[1]) * 0.1], outline: poly(shape(k.r2)), rank: 1 })
  })

  // Bike tracks: along each leg, round the corners, over the legs they cross.
  const trackLine = (a: Arm, i: number, side: Side): P[] => {
    const t = a.tracks[side]!
    const j = beside(i, side)
    let from = 0
    if (j !== undefined && arms[j].bx) {
      const q = arms[j].bx!
      from = dot(sub(arms[j].st.at(q.u, side > 0 ? q.v0 : q.v1), o), a.u)
    }
    return a.st.stations(from, a.st.hi).map((u) => {
      const x = a.st.bands(u)[t.i]
      return a.st.at(u, (x.v0 + x.v1) / 2 + side * a.bend(side, u))
    })
  }
  arms.forEach((a, i) => {
    for (const side of [-1, 1] as const) {
      const t = a.tracks[side]
      if (t)
        paintTrack(b, trackLine(a, i, side), t.s, t.w)
    }
  })
  corners.forEach((k) => {
    const [ti, tj] = [arms[k.i].tracks[1], arms[k.j].tracks[-1]]
    if (!ti || !tj || !k.c || open.includes(k.i) || open.includes(k.j))
      return
    const u = crossAt(plans[k.j], tj.near, plans[k.i], ti.near)
    if (u === undefined)
      return
    const c = add([plans[k.i].u[0] * u, plans[k.i].u[1] * u], right(plans[k.i].u), ti.near)
    const f = fillet(c, plans[k.i].u, plans[k.j].u, 11)
    paintTrack(b, arcTo(W(f.ctr), W(add(c, plans[k.i].u, f.t)), W(add(c, plans[k.j].u, f.t))), { ...ti.s, direction: undefined }, Math.min(ti.w, 6))
  })
  const style = cfg.bikeCrossing ?? 'green'
  arms.forEach((a, i) => {
    if (!a.bx)
      return
    paintBikeCrossing(b, a.bx.line, a.bx.w, style, across[i].cont)
    const m = a.bx.line
    b.part({ id: `bikecrossing:${a.id}`, label: 'Bike crossing', many: 'Bike crossings', facts: [{ name: 'width', ft: a.bx.w }, { name: 'from the car lane', ft: Math.round(a.bx.setback * 10) / 10, show: !!prot }], at: [m[0][0] * 0.3 + m[1][0] * 0.7, m[0][1] * 0.3 + m[1][1] * 0.7], rank: across[i].cont ? 0 : 2 })
  })
  // Bike lanes in the roadway carry on across the junction as dashed lanes.
  if (!prot && cfg.bikeCrossing !== 'none') {
    arms.forEach((a, i) => {
      const k = all.find(q => q > i && Math.abs(turn(i, q) - 180) < 8)
      if (k === undefined || (a.control === 'stop' && cfg.bikeCrossing === undefined))
        return
      const z = arms[k]
      for (const side of [-1, 1] as const) {
        const [p, q] = [a, z].map((x, m) => x.st.bands(x.inner).find(h => isBike(h.s) && h.v1 - h.v0 > 1 && !Object.values(x.tracks).some(t => t!.i === h.i) && (h.v0 + h.v1) * (m ? -side : side) > 0))
        // Only over the legs crossed; not where a street runs straight past.
        if (p && q && beside(i, side) !== undefined)
          paintBikeCrossing(b, [a.st.at(across[i].curb, (p.v0 + p.v1) / 2), z.st.at(across[k].curb, (q.v0 + q.v1) / 2)], p.v1 - p.v0, style, !!plans[side > 0 ? next(i) : prev(i)].spec.driveway)
      }
    })
  }

  // The whole junction raised.
  if (cfg.raised) {
    const surface = cfg.raised === true ? undefined : cfg.raised.surface
    const topU = arms.map((a, i) => a.xw ? a.xw.u1 + 1 : Math.max(tangent(i, -1), tangent(i, 1)))
    const pts: P[] = []
    live.forEach((i) => {
      const { st } = arms[i]
      const us = (side: Side) => [...new Set([tangent(i, side), topU[i]])].filter(u => u <= topU[i])
      pts.push(...us(-1).map(u => st.at(u, arms[i].curb(-1, u))), ...us(1).reverse().map(u => st.at(u, arms[i].curb(1, u))))
      pts.push(...arcOf(corners[i]))
    })
    b.fill(Z.crossing - 0.5, `tb${surface ? ` sf-${surface}` : ''}`, pts, surface === 'brick' ? 'brick' : surface === 'brick-red' ? 'red' : undefined)
    b.line(Z.crossing - 0.4, 'ed', pts, 1, undefined, true)
    live.forEach(i => paintRamps(b, arms[i].st, topU[i], topU[i], arms[i].curb(-1, topU[i] + 3), arms[i].curb(1, topU[i] + 3), 'outer'))
    for (const i of live)
      arms[i].stop = Math.max(arms[i].stop, topU[i] + 7)
    b.part({ id: 'raised', label: 'Raised junction', facts: surface ? [{ name: 'surface', text: surface === 'asphalt' || surface === 'concrete' ? surface : 'brick' }] : [], at: add(o, [0, 0]), outline: poly(pts), rank: 1 })
  }
  if (cfg.trafficCircle) {
    const r = cfg.trafficCircle / 2
    b.disc(Z.island, 's-median', o, r, 'grass')
    b.scene.shapes.push({ z: Z.islandEdge + lift, cls: 'curb', d: circlePath(o, r), px: 1.6 })
    b.put(Z.tree, o, 0, 'circle-tree', ids => treeTop(ids, 12, 5))
    b.part({ id: 'trafficcircle', label: 'Traffic circle', facts: [{ name: 'diameter', ft: cfg.trafficCircle, show: true }], at: add(o, [r * 0.7, -r * 0.7]), rank: 1 })
  }

  arms.forEach((a, i) => a.spec.driveway ? paintDriveway(b, a, across[i].curb) : across[i].cont ? paintContinuous(b, a, across[i].curb) : paintArm(b, a, cfg))

  // Who's there.
  if (cfg.cast !== 'none') {
    arms.forEach((a, i) => {
      if (across[i].cont)
        return
      const waits = a.control === 'stop' || a.control === 'yield' || (a.control === 'signal' && a.street !== 'main')
      castArm(b, a, waits ? 'waits' : a.street === 'main' || a.control === 'signal' || !arms.some(q => q.street === 'main' && !across[arms.indexOf(q)].cont) ? 'moves' : 'empty', i, 3)
    })
  }
  return { draw: b, arms }
}

const st0 = (arms: Arm[]) => arms[0].st
export const circlePath = (c: P, r: number) => poly(arcCw(c, r, add(c, [r, 0]), add(c, [r * Math.cos(-0.02), r * Math.sin(-0.02)])))

/** What stands behind the sidewalk between two legs. */
export function lot(b: Draw, ground: LegsJunction['ground'], id: CornerId, corner: P | undefined, a: Arm, z: Arm, va: number, vz: number, gap = 5, back: (set: number) => P[] | undefined = () => undefined) {
  const g: Ground = (typeof ground === 'string' ? ground : ground?.[id]) ?? 'lawn'
  if (g === 'lawn')
    return
  const far = 900
  const set = g === 'buildings' ? gap : 0
  let pts: P[]
  if (corner) {
    const q = add(add(corner, a.u, set), z.u, set)
    pts = [...(back(set)?.reverse() ?? [q]), add(q, a.u, far), add(add(q, a.u, far), z.u, far), add(q, z.u, far)]
  }
  else {
    const n1 = right(a.u)
    pts = [a.st.at(far, va + set), a.st.at(far, va + far), add(z.st.at(far, vz - far), n1, 0), z.st.at(far, vz - set)]
  }
  b.fill(Z.lot, g === 'buildings' ? 'roof' : g === 'paved' ? 'lot' : 'field', pts)
  if (g === 'buildings') {
    b.line(Z.lot + 1, 'roof-e', pts, 1.4, undefined, true)
    if (corner) {
      const q = add(add(corner, a.u, set + 2.5), z.u, set + 2.5)
      b.line(Z.lot + 1, 'roof-e', [add(q, a.u, far), ...(back(set + 2.5) ?? [q]), add(q, z.u, far)], 0.9)
    }
  }
}

/** The main street's sidewalk (and bike lane) carried straight over a side street. */
function paintContinuous(b: Draw, a: Arm, curbU: number) {
  const { st } = a
  const x = a.xw!
  const [v0, v1] = [st.bands(x.u1)[a.road[0]].v0, st.bands(x.u1)[a.road[1]].v1]
  // The side street's own roadway starts behind the sidewalk, one ramp down.
  const road = patch(st, x.u1, st.hi, u => a.curb(-1, Math.max(u, x.u1)), u => a.curb(1, Math.max(u, x.u1)))
  b.line(Z.curb, 'curb', road, 3.4, undefined, true)
  b.fill(Z.road, 's-travel-lane', road)
  paintRamps(b, st, x.u1, x.u1, v0, v1, 'outer')
  // Between the main street's curb and the bike lane or sidewalk: the ramp up from the street, flared to let cars turn.
  const top = a.bx ? a.bx.u - a.bx.w / 2 : x.u0
  if (top - curbU > 1) {
    const f = Math.min(5, top - curbU)
    const mouth = [st.at(curbU, v0 - f), st.at(top, v0), st.at(top, v1), st.at(curbU, v1 + f)]
    b.fill(Z.crossing - 0.3, 'tb', mouth)
    b.line(Z.crossing - 0.2, 'ed', mouth, 1, undefined, true)
    const depth = Math.min(6, top - curbU)
    const w = v1 - v0
    const teeth = Math.max(2, Math.round(w / 6))
    for (let k = 0; k < teeth; k++) {
      const c = v0 + (w * (k + 0.5)) / teeth
      b.fill(Z.crossing, 'bar', [st.at(curbU + 0.5, c - 1), st.at(curbU + 0.5, c + 1), st.at(curbU + depth - 0.6, c)])
    }
  }
  if (x.warnings) {
    paintWarning(b, st, x.u0, x.u1, v0, -1)
    paintWarning(b, st, x.u0, x.u1, v1, 1)
  }
  // Drivers coming out give way before the sidewalk.
  const bs = st.bands(a.stop)
  const mid = bs.filter(q => q.i >= a.road[0] && q.i <= a.road[1])
  // One lane for both directions: the half on the driver's right.
  const into = mid.filter(q => q.s.type === 'travel-lane' && (q.s.direction === 'inbound' || q.s.direction === 'both')).map(q => q.s.direction === 'both' ? { ...q, v1: (q.v0 + q.v1) / 2 } : q)
  if (into.length && a.control !== 'none')
    paintTeeth(b, st, a.stop, into[0].v0 + 0.4, into[into.length - 1].v1 - 0.4)
  b.part({ id: `continuous:${a.id}`, label: a.bx ? 'Sidewalk and bike lane carry on' : 'Sidewalk carries on', facts: [{ name: 'sidewalk width', ft: Math.round((x.u1 - x.u0) * 10) / 10 }], at: st.at((x.u0 + x.u1) / 2, v0 * 0.4), outline: poly(patch(st, a.bx ? a.bx.u - a.bx.w / 2 : x.u0, x.u1, v0, v1)), rank: 1 })
  b.part({ id: `ramp:${a.id}`, label: 'Entrance ramp', many: 'Entrance ramps', facts: [], at: st.at(x.u1 + 3, v1 * 0.5), rank: 4 })
  // The rest of the leg is ordinary, less its crosswalk.
  paintArm(b, { ...a, xw: undefined, bx: undefined, hasLine: false, inner: x.u1 + 7, outer: { [-1]: x.u1 + 1, 1: x.u1 + 1 } as Arm['outer'] }, { kind: 'intersection', form: 'legs' })
  // People carrying on along the sidewalk, someone riding, a driver waiting.
  const m = (x.u0 + x.u1) / 2
  const along: P = right(st.head(m))
  putWalker(b, st.at(m, v0 + (v1 - v0) * 0.3), along, 5, 'walker')
  putWalker(b, st.at(m + 0.6, v1 + 10), [-along[0], -along[1]], 8, 'adult-child')
  if (a.bx)
    putRider(b, st.at(a.bx.u, v0 + (v1 - v0) * 0.72), [-along[0], -along[1]], 4)
  if (into.length)
    putCar(b, st.at(a.stop + 11, (into[0].v0 + into[0].v1) / 2), [-a.u[0], -a.u[1]], 7)
}

/**
 * A shop's driveway: the street's sidewalk (and raised bike lane) runs straight across at its own level, cars ramp up
 * only between the curb and the first path, and behind the sidewalk lie the parking lot and the shop.
 */
function paintDriveway(b: Draw, a: Arm, curbU: number) {
  const { st } = a
  const x = a.xw!
  const [v0, v1] = [st.bands(x.u1)[a.road[0]].v0, st.bands(x.u1)[a.road[1]].v1]
  const w = v1 - v0
  const STALL = 18
  const lotU = x.u1 + 12
  const lotEnd = lotU + 9 * 7
  // The way in, then the lot: one aisle with stalls on both sides.
  const way = patch(st, x.u1, lotU, v0, v1)
  const park = patch(st, lotU, lotEnd, v0 - STALL, v1 + STALL)
  for (const pts of [way, park])
    b.line(Z.road, 'curb', pts, 3, undefined, true)
  b.fill(Z.road + 1, 's-travel-lane', park)
  b.fill(Z.road + 1, 's-travel-lane', patch(st, x.u1, lotU + 0.5, v0, v1))
  b.line(Z.road + 1.2, 'ed', [st.at(x.u1, v0), st.at(x.u1, v1)], 1)
  for (const side of [-1, 1] as const) {
    const e = side < 0 ? v0 : v1
    for (let k = 0; k <= 7; k++)
      b.line(Z.paint, 'wh', [st.at(lotU + k * 9, e), st.at(lotU + k * 9, e + side * STALL)], 1.5)
    for (const k of side < 0 ? [0, 1, 3, 4, 6] : [2, 3, 5])
      putCar(b, st.at(lotU + (k + 0.5) * 9, e + side * (STALL / 2 + 0.5)), [right(a.u)[0] * side, right(a.u)[1] * side], k * 2 + (side < 0 ? 1 : 4))
  }
  // The shop, past a walkway beside the stalls.
  const shop = v1 + STALL + 6
  b.fill(Z.planting, 's-sidewalk', patch(st, x.u1, lotEnd, v1 + STALL, shop))
  const roof = (set: number) => patch(st, x.u1 + 4 + set, lotEnd - set, shop + set, shop + 70 - set)
  b.fill(Z.planting + 0.5, 'roof', roof(0))
  b.line(Z.planting + 0.6, 'roof-e', roof(0), 1.6, undefined, true)
  b.line(Z.planting + 0.6, 'roof-e', roof(2.5), 1, undefined, true)
  b.scene.busy.push(way)
  // The crossing and the driver waiting at it stay in sight.
  b.scene.keep.push([st.at(curbU, v0), st.at(x.u1, v1)], [st.at(x.u1, v0), st.at(x.u1 + 20, 0)])

  const word = (n: number) => Math.round(n * 10) / 10
  b.part({ id: `driveway:${a.id}`, label: 'Driveway', facts: [{ name: 'width', ft: word(w), show: true }], at: st.at(x.u1 + 5, v1 * 0.6), rank: 1 })

  // The curb is lowered across the opening; where there is a planting strip, it holds the ramp.
  const top = a.bx ? a.bx.u - a.bx.w / 2 : x.u0
  if (top - curbU > 1) {
    const f = Math.min(3, top - curbU)
    const mouth = [st.at(curbU, v0 - f), st.at(top, v0), st.at(top, v1), st.at(curbU, v1 + f)]
    b.fill(Z.crossing - 0.3, 'tb', mouth)
    b.line(Z.crossing - 0.2, 'ed', mouth, 1, undefined, true)
    b.part({ id: `ramp:${a.id}`, label: 'Ramp for cars', facts: [{ name: 'depth', ft: Math.round((top - curbU) * 10) / 10 }], at: st.at((curbU + top) / 2, v0 * 0.8), or: [st.at((curbU + top) / 2, v1 * 0.8)], rank: 1 })
  }
  b.part({ id: `continuous:${a.id}`, label: a.bx ? 'Sidewalk and bike lane carry on' : 'Sidewalk carries on', facts: [{ name: 'sidewalk width', ft: word(x.u1 - x.u0) }], at: st.at((x.u0 + x.u1) / 2, v1 * 0.85), or: [st.at((x.u0 + x.u1) / 2, v0 * 0.85)], outline: poly(patch(st, a.bx ? a.bx.u - a.bx.w / 2 : x.u0, x.u1, v0, v1)), rank: 1 })
  b.part({ id: `waits:${a.id}`, label: 'Drivers wait here', facts: [], at: st.at(x.u1 + 1.5, v0 * 0.6), rank: 2 })
  b.part({ id: `lot:${a.id}`, label: 'Shop parking lot', facts: [], at: st.at(lotU + 16, v1 * 0.5), rank: 2 })
  b.part({ id: `shop:${a.id}`, label: 'Shop', facts: [], at: st.at(lotU + 6, shop + 10), rank: 2 })

  // Someone walking and someone riding go first; a driver leaving waits behind the sidewalk.
  const m = (x.u0 + x.u1) / 2
  const along: P = right(st.head(m))
  putWalker(b, st.at(m, v0 + w * 0.3), along, 5, 'walker')
  putWalker(b, st.at(m + 0.6, v1 + 12), [-along[0], -along[1]], 8, 'adult-child')
  if (a.bx)
    putRider(b, st.at(a.bx.u, v0 + w * 0.78), [-along[0], -along[1]], 4)
  putCar(b, st.at(x.u1 + 10.5, v0 + w / 4), [-a.u[0], -a.u[1]], 7)
}
