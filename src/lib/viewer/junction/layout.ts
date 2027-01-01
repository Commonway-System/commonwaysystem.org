// Kind 3: drawings too big for one junction. Pieces (kinds 1 and 2) are set
// down at points; roads join them. Everything lands in one scene, so roads
// and pieces melt together where they meet at the same level.
import type { CircleJunction, LayoutJunction, LegsJunction, Road, RoadStop } from './types'
import type { Arm } from './arms'
import type { Strand, Zone } from './strand'
import { segmentLabel } from '../geometry'
import { paintBikeCrossing, putCar } from './arms'
import { buildCircle } from './circle'
import { addIslands } from './compile'
import { add, len, type P, poly, sub } from './geom'
import { signFor } from './glyphs'
import { buildLegs } from './legs'
import { bikeStencil, paintArrows, paintBreak, paintItems, paintBars, paintLines, paintMedian, paintParked, paintRamps, paintStrips, paintTeeth, patch } from './paint'
import { Draw, LEVEL, Z } from './scene'
import { bent, curblessOf, dirOfLane, edges, isBike, isLane, roadSpan, segmentsOf } from './strand'

export function buildLayout(cfg: LayoutJunction, box: P): { draw: Draw, arms: (Arm & { piece: string })[] } {
  const b = new Draw()
  const arms: (Arm & { piece: string })[] = []
  for (const p of cfg.pieces ?? []) {
    const o: P = [p.at[0], p.at[1]]
    // Legs without a length run past the edge of the drawing.
    const reach = (d: P) => Math.min(...([0, 1] as const).map(k => Math.abs(d[k]) < 0.01 ? 1e9 : (Math.sign(d[k]) * box[k] - o[k]) / d[k]))
    const full = { crosswalk: cfg.crosswalk, ground: cfg.ground, bikeCrossing: cfg.bikeCrossing, main: cfg.main, side: cfg.side, cast: cfg.cast, ...p, kind: 'intersection' as const }
    const made = full.form === 'legs' ? buildLegs(full as LegsJunction, { o, reach }, `${p.id}.`) : buildCircle(full as CircleJunction, { o, reach }, `${p.id}.`)
    addIslands(made.draw, p.islands)
    b.take(made.draw.scene)
    arms.push(...made.arms.map(a => Object.assign(a, { piece: p.id })))
    for (const a of made.arms) {
      if (a.name)
        b.scene.names.push({ text: a.name, at: a.st.at(a.st.hi * 0.7, 0), u: a.u })
    }
  }
  for (const r of cfg.roads ?? [])
    paintRoad(b, r, arms, cfg.cast !== 'none')
  addIslands(b, cfg.islands)
  return { draw: b, arms }
}

/** Where a road's end lies: a point, or the end of a piece's leg. */
function endOf(at: Road['points'][number], arms: (Arm & { piece: string })[], road: string): { p: P, r?: number, u?: P } {
  if (typeof at !== 'string')
    return { p: [at[0], at[1]], r: at[2] }
  const [piece, leg] = at.split('.')
  const a = arms.find(q => q.piece === piece && q.id === leg)
  if (!a)
    throw new Error(`Junction drawing: road "${road}" starts or ends at "${at}", but there is no such piece and leg.`)
  return { p: a.st.at(a.st.hi, 0), u: a.u }
}

