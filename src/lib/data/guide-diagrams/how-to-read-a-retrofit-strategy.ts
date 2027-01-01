import type { DiagramData } from './types'

export const sections: DiagramData = {
  kind: 'pick',
  title: 'The parts of a Retrofit Strategy page',
  prompt: 'Pick a part to see what it answers',
  options: [
    { label: 'ID card', title: 'The ID card', text: 'RFT marks a Retrofit Strategy. The next part is its scale: Corridor, Intersection or Network. The number is never renumbered or reused. There is no status badge.' },
    { label: 'Before and after', title: 'Before and after', text: 'The viewer opens on After, steps back to Before, and can show the two side by side, with every change numbered.' },
    { label: 'Where it leads', title: 'Where this leads', text: 'The Pattern or Patterns this strategy typically produces.' },
    { label: 'Where it fits', title: 'Applicability and thresholds', text: 'The conditions under which the strategy fits, such as volume ceilings and lane counts. Read it before proposing anything.' },
    { label: 'Evidence', title: 'Evidence and effectiveness', text: 'The measured outcomes, such as crash reduction percentages, each with its evidence-tier chip.' },
    { label: 'How it gets built', title: 'Getting it built', text: 'Where the strategy sits on the build spectrum, and whether a formal decision process usually comes first.' },
    { label: 'Who can act', title: 'Who can move this', text: 'Whether it is a city council conversation, a state DOT conversation, or something a neighborhood group can push for directly.' },
  ],
}
