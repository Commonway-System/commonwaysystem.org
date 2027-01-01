// Ready-made freeway interchanges for a network map. Each call returns ways
// (with their weaving stretches and ramp signals) to spread into a config:
//
//   const x = freewayInterchange({ form: 'stack', names: ['Freeway A', 'Freeway B'] })
//   const config: NetworkConfig = {
//     kind: 'network', buildings: 'none', size: x.size,
//     ways: [...x.ways, { id: 'path', kind: 'path', points: [...] }],
//     weaves: x.weaves,
//     route: { label: 'Turning left: east to north', along: ['a', 'r-en', 'b'] },
//   }
//
// Ids stay the same in every form, so "What changed" can compare two of them:
//   'a' runs left to right, 'b' up and down (a T has only its lower leg).
//   Ramps are named by the way drivers head before and after, e, n, w, s:
//     left turns   r-en  r-nw  r-ws  r-se
//     right turns  r-es  r-ne  r-wn  r-sw
//     (a T has only r-es, r-ne, r-nw and r-ws)
//   Collector-distributor roads: cd-e, cd-n, cd-w, cd-s, by heading.
//   parclo(): freeway 'a', street 'street'; ramps off-e, off-w, on-e, on-w,
//     and the loops loop-e, loop-w (partial cloverleaf only), by freeway heading.
//
// Shapes and sizes are typical, not a design: about 2/3 mile across at `scale`
// 1, loops 250 ft in radius, flyovers about 1,000 ft. Say so in the file header
// and the description. Each freeway is one line; its two directions lie either side.

import { type P, roundCorners } from '../junction/geom'
import type { Point } from '../junction/types'
import type { RampControl, Way, Weave } from './types'

/** Where a ramp ends, ft to the side of a freeway's line: inside its roadway, so the two merge. */
const IN = 45
type Stop = [x: number, y: number, radius?: number]
type Turn = (p: Point) => Point

export interface Interchange { ways: Way[], weaves: Weave[], controls: RampControl[], size: Point }

interface Options {
  /**
   * 'stack': four levels, every left turn on its own flyover. 'turbine': left
   * turns curl round the middle on two levels. 'cloverleaf': loops. For a T:
   * 'trumpet' (one loop, one bridge) and 'directional-t' (two flyovers, three levels).
   */
  form: 'stack' | 'turbine' | 'cloverleaf' | 'trumpet' | 'directional-t'
  /** Cloverleaf only: a one-way road beside each direction, so that the weaving happens off the freeway. */
  collectorRoads?: boolean
  names?: [string, string]
  /** The map's size, ft (default 5,280 by 4,400). The interchange sits in its middle. */
  size?: Point
  /** Makes the whole interchange bigger or smaller (default 1). */
  scale?: number
  /** Quarter turns clockwise: 1 points a T's leg to the left. */
  turn?: 0 | 1 | 2 | 3
}

/** A quarter turn against the clock: what eastbound drivers do becomes what northbound drivers do. */
const ccw: Turn = ([x, y]) => [y, -x]
const times = (f: Turn, n: number): Turn => p => n ? f(times(f, n - 1)(p)) : p
const line = (stops: Stop[]): Point[] => roundCorners(stops.map(([x, y]): P => [x, y]), stops.map(s => s[2] ?? 0))

/** Puts a drawing about 0,0 in the middle of its map. */
function place(size: Point, scale: number, turn: number): Turn {
  return (p) => {
    const q = times(ccw, (4 - turn) % 4)(p)
    return [Math.round((size[0] / 2 + q[0] * scale) * 10) / 10, Math.round((size[1] / 2 + q[1] * scale) * 10) / 10]
  }
}

