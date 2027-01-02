import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-construction-methodology-spectrum.jpg',
  alt: 'Three curb extensions along one street: one outlined with cones and chalk, one painted and ringed with posts, and one built in concrete with planting.',
  prompt: 'How long is each one meant to last?',
  showPrompt: true,
  choices: [
    {
      label: 'Demonstration',
      tag: 'Demonstration',
      pin: [370, 582],
      tagAt: [390, 638],
      marks: ['M138 406H392L398 445L352 490L302 516H122L80 470L96 442Z', 'M345 555L296 522'],
      title: 'Hours to about a week.',
      text: 'Chalk, tape, cones and planters, often put out by residents or a business district to show a possibility.',
      href: '#the-four-stages',
      link: 'The four stages',
    },
    {
      label: 'Pilot',
      tag: 'Pilot',
      pin: [880, 578],
      tagAt: [880, 636],
      marks: ['M576 405H832L843 480Q835 508 795 510H612Q570 508 567 478Z', 'M857 550L826 510'],
      title: 'Roughly thirty days.',
      text: 'Slightly sturdier temporary materials, typically led by the public agency, to test how a design performs.',
      href: '#the-four-stages',
      link: 'The four stages',
    },
    {
      label: 'Permanent',
      tag: 'Permanent',
      pin: [1060, 578],
      tagAt: [1080, 636],
      marks: ['M1008 394H1290L1338 490Q1338 506 1318 507H1160L1015 440Z', 'M1083 550L1126 512'],
      title: 'Built in concrete to stay.',
      text: 'Full construction, typically once a design is tested and proven, or where nothing smaller is practical.',
      href: '#the-four-stages',
      link: 'The four stages',
    },
  ],
}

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
