import type { DiagramData } from './types'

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
