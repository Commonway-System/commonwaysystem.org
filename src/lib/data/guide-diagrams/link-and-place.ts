import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-link-and-place.jpg',
  alt: 'A street with cars and a bus passing through, a square where people sit, eat and play, and a narrow sidewalk where cafe tables beside the traffic leave a person with a stroller no way past.',
  prompt: 'Which job is each part of the street doing?',
  showPrompt: true,
  choices: [
    {
      label: 'Passing through',
      tag: 'Link',
      pin: [892, 235],
      tagAt: [892, 160],
      marks: ['M800 692L852 524M832 538L852 524L856 549', 'M890 271L878 348'],
      title: 'Link: a way through.',
      text: 'People using it want to save time.',
      href: '#two-jobs-two-scores',
      link: 'The two scores',
    },
    {
      label: 'Staying',
      tag: 'Place',
      pin: [320, 366],
      tagAt: [440, 345],
      marks: ['M7 565a258 134 0 1 0 516 0a258 134 0 1 0 -516 0', 'M308 400L290 431'],
      title: 'Place: somewhere to be.',
      text: 'People using it came to spend time. Link and Place scores this separately.',
      href: '#two-jobs-two-scores',
      link: 'The two scores',
    },
    {
      label: 'Where they clash',
      tag: 'Both don’t fit',
      pin: [1250, 338],
      tagAt: [1240, 265],
      marks: ['M1106 522a132 106 0 1 0 264 0a132 106 0 1 0 -264 0', 'M1250 374L1246 416'],
      title: 'When both don’t fit, choose.',
      text: 'If even the minimum widths don’t fit, the authors say the best answer is likely to be lowering one score.',
      href: '#when-both-dont-fit',
      link: 'Making the choice',
    },
  ],
}

const local = '/diagrams/street-types-local.jpg'

export const matrix: DiagramData = {
  kind: 'pick',
  title: 'Two scores, one starting point',
  prompt: 'Pick the square that fits your street',
  matrix: { across: 'Place: how much people come to spend time', cols: ['Low', 'High'], rows: ['High link', 'Medium link', 'Low link'] },
  options: [
    { label: 'Arterial', title: 'Default Arterial', href: '/patterns/arterials/default/', text: 'Carries through traffic, with no driveways or parking.', image: '/diagrams/street-types-arterial.jpg', alt: 'A street with one lane each way and a planted median.' },
    { label: 'Warning', title: 'High on both is a warning', href: '/patterns/arterials/boulevard/', text: 'First try to cut or move the through traffic. If it has to stay, start from a Boulevard.', image: '/diagrams/scene-art-blv-02-boulevard-2.jpg', alt: 'A boulevard with a planted center median, through lanes, and calm side lanes beside homes and shops.' },
    { label: 'Collector', title: 'Default Collector', href: '/patterns/collectors/default/', text: 'Gathers local traffic at 30 mph.', image: '/diagrams/street-types-collector.jpg', alt: 'A two-lane street of shops with a bike lane behind a planted strip.' },
    { label: 'Downtown', title: 'Downtown Thoroughfare', href: '/patterns/collectors/downtown-thoroughfare/', text: '20 mph, for a downtown street the network depends on.', image: '/diagrams/scene-col-dth-07-downtown-thoroughfare-2.jpg', alt: 'A downtown street with one lane each way, planted strips, bike lanes and wide sidewalks with shops.' },
    { label: 'Local', title: 'Default Local', href: '/patterns/local-streets/default/', text: 'A quiet 20 mph street.', image: local, alt: 'A narrow street of houses and trees with a raised crosswalk.' },
    { label: 'Main Street', title: 'Main Street', href: '/patterns/local-streets/main-street/', text: 'Or a Pedestrian Street, after a trial closure.', image: '/diagrams/scene-loc-mst-05-main-street.jpg', alt: 'A main street of old shop fronts, full of people walking, with parked cars.' },
  ],
}

export const freiburg: DiagramData = {
  kind: 'pick',
  title: 'One tram route, two streets in Freiburg',
  prompt: 'Pick a stretch of the route',
  max: 87,
  options: [
    { label: 'Among homes', title: 'Where it is mostly homes', image: '/diagrams/tab-freiburg-homes.jpg', alt: 'A tram on its own grass track, with separate car and bike lanes and parked cars on one side.', points: ['Bikes, cars and trams each get their own lanes.', 'Parking on one side.'], bars: [
      { label: 'Mostly homes', value: 87, display: 'about 87 ft', strong: true },
      { label: 'Shopping district', value: 71, display: 'about 71 ft' },
    ] },
    { label: 'Among shops', title: 'Where it is a shopping district', image: '/diagrams/tab-freiburg-shops.jpg', alt: 'A tram and a car share a lane on a shopping street, with bike lanes and parked cars on both sides.', points: ['Bikes keep their lanes.', 'Trams and cars share, with signals that let trams go first.', 'Parking and loading on both sides.'], bars: [
      { label: 'Mostly homes', value: 87, display: 'about 87 ft' },
      { label: 'Shopping district', value: 71, display: 'about 71 ft', strong: true },
    ] },
  ],
  caption: 'Figures are the width of the street. See reference 5 below.',
}

export const fit: DiagramData = {
  kind: 'steps',
  title: 'When both jobs don’t fit',
  items: [
    { title: 'Size each use', text: 'Each use of the street gets a minimum width and a more generous one.' },
    { title: 'Minimums fit?', text: 'If everything fits at the minimum, the two scores guide who gets the rest.' },
    { title: 'Still too tight?', text: 'The best answer is likely to be lowering one score: choose which job the street stops doing so well.' },
  ],
  caption: 'From the method’s authors. See reference 3 below.',
}
