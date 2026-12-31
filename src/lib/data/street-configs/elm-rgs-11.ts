import type { CutawayConfig, CutawayThing } from '$lib/viewer/cutaway/types'
import type { Face, FacesConfig } from '$lib/viewer/faces/types'
import type { ViewerData } from '$lib/viewer/types'

// Regulatory Sign, ELM-RGS-11. Citation numbers are this page's own References.
//
// Sourced or decided:
//   design first, then sign [2]; a stop sign is not for slowing [4]; too many
//   signs lose their effect, clutter is removed [6]; bottom at least 7 ft where
//   people walk, 5 ft at a rural roadside [7]; 12 ft from the travel lane as
//   general guidance, at least 1 ft from the curb face where sidewalks are
//   narrow, posts not in the usable sidewalk [8].
// TYPICAL, not sourced: the signs chosen, their speeds, lane, shoulder and
//   sidewalk widths, where each post stands, the sign's size, and the whole
//   "sign clutter" version.

type Place = 'town' | 'rural'

// ---- What drivers see.

const clean = (place: Place): FacesConfig => ({
  kind: 'faces',
  faces: [
    { id: 'stop', who: 'At a stop', post: true, note: 'Stop, then go when the way is clear.', shows: [{ id: 'stop', type: 'sign', sign: { kind: 'stop' } }] },
    { id: 'speed', who: 'Along the road', post: true, note: 'The most you may drive.', shows: [{ id: 'speed', type: 'sign', sign: { kind: 'speed-limit', mph: place === 'town' ? 20 : 45 } }] },
    place === 'town'
      ? { id: 'other', who: 'At a signal', post: true, note: 'Wait for green before turning.', shows: [{ id: 'red', type: 'sign', sign: { kind: 'no-turn-on-red' } }] }
      : { id: 'other', who: 'Where passing is unsafe', post: true, note: 'Stay behind the car ahead.', shows: [{ id: 'pass', type: 'sign', sign: { kind: 'rule', lines: ['DO NOT', 'PASS'] } }] },
  ],
  steps: [{ id: 'still', means: 'Each sign gives one rule, where the rule applies.' }],
})

const rule = (id: string, lines: string[]) => ({ id, type: 'sign' as const, sign: { kind: 'rule' as const, lines } })
const clutter = (place: Place): FacesConfig => {
  const lines = place === 'town' ? ['RIGHT LANE', 'MUST', 'TURN RIGHT'] : ['SLOWER', 'TRAFFIC', 'KEEP RIGHT']
  const faces: Face[] = clean(place).faces.map(f => ({ ...f, note: undefined }))
  faces[1].shows = [...faces[1].shows, rule('trucks', ['NO', 'TRUCKS'])]
  faces[2].shows = [...faces[2].shows, rule('care', lines)]
  faces.push({ id: 'more', who: 'A few steps on', post: true, shows: [
    { id: 'again', type: 'sign', sign: { kind: 'speed-limit', mph: place === 'town' ? 20 : 45 } },
    rule('lane', ['STAY IN', 'LANE']),
  ] })
  return { kind: 'faces', faces, steps: [{ id: 'still', means: 'So many signs compete that the ones that matter are easy to miss.' }] }
}

// ---- At the roadside: cut across the road, looking the way drivers go.

const speed = (x: number, on: string, mount: number, label = 'Speed limit sign'): CutawayThing => ({ id: 'sg', type: 'sign', panel: 'tall', x, on, mount, label })

