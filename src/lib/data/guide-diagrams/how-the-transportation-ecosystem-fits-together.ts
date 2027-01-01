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
    { label: 'Shall', title: 'Standard statement: mandatory', text: 'Only these statements are mandatory.' },
    { label: 'Should', title: 'Guidance statement: can be set aside', text: 'Allows deviations when engineering judgment or study supports them.' },
    { label: 'May', title: 'Option statement: no requirement', text: 'Carries no requirement at all.' },
  ],
}

export const who: DiagramData = {
  kind: 'pick',
  title: 'Who’s who, by authority',
  prompt: 'Pick a group',
  options: [
    { label: 'Binding', title: 'Binding regulation', points: ['FHWA: the MUTCD, the national standard for traffic control devices', 'U.S. Access Board: PROWAG, enforceable where adopted', 'EPA: green infrastructure can help meet Clean Water Act rules'] },
    { label: 'Professional', title: 'Professional guidance', points: ['NACTO: street and bikeway design guides', 'AASHTO: the Green Book and other highway standards', 'ITE: standards and recommended practices'] },
    { label: 'Advocacy', title: 'Advocacy', points: ['Strong Towns: financially durable places', 'Congress for the New Urbanism: walkable urbanism', 'Vision Zero Network: no traffic deaths or severe injuries', 'Project for Public Spaces: placemaking', 'National Complete Streets Coalition: streets safe for all users', 'Create Streets: “gentle density”'] },
    { label: 'International', title: 'International frameworks', points: ['CROW: Dutch guidelines, including for bicycle traffic', 'SWOV: Dutch road safety research'] },
    { label: 'Adjacent', title: 'Adjacent', points: ['ITDP: public transit, and the BRT Standard'] },
  ],
}
