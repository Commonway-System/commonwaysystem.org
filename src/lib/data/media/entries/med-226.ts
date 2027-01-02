import type { MediaItem } from '../types.js'

const item: MediaItem = {
  id: 'MED-226',
  type: 'video',
  title: 'How to Design Cities to Move Goods Faster',
  url: 'https://www.youtube.com/watch?v=jlrja7ZFFyo',
  sourceName: 'City Beautiful',
  sourceIcon: '/channel-icons/city-beautiful.jpg',
  image: '/media-assets/med-226.jpg',
  blurb: 'Follows goods from ports and warehouses to the last 50 feet to the door, with research on loading zones, parcel lockers, cargo bikes and off-peak delivery. It is a good companion to the Guide page on freight, though it cares more about speed than about the safety of people near trucks.',
  endorsementStatus: 'aligned',
  endorsementOverrides: { 'FAC-LDZ-16': 'context-only' },
  patternTaxonomyTags: ['Local', 'Collector', 'Arterial'],
  mediaTags: ['Explainer'],
  relatedTo: ['/guide/freight-network/', 'FAC-LDZ-16', 'FAC-NDH-17'],
  dateAdded: '2027-01-01',
}

export default item
