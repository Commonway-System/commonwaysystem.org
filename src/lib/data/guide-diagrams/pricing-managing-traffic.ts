import type { DiagramData } from './types'

export const stockholm: DiagramData = {
  kind: 'steps',
  title: 'How Stockholm changed its mind',
  items: [
    { title: 'Before', text: 'Support among residents had slid to 36%.' },
    { title: 'Trial, 2006', text: 'Traffic fell. When the trial ended, it came back almost to its old level.' },
    { title: 'Vote', text: '53% of city voters said keep it. Most votes cast across the wider county were against.' },
    { title: 'For good, 2007', text: 'By 2011, polls showed more than 70% support.' },
  ],
  caption: 'Figures: see reference 1 below.',
}

export const tools: DiagramData = {
  kind: 'grid',
  wide: true,
  title: 'Four tools',
  items: [
    { title: 'Congestion charge', text: 'A fee to drive into a busy area at busy times.' },
    { title: 'Toll lane', text: 'Free for carpools. Solo drivers pay a fee that rises with traffic.' },
    { title: 'Parking price', text: 'A meter priced so a space or two stays open on each block.' },
    { title: 'Speed camera', text: 'No charge for road space. It makes the speed limit real.' },
  ],
}

export const cities: DiagramData = {
  kind: 'pick',
  title: 'Four cities that charge',
  prompt: 'Pick a city',
  options: [
    { label: 'London', title: 'London, 2003', image: '/diagrams/tab-city-london.jpg', alt: 'A red double-decker bus and black taxis on a London street, with a camera on a pole.', points: ['In the first years, traffic entering the zone in charging hours fell 18% and congestion 30%.', 'By 2008, traffic was still 21% lower, but congestion was back where it started.'] },
    { label: 'Stockholm', title: 'Stockholm, 2007', image: '/diagrams/tab-city-stockholm.jpg', alt: 'Cars near a metal frame with cameras over a waterfront street in Stockholm.', points: ['Traffic across the charging line stayed about 18 to 21% below 2005 through 2011.', 'A study found air pollution in the center fell 5 to 15%.'] },
    { label: 'Singapore', title: 'Singapore, 1975', image: '/diagrams/tab-city-singapore.jpg', alt: '1970s cars and a bus near an arch over a Singapore street of shophouses.', points: ['Cars entering fell over 70% and total traffic over 40%.', 'That was far beyond the target. Observers thought the price was too high.'] },
    { label: 'New York', title: 'New York, 2025', image: '/diagrams/tab-city-newyork.jpg', alt: 'Toll cameras on an arm over a Manhattan avenue as people cross.', points: ['In the first year, about 11% fewer vehicles entered the zone than expected without the toll.', 'It raised over $550 million in net revenue for transit.', 'Still being fought in court as of January 1, 2027.'] },
  ],
  caption: 'Each city measured something different, so don’t compare the numbers directly. Sources are in the text below.',
}

export const sfpark: DiagramData = {
  kind: 'pick',
  title: 'What San Francisco’s parking test found',
  prompt: 'Pick a result',
  max: 40,
  options: [
    { label: 'Open spaces', title: 'The target fill level was met more often', image: '/diagrams/tab-park-open.jpg', alt: 'A car signals to pull into an open space on a San Francisco street.', bars: [
      { label: 'Test areas', value: 31, display: '31% more often', strong: true },
      { label: 'Comparison areas', value: 6, display: '6% more often' },
    ] },
    { label: 'Circling', title: 'Miles driven while searching fell', image: '/diagrams/tab-park-circling.jpg', alt: 'Cars move slowly past a full row of parked cars on a San Francisco street.', bars: [
      { label: 'Test areas', value: 30, display: '30% less', strong: true },
      { label: 'Comparison areas', value: 6, display: '6% less' },
    ] },
  ],
  caption: 'Average meter rates fell slightly, from $2.69 to $2.58 an hour. Figures: see reference 12 below.',
}
