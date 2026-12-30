// Kind 2: roundabouts. Every curb is a street edge rounded into the circle;
// splitter islands and lane lines follow the same curves. A turbo is two half
// circles with shifted centers, so its lanes spiral outward.
import type { CircleJunction, CornerId } from './types'
import type { Arm, Ctx, Side } from './arms'
import { shrubTop, treeTop, vehicleTop } from '../art'
import { castArm, crosswalkOf, makeStrand, nearEdges, paintArm, paintBikeCrossing, paintTrack, planLeg, putCar, putRider, putWalker, reachOf, readLegs, tracksOf } from './arms'
import { add, angle, arc, arcCw, arcTo, dirOf, dot, len, type P, right, sub, turnOf, unit } from './geom'
import { arrowArt } from './glyphs'
import { circlePath, cornerName, lot } from './legs'
import { paintTeeth, teethAlong } from './paint'
import { Draw, Z } from './scene'
import { isBike, isLane, laneSpan, roadSpan } from './strand'

const SIZES = {
  'one-lane': { d: 120, circ: 16, apron: 12, split: 8, reach: 60, enter: 65, exit: 90 },
  'two-lane': { d: 160, circ: 30, apron: 10, split: 10, reach: 75, enter: 75, exit: 110 },
  'mini': { d: 80, circ: 15, apron: 0, split: 4, reach: 25, enter: 25, exit: 30 },
  'turbo': { d: 168, circ: 34, apron: 12, split: 10, reach: 75, enter: 65, exit: 80 },
  'teardrop': { d: 120, circ: 18, apron: 10, split: 8, reach: 50, enter: 60, exit: 80 },
}
/** Bearing the turbo's halves slide along, for an E-W main road. */
const AXIS = 327.5

interface Ring { c: P, R: number }

