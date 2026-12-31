import type { CutawayConfig } from '$lib/viewer/cutaway/types'
import type { SiteConfig, SiteThing } from '$lib/viewer/site/types'
import type { ViewerData } from '$lib/viewer/types'

// Pedestrian-scale Lighting, ELM-PSL-27. Citation numbers are this page's own
// References.
//
// Sourced or decided:
//   about 12 to 20 ft tall, Utrecht 13 to 20 [3]; warm white, 3000 K at most,
//   aimed down and shielded [2]; even light matters most [1]; poles stay out
//   of the walking path.
// Drawn: 14 ft lamps. The cones and pools of light are pictures of where
//   light falls, not a measured lighting plan.
// TYPICAL, not sourced: the 28 ft road light, 24 ft between walking lights,
//   the trees between them, the 11 ft lane, 6 ft planting strip and 8 ft
//   sidewalk, and the typical version with road lights only.

const side = (now: boolean): CutawayConfig => ({
  kind: 'cutaway',
  ground: [
    { id: 'rd', type: 'road', width: 22, z: 0, label: 'Street' },
    { id: 'fs', type: 'planting', width: 6, z: 0.5, label: 'Planted strip', shortLabel: 'Planting' },
    { id: 'sw', type: 'walk', width: 8, z: 0.5, label: 'Sidewalk' },
  ],
  things: [
    { id: 'tall', type: 'street-light', x: 23.5, on: 'fs', size: 28, arm: 6, facing: 'left', cone: [14, 6], label: 'Road light' },
    ...(now ? [{ id: 'low', type: 'street-light' as const, x: 27, on: 'fs', size: 14, arm: 0, cone: [3, 9] as [number, number], label: 'Walking light' }] : []),
  ],
  people: [{ who: 'walker', x: 32, on: 'sw', facing: 'left' }],
  heights: now ? [{ id: 'h', x: 35, from: 0.5, to: 14.5, label: 'Lamp height', rank: 1 }] : [],
  top: 31,
})

const street = (now: boolean): SiteConfig => ({
  kind: 'site',
  size: [100, 44],
  streets: [{
    id: 'st', along: 'x', at: 4, cast: 'none',
    segments: [
      { id: 'l1', type: 'travel-lane', width: 11, direction: 'inbound' },
      { id: 'l2', type: 'travel-lane', width: 11, direction: 'outbound' },
      { id: 'fs', type: 'furnishing', width: 6 },
      { id: 'sw', type: 'sidewalk', width: 8, label: 'Sidewalk' },
    ],
  }],
  things: [
    { id: 'tree', type: 'tree', at: [[26, 29], [74, 29]], size: 12, seeThrough: true, label: 'Trees clear of the lamps' },
    now
      ? { id: 'low', type: 'street-light', at: [[14, 28], [38, 28], [62, 28], [86, 28]], facing: 'down', pool: 28, label: 'Walking light', rank: 1 } as SiteThing
      : { id: 'tall', type: 'street-light', at: [50, 27], facing: 'up', pool: 26, label: 'Road light', rank: 1 } as SiteThing,
  ],
  figures: [{ who: 'walker', at: [20, 36], turn: 270 }, { who: 'wheelchair', at: [56, 36], turn: 90 }],
})

const data: ViewerData = {
  id: 'ELM-PSL-27',
  views: [
    { id: 'side', label: 'Side view', kind: 'cutaway' },
    { id: 'street', label: 'On the street', kind: 'site-plan' },
  ],
  configs: [
    {
      id: 'baseline',
      label: 'Typical, road lights only',
      shortLabel: 'Typical',
      description: 'A typical street lit only by tall road lights. The side view cuts across the street: a lamp about 28 ft up reaches out over the roadway, and the person on the sidewalk stands at the edge of its light or past it. Seen from above, one road light lights a patch of street, while long stretches of sidewalk stay dim. Tall lights are placed for the roadway and can leave a sidewalk dim or harsh. The pole height is typical, and the light shapes are pictures of where light falls, not a measured lighting plan.',
      cite: [1],
      cutaway: side(false),
      config: street(false),
    },
    {
      id: 'commonway',
      description: 'Low walking lights stand in the planted strip beside an 8 ft sidewalk, clear of the walking path. Each is drawn 14 ft tall, within about 12 to 20 ft. They are warm white, 3000 K at most, aimed down and shielded. Their pools of light overlap, because even light without dark patches matters more than height or color. Trees sit between the lamps, their crowns clear of them. The tall road light still lights the street. The lamp spacing drawn is not a rule. The light shapes are pictures, not a measured lighting plan.',
      cite: [1, 2, 3],
      cutaway: side(true),
      config: street(true),
    },
  ],
}

export default data
