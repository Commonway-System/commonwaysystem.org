import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-design-speed.jpg',
  alt: 'A wide, straight town road with a blank speed limit sign on a post, broad lanes and one car driving away.',
  prompt: 'Who sets each of these?',
  showPrompt: true,
  choices: [
    {
      label: 'The speed limit',
      tag: 'Speed limit',
      pin: [1040, 100],
      tagAt: [1040, 174],
      marks: ['M1146 47H1301V237H1146Z', 'M1077 100H1140'],
      title: 'An agency posts it.',
      text: 'Federal guidance says the limit should fall within 5 mph of the speed that 85% of drivers go at or below.',
      href: '#three-speeds-three-deciders',
      link: 'Three speeds',
    },
    {
      label: 'The road’s shape',
      tag: 'Lane width',
      pin: [855, 560],
      tagAt: [1000, 560],
      marks: ['M625 625H1085M650 603L625 625L650 647M1060 603L1085 625L1060 647', 'M855 595V618'],
      title: 'Engineers choose a design speed.',
      text: 'It sizes the road’s curves, sight lines and lane widths. It appears on the plans, not on a sign.',
      href: '#how-it-happens',
      link: 'How it happens',
    },
    {
      label: 'The driver',
      tag: 'Driver',
      pin: [610, 456],
      tagAt: [610, 530],
      marks: ['M713 455a85 68 0 1 0 170 0a85 68 0 1 0 -170 0', 'M645 456H707'],
      title: 'Drivers set the speed they go.',
      text: 'People pick a speed from what they see: lane width, curves, driveways, parked cars, people walking.',
      href: '#what-works',
      link: 'What works',
    },
  ],
}

export const ratchet: DiagramData = {
  kind: 'steps',
  title: 'How a limit ratchets up',
  items: [
    { title: 'The street invites speed', text: 'Drivers pick a speed from what they see: lane width, curves, sight lines.' },
    { title: 'A survey measures it', text: 'The 85th-percentile speed: 85 percent of free-flowing drivers go at or below it.' },
    { title: 'The limit follows', text: 'Posted limits are set near that speed.' },
    { title: 'Speeds may climb', text: 'FHWA warns that raising limits to match speeds may push speeds higher still.' },
  ],
  loop: 'The next survey can raise the limit again.',
}

export const deathRisk: DiagramData = {
  kind: 'bars',
  title: 'Chance of death for a person walking who is hit',
  max: 100,
  bars: [
    { label: 'Hit at 23 mph', value: 10, display: 'about 10%' },
    { label: 'Hit at 32 mph', value: 25, display: 'about 25%' },
    { label: 'Hit at 42 mph', value: 50, display: 'about 50%', strong: true },
  ],
  caption: 'Figures: see reference 11 below.',
}

// Only one 5 mph step ever applies, and 30 mph is the floor.
const tier = (label: string, title: string, base: number, text: string, alt: string) => ({
  label,
  title,
  image: `/diagrams/tab-density-${label.toLowerCase()}.jpg`,
  alt,
  text,
  bars: [
    { label: 'Baseline', value: base, display: `${base} mph` },
    { label: 'With noise, frequent access or both', value: Math.max(base - 5, 30), display: `${Math.max(base - 5, 30)} mph`, strong: true },
  ],
})

export const arterial: DiagramData = {
  kind: 'pick',
  title: 'An Arterial’s speed, by density tier',
  prompt: 'Pick the density tier',
  max: 55,
  options: [
    tier('Rural', 'Undeveloped / Rural', 55, 'The two modifiers don’t stack, so the most taken off is 5 mph.', 'A two-lane road between farm fields, with a barn far off.'),
    tier('Suburban', 'Suburban', 45, 'The two modifiers don’t stack, so the most taken off is 5 mph.', 'A road lined with houses set back behind lawns and trees.'),
    tier('Compact', 'Compact', 40, 'The two modifiers don’t stack, so the most taken off is 5 mph.', 'A road lined with low brick and wood buildings close to the sidewalk.'),
    tier('Urban', 'Urban', 35, 'The two modifiers don’t stack, so the most taken off is 5 mph.', 'A road lined with apartment buildings over shops, with people walking.'),
    tier('Core', 'Core', 30, '30 mph is the floor. Going lower needs a documented exception.', 'A road lined with tall buildings and towers, with crowded sidewalks.'),
  ],
  caption: 'Parkway, Scenic Highway / Byway and One-Way Street have their own speeds.',
}
