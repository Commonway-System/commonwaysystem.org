import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-hoofdnet-plusnet.jpg',
  alt: 'A town seen from above with three marked routes on three streets: a bike route with bike paths, a bus route with two buses, and a car route. The bus route crosses both of the others.',
  prompt: 'Where does each best route run?',
  showPrompt: true,
  choices: [
    {
      label: 'The bike route',
      tag: 'Best bike route',
      pin: [660, 640],
      tagAt: [478, 640],
      marks: ['M14 488L180 503L620 547L1020 586L1394 626M1377 612L1394 626L1375 636M31 502L14 488L33 477', 'M660 604L660 551'],
      title: 'Bikes get a best network.',
      text: 'In Amsterdam, its top level is the main through routes between districts and to nearby towns.',
      href: '#what-the-words-mean',
      link: 'What the words mean',
    },
    {
      label: 'The bus route',
      tag: 'Best bus route',
      pin: [1070, 150],
      tagAt: [1232, 150],
      marks: ['M780 696L858 485L922 285L974 52M958 67L974 52L982 72M798 683L780 696L775 675', 'M1034 150L956 150'],
      title: 'Transit gets one too.',
      text: 'Where best routes cross, Amsterdam and Utrecht wrote down how to decide who goes first.',
      href: '#when-the-networks-collide',
      link: 'When routes cross',
    },
    {
      label: 'The car route',
      tag: 'Best car route',
      pin: [330, 120],
      tagAt: [500, 120],
      marks: ['M14 187L202 201L502 216L842 232L1042 243L1394 256M1376 243L1394 256L1375 268M31 201L14 187L33 176', 'M330 156L330 207'],
      title: 'Cars get a best network too.',
      text: 'This isn’t a plan to get rid of them. In Amsterdam, car routes run only on larger roads, not home streets.',
      href: '#what-the-words-mean',
      link: 'The four networks',
    },
  ],
}

export const utrecht: DiagramData = {
  kind: 'steps',
  title: 'Utrecht’s three steps, in order',
  items: [
    { title: 'Redesign or retime', text: 'Change the crossing or its signals for the people who should go first.' },
    { title: 'Steer traffic away', text: 'If that isn’t enough, send some traffic to other routes.' },
    { title: 'Take one way out', text: 'If it still doesn’t work, remove one way of getting around from that crossing.' },
  ],
  caption: 'See reference 7 below.',
}

export const priority: DiagramData = {
  kind: 'grid',
  title: 'What priority means',
  items: [
    { title: 'Walking', text: 'A short wait and a direct path.' },
    { title: 'Biking', text: 'A steady ride.' },
    { title: 'Transit', text: 'Not stopping between stops.' },
  ],
  caption: 'See reference 7 below.',
}
