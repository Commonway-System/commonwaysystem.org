import type { DiagramData } from './types'

export const documents: DiagramData = {
  kind: 'scale',
  title: 'How much a document can make a city do',
  from: 'Must follow',
  to: 'Argues for',
  items: [
    { title: 'Rules that bind', text: 'Laws and regulations.', points: ['The MUTCD', 'The Green Book, on National Highway System projects'] },
    { title: 'Guidance followed by choice', text: 'Manuals and design guides. Nothing forces a city to adopt them.', points: ['NACTO’s Urban Street Design Guide', 'ITE recommended practices'] },
    { title: 'Arguments advocates make', text: 'Public pressure for a different kind of street.', points: ['Strong Towns', 'Vision Zero Network'] },
  ],
}

export const prowag: DiagramData = {
  kind: 'steps',
  title: 'PROWAG’s slow road to becoming a rule',
  items: [
    { title: 'August 2023', text: 'The U.S. Access Board issues PROWAG as a final rule.' },
    { title: 'July 2024', text: 'The General Services Administration adopts it.' },
    { title: 'January 2025', text: 'The Department of Transportation’s adoption for transit stops takes effect.' },
    { title: 'City and state sidewalks', text: 'The Department of Justice had not adopted it as of February 2026.' },
  ],
}

export const wording: DiagramData = {
  kind: 'pick',
  title: 'One word changes what the MUTCD asks',
  prompt: 'Which word is in the line someone is citing?',
  options: [
    { label: 'Shall', title: 'Standard statement: mandatory', image: '/diagrams/tab-must-shall.jpg', alt: 'Two workers put up a red stop sign at a corner.', text: 'Only these statements are mandatory.' },
    { label: 'Should', title: 'Guidance statement: can be set aside', image: '/diagrams/tab-must-should.jpg', alt: 'Two engineers study an intersection and talk it over.', text: 'Allows deviations when engineering judgment or study supports them.' },
    { label: 'May', title: 'Option statement: no requirement', image: '/diagrams/tab-must-may.jpg', alt: 'Two people at a table choose between samples of paving.', text: 'Carries no requirement at all.' },
  ],
}

export const who: DiagramData = {
  kind: 'pick',
  title: 'Who’s who, by authority',
  prompt: 'Pick a group',
  options: [
    { label: 'Binding', title: 'Binding regulation', image: '/diagrams/tab-who-binding.jpg', alt: 'Officials carry plans down the steps of a government building.', points: ['FHWA: the MUTCD, the national standard for traffic control devices', 'U.S. Access Board: PROWAG, enforceable where adopted', 'EPA: green infrastructure can help meet Clean Water Act rules'] },
    { label: 'Professional', title: 'Professional guidance', image: '/diagrams/tab-who-professional.jpg', alt: 'Three people look over a large street plan on a table.', points: ['NACTO: street and bikeway design guides', 'AASHTO: the Green Book and other highway standards', 'ITE: standards and recommended practices'] },
    { label: 'Advocacy', title: 'Advocacy', image: '/diagrams/tab-who-advocacy.jpg', alt: 'Neighbors of all ages hold up signs beside a busy road.', points: ['Strong Towns: financially durable places', 'Congress for the New Urbanism: walkable urbanism', 'Vision Zero Network: no traffic deaths or severe injuries', 'Project for Public Spaces: placemaking', 'National Complete Streets Coalition: streets safe for all users', 'Create Streets: “gentle density”'] },
    { label: 'International', title: 'International frameworks', image: '/diagrams/tab-who-international.jpg', alt: 'People ride on a red bike path along a Dutch canal street.', points: ['CROW: Dutch guidelines, including for bicycle traffic', 'SWOV: Dutch road safety research'] },
    { label: 'Adjacent', title: 'Adjacent', image: '/diagrams/tab-who-adjacent.jpg', alt: 'A bus at a covered station in the middle of an avenue.', points: ['ITDP: public transit, and the BRT Standard'] },
  ],
}
