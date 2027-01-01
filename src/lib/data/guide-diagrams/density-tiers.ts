import type { DiagramData } from './types'

export const tiers: DiagramData = {
  kind: 'pick',
  title: 'Six density tiers',
  intro: 'The ranges overlap on purpose, so a segment can sit between two tiers.',
  prompt: 'Pick a tier',
  start: 2,
  options: [
    { label: 'Undeveloped', title: 'Undeveloped', text: 'Natural or unused land. 0 units per acre. ITE/CNU C1 Natural.' },
    { label: 'Rural', title: 'Rural', text: 'Agricultural land or scattered development. 0 to 2 units per acre. ITE/CNU C2 Rural.' },
    { label: 'Suburban', title: 'Suburban', text: 'Single-family residential, landscape-dominant. 2 to 8 units per acre. ITE/CNU C3 Suburban.' },
    { label: 'Compact', title: 'Compact', text: 'A tighter grid, mixed use, walkable, often an older or denser built form. 6 to 20 units per acre. ITE/CNU C4 General Urban.' },
    { label: 'Urban', title: 'Urban', text: 'Higher density, taller buildings, an active mixed-use core. 15 to 40 units per acre. ITE/CNU C5 Urban Center.' },
    { label: 'Core', title: 'Core', text: 'The highest density in the system, downtown-scale, continuous urban fabric. 25 to 100 or more units per acre. ITE/CNU C6 Urban Core.' },
  ],
}