export function buildCircle(cfg: CircleJunction, ctx: Ctx, prefix = '', lift = 0): { draw: Draw, arms: Arm[] } {
  const b = new Draw(lift, prefix)
  const { o } = ctx
  const size = SIZES[cfg.type]
  const mini = cfg.type === 'mini'
  const tb = cfg.type === 'turbo' ? { island: 50, inner: 17, divider: 1, outer: 16, ...cfg.turbo } : undefined
  const R = tb ? tb.island + tb.inner + tb.divider + tb.outer : (cfg.diameter ?? size.d) / 2
  const circ = tb ? R - tb.island : cfg.circulating ?? size.circ
  const Ri = R - circ
  const apron = mini ? Ri : Math.min(cfg.apron ?? size.apron, Ri - 2)
  const L = cfg.splitterLength ?? size.reach
  const sw = cfg.splitter ?? size.split

  // Half circles: the turbo's slide apart along its axis by half a lane each.
  const slide = tb ? (tb.inner + tb.divider) / 2 : 0
  const ax = dirOf(AXIS)
  const [A, B]: P[] = [add(o, ax, slide), add(o, ax, -slide)]
  /** The half on the N and E side of the axis. */
  const inA = (d: P) => dot(d, right(ax)) > 0

  const plans = readLegs(cfg).map(r => planLeg(r, { refuge: sw, taper: L * 0.62 }))
  const n = plans.length
  const next = (i: number) => (i + 1) % n
  const ring = (i: number, side: Side): Ring => {
    if (!tb)
      return { c: o, R }
    // Which half this side of the leg joins: judged just past the leg.
    const d = add(plans[i].u, right(plans[i].u), side * 0.9)
    return { c: inA(d) ? A : B, R }
  }

  const bikes = plans.map(p => tracksOf(p.segs, { hi: 0, bands: p.endless.bands } as unknown as Arm['st'], true))
  const hasBikes = bikes.some(t => t[-1] || t[1])
  const path = cfg.bikePath === false || cfg.underpass === 'both' || (!cfg.bikePath && !hasBikes) ? undefined : { setback: 16, width: 7, yields: 'drivers' as const, ...(cfg.bikePath || {}) }
  const under = (a: { street: string }) => cfg.underpass === 'both' || cfg.underpass === a.street
  const rb = path ? R + slide + path.setback + path.width / 2 : 0

  /** A street edge at v rounded into the circle: where the rounding starts, and its center in the leg's own directions. */
  const round = (i: number, side: Side, e: number, f: number) => {
    const q = ring(i, side)
    const rel = sub(q.c, o)
    const [cu, cv] = [dot(rel, plans[i].u), dot(rel, right(plans[i].u))]
    const v = side * (e + f)
    const u = cu + Math.sqrt(Math.max(1, (q.R + f) ** 2 - (v - cv) ** 2))
    return { u, v, f, q, e }
  }
  const across = plans.map((p, i) => {
    const [r0, r1] = roadSpan(p.segs)
    const inRoad = p.segs.some((s, k) => isBike(s) && s.width > 0 && k >= r0 && k <= r1)
    const pt = p.id === cfg.point
    const e = ([-1, 1] as const).map((side) => {
      const q = nearEdges(p, side)
      return Math.abs(inRoad ? q.lane : q.curb)
    })
    const f = pt ? [R * 3.2, R * 3.2] : [cfg.entryRadius ?? size.enter, cfg.exitRadius ?? size.exit]
    const flare = { [-1]: round(i, -1, e[0], f[0]), 1: round(i, 1, e[1], f[1]) } as Record<Side, ReturnType<typeof round>>
    const q = ring(i, -1)
    const rel = sub(q.c, o)
    // The circle's edge along the leg's center line.
    const edge = dot(rel, p.u) + Math.sqrt(Math.max(0, q.R ** 2 - dot(rel, right(p.u)) ** 2))
    const spec = crosswalkOf(cfg, p.spec)
    const width = spec?.width ?? 10
    const ringed = path && !p.spec.continuous
    const u0 = spec?.setback !== undefined ? edge + spec.setback : ringed ? Math.max(edge + 20, rb + path.width / 2 + 1.5) : edge + (mini ? 12 : 20)
    const xw = spec ? { u0, u1: u0 + width, marking: spec.marking ?? 'bars' as const, raised: !!spec.raised, warnings: spec.warnings ?? true, beacon: spec.beacon, setback: u0 - edge } : undefined
    return { inRoad, flare, edge, xw, pt }
  })

  const Rmax = Math.max(...across.map(x => Math.max(x.xw?.u1 ?? 0, x.edge + (mini ? 8 : 9))))
  const arms: Arm[] = plans.map((p, i) => {
    const x = across[i]
    const { edge, flare } = x
    const full = Math.max(edge + L * 0.38, (x.xw?.u1 ?? 0) + 4)
    const hi = Math.max(reachOf(p, ctx), (x.xw?.u1 ?? edge) + 20)
    const st = makeStrand(p, o, hi, full, !!cfg.curbless || p.curbless)
    const road = roadSpan(p.segs)
    const lanes = laneSpan(p.segs)
    const pinch = x.inRoad ? full + 2 : -1
    const old = st.stations
    const bends = [-1, 1].flatMap(s => Array.from({ length: 14 }, (_, k) => edge * 0.8 + ((flare[s as Side].u - edge * 0.8) * k) / 13))
    st.stations = (q, z) => [...new Set([...old(q, z), ...[...bends, pinch, pinch + 9].filter(u => u > q + 0.1 && u < z - 0.1)])].sort((g, h) => g - h)
    const straightEdge = (side: Side, u: number) => {
      const bs = st.bands(u)
      const wide = side > 0 ? bs[road[1]].v1 : bs[road[0]].v0
      if (pinch < 0 || u >= pinch + 9)
        return wide
      const slim = side > 0 ? bs[lanes[1]].v1 : bs[lanes[0]].v0
      return u <= pinch ? slim : slim + ((wide - slim) * (u - pinch)) / 9
    }
    const tracks = tracksOf(p.segs, st, true)
    for (const side of [-1, 1] as const) {
      if (tracks[side])
        tracks[side]!.near = bikes[i][side]?.v ?? tracks[side]!.v
    }
    const far = under(p) ? Rmax + 26 : (x.xw?.u1 ?? edge + 4) + 1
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
      curb: (side: Side, u: number) => straightEdge(side, u) + bow(flare[side], u, 0) * side,
      xw: x.xw,
      stop: (x.xw?.u1 ?? edge + 2) + (x.xw?.raised ? 9 : 4),
      hasLine: false,
      tracks,
      outer: { [-1]: far, 1: far } as Arm['outer'],
      inner: pinch >= 0 ? pinch + 9 : far,
      control: p.spec.control ?? (x.pt ? 'none' : 'yield'),
      median: edge + 1.5,
      circle: { c: tb ? A : o, r: tb ? R - tb.outer / 2 : R - circ / 2 },
      bend: () => 0,
    }
  })
  /** How far a curve `inset` ft inside the curb has bent away from its straight line at u. */
  function bow(k: { u: number, f: number }, u: number, inset: number) {
    const d = k.u - u
    const r = k.f + inset
    return d > 0 ? r - Math.sqrt(Math.max(0, r * r - Math.min(d, r) ** 2)) : 0
  }
  /** Any line along the leg, bent into the circle like the curb beside it. */
  const follow = (i: number, side: Side, v: number, u: number) => v + side * bow(across[i].flare[side], u, across[i].flare[side].e - Math.abs(v))

  // Ground: a ring of sidewalk joined to the streets'.
  const paved = plans.some(p => p.segs.some(s => s.type === 'sidewalk' && s.width > 0))
  const walkW = Math.max(6, ...plans.map(p => nearEdges(p, 1).walkW))
  const Rw = Rmax
  const row = (i: number, side: Side, u: number) => {
    const bs = arms[i].st.bands(u)
    return side > 0 ? bs[bs.length - 1].v1 : bs[0].v0
  }
  const rowTurn = (i: number, side: Side) => {
    const e = Math.abs(row(i, side, 0))
    const f = 16
    return { e, f, u: e + 1 < Rw ? Math.sqrt((Rw + f) ** 2 - (e + f) ** 2) : 0 }
  }
  /** A closed outline: along each leg, rounded into a circle, round to the next leg. */
  const outlineOf = (edgeAt: (i: number, side: Side, u: number) => number, turnAt: (i: number, side: Side) => { u: number, v: number, f: number, q: Ring }) => {
    const pts: P[] = []
    plans.forEach((p, i) => {
      const { st } = arms[i]
      const into = (side: Side): P[] => {
        const k = turnAt(i, side)
        if (!k.u)
          return [st.at(0, edgeAt(i, side, 0))]
        const c = st.at(k.u, k.v)
        const on = add(k.q.c, unit(sub(c, k.q.c)), k.q.R)
        return arcTo(c, st.at(k.u, k.v - side * k.f), on)
      }
      const [l, r] = [into(-1), into(1)]
      const [ul, ur] = [turnAt(i, -1).u, turnAt(i, 1).u]
      if (i === 0)
        pts.push(...l.reverse())
      pts.push(...st.stations(ul, st.hi).map(u => st.at(u, edgeAt(i, -1, u))))
      pts.push(...st.stations(ur, st.hi).reverse().map(u => st.at(u, edgeAt(i, 1, u))))
      pts.push(...r)
      const j = next(i)
      const kj = turnAt(j, -1)
      const cj = arms[j].st.at(kj.u, kj.v)
      const on = add(kj.q.c, unit(sub(cj, kj.q.c)), kj.q.R)
      const q = turnAt(i, 1).q
      pts.push(...arcCw(q.c, q.R, r[r.length - 1], on))
      if (j !== 0)
        pts.push(...arcTo(cj, on, arms[j].st.at(kj.u, kj.v + kj.f)))
    })
    return pts
  }
  const rowRing = outlineOf(row, (i, side) => {
    const k = rowTurn(i, side)
    return { u: k.u, v: side * (k.e + k.f), f: k.f, q: { c: o, R: Rw } }
  })
  b.fill(Z.walk, paved ? 's-sidewalk' : 's-verge', rowRing, paved ? undefined : 'grass')
  b.line(Z.walk + 0.2, 'ed', rowRing, 1, undefined, true)
  b.scene.busy.push(rowRing)
  arms.forEach((a, i) => {
    const z = arms[next(i)]
    const wide = (z.bearing - a.bearing + 360) % 360 || 360
    const c = wide < 178 ? add(o, unit(add(a.u, z.u)), Rw / Math.max(0.5, Math.cos(((wide / 2) * Math.PI) / 180)) * 0.78) : undefined
    lot(b, cfg.ground, cornerName(a.id, z.id) as CornerId, c, a, z, row(i, 1, 200), row(next(i), -1, 200))
  })
  // Planting between the curb and the first path keeps people on foot at the crossings.
  if (paved && !mini) {
    const outerEdge = path ? rb - path.width / 2 - 1 : Math.min(...arms.map(a => a.xw?.u0 ?? Rw)) - 1
    if (outerEdge > R + slide + 2.5)
      b.disc(Z.planting, 's-furnishing', o, outerEdge, 'grass')
    const walkMid = path ? (rb + path.width / 2 + 3 + Rw) / 2 : Rw - walkW / 2
    b.shape({ z: Z.joint, cls: 'jt', d: circlePath(o, walkMid), ft: Math.min(walkW, Rw - walkMid) * (path ? 1.6 : 1), dash: [0.28, 4.72] })
  }

  // The roadway, the island, the splitters.
  const roadRing = outlineOf((i, side, u) => arms[i].curb(side, u), (i, side) => across[i].flare[side])
  b.line(Z.curb, 'curb', roadRing, 3.4, undefined, true)
  b.fill(Z.road, 's-travel-lane', roadRing)
  const half = (c: P, r: number, a: boolean): P[] => {
    const s = angle([0, 0], ax)
    return a ? arc(c, r, s, s + Math.PI) : arc(c, r, s - Math.PI, s)
  }
  if (tb) {
    for (const [c, a] of [[A, true], [B, false]] as const) {
      b.line(Z.island, 'curb', half(c, tb.island, a), 3, undefined, true)
      b.fill(Z.island + 0.1, 'apron', half(c, tb.island, a))
      b.fill(Z.island + 0.2, 's-median', half(c, tb.island - apron, a), 'grass')
      b.line(Z.islandEdge, 'curb', half(c, tb.island - apron, a), 1.2)
      paintDivider(c, a)
    }
  }
  else {
    b.shape({ z: Z.island, cls: 'curb', d: circlePath(o, Ri), px: 3 })
    b.disc(Z.island + 0.1, apron ? 'apron' : 's-median', o, Ri, apron ? undefined : 'grass')
    if (apron && Ri - apron > 2) {
      b.shape({ z: Z.island + 0.2, cls: 'curb', d: circlePath(o, Ri - apron), px: 3 })
      b.disc(Z.island + 0.3, 's-median', o, Ri - apron, 'grass')
    }
    if (cfg.type === 'two-lane') {
      const d = circlePath(o, Ri + circ / 2)
      b.shape({ z: Z.paint, cls: 'wh', d, px: 1.5, dash: [6, 6] })
    }
  }
  const green = tb ? tb.island - apron - slide : Ri - apron
  if (!mini && green > 8) {
    b.put(Z.tree, o, 0, 'center-tree', ids => treeTop(ids, Math.min(17, green * 0.9), 3))
    if (green > 20) {
      for (let k = 0; k < 5; k++)
        b.put(Z.tree - 1, add(o, dirOf(k * 72 + 20), green * 0.68), k * 50, `shrub-${k % 2}`, ids => shrubTop(ids, 5, k % 2))
    }
  }
  if (tb) {
    b.part({ id: 'circle', label: 'Turbo-roundabout', facts: [{ name: 'across', ft: 2 * (R + slide), show: true }], at: add(o, dirOf(60), R - tb.outer / 2), rank: 1 })
  }
  else {
    b.part({ id: 'circle', label: ({ 'one-lane': 'One-lane circle', 'two-lane': 'Two-lane circle', 'mini': 'Mini-roundabout', 'teardrop': 'Teardrop roundabout' } as Record<string, string>)[cfg.type], facts: [{ name: cfg.type === 'teardrop' ? 'across the round end' : 'diameter', ft: 2 * R, show: true }, { name: 'roadway', ft: circ }], at: add(o, dirOf(cfg.point === 'E' ? 225 : 48), R - circ / 2), rank: 1 })
  }
  if (mini) {
    b.part({ id: 'center', label: 'Island drivers can roll over', facts: [{ name: 'diameter', ft: 2 * Ri, show: true }], at: o, rank: 2 })
  }
  else {
    b.part({ id: 'center', label: cfg.type === 'teardrop' ? 'Teardrop island' : 'Center island', facts: [{ name: cfg.type === 'teardrop' ? 'round end' : 'diameter', ft: 2 * (Ri - apron) }], at: add(o, dirOf(300), green * 0.5), rank: 5 })
    if (apron)
      b.part({ id: 'truckapron', label: 'Truck apron', facts: [{ name: 'width', ft: apron, show: true }], at: add(tb ? A : o, dirOf(tb ? 30 : 210), Ri - apron / 2), rank: 3 })
  }

  function paintDivider(c: P, a: boolean) {
    const r = tb!.island + tb!.inner + tb!.divider / 2
    const line = half(c, r, a)
    // Open where drivers entering cross to the inner lane.
    const shut = line.map((p) => {
      return !plans.some((q) => {
        const d = sub(p, o)
        const v = dot(d, right(q.u))
        return dot(d, q.u) > 0 && v < 4 && v > -Math.abs(nearEdges(q, -1).curb) - 6
      })
    })
    let run: P[] = []
    const flush = () => {
      if (run.length > 2) {
        if (tb!.flat) {
          b.line(Z.paint, 'wh', run, 3)
        }
        else {
          b.band(Z.island, 'st-curb', run, tb!.divider + 1)
          b.band(Z.island + 0.1, 'st-edge', run, 0.35)
        }
      }
      run = []
    }
    line.forEach((p, k) => shut[k] ? run.push(p) : flush())
    flush()
    if (a)
      b.part({ id: 'dividers', label: tb!.flat ? 'Flat lane dividers' : 'Raised lane dividers', facts: [], at: line[Math.floor(line.length * 0.62)], rank: 2 })
  }

  // The bikes' way round, and how the streets' lanes reach it.
  if (path) {
    b.shape({ z: Z.track - 0.5, cls: 'st-edge', d: circlePath(o, rb), ft: path.width + 0.5 })
    const red = cfg.bikeCrossing === 'red'
    b.shape({ z: Z.track, cls: red ? 'st-red' : 'st-green', d: circlePath(o, rb), ft: path.width, coat: red ? 'red' : undefined })
    b.part({ id: 'bikepath', label: 'Bike path round the circle', facts: [{ name: 'width', ft: path.width, show: true }, { name: 'from the circle', ft: path.setback }], at: add(o, dirOf(135), rb), rank: 2 })
  }
  arms.forEach((a, i) => {
    for (const side of [-1, 1] as const) {
      const t = a.tracks[side]
      if (!t)
        continue
      const mid = (u: number) => (a.st.bands(u)[t.i].v0 + a.st.bands(u)[t.i].v1) / 2
      if (under(a)) {
        const gate = Rw + 14
        paintTrack(b, a.st.stations(gate, a.st.hi).map(u => a.st.at(u, mid(u))), t.s, t.w)
        // Into the tunnel: the way down's side walls, the dark mouth, then a dashed line under everything.
        b.fill(Z.track + 0.4, 'mouth', [a.st.at(gate, t.near - t.w / 2), a.st.at(gate, t.near + t.w / 2), a.st.at(gate - 14, t.near + t.w / 2), a.st.at(gate - 14, t.near - t.w / 2)])
        for (const e of [-1, 1])
          b.line(Z.thing, 'curb', [a.st.at(gate + 40, mid(gate + 40) + (e * t.w) / 2 + e * 0.5), a.st.at(gate - 14, t.near + (e * t.w) / 2 + e * 0.5)], 2.4)
        for (const e of [-1, 1])
          b.line(Z.cover - 2, 'ghost', [a.st.at(gate - 14, t.near + (e * t.w) / 2), a.st.at(0, t.near + (e * t.w) / 2)], 1.6, [3, 2.4])
        continue
      }
      if (!path)
        continue
      const f = 22
      const e = Math.abs(t.near)
      const u = Math.sqrt(Math.max(1, (rb + f) ** 2 - (e + f) ** 2))
      const c = a.st.at(u, side * (e + f))
      const s = { ...t.s, direction: undefined }
      const join = arcTo(c, add(o, unit(sub(c, o)), rb), a.st.at(u, side * e))
      paintTrack(b, [...join, ...a.st.stations(u, a.st.hi).slice(1).map(q => a.st.at(q, mid(q)))], s, t.w)
    }
    if (path && a.xw) {
      const ends = ([-1, 1] as const).map((side) => {
        let u = rb
        for (let k = 0; k < 4; k++) u = Math.sqrt(Math.max(1, rb ** 2 - a.curb(side, u) ** 2))
        return a.st.at(u, a.curb(side, u))
      })
      const line = arcTo(o, ends[0], ends[1])
      a.bx = { u: rb, w: path.width, v0: a.curb(-1, rb), v1: a.curb(1, rb), line, setback: path.setback }
      paintBikeCrossing(b, line, path.width, cfg.bikeCrossing ?? 'green', !!a.xw.raised)
      b.part({ id: `bikecrossing:${a.id}`, label: 'Bike crossing', many: 'Bike crossings', facts: [{ name: 'from the circle', ft: Math.round(rb - path.width / 2 - across[i].edge), show: !tb }], at: a.st.at(rb, a.curb(1, rb) * 0.6), rank: 4 })
      // Who gives way there.
      const bs = a.st.bands(a.stop).filter(x => isLane(x.s) && x.v1 - x.v0 > 1)
      const [ins, outs] = [bs.filter(x => x.s.direction === 'inbound'), bs.filter(x => x.s.direction !== 'inbound')]
      if (path.yields === 'drivers') {
        const lead = a.xw.raised ? 7.5 : 1.5
        if (ins.length)
          paintTeeth(b, a.st, a.xw.u1 + lead, ins[0].v0 + 0.5, ins[ins.length - 1].v1 - 0.5)
        const q = rb - path.width / 2 - lead
        if (outs.length)
          paintTeeth(b, a.st, q, follow(i, 1, outs[0].v0, q) + 0.5, follow(i, 1, outs[outs.length - 1].v1, q) - 0.5, -1)
      }
      else {
        // Riders come round counterclockwise: they reach the leg from its right side.
        const at = a.curb(1, rb) + 1.5
        const p = a.st.at(Math.sqrt(rb ** 2 - at ** 2), at)
        const out = unit(sub(p, o))
        teethAlong(b, [add(p, out, path.width / 2 - 0.5), add(p, out, -path.width / 2 + 0.5)], 1.3, 2, 1.8)
      }
    }
  })
  if (cfg.underpass)
    b.part({ id: 'underpass', label: 'Bikes pass under the roundabout', facts: [], at: ((a?: Arm) => a?.tracks[1] ? a.st.at(Rw + 8, a.tracks[1]!.near) : o)(arms.find(under)), rank: 1 })

  // Legs, splitters, yield lines.
  arms.forEach((a, i) => {
    const m = a.segs.findIndex(s => s.type === 'median')
    let splitter: P[] | undefined
    let paved2 = false
    if (m >= 0 && across[i].pt) {
      // The teardrop's tail: the circle's inner edge bends out along the leg and closes on its median.
      const k = across[i].flare
      const edgeAt = (side: Side, u: number) => {
        const w = a.st.bands(u)[m]
        const own = side > 0 ? w.v1 : w.v0
        const d = k[side].u - u
        if (d <= 0)
          return own
        const lane = k[side].e - Math.abs(own)
        const from = (k[side].u * Ri) / (R + k[side].f)
        const inset = lane + (circ - lane) * Math.min(1, d / (k[side].u - from)) ** 2
        return k[side].v - side * Math.sqrt((k[side].f + inset) ** 2 - d * d)
      }
      const [l, r]: [P[], P[]] = [[], []]
      const from = (k[1].u * Ri) / (R + k[1].f)
      // The truck apron narrows to nothing along the tail, so the island is one teardrop.
      const rim: [P[], P[]] = [[], []]
      const core: [P[], P[]] = [[], []]
      const along: number[] = []
      for (const u of a.st.stations(from, a.st.hi)) {
        const [p, q] = [edgeAt(-1, u), edgeAt(1, u)]
        if (q - p < 1.2)
          break
        l.push(a.st.at(u, p))
        r.push(a.st.at(u, q))
        if (u <= R) {
          along.push(u)
          rim[0].push(a.st.at(u, p))
          rim[1].push(a.st.at(u, q))
        }
      }
      splitter = [...l, ...r.reverse()]
      paved2 = a.segs[m].width === 0
      // Square in from each edge: it starts as the round end's own apron.
      rim.forEach((e, s) => e.forEach((p, j) => {
        const d = j === 0 ? unit(sub(e[1] ?? p, p)) : unit(sub(e[Math.min(j + 1, e.length - 1)], e[j - 1]))
        const inward = j === 0 ? unit(sub(o, p)) : ([-d[1], d[0]].map(x => x * (s ? -1 : 1)) as P)
        const way = dot(inward, sub(a.st.at(from, 0), p)) < 0 ? -1 : 1
        core[s].push(add(p, inward, way * apron * (1 - ((along[j] - from) / Math.max(1, along[along.length - 1] - from)) ** 2)))
      }))
      if (apron && core[0].length > 1) {
        b.fill(Z.island + 0.15, 'apron', [...rim[0], ...[...rim[1]].reverse()])
        for (const line of core)
          b.line(Z.island + 0.2, 'curb', line, 3)
        b.fill(Z.island + 0.3, 's-median', [...core[0], ...core[1].reverse()], 'grass')
      }
      b.part({ id: `tail:${a.id}`, label: 'Island closes this side', facts: [], at: a.st.at(R - 3, 0), rank: 3 })
    }
    else if (m >= 0) {
      const c = ring(i, -1)
      const W = (u: number) => a.st.bands(u)[m]
      const [l, r]: [P[], P[]] = [[], []]
      let last = 0
      for (const u of a.st.stations(across[i].edge * 0.7, a.st.hi)) {
        const w = W(u)
        if (w.v1 - w.v0 < 1.2 && u > across[i].edge)
          break
        const [p, q] = [a.st.at(u, follow(i, -1, w.v0, u)), a.st.at(u, follow(i, 1, w.v1, u))]
        // Its near end follows the circle, a foot outside it. An edge that
        // bends far enough crosses the circle and comes out again past the
        // exit: only the run from the street to the first crossing counts.
        if (len(sub(p, c.c)) > c.R + 1)
          l.push(p)
        else
          l.length = 0
        if (len(sub(q, ring(i, 1).c)) > c.R + 1)
          r.push(q)
        else
          r.length = 0
        last = u
      }
      if (l.length > 1 && r.length > 1) {
        const tip = last < a.st.hi - 1 ? [a.st.at(last + 1.5, (W(last).v0 + W(last).v1) / 2)] : []
        const on = (p: P, k: Ring) => add(k.c, unit(sub(p, k.c)), k.R + 1)
        splitter = [...l, ...tip, ...r.reverse(), ...(tb ? [on(r[r.length - 1], ring(i, 1)), on(l[0], c)] : arcTo(c.c, on(r[r.length - 1], c), on(l[0], c)))]
        paved2 = a.segs[m].surface === 'concrete' || a.segs[m].width === 0
      }
      b.part({ id: `splitter:${a.id}`, label: 'Splitter island', many: 'Splitter islands', facts: [{ name: 'width', ft: Math.round((W(a.xw?.u1 ?? last).v1 - W(a.xw?.u1 ?? last).v0) * 10) / 10, show: true }], at: a.st.at(Math.min(last - 6, (a.xw?.u1 ?? 0) + 8), (W(last).v0 + W(last).v1) / 2), rank: 4 })
    }
    paintArm(b, a, cfg, splitter ? { splitter, paved: paved2, low: across[i].pt } : {})
    // Lanes on the way in and out, bent with the curb.
    const bs = a.st.bands(a.stop).filter(x => isLane(x.s) && x.v1 - x.v0 > 1)
    for (let k = 1; k < bs.length; k++) {
      if (bs[k].v0 - bs[k - 1].v1 > 0.3 || (bs[k - 1].s.direction ?? 'outbound') !== (bs[k].s.direction ?? 'outbound'))
        continue
      const v = bs[k].v0
      const side: Side = v < 0 ? -1 : 1
      b.line(Z.paint, 'wh', a.st.stations(across[i].edge + 2, a.stop).filter(u => !a.xw || u < a.xw.u0 || u > a.xw.u1).map(u => a.st.at(u, follow(i, side, v, u))), 1.5, tb ? undefined : [6, 4])
    }
    if (a.control === 'yield') {
      const ins = bs.filter(x => x.s.direction === 'inbound')
      if (ins.length) {
        const q = ring(i, -1)
        const to = (v: number) => {
          let u = across[i].edge
          for (let k = 0; k < 5; k++) {
            const w = follow(i, -1, v, u)
            const rel = sub(q.c, o)
            u = dot(rel, a.u) + Math.sqrt(Math.max(1, (q.R + 0.4) ** 2 - (w - dot(rel, right(a.u))) ** 2))
          }
          return a.st.at(u, follow(i, -1, v, u))
        }
        const [p, z] = [to(ins[ins.length - 1].v1 - 0.6), to(ins[0].v0 + 0.8)]
        teethAlong(b, arcTo(q.c, p, z), 1.6, 2.6, 2.2)
      }
    }
  })
  // Which way round.
  arms.forEach((a, i) => {
    const wide = ((arms[next(i)].bearing - a.bearing + 360) % 360) || 360
    if (cfg.type === 'teardrop' && wide > 100 && n < 4)
      return
    const d = dirOf(a.bearing + wide / 2)
    const lanesAt = tb ? [tb.island + tb.inner / 2, R - tb.outer / 2] : cfg.type === 'two-lane' ? [R - circ * 0.25, R - circ * 0.75] : [R - circ / 2]
    for (const r of lanesAt)
      b.put(Z.stencil, add(tb ? (inA(d) ? A : B) : o, d, r), turnOf([d[1], -d[0]]), 'arrow-through', () => arrowArt('through'))
  })

  if (cfg.cast !== 'none') {
    const spin = (deg: number, r: number, seed: number, bus = false) => {
      const d = dirOf(deg)
      const c = tb ? (inA(d) ? A : B) : o
      const at = add(c, d, r)
      const h: P = [d[1], -d[0]]
      if (bus)
        b.put(Z.mover, at, turnOf(h), 'bus', () => vehicleTop('bus', seed, true))
      else
        putCar(b, at, h, seed)
    }
    const mid = tb ? R - tb.outer / 2 : cfg.type === 'two-lane' ? R - circ * 0.25 : R - circ / 2
    if (cfg.type !== 'teardrop' || cfg.point === 'E') {
      spin(cfg.type === 'teardrop' ? 292 : 248, mid, 2)
    }
    if (tb || cfg.type === 'two-lane')
      spin(68, tb ? tb.island + tb.inner / 2 : R - circ * 0.75, 3)
    arms.forEach((a, i) => castArm(b, { ...a, bx: undefined }, a.id === 'S' || a.id === 'E' ? 'waits' : 'moves', i, 2))
    if (path) {
      putRider(b, add(o, dirOf(130), rb), [dirOf(130)[1], -dirOf(130)[0]], 1)
      putRider(b, add(o, dirOf(318), rb), [dirOf(318)[1], -dirOf(318)[0]], 2)
    }
    if (paved)
      putWalker(b, add(o, dirOf(228), Rw - 3), [dirOf(228)[1], -dirOf(228)[0]], 4, 'walker-dress')
  }
  return { draw: b, arms }
}
