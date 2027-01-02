import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-streets-on-bridges.jpg',
  alt: 'A bridge over a wide river with no other bridge in sight. The sidewalks and bike lanes carry on across it, with people walking and people biking in the same direction as the cars beside them.',
  prompt: 'Why does room on a bridge matter?',
  showPrompt: true,
  choices: [
    {
      label: 'The sidewalk',
      tag: 'Sidewalk carries on',
      pin: [872, 232],
      tagAt: [1090, 232],
      marks: ['M796 264L824 262L1000 362L1200 478L1408 600V682L1340 656L1150 525L1000 418Z', 'M876 268L904 312'],
      title: 'Sidewalks carry across.',
      text: 'FHWA says that where the street leading to a bridge has sidewalks, carrying them across is important.',
      href: '#how-it-works',
      link: 'How it works',
    },
    {
      label: 'The bike lanes',
      tag: 'Bike lanes carry on',
      pin: [580, 222],
      tagAt: [400, 222],
      marks: ['M598 262L624 262L560 340L460 450L340 600L262 708H110L225 590L330 490L450 390Z', 'M584 258L608 278'],
      title: 'So do the bike lanes.',
      text: 'If a bridge must be narrower, Commonway takes the width from travel lanes and shoulders, not from people walking or biking.',
      href: '#what-the-commonway-system-does',
      link: 'The rule',
    },
    {
      label: 'No way around',
      tag: 'No other crossing',
      pin: [190, 268],
      tagAt: [190, 196],
      marks: ['M30 378L390 378M372 366L390 378L372 390M48 390L30 378L48 366', 'M1052 388L1384 388M1366 376L1384 388L1366 400M1070 400L1052 388L1070 376', 'M190 304L190 368'],
      title: 'Often the only way over.',
      text: 'Without room on a bridge, a walking or biking route ends or detours.',
      href: '#why-you-should-care',
      link: 'Why bridges matter',
    },
  ],
}

export const hawthorne: DiagramData = {
  kind: 'bars',
  title: 'People biking across the Hawthorne Bridge each day',
  bars: [
    { label: '1999, the year the deck was replaced', value: 3150, display: 'About 3,150' },
    { label: '2016', value: 8000, display: 'About 8,000', strong: true },
  ],
  caption: 'Figures: see reference 1 below.',
}

export const bend: DiagramData = {
  kind: 'pick',
  title: 'Greenwood Avenue under the railroad, in Bend',
  prompt: 'Compare the street today with the 2016 recommendation',
  max: 8,
  options: [
    { label: 'Today', title: 'Four lanes under two rail bridges', image: '/diagrams/tab-bend-today.jpg', alt: 'Four lanes of traffic and a narrow sidewalk under two railroad bridges.', text: 'About 41,000 vehicles a day.', bars: [
      { label: 'Sidewalks', value: 4, display: 'About 4 ft' },
      { label: 'Bike lanes', value: 0, display: 'None' },
    ] },
    { label: 'Recommended', title: 'Two lanes, not yet built here', image: '/diagrams/tab-bend-recommended.jpg', alt: 'Two car lanes, buffered bike lanes and wide sidewalks under the same two railroad bridges.', text: 'About $829,000, without replacing the railroad bridges.', bars: [
      { label: 'Sidewalks', value: 8, display: '8 ft', strong: true },
      { label: 'Buffered bike lanes', value: 6, display: '6 ft', strong: true },
    ] },
  ],
  caption: 'Figures: see references 6, 8 and 9 below.',
}

export const ask: DiagramData = {
  kind: 'steps',
  title: 'When to ask: early',
  items: [
    { title: 'Find the owner', text: 'Often a state DOT, a county or an authority rather than the city.' },
    { title: 'Ask when work is due', text: 'Find out when the deck is due for work.' },
    { title: 'Speak up while it’s open', text: 'Comment during the alternatives analysis and public meetings, when the cross-section is still open.' },
    { title: 'Final design or construction', text: 'Left until now, the options narrow.' },
  ],
}
