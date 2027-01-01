import type { DiagramData } from './types'

export const stages: DiagramData = {
  kind: 'scale',
  title: 'From paint to concrete',
  from: 'Easy to remove',
  to: 'Built to stay',
  items: [
    { title: 'Demonstration', text: 'Hours to about a week. Chalk, tape, cones and planters.' },
    { title: 'Pilot', text: 'Roughly thirty days. Sturdier temporary materials.' },
    { title: 'Quick-build', text: 'One to five years. Semi-permanent, still reversible.' },
    { title: 'Permanent', text: 'Full construction in concrete.' },
  ],
}

export const commitment: DiagramData = {
  kind: 'pick',
  title: 'What each stage is for',
  prompt: 'Pick a stage',
  options: [
    {
      label: 'Demonstration',
      title: 'Show what is possible',
      text: 'Often led by residents, a business district or a nonprofit.',
      points: [
        'Materials: chalk, tape, delineators',
        'Change it: remove by hand',
      ],
    },
    {
      label: 'Pilot',
      title: 'Test how it performs',
      text: 'Typically led by the public agency, which gathers real data.',
      points: [
        'Materials: slightly sturdier temporary ones',
        'Lasts: roughly thirty days',
      ],
    },
    {
      label: 'Quick-build',
      title: 'Gather before-and-after evidence',
      text: 'It works as real infrastructure for one to five years.',
      points: [
        'Materials: modular curbs, durable paint, movable planters',
        'Change it: can still be pulled up',
      ],
    },
    {
      label: 'Permanent',
      title: 'Make it final',
      text: 'Used once a design is proven, or where nothing smaller is practical.',
      points: [
        'Materials: poured concrete, underground conduit, fixed signals',
        'Change it: the design is assumed final',
      ],
    },
  ],
}
