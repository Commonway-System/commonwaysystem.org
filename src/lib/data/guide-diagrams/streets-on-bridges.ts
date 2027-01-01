import type { DiagramData } from './types'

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
