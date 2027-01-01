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
      image: '/diagrams/tab-build-demonstration.jpg',
      alt: 'Neighbors mark a curb extension at a corner with chalk, tape and cones.',
      text: 'Often led by residents, a business district or a nonprofit.',
      points: [
        'Materials: chalk, tape, delineators',
        'Change it: remove by hand',
      ],
    },
    {
      label: 'Pilot',
      title: 'Test how it performs',
      image: '/diagrams/tab-build-pilot.jpg',
      alt: 'The same corner marked with posts and white paint while a worker takes notes.',
      text: 'Typically led by the public agency, which gathers real data.',
      points: [
        'Materials: slightly sturdier temporary ones',
        'Lasts: roughly thirty days',
      ],
    },
    {
      label: 'Quick-build',
      title: 'Gather before-and-after evidence',
      image: '/diagrams/tab-build-quick.jpg',
      alt: 'The same corner with low curbs, planters and a painted surface.',
      text: 'It works as real infrastructure for one to five years.',
      points: [
        'Materials: modular curbs, durable paint, movable planters',
        'Change it: can still be pulled up',
      ],
    },
    {
      label: 'Permanent',
      title: 'Make it final',
      image: '/diagrams/tab-build-permanent.jpg',
      alt: 'The same corner finished in concrete, with a planted bed and a street light.',
      text: 'Used once a design is proven, or where nothing smaller is practical.',
      points: [
        'Materials: poured concrete, underground conduit, fixed signals',
        'Change it: the design is assumed final',
      ],
    },
  ],
}
