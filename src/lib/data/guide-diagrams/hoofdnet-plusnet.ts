import type { DiagramData } from './types'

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
