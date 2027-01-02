import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-density-tiers.jpg',
  alt: 'One road runs past farm fields with a barn, then houses set back on lawns, then a downtown of apartment buildings over shops.',
  prompt: 'One road. What tier is the land beside it?',
  showPrompt: true,
  choices: [
    {
      label: 'Farm fields',
      tag: 'Rural',
      pin: [110, 80],
      tagAt: [250, 80],
      marks: ['M10 192L530 188L440 325L350 526L10 526Z', 'M110 116V188'],
      title: 'Rural: farms or scattered buildings.',
      text: 'About 0 to 2 housing units per acre. The numbers help place a street; they are not zoning limits.',
      href: '#how-the-numbers-work',
      link: 'How the numbers work',
    },
    {
      label: 'Houses with yards',
      tag: 'Suburban',
      pin: [620, 80],
      tagAt: [780, 80],
      marks: ['M562 184L862 182L975 506L448 506Z', 'M620 116V183'],
      title: 'Suburban: mostly single-family homes.',
      text: 'Landscape sets the tone, at about 2 to 8 housing units per acre. Ranges overlap, so some streets are borderline.',
      href: '#the-six-tiers',
      link: 'All six tiers',
    },
    {
      label: 'A busy downtown',
      tag: 'Urban',
      pin: [1080, 78],
      tagAt: [1230, 78],
      marks: ['M905 140L1398 150V524H1052L962 322L910 235Z', 'M1080 114V142'],
      title: 'Urban: an active mixed-use core.',
      text: 'Higher density and taller buildings, about 15 to 40 housing units per acre. Compact sits between this and Suburban.',
      href: '#the-six-tiers',
      link: 'All six tiers',
    },
  ],
}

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