export function paintRoad(b0: Draw, r: Road, arms: (Arm & { piece: string })[], cast: boolean) {
  const ends = r.points.map(p => endOf(p, arms, r.id))
  const pts: [number, number, number][] = ends.map(e => [e.p[0], e.p[1], e.r ?? 40])
  // Leave a piece in the direction its leg points before bending away.
  const lead = (k: number, next: number) => {
    const e = ends[k]
    if (!e.u)
      return undefined
    const d = Math.min(50, len(sub(ends[next].p, e.p)) * 0.35)
    const q = add(e.p, e.u, d)
    return [q[0], q[1], 180] as [number, number, number]
  }
  const [first, last] = [lead(0, 1), lead(ends.length - 1, ends.length - 2)]
  const line = [pts[0], ...(first ? [first] : []), ...pts.slice(1, -1), ...(last ? [last] : []), pts[pts.length - 1]]
  const segs = segmentsOf(r.segments)
  const zones: Zone[] = (r.widths ?? []).map(w => ({ from: w.from, to: w.to, taper: w.taper ?? 50, widths: w.widths }))
  const st: Strand = bent(r.id, line, segs, zones, r.curbless ?? curblessOf(r.segments))
  const level = r.level ?? 'level'
  const b = new Draw(level === 'under' ? -LEVEL : level === 'over' ? LEVEL : 0)
  const [r0, r1] = roadSpan(segs)
  const n = segs.length - 1
  const row = patch(st, 0, st.hi, u => edges(st, u, 0, n)[0], u => edges(st, u, 0, n)[1])
  const road = patch(st, 0, st.hi, u => edges(st, u, r0, r1)[0], u => edges(st, u, r0, r1)[1])
  const walk = segs.some(s => s.type === 'sidewalk' && s.width > 0)

  // Spans on a bridge are painted again on top, over the shadow they throw.
  const paint = (d: Draw, u0: number, u1: number) => {
    const all = u0 <= 0 && u1 >= st.hi
    const outer = all ? row : patch(st, u0, u1, u => edges(st, u, 0, n)[0], u => edges(st, u, 0, n)[1])
    const inner = all ? road : patch(st, u0, u1, u => edges(st, u, r0, r1)[0], u => edges(st, u, r0, r1)[1])
    if (r0 > 0 || r1 < n)
      d.fill(Z.walk, walk ? 's-sidewalk' : 's-verge', outer, walk ? undefined : 'grass')
    const sideLine = (k: 0 | 1) => st.stations(u0, u1).map(u => st.at(u, edges(st, u, r0, r1)[k]))
    for (const k of [0, 1] as const)
      d.line(Z.curb, st.curbless ? 'ed' : 'curb', sideLine(k), 3.4)
    d.fill(Z.road, 's-travel-lane', inner)
    paintStrips(d, st, () => [u0, u1])
    segs.forEach((s, i) => {
      if (s.type === 'median')
        paintMedian(d, st, i, u0, u1, [], true, true)
    })
    paintLines(d, st, u0, u1, r0, r1)
  }
  paint(b, 0, st.hi)
  if (r.bridge) {
    const [g0, g1] = r.bridge
    const over = new Draw(LEVEL)
    const [e0, e1] = [(u: number) => edges(st, u, 0, n)[0], (u: number) => edges(st, u, 0, n)[1]]
    over.fill(Z.ground, 'shade', patch(st, g0, g1, u => e0(u) - 3, u => e1(u) + 9))
    paint(over, g0, g1)
    for (const e of [e0, e1])
      over.line(Z.sign, 'rim', st.stations(g0, g1).map(u => st.at(u, e(u))), 2.4)
    for (const u of [g0, g1])
      over.line(Z.sign, 'rim', [st.at(u, e0(u)), st.at(u, e1(u))], 1.2)
    if (!r.plain)
      paintArrows(over, st, (g0 + g1) / 2, (g0 + g1) / 2)
    b0.take(over.scene)
  }
  paintItems(b, st, () => [0, st.hi], 1, u => !r.bridge || u < r.bridge[0] - 6 || u > r.bridge[1] + 6)
  if (!r.plain) {
    const step = 130
    const skip = (u: number) => !!r.bridge && u > r.bridge[0] - 8 && u < r.bridge[1] + 8
    for (let u = st.hi > step * 1.5 ? step / 2 : st.hi / 2; u < st.hi - 12; u += step) {
      if (!skip(u))
        paintArrows(b, st, u, u)
      segs.forEach((s, i) => {
        const x = st.bands(u)[i]
        if (isBike(s) && x.v1 - x.v0 > 3 && !skip(u))
          bikeStencil(b, st, u, (x.v0 + x.v1) / 2, x.v1 - x.v0, s, i < segs.length / 2 ? -1 : 1)
      })
    }
  }
  segs.forEach((s, i) => {
    if (s.type === 'parking')
      paintParked(b, st, i, 6, st.hi - 6)
  })
  if (cast && level !== 'over') {
    segs.forEach((s, i) => {
      if (s.type !== 'travel-lane')
        return
      for (let u = 60 + ((i * 67) % 90); u < st.hi - 20; u += 210) {
        const x = st.bands(u)[i]
        if (x.v1 - x.v0 < 8 || (r.bridge && u > r.bridge[0] - 12 && u < r.bridge[1] + 12))
          continue
        const h = st.head(u)
        putCar(b, st.at(u, (x.v0 + x.v1) / 2), dirOfLane(s) === 'inbound' ? [-h[0], -h[1]] : h, i + Math.round(u / 50))
      }
    })
  }
  for (const s of r.stops ?? [])
    paintStop(b, st, r, s)
  if (r.break)
    paintBreak(b, st, r.break.at, r.break.text ?? `${r.break.distance} ft`)
  b.scene.busy.push(row)
  const m = level === 'under' ? st.hi * 0.32 : r.bridge ? (r.bridge[0] + r.bridge[1]) / 2 : st.hi / 2
  b.part({ id: r.id, label: r.label ?? 'Road', facts: [], at: st.at(m, 0), outline: poly(road), rank: r.label ? 2 : 0 })
  for (const x of st.bands(m)) {
    if (x.v1 - x.v0 > 0.05)
      b.part({ id: `strip:${r.id}:${x.s.id}`, label: segmentLabel(x.s), facts: [{ name: '', ft: Math.round((x.v1 - x.v0) * 10) / 10 }], at: st.at(m, (x.v0 + x.v1) / 2), outline: poly(patch(st, 0, st.hi, u => st.bands(u)[x.i].v0, u => st.bands(u)[x.i].v1)), rank: 0 })
  }
  b0.take(b.scene)
}

