import type { DiagramData } from './types'

export const goals: DiagramData = {
  kind: 'pick',
  title: 'What do you want to do?',
  prompt: 'Pick a goal to go to its page',
  options: [
    { label: 'Ask for a change', title: 'Fix a street that needs it', text: 'Who controls your road, and how to ask for a change.', href: '/guide/make-it-happen/' },
    { label: 'See what good looks like', title: 'See what good looks like', text: 'Each pattern describes what a street, intersection, or street element should be.', href: '/patterns/' },
    { label: 'Change an existing street', title: 'Fix a street that already exists', text: 'How to move an existing street toward a pattern, such as a road diet or a signal-to-roundabout conversion.', href: '/retrofits/' },
    { label: 'Learn why', title: 'Know why streets work the way they do', text: 'Who sets the rules, why the speed sign doesn\u2019t set the speed, and why added lanes fill up.', href: '/guide/how-the-transportation-ecosystem-fits-together/' },
    { label: 'Learn the system', title: 'Learn how the system is organized', text: 'Pattern pages, IDs, density tiers, and street types.', href: '/guide/how-to-read-a-pattern/' },
    { label: 'Watch or listen', title: 'Watch or listen', text: 'Videos, podcasts, and articles, each linked to the pages it supports.', href: '/media/' },
    { label: 'Check the work', title: 'Check the work', text: 'The technical layer beneath each pattern.', href: '/references/' },
  ],
}
