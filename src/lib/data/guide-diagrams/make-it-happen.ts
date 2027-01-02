import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-make-it-happen.jpg',
  alt: 'A town street with a traffic signal, a large pothole in the road, and a sidewalk slab lifted by tree roots, where a person with a stroller has stopped.',
  prompt: 'Who would you call about each of these?',
  showPrompt: true,
  choices: [
    {
      label: 'The traffic signal',
      tag: 'Traffic signal',
      pin: [740, 106],
      tagAt: [740, 180],
      marks: ['M520 106a58 78 0 1 0 116 0a58 78 0 1 0 -116 0', 'M640 106H704'],
      title: 'Maybe the state, not the city.',
      text: 'In Washington State, the state runs the signals on state highways through smaller towns. Larger cities run their own.',
      href: '#why-requests-stall',
      link: 'Why requests stall',
    },
    {
      label: 'The pothole',
      tag: 'Pothole',
      pin: [250, 573],
      tagAt: [250, 645],
      marks: ['M368 573a135 58 0 1 0 270 0a135 58 0 1 0 -270 0', 'M286 573H364'],
      title: 'Whoever owns the road.',
      text: 'That isn\u2019t always the city. A road that looks like a city street may belong to the state, which owned 63 percent of South Carolina\u2019s roads in 2012.',
      href: '/references/road-agencies/',
      link: 'Find your road agency',
    },
    {
      label: 'The broken sidewalk',
      tag: 'Lifted sidewalk',
      pin: [1335, 580],
      tagAt: [1260, 672],
      marks: ['M1000 580a125 62 0 1 0 250 0a125 62 0 1 0 -250 0', 'M1254 580H1300'],
      title: 'Maybe the shop beside it.',
      text: 'In Los Angeles, the owner of a lot maintains the sidewalk in front of it. Ask what the rule is where you live.',
      href: '#the-four-questions',
      link: 'The four questions to ask',
    },
  ],
}

export const fourQuestions: DiagramData = {
  kind: 'steps',
  title: 'Four questions, in order',
  items: [
    { title: 'What are you asking for?', text: 'Restore, add, or change the standard.' },
    { title: 'Public or private?', text: 'A private road answers to its owner or HOA.' },
    { title: 'Which government?', text: 'Ownership is the start. It can be split.' },
    { title: 'How is it processed?', text: 'Seven tracks, from a work order to a capital project.' },
  ],
}

export const typeOfAsk: DiagramData = {
  kind: 'pick',
  title: 'What kind of ask is it?',
  prompt: 'Choose your request',
  options: [
    {
      label: 'Fix what\u2019s there',
      title: 'Restore something already there',
      image: '/diagrams/tab-ask-fix.jpg',
      alt: 'One worker fills a pothole while another repaints a crosswalk.',
      text: 'A faded stripe, a broken sign, a pothole. The need was proven when it went in.',
      points: ['Track: service request', 'Who decides: maintenance staff', 'Bring: location, a photo, what\u2019s broken'],
    },
    {
      label: 'Add or change one spot',
      title: 'Someone has to justify it',
      image: '/diagrams/tab-ask-add.jpg',
      alt: 'An engineer watches a parent and child waiting at a corner with no crosswalk.',
      text: 'A new stop sign, crosswalk, signal change or road diet. For a sign, signal or marking:',
      points: ['Track: engineering study or warrant', 'Who decides: traffic engineer, under the state\u2019s MUTCD (the national manual or the state\u2019s version)', 'Bring: location and what you\u2019ve seen, such as near misses, crossings, crashes'],
    },
    {
      label: 'Change the rule',
      title: 'Change the standard everywhere',
      image: '/diagrams/tab-ask-rule.jpg',
      alt: 'A resident speaks to a town council.',
      text: 'The path runs through your local government\u2019s comprehensive plan or ordinances.',
      href: '/guide/legal-planning-mechanisms/',
    },
  ],
}

export const stateOwnership: DiagramData = {
  kind: 'bars',
  title: 'Share of roads the state government owns',
  max: 100,
  bars: [
    { label: 'South Carolina', value: 63, display: '63%', strong: true },
    { label: 'New Jersey', value: 6, display: '6%' },
  ],
  caption: '2012 Federal Highway Administration data. See reference 3 below.',
}

export const whoseRoad: DiagramData = {
  kind: 'pick',
  title: 'Whose road is it, and what next?',
  prompt: 'Choose what sounds like yours',
  options: [
    { label: 'Private road', title: 'The owner or HOA decides', image: '/diagrams/tab-road-private.jpg', alt: 'An open gate and guard booth at the entrance to a private neighborhood.', text: 'Some outside traffic rules can still apply. In Florida, an HOA board can vote to have local police enforce state traffic law.' },
    { label: 'City street', title: 'Start with the city', image: '/diagrams/tab-road-city.jpg', alt: 'A city worker checks a street light beside a white truck.', text: 'Use 311 or the formal request channel. Keep the reference number.' },
    { label: 'State road', title: 'It may look like a city street', image: '/diagrams/tab-road-state.jpg', alt: 'Trucks drive through the middle of an old town on a wide highway.', text: 'The city may not be able to change it on its own, as in Beaufort, South Carolina. Find out who maintains it and who controls its signs and signals.' },
    { label: 'Shared pieces', title: 'Ask each authority for its piece', image: '/diagrams/tab-road-shared.jpg', alt: 'One crew fixes a traffic signal, another patches the road, and a homeowner sweeps the sidewalk.', text: 'The signal, the pavement and the sidewalk can each belong to someone different. One call rarely covers a shared request.' },
    { label: 'Crosses a reservation', title: 'Check for overlapping sovereignty', image: '/diagrams/tab-road-reservation.jpg', alt: 'A two-lane highway curves past a community center and homes in an evergreen forest.', text: 'On a Washington state highway, the tribe can change the speed limit after an engineering and traffic study. The state must approve it and signs must go up.' },
    { label: 'Not sure', title: 'Look it up or call', image: '/diagrams/tab-road-unsure.jpg', alt: 'A person makes a phone call while looking at a map on a laptop.', text: 'Some states publish ownership lookups, such as Maryland\u2019s. Otherwise, call your public works department.' },
  ],
}
