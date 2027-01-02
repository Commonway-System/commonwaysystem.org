import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-scale-hierarchy.jpg',
  alt: 'A town seen from above: a grid of streets, one intersection with four crosswalks, and a street light on its corner with a person walking past.',
  prompt: 'Which scale is each one?',
  showPrompt: true,
  choices: [
    {
      label: 'The street network',
      tag: 'Network',
      pin: [120, 60],
      tagAt: [285, 60],
      marks: ['M275 708L520 590L710 505L845 440L1093 313L1133 290L1220 243L1395 148', 'M1155 708L905 595L710 505L560 443L280 313L240 293L115 232L5 165', 'M0 308L90 302M175 298L240 293L375 264', 'M560 238L640 227L707 210L800 193L893 180L1000 157', 'M227 133L333 160L440 177L600 197L707 210L787 223', 'M1030 268L1133 290L1198 305', 'M120 95V234'],
      title: 'Network: the whole connected system.',
      text: 'Patterns here are about how streets fit together, such as a grid or a radial layout. A Corridor links two places.',
      href: '/patterns/#network-level-patterns',
      link: 'Network patterns',
    },
    {
      label: 'One intersection',
      tag: 'Intersection',
      pin: [710, 650],
      tagAt: [545, 660],
      marks: ['M675 426L745 426L932 500V545L775 626H645L480 545V500Z'],
      title: 'Where most patterns live.',
      text: 'The scale is Segment or Intersection: a stretch of street between intersections, or the intersection itself.',
      href: '/patterns/',
      link: 'Browse the patterns',
    },
    {
      label: 'A street light',
      tag: 'Element',
      pin: [1090, 486],
      tagAt: [1110, 552],
      marks: ['M926 486a34 72 0 1 0 68 0a34 72 0 1 0 -68 0', 'M994 486H1055'],
      title: 'Element: a physical part.',
      text: 'Curbs, signals, street trees and lighting are elements. The Facility scale, such as a bus shelter, sits above them.',
      href: '/patterns/#element-level-patterns',
      link: 'Element patterns',
    },
  ],
}

export const scales: DiagramData = {
  kind: 'scale',
  title: 'Five scales, from the network to one element',
  from: 'Biggest: the whole network',
  to: 'Smallest: one element',
  items: [
    { title: 'Network', text: 'The whole connected system, seen on a map.', points: ['Example: Organic / Irregular (NET-ORG-04)'], href: '/patterns/#network-level-patterns' },
    { title: 'Corridor', text: 'A linear stretch connecting two places, often crossing several contexts.', points: ['Example: Transit Alignment Corridor'], href: '/patterns/#corridor-level-patterns' },
    { title: 'Segment or intersection', text: 'A stretch of street between two intersections, or the intersection itself. Most patterns live here.', points: ['Example: Bicycle Boulevard (LOC-BBG-12)'] },
    { title: 'Facility', text: 'Attaches to a segment or intersection rather than being one.', points: ['Example: Plaza / Parklet'], href: '/patterns/#facility-level-patterns' },
    { title: 'Element', text: 'The physical parts a street is built from.', points: ['Example: Curb'], href: '/patterns/#element-level-patterns' },
  ],
}
