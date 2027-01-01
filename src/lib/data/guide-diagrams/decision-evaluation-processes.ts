import type { DiagramData } from './types'

export const compare: DiagramData = {
  kind: 'grid',
  wide: true,
  title: 'Two processes, two questions',
  items: [
    {
      title: 'Intersection Control Evaluation',
      text: 'Which intersection design should be built here?',
      points: [
        'Done during planning, before the design is final',
        'Usually led by public agency staff',
      ],
    },
    {
      title: 'Road Safety Audit',
      text: 'What safety problems does this road or intersection have?',
      points: [
        'Done at any project stage, or with no project',
        'Led by an independent team',
      ],
    },
  ],
}

export const ice: DiagramData = {
  kind: 'steps',
  title: 'Intersection Control Evaluation: narrowing the choice',
  items: [
    { title: 'Scope', text: 'List every intersection type that could plausibly work.' },
    { title: 'Screen', text: 'Cut the list to a few practical options.' },
    { title: 'Analyze', text: 'Study safety, capacity, cost and community goals.' },
    { title: 'Choose', text: 'Compare side by side, pick one and write down why.' },
  ],
}

export const rsa: DiagramData = {
  kind: 'steps',
  title: 'Road Safety Audit: from team to action',
  items: [
    { title: 'Set up', text: 'Pick the road and an independent team. Meet to review the information.' },
    { title: 'Visit', text: 'Review the site in the field.' },
    { title: 'Report', text: 'Write up the safety issues and present them.' },
    { title: 'Respond', text: 'Answer each issue and act on the accepted findings.' },
  ],
}
