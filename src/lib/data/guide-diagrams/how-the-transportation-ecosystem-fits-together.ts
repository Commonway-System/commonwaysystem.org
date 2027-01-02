import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-how-the-transportation-ecosystem-fits-together.jpg',
  alt: 'A town street corner: a person in a wheelchair rolls down a curb ramp to a crosswalk, a raised bike lane opens onto the street beside it, and a wide sidewalk runs past the shops.',
  prompt: 'How much say does your city have?',
  showPrompt: true,
  choices: [
    {
      label: 'The curb ramp',
      tag: 'Curb ramp',
      pin: [1325, 572],
      tagAt: [1290, 472],
      marks: ['M936 466H1068L1268 531H872Z', 'M1296 556L1236 521'],
      title: 'A law can require this.',
      text: 'Los Angeles residents sued under federal disability law. The settlement pays for curb ramps and sidewalk repairs.',
      href: '#how-guidance-becomes-law',
      link: 'How guidance becomes law',
    },
    {
      label: 'The wider sidewalk',
      tag: 'Wider sidewalk',
      pin: [920, 245],
      tagAt: [1075, 245],
      marks: ['M760 363H980M784 343L760 363L784 383M956 343L980 363L956 383', 'M920 280V361'],
      title: 'A design guide can recommend it.',
      text: 'Only a law can make a city build one.',
      href: '#three-kinds-of-documents',
      link: 'Three kinds of documents',
    },
    {
      label: 'The bike lane',
      tag: 'Bike lane',
      pin: [700, 592],
      tagAt: [700, 664],
      marks: ['M690 268H714L800 528H602Z', 'M700 557V528'],
      title: 'An idea a city can adopt.',
      text: 'Advocates champion Complete Streets, for everyone who uses them. By the end of 2020, almost 1,600 communities had adopted policies.',
      href: '#how-guidance-becomes-law',
      link: 'Adopting a policy',
    },
  ],
}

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
