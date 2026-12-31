import type { Point } from '$lib/viewer/junction/types'
import { formatDistance } from '$lib/viewer/state'
import type { ViewerData } from '$lib/viewer/types'
import { measureNetwork } from '$lib/viewer/network/compile'
import type { NetworkConfig, Way } from '$lib/viewer/network/types'

// Organic / Irregular, NET-ORG-04.
// Sourced or decided: changes go block by block; fire routes keep 20 ft clear
// (model fire code, reference [2]); a street may become a Living Street or a
// Pedestrian Street where it suits (this page); nothing is widened or
// straightened (docs/decisions.md and the network maps brief).
// Only typical: the whole street plan, the square, which blocks change, and
// where home and the shop sit. Widths on the map are symbols.

const way = (id: string, points: Point[], label?: string, kind: Way['kind'] = 'local'): Way => ({ id, kind, points, curve: points.length > 2, label })

const streets: Way[] = [
  way('high', [[-60, 610], [180, 560], [420, 590], [640, 525], [900, 545], [1140, 470], [1320, 490], [1560, 450]], 'High Street', 'collector'),
  // North of High Street.
  way('church', [[420, 590], [395, 470], [445, 335], [385, 205], [430, 90], [395, -60]], 'Church Lane'),
  way('mill-s', [[630, 405], [640, 525]]),
  way('mill', [[630, 405], [692, 300], [650, 160], [720, -60]], 'Mill Lane'),
  way('castle', [[900, 545], [930, 390], [872, 255], [945, 125], [915, -60]], 'Castle Street'),
  way('bakers', [[445, 335], [560, 285], [692, 300]]),
  way('market', [[630, 405], [770, 368], [930, 390]]),
  way('sheep', [[650, 160], [770, 185], [872, 255]]),
  way('west', [[395, 470], [240, 425], [130, 300], [-60, 275]]),
  way('tuck', [[385, 205], [260, 165], [170, 220], [130, 300]]),
  way('nw', [[430, 90], [545, 105], [650, 160]]),
  way('east', [[930, 390], [1080, 350], [1200, 250], [1165, 110], [1250, -60]]),
  way('orchard', [[1200, 250], [1370, 285], [1560, 245]]),
  way('glebe', [[945, 125], [1060, 155], [1165, 110]]),
  // South of High Street.
  way('barn', [[180, 560], [235, 715], [180, 855], [225, 1060]]),
  way('water', [[545, 556], [590, 700], [515, 840], [570, 1060]], 'Water Street'),
  way('corn', [[775, 535], [835, 660], [800, 780]]),
  way('station', [[1140, 470], [1120, 620], [1205, 760], [1155, 1060]], 'Station Road'),
  way('tanners', [[235, 715], [400, 680], [590, 700]]),
  way('dyers', [[590, 700], [700, 790], [800, 780]]),
  way('smithy', [[800, 780], [950, 735], [1205, 760]]),
  way('friars', [[180, 855], [360, 895], [515, 840]]),
  way('pound', [[800, 780], [830, 900], [755, 1060]]),
  way('cob', [[950, 735], [1000, 630], [1020, 519]]),
  way('end', [[1205, 760], [1360, 720], [1560, 790]]),
]

const old: NetworkConfig = {
  kind: 'network',
  size: [1500, 1000],
  ways: streets,
  buildings: 'rows',
  places: [
    { id: 'home', at: [565, 260], kind: 'home', label: 'Home' },
    { id: 'shop', at: [862, 668], kind: 'shop', label: 'Shop' },
  ],
  areas: [{ id: 'square', kind: 'square', points: [[658, 410], [768, 388], [885, 405], [872, 515], [655, 505]], label: 'Square' }],
  trip: { from: 'home', to: 'shop' },
}

// Block by block: nothing moves; some blocks change how they work.
const living = ['bakers', 'market', 'sheep', 'tanners', 'dyers', 'friars']
const fire = ['church', 'castle', 'station']
const blocks: NetworkConfig = {
  ...old,
  ways: streets.map((w): Way => {
    if (w.id === 'mill-s')
      return { ...w, kind: 'pedestrian' }
    if (living.includes(w.id))
      return { ...w, kind: 'living' }
    return fire.includes(w.id) ? { ...w, fireRoute: true } : w
  }),
}

const ft = (feet: number | undefined) => formatDistance(feet ?? 0, 'ft')
const [asIs, changed] = [old, blocks].map(measureNetwork)

const data: ViewerData = {
  id: 'NET-ORG-04',
  views: [{ id: 'map', label: 'Map', kind: 'network-map' }],
  configs: [
    {
      id: 'baseline',
      label: 'As it is',
      shortLabel: 'As it is',
      description: `An example drawing of an old town center, not a study result. Short, bent streets meet mostly at three-way corners, around a small square, with buildings close to the street. High Street winds through the middle. Blocks are uneven, and no two are alike. Nobody laid the streets out on a plan. From home, north of the square, to the shop, south of High Street, is ${ft(asIs.car)} by car and ${ft(asIs.walkBike)} walking or biking. Street widths on the map are symbols, not measurements.`,
      cite: [1],
      config: old,
    },
    {
      id: 'commonway',
      description: `The same streets, with nothing widened or straightened. These are choices made block by block, not a layout to build new. Church Lane, Castle Street and Station Road are fire routes kept 20 ft clear. Six short stretches become living streets, where people walking come first and cars go slowly. The short block of Mill Lane beside the square becomes a pedestrian street, closed to cars. Every other address can still be reached by car, and both ends of that block are a few steps from a street. The car trip to the shop is now ${ft(changed.car)}. Walking or biking is ${ft(changed.walkBike)}. Widths are symbols.`,
      cite: [2],
      config: blocks,
    },
  ],
}

export default data
