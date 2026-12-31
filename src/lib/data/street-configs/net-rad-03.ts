import type { Point } from '$lib/viewer/junction/types'
import { formatDistance } from '$lib/viewer/state'
import type { ViewerData } from '$lib/viewer/types'
import { measureNetwork } from '$lib/viewer/network/compile'
import type { NetworkConfig, Way } from '$lib/viewer/network/types'

// Radial, NET-RAD-03.
// Sourced or decided: this page's arithmetic (two places 3 mi from the center,
// a quarter turn apart, 4.2 mi apart in a straight line, 6 mi by way of the
// center); walking, biking and transit links between the spokes first, and no
// new ring road for cars (docs/decisions.md, Commonway's own position).
// Only typical: eight spokes, their lines, the river and parks, and which
// pairs of spokes get a link. Ordinary local streets are left out.

const MILE = 5280
const center: Point = [4.6 * MILE, 3.55 * MILE]
/** A point `r` miles from the center, `a` degrees clockwise from east (north is 270). */
const out = (a: number, r: number): Point => [center[0] + Math.round(Math.cos(a * Math.PI / 180) * r * MILE), center[1] + Math.round(Math.sin(a * Math.PI / 180) * r * MILE)]

// The two spokes the trip uses are straight, so both places are 3 mi out. The others wander a little.
const spoke = (a: number, bend: number, label?: string): Way => ({
  id: `s${a}`,
  kind: 'arterial',
  points: [center, out(a + bend, 1.6), out(a, 3), out(a - bend, 8)],
  ...(bend ? { curve: true } : {}),
  label,
})
const spokes: Way[] = [spoke(180, 0, 'Spoke road'), spoke(270, 0, 'Spoke road'), spoke(0, 0), spoke(90, 0), spoke(225, 4), spoke(315, -3), spoke(45, 4), spoke(135, -4)]

const home = out(180, 3)
const shops = out(270, 3)
const city: NetworkConfig = {
  kind: 'network',
  size: [9.2 * MILE, 7.1 * MILE],
  ways: spokes,
  buildings: 'none',
  places: [
    { id: 'center', at: center, kind: 'center', label: 'City center' },
    { id: 'home', at: home, kind: 'home', label: 'Home' },
    { id: 'shops', at: shops, kind: 'shop', label: 'Shops' },
  ],
  areas: [
    { id: 'river', kind: 'water', points: [[-200, 5.5 * MILE], [2 * MILE, 5.15 * MILE], [5 * MILE, 6 * MILE], [9.4 * MILE, 5.3 * MILE], [9.4 * MILE, 5.65 * MILE], [5 * MILE, 6.35 * MILE], [2 * MILE, 5.5 * MILE], [-200, 5.85 * MILE]], curve: true, label: 'River' },
    { id: 'park1', kind: 'park', points: [[6.2 * MILE, 1.2 * MILE], [7.2 * MILE, 1 * MILE], [7.6 * MILE, 1.9 * MILE], [6.7 * MILE, 2.2 * MILE]], curve: true, label: 'Park' },
    { id: 'park2', kind: 'park', points: [[1.6 * MILE, 3.9 * MILE], [2.4 * MILE, 4.1 * MILE], [2.1 * MILE, 4.7 * MILE], [1.3 * MILE, 4.5 * MILE]], curve: true, label: 'Park' },
  ],
  trip: { from: 'home', to: 'shops' },
}
// Drawn to one side so its ends stay clear of the two places.
const aside = ([x, y]: Point): Point => [x - 2200, y - 2200]
// The straight line the two places are apart, shown only where no link follows it.
const asIs: NetworkConfig = { ...city, spans: [{ id: 'direct', from: aside(home), to: aside(shops), label: 'Straight line' }] }

// Links between spokes a quarter turn apart, each one straight.
const link = (id: string, a: number, b: number, label?: string): Way => ({ id, kind: 'path', points: [out(a, 3), out(b, 3)], transit: true, label })
const linked: NetworkConfig = {
  ...city,
  ways: [...spokes, link('k-nw', 180, 270, 'New link'), link('k-ne', 270, 360), link('k-se', 0, 90), link('k-sw', 90, 180)],
}

const ft = (feet: number | undefined) => formatDistance(feet ?? 0, 'ft')
const [wheel, links] = [asIs, linked].map(measureNetwork)

const data: ViewerData = {
  id: 'NET-RAD-03',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  configs: [
    {
      id: 'baseline',
      label: 'Spokes only',
      shortLabel: 'Spokes only',
      description: `An example drawing of a small city, not a study result. Eight main roads run out from the city center like the spokes of a wheel, and nothing joins them farther out. Home and the shops are each 3 mi from the center, a quarter turn apart, and ${ft(wheel.straight)} apart in a straight line. By car the trip is ${ft(wheel.car)}, into the center and back out. Walking or biking it is ${ft(wheel.walkBike)}, the same way. Ordinary local streets are left out at this scale, as are any rings.`,
      cite: [1],
      config: asIs,
    },
    {
      id: 'commonway',
      description: `The same spoke roads, with direct links between them for walking, biking and buses or trains. Each link runs straight from one spoke to the spoke a quarter turn away, and meets the spoke between. No ring road for cars is added. The car trip from home to the shops is still ${ft(links.car)} by way of the center. Walking or biking is now ${ft(links.walkBike)} on the new link. Putting these links first, ahead of any ring road for cars, is the Commonway System's own position. Where the links run is drawn as an example, and local streets are left out.`,
      config: linked,
    },
  ],
}

export default data