export function freewayInterchange(o: Options): Interchange {
  const size = o.size ?? [5280, 4400]
  const scale = o.scale ?? 0.85
  const put = place(size, scale, o.turn ?? 0)
  const FAR = 6000
  const ways: Way[] = []
  const weaves: Weave[] = []
  const tee = o.form === 'trumpet' || o.form === 'directional-t'
  const way = (id: string, kind: Way['kind'], pts: Point[], more: Partial<Way> = {}) => ways.push({ id, kind, points: pts.map(put), ...more })
  const [nameA, nameB] = o.names ?? ['Freeway', 'Crossing freeway']
  const a = (more: Partial<Way>) => way('a', 'freeway', [[-FAR, 0], [FAR, 0]], { label: nameA, ...more })
  const b = (from: number, more: Partial<Way>) => way('b', 'freeway', [[0, from], [0, FAR]], { label: nameB, ...more })
  const LEFT = ['r-en', 'r-nw', 'r-ws', 'r-se']
  const RIGHT = ['r-es', 'r-ne', 'r-wn', 'r-sw']
  /** One ramp, written for eastbound drivers, and the same for the other three directions. */
  const four = (ids: string[], stops: Stop[], more: (i: number) => Partial<Way>, kind: Way['kind'] = 'ramp') => {
    const pts = line(stops)
    ids.forEach((id, i) => way(id, kind, pts.map(times(ccw, i)), more(i)))
  }
  const ramp = (id: string, stops: Stop[], level: number) => way(id, 'ramp', line(stops), { level })

  if (!tee && o.form === 'stack') {
    a({ level: 1 })
    b(-FAR, { level: 2 })
    four(RIGHT, [[-2050, IN], [-1700, 100, 1500], [-1250, 270, 900], [-270, 1250, 900], [-100, 1700, 1500], [-IN, 2050]], () => ({ level: 1 }))
    four(LEFT, [[-1600, IN], [-1250, 150, 1500], [150, 150, 1000], [150, -1250, 1500], [IN, -1600]], i => ({ level: i % 2 ? 4 : 3 }))
  }
  else if (o.form === 'turbine') {
    a({})
    b(-FAR, { over: ['a', ...LEFT] })
    four(RIGHT, [[-2350, IN], [-2000, 110, 1200], [-110, 2000, 1200], [-IN, 2350]], () => ({}))
    four(LEFT, [[-2050, IN], [-1700, 100, 900], [-650, 1100, 900], [300, 1100, 700], [850, 450, 700], [850, -50, 600], [130, -620, 500], [IN, -800]], () => ({ over: ['a'] }))
  }
  else if (o.form === 'cloverleaf') {
    const cd = !!o.collectorRoads
    const e = cd ? 200 : IN
    const [near, far, gate] = [e + 70, e + 700, e + 310]
    const out = 2 * far + 120
    a({ level: 1 })
    b(-FAR, { level: 2 })
    if (cd)
      four(['cd-e', 'cd-n', 'cd-w', 'cd-s'], [[-out - 600, IN], [-out - 300, e, 1500], [out + 300, e, 1500], [out + 600, IN]], i => ({ level: 1 + i % 2, oneWay: true }), 'distributor')
    four(RIGHT, [[-out - (cd ? 200 : 450), e], [-out, e + 40, 900], [-e - 40, out, 900], [-e, out + (cd ? 200 : 450)]], () => ({ level: 1 }))
    four(LEFT, [[gate, e], [far, near, 290], [far, far, 290], [near, far, 290], [e, gate]], () => ({ level: 1 }))
    for (const [i, h] of ['e', 'n', 'w', 's'].entries()) {
      const t = (p: Point) => put(times(ccw, i)(p))
      weaves.push({ id: `weave-${h}`, on: cd ? `cd-${h}` : i % 2 ? 'b' : 'a', from: t([-gate, e]), to: t([gate, e]) })
    }
  }
  else {
    const trumpet = o.form === 'trumpet'
    a({ level: 1 })
    b(950, { level: 1 })
    ramp('r-es', [[-1750, IN], [-1400, 90, 1200], [-90, 1300, 1000], [-IN, 1650]], 1)
    ramp('r-ne', [[IN, 1650], [90, 1300, 1000], [1400, 90, 1200], [1750, IN]], 1)
    if (trumpet) {
      ramp('r-nw', [[IN, 1150], [110, 850, 900], [110, -760, 520], [-800, -760, 620], [-1250, -75, 700], [-1650, -IN]], 2)
      ramp('r-ws', [[-190, -IN], [-580, -115, 250], [-580, -560, 250], [-30, -560, 250], [-30, 850, 900], [-IN, 1150]], 2)
    }
    else {
      ramp('r-nw', [[IN, 1150], [150, 850, 900], [150, -150, 900], [-1250, -150, 1500], [-1600, -IN]], 2)
      ramp('r-ws', [[1600, -IN], [1250, -150, 1500], [-150, -150, 900], [-150, 850, 900], [-IN, 1150]], 3)
    }
  }
  return { ways, weaves, controls: [], size }
}

/** A freeway ('a', left to right) under a street ('street', up and down): a partial cloverleaf, or a plain diamond to compare it with. */
export function parclo(o: { form?: 'parclo' | 'diamond', ends?: RampControl['kind'], street?: 'arterial' | 'collector', names?: [string, string], size?: Point, scale?: number, turn?: 0 | 1 | 2 | 3 } = {}): Interchange {
  const size = o.size ?? [3960, 2640]
  const put = place(size, o.scale ?? 1, o.turn ?? 0)
  const loops = (o.form ?? 'parclo') === 'parclo'
  const D = loops ? 830 : 380
  const ways: Way[] = [
    { id: 'a', kind: 'freeway', points: ([[-6000, 0], [6000, 0]] as Point[]).map(put), label: o.names?.[0] ?? 'Freeway' },
    { id: 'street', kind: o.street ?? 'arterial', points: ([[0, -6000], [0, 6000]] as Point[]).map(put), over: loops ? ['a', 'loop-w', 'loop-e'] : ['a'], label: o.names?.[1] ?? 'City street' },
  ]
  const half: Turn = ([x, y]) => [-x, -y]
  const pair = (id: string, stops: Stop[]) => {
    const pts = line(stops)
    ways.push({ id: `${id}-w`, kind: 'ramp', points: pts.map(put) }, { id: `${id}-e`, kind: 'ramp', points: pts.map(p => put(half(p))) })
  }
  const run = loops ? 1000 : 620
  pair('off', [[run + 800, -IN], [run + 450, -95, 900], [run - 350, -D, 420], [0, -D]])
  pair('on', [[0, -D], [-(run - 350), -D, 420], [-(run + 450), -95, 900], [-(run + 800), -IN]])
  if (loops)
    pair('loop', [[0, -625], [600, -625, 250], [600, -115, 250], [120, -75, 900], [-230, -IN]])
  const kind = o.ends ?? 'signal'
  return { ways, weaves: [], controls: [{ id: 'end-w', at: put([0, -D]), kind }, { id: 'end-e', at: put([0, D]), kind }], size }
}