const CONTROLS = { signal: ['Traffic signal', 'Traffic signals'], stop: ['Stop sign', 'Stop signs'], yield: ['Yield sign', 'Yield signs'] } as const

/** A stop or yield line partway along a road, its signal or sign, and the crosswalk just past it. */
function paintStop(b: Draw, st: Strand, r: Road, s: RoadStop) {
  const u = s.at < 0 ? st.hi + s.at : s.at
  const dir = s.lanes ?? 'outbound'
  const onward = dir === 'outbound' ? 1 : -1
  const wide = (x: { v0: number, v1: number }) => x.v1 - x.v0 > 1
  const lanes = st.bands(u).filter(x => isLane(x.s) && wide(x) && dirOfLane(x.s) === dir)
  const name = `${r.id}.${s.id}`
  if (!lanes.length)
    throw new Error(`Junction drawing: stop "${name}" has no ${dir} lanes to stop.`)
  const [v0, v1] = [lanes[0].v0, lanes[lanes.length - 1].v1]
  const [u0, u1] = [Math.min(u, u - onward * 1.7), Math.max(u, u - onward * 1.7)]
  if (s.control === 'yield')
    paintTeeth(b, st, u, v0 + 0.4, v1 - 0.4, onward > 0 ? -1 : 1)
  else if (s.control !== 'none')
    b.fill(Z.bars, 'bar', patch(st, u0, u1, v0 + 0.4, v1 - 0.4))
  if (s.control !== 'none') {
    // On the drivers' right, just off the roadway.
    const [e0, e1] = edges(st, u, ...roadSpan(st.segs))
    const at = st.at(u - onward * 2, onward > 0 ? e1 + 4 : e0 - 4)
    b.put(Z.sign, at, 0, `sign-${s.control}`, (_, px) => signFor(s.control, px), s.control === 'stop' ? 3.6 : 2.6)
    const [label, many] = CONTROLS[s.control]
    b.part({ id: `stop:${name}`, label, many, facts: [], at, rank: 3 })
  }
  if (!s.crosswalk)
    return
  const { width = 10, marking = 'bars', raised = false, bikes } = s.crosswalk
  // A bike crossing takes its own width and half a foot between.
  const beside = bikes ? bikes.width + 0.5 : 0
  const near = u + onward * (4 + (bikes?.side === 'before' ? beside : 0))
  const [c0, c1] = [Math.min(near, near + onward * width), Math.max(near, near + onward * width)]
  // A raised crossing lifts the bikes too.
  const wider = bikes && (bikes.side === 'before') === (onward > 0) ? [beside, 0] : [0, beside]
  const [t0, t1] = [c0 - wider[0], c1 + wider[1]]
  const m = (c0 + c1) / 2
  const [r0, r1] = roadSpan(st.segs)
  const pieces: [number, number][] = []
  for (const x of st.bands(m).filter(x => x.i >= r0 && x.i <= r1 && wide(x) && !(x.s.type === 'median' && x.v1 - x.v0 >= 6))) {
    const last = pieces[pieces.length - 1]
    if (last && x.v0 - last[1] < 0.1)
      last[1] = x.v1
    else pieces.push([x.v0, x.v1])
  }
  for (const [p, q] of pieces) {
    if (raised) {
      b.fill(Z.table, 'tb', patch(st, t0 - 0.6, t1 + 0.6, p, q))
      paintRamps(b, st, t0, t1, p, q)
    }
    if (bikes) {
      const c = bikes.side === 'before' ? near - onward * (beside - bikes.width / 2) : near + onward * (width + beside - bikes.width / 2)
      paintBikeCrossing(b, [st.at(c, p), st.at(c, q)], bikes.width, 'green', raised)
      b.part({ id: `roadbikes:${name}`, label: 'Bike crossing', many: 'Bike crossings', facts: [{ name: 'width', ft: bikes.width, show: true }], at: st.at(c, p * 0.38 + q * 0.62), rank: 2 })
    }
    paintBars(b, st, c0, c1, p, q, marking)
    b.scene.dims.push({ a: st.at(c0 - 2, p), b: st.at(c0 - 2, q), ft: Math.round(q - p), rank: 2 })
  }
  const [p, q] = [pieces[0][0], pieces[pieces.length - 1][1]]
  const label = raised ? 'Raised crosswalk' : 'Crosswalk'
  b.part({
    id: `roadwalk:${name}`,
    label,
    many: `${label}s`,
    facts: [
      { name: 'width', ft: width, show: true },
      { name: 'marking', text: marking === 'bars' ? 'high-visibility bars' : 'two lines' },
      { name: 'pavement to cross', ft: Math.round(pieces.reduce((t, x) => t + x[1] - x[0], 0)) },
    ],
    at: st.at(m, p * 0.62 + q * 0.38),
    outline: poly(patch(st, c0, c1, p, q)),
    rank: 2,
  })
}
