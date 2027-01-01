import type { DiagramData } from './types'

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
