import type { DiagramData } from './types'

export const tiers: DiagramData = {
  kind: 'pick',
  title: 'Six density tiers',
  intro: 'The ranges overlap on purpose, so a segment can sit between two tiers.',
  prompt: 'Pick a tier',
  start: 2,
  options: [
    { label: 'Undeveloped', title: 'Undeveloped', image: '/diagrams/tab-density-undeveloped.jpg', alt: 'A two-lane road through woods and wetland with no buildings.', text: 'Natural or unused land. 0 units per acre. ITE/CNU C1 Natural.' },
    { label: 'Rural', title: 'Rural', image: '/diagrams/tab-density-rural.jpg', alt: 'A two-lane road between farm fields, with a barn far off.', text: 'Agricultural land or scattered development. 0 to 2 units per acre. ITE/CNU C2 Rural.' },
    { label: 'Suburban', title: 'Suburban', image: '/diagrams/tab-density-suburban.jpg', alt: 'A road lined with houses set back behind lawns and trees.', text: 'Single-family residential, landscape-dominant. 2 to 8 units per acre. ITE/CNU C3 Suburban.' },
    { label: 'Compact', title: 'Compact', image: '/diagrams/tab-density-compact.jpg', alt: 'A road lined with low brick and wood buildings close to the sidewalk.', text: 'A tighter grid, mixed use, walkable, often an older or denser built form. 6 to 20 units per acre. ITE/CNU C4 General Urban.' },
    { label: 'Urban', title: 'Urban', image: '/diagrams/tab-density-urban.jpg', alt: 'A road lined with apartment buildings over shops, with people walking.', text: 'Higher density, taller buildings, an active mixed-use core. 15 to 40 units per acre. ITE/CNU C5 Urban Center.' },
    { label: 'Core', title: 'Core', image: '/diagrams/tab-density-core.jpg', alt: 'A road lined with tall buildings and towers, with crowded sidewalks.', text: 'The highest density in the system, downtown-scale, continuous urban fabric. 25 to 100 or more units per acre. ITE/CNU C6 Urban Core.' },
  ],
}
