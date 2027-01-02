import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-pattern-ids.jpg',
  alt: 'Screenshot in a browser window: a close view of the ID card for Bicycle Boulevard, showing the ID LOC-BBG-12 next to a Recommended badge.',
  prompt: 'What does each part of this ID mean?',
  showPrompt: true,
  choices: [
    {
      label: 'LOC, the prefix',
      tag: 'Scale prefix',
      pin: [299, 470],
      tagAt: [826, 470],
      marks: ['M233 323H367V410H233Z', 'M299 412V440'],
      title: 'LOC means Local.',
      text: 'The prefix encodes Scale, one of ten values.',
      href: '#scale-prefixes',
      link: 'All ten prefixes',
    },
    {
      label: 'BBG, the typology',
      tag: 'Typology code',
      pin: [459, 470],
      tagAt: [826, 470],
      marks: ['M392 323H527V410H392Z', 'M459 412V440'],
      title: 'A short code for the type.',
      text: 'BBG stands for Bicycle Boulevard / Neighborhood Greenway.',
      href: '#the-id-format',
      link: 'The ID format',
    },
    {
      label: '12, the number',
      tag: 'Number',
      pin: [599, 470],
      tagAt: [826, 470],
      marks: ['M551 323H647V410H551Z', 'M599 412V440'],
      title: 'Given once, never changed.',
      text: 'It records the order the pattern was added, even if its place in the Pattern Index moves.',
      href: '/patterns/',
      link: 'Pattern Index',
    },
  ],
}

export const idParts: DiagramData = {
  kind: 'steps',
  title: 'Taking LOC-BBG-12 apart',
  intro: 'One real pattern ID, read from left to right.',
  items: [
    { title: 'LOC: the prefix', text: 'Encodes the Scale. LOC means Local, one of the six prefixes at the segment and intersection scale.' },
    { title: 'BBG: the typology', text: 'A short mnemonic for the specific typology. BBG stands for Bicycle Boulevard / Neighborhood Greenway.' },
    { title: '12: the number', text: 'Assigned once, in the order the pattern was added. It never changes, even if the pattern\u2019s place in the Pattern Index does.' },
    { title: '(DENSITY): the optional suffix', text: 'Added only once more than one page exists for the same typology at different density tiers.' },
  ],
}
