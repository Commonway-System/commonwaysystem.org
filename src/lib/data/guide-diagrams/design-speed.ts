import type { DiagramData } from './types'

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