const side = (place: Place, messy: boolean): CutawayConfig => {
  if (place === 'town') {
    return {
      kind: 'cutaway',
      top: 13,
      ground: [
        { id: 'ln', type: 'road', width: 10, z: 0, label: 'Travel lane', shortLabel: 'Lane' },
        { id: 'fs', type: 'planting', width: 6, z: 0.5, label: 'Planted strip' },
        { id: 'sw', type: 'walk', width: 7, z: 0.5, label: 'Sidewalk' },
      ],
      things: [
        { id: 'car', type: 'car', x: 5, on: 'ln', facing: 'left' },
        speed(12.5, 'fs', 7),
        ...(messy
          ? [
              { id: 'two', type: 'sign' as const, panel: 'tall' as const, size: 2, x: 15, on: 'fs', mount: 7 },
              { id: 'three', type: 'sign' as const, panel: 'tall' as const, x: 18, on: 'sw', mount: 7, label: 'Post in the walking space' },
            ]
          : []),
      ],
      people: [{ who: 'walker', x: 21, on: 'sw' }],
      heights: [{ id: 'h', x: messy ? 20 : 15.5, from: 0.5, to: 7.5, label: 'Bottom of sign', rank: 1 }],
      spans: messy ? [] : [{ id: 'off', from: 10, to: 11.5, z: 3.5, label: 'From curb', rank: 1 }],
    }
  }
  return {
    kind: 'cutaway',
    top: 12,
    ground: [
      { id: 'ln', type: 'road', width: 11, z: 0, label: 'Travel lane', shortLabel: 'Lane' },
      { id: 'sh', type: 'road', width: 5, z: 0, label: 'Shoulder' },
      { id: 'gr', type: 'grass', width: 14, z: 0, label: 'Roadside' },
    ],
    things: [
      { id: 'car', type: 'car', x: 5.5, on: 'ln', facing: 'left' },
      speed(24, 'gr', 5),
      ...(messy
        ? [
            { id: 'two', type: 'sign' as const, panel: 'tall' as const, size: 2, x: 20.5, on: 'gr', mount: 5 },
            { id: 'three', type: 'sign' as const, panel: 'tall' as const, x: 27.5, on: 'gr', mount: 5, label: 'More signs' },
          ]
        : []),
    ],
    heights: [{ id: 'h', x: messy ? 29 : 27, from: 0, to: 5, label: 'Bottom of sign', rank: 1 }],
    spans: messy ? [] : [{ id: 'off', from: 11, to: 23, z: 3, label: 'From the lane', rank: 1 }],
  }
}

const data: ViewerData = {
  id: 'ELM-RGS-11',
  views: [
    { id: 'signs', label: 'What drivers see', kind: 'faces' },
    { id: 'side', label: 'At the roadside', kind: 'cutaway' },
  ],
  facets: [{
    id: 'place',
    label: 'Place',
    default: 'town',
    options: [{ id: 'town', label: 'In town' }, { id: 'rural', label: 'Rural road' }],
  }],
  configs: [
    {
      id: 'baseline',
      when: { place: 'town' },
      label: 'Sign clutter',
      shortLabel: 'Clutter',
      description: 'A typical example of sign clutter in town, not from a source. One short stretch carries a stop sign, speed limit signs that repeat, no turn on red, no trucks, right lane must turn right and stay in lane. At the roadside, posts crowd the planted strip and one stands in the sidewalk, where a post should not take walking space. Each bottom is still at least 7 ft up. The federal manual warns that too many regulatory signs tend to lose their effect. It asks agencies to remove clutter and to check nearby signs whenever one is added.',
      cite: [6, 7, 8],
      faces: clutter('town'),
      cutaway: side('town', true),
    },
    {
      id: 'baseline',
      when: { place: 'rural' },
      label: 'Sign clutter',
      shortLabel: 'Clutter',
      description: 'A typical example of sign clutter on a rural road, not from a source. One short stretch carries a stop sign, speed limit signs that repeat, do not pass, no trucks, slower traffic keep right and stay in lane. Posts crowd the roadside, each with its sign bottom 5 ft up, the lowest allowed at a rural roadside. The federal manual warns that regulatory signs used to excess tend to lose their effect. It asks agencies to remove clutter and to check nearby signs whenever one is added. The sign choices and post positions drawn here are only an example.',
      cite: [6, 7],
      faces: clutter('rural'),
      cutaway: side('rural', true),
    },
    {
      id: 'commonway',
      when: { place: 'town' },
      description: 'Regulatory signs state rules: stop, a speed limit, no turn on red. Design first, then sign: put one up only where it is needed, after changing the street has been considered. A sign the law requires does not wait. Each sign stands where its rule applies. Where people walk, bike or park, its bottom is at least 7 ft up. The post stays out of the sidewalk\'s usable width, here in the planted strip, 1.5 ft from the curb face; at least 1 ft is needed where sidewalks are narrow. A stop sign is not a way to slow traffic. The signs and widths drawn are typical.',
      cite: [1, 2, 4, 7, 8],
      faces: clean('town'),
      cutaway: side('town', false),
    },
    {
      id: 'commonway',
      when: { place: 'rural' },
      description: 'Regulatory signs state rules: stop, a speed limit, do not pass. Design first, then sign: put one up only where it is needed, after changing the road has been considered. A sign the law requires does not wait. At a rural roadside the bottom of the sign is at least 5 ft up. As general guidance, a sign stands 12 ft from the travel lane, here past the shoulder. Posts in the clear zone, the strip kept free for cars that leave the road, must give way when hit. Fewer signs keep each one noticed. The signs, speed and widths drawn are typical.',
      cite: [1, 2, 6, 7, 8],
      faces: clean('rural'),
      cutaway: side('rural', false),
    },
  ],
}

export default data
