import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-decision-evaluation-processes.jpg',
  alt: 'A team in safety vests at an intersection: a board comparing a roundabout with a signal, a person crouching at a worn crosswalk, and a bent sign post beside skid marks.',
  prompt: 'What does each one show?',
  showPrompt: true,
  choices: [
    {
      label: 'Two designs',
      tag: 'Compare designs',
      pin: [190, 268],
      tagAt: [190, 200],
      marks: ['M92 328L272 326L287 442L108 456Z', 'M190 303V324'],
      title: 'Intersection Control Evaluation.',
      text: 'A staged, documented way to compare intersection types, such as a signal and a roundabout, before a design is final.',
      href: '#intersection-control-evaluation-ice',
      link: 'How it works',
    },
    {
      label: 'A worn crossing',
      tag: 'Field review',
      pin: [130, 628],
      tagAt: [128, 540],
      marks: ['M200 576L345 520L640 530L866 545L902 616L700 610L400 592L220 592Z', 'M166 620L214 590'],
      title: 'Road Safety Audit: go and look.',
      text: 'An independent team reviews the site, perhaps at different times of day or in different weather, and reports safety issues.',
      href: '#road-safety-audit-rsa',
      link: 'How an audit works',
    },
    {
      label: 'A bent sign',
      tag: 'Signs of a crash',
      pin: [1240, 440],
      tagAt: [1245, 515],
      marks: ['M1098 222L1150 296L1094 336L1060 490L1074 606L1034 612L1022 490L1064 322L1038 278Z', 'M718 458C880 490 880 565 1030 592', 'M1206 438L1092 420'],
      title: 'An audit can check a road in use.',
      text: 'No active project is needed. Surfacing safety issues this way is often what starts a jurisdiction looking at a Retrofit Strategy.',
      href: '/retrofits/',
      link: 'See the retrofits',
    },
  ],
}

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
