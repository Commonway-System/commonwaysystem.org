import type { DiagramData } from './types'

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
