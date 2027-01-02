import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-how-to-read-a-retrofit-strategy.jpg',
  alt: 'Screenshot in a browser window: the ID card of the Four-to-three lane road diet, with the ID RFT-CDR-01, beside its viewer, which numbers the changes to the street and has Before and After buttons.',
  prompt: 'What will you find near the top?',
  showPrompt: true,
  choices: [
    {
      label: 'The ID',
      tag: 'Retrofit ID',
      pin: [524, 141],
      tagAt: [356, 141],
      marks: ['M435 197H613V248H435Z', 'M524 171V196'],
      title: 'RFT means a retrofit.',
      text: 'CDR means Corridor. Retrofit Strategies carry no status badge.',
      href: '#the-id-card',
      link: 'The ID card',
    },
    {
      label: 'Numbered changes',
      tag: 'Changes',
      pin: [1004, 188],
      tagAt: [1004, 251],
      marks: ['M795 86H913V407H795Z', 'M1096 86H1214V407H1096Z', 'M975 188H914', 'M1033 188H1095'],
      title: 'Every change is numbered.',
      text: 'The page also lists every change in words, with matching numbers.',
      href: '#before-and-after',
      link: 'Before and after',
    },
    {
      label: 'Before and after',
      tag: 'Before and after',
      pin: [851, 576],
      tagAt: [1036, 576],
      marks: ['M720 610H1289V670H720Z', 'M851 607V609'],
      title: 'It opens on After.',
      text: 'You can step back to Before, or show the two side by side.',
      href: '/retrofits/corridor/four-to-three-lane-road-diet/',
      link: 'Try this one',
    },
  ],
}

export const sections: DiagramData = {
  kind: 'pick',
  title: 'The parts of a Retrofit Strategy page',
  prompt: 'Pick a part to see what it answers',
  options: [
    { label: 'ID card', title: 'The ID card', image: '/diagrams/part-retrofit-id.jpg', alt: 'Screenshot: the gold card at the top of the Four-to-three lane road diet page, with the ID RFT-CDR-01.', text: 'RFT marks a Retrofit Strategy. The next part is its scale: Corridor, Intersection or Network. The number is never renumbered or reused. There is no status badge.' },
    { label: 'Before and after', title: 'Before and after', image: '/diagrams/part-retrofit-viewer.jpg', alt: 'Screenshot: the Before and after viewer with the changed parts of the street numbered.', text: 'The viewer opens on After, steps back to Before, and can show the two side by side, with every change numbered.' },
    { label: 'Where it leads', title: 'Where this leads', image: '/diagrams/part-retrofit-leads.jpg', alt: 'Screenshot: three cards linking to target patterns.', text: 'The Pattern or Patterns this strategy typically produces.' },
    { label: 'Where it fits', title: 'Applicability and thresholds', image: '/diagrams/tab-must-should.jpg', alt: 'Two engineers study an intersection and talk it over.', text: 'The conditions under which the strategy fits, such as volume ceilings and lane counts. Read it before proposing anything.' },
    { label: 'Evidence', title: 'Evidence and effectiveness', image: '/diagrams/tab-build-pilot.jpg', alt: 'A worker takes notes beside a corner being tested with posts and paint.', text: 'The measured outcomes, such as crash reduction percentages, each with its evidence-tier chip.' },
    { label: 'How it gets built', title: 'Getting it built', image: '/diagrams/tab-build-demonstration.jpg', alt: 'Neighbors mark a curb extension at a corner with chalk, tape and cones.', text: 'Where the strategy sits on the build spectrum, and whether a formal decision process usually comes first.' },
    { label: 'Who can act', title: 'Who can move this', image: '/diagrams/tab-ask-rule.jpg', alt: 'A resident speaks to a town council.', text: 'Whether it is a city council conversation, a state DOT conversation, or something a neighborhood group can push for directly.' },
  ],
}
