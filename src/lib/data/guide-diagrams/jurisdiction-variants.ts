import type { DiagramData, SceneData } from './types'

export const opening: SceneData = {
  image: '/diagrams/opening-jurisdiction-variants.jpg',
  alt: 'A one-way parkway winding through a wooded park toward a city, a large suspension bridge over a wide river, and the curving street of a new subdivision.',
  prompt: 'Who would you call about each of these?',
  showPrompt: true,
  choices: [
    {
      label: 'The parkway',
      tag: 'Federal parkway',
      pin: [405, 575],
      tagAt: [455, 638],
      marks: ['M35 709L100 645L165 580L225 515L270 460L295 420L299 385L285 360L260 340L220 315L175 292L142 268L129 245L135 228L160 210L210 190L260 166L280 166L270 190L220 205L175 225L162 245L190 275L235 292L285 315L320 340L345 365L356 400L345 450L310 515L265 580L210 645L155 709Z', 'M380 551L318 506'],
      title: 'Maybe a federal agency.',
      text: 'In Washington, D.C., the National Park Service, not the city, runs the Rock Creek and Potomac Parkway.',
      href: '#federal-land-inside-cities',
      link: 'Federal land in cities',
    },
    {
      label: 'The big bridge',
      tag: 'Shared bridge',
      pin: [740, 80],
      tagAt: [892, 80],
      marks: ['M500 168L560 150L596 110H624L665 162L745 180L835 160L880 113H912L960 180L1015 213V236L918 228L920 280H872L874 222L630 196V234H592V191L500 182Z', 'M740 116V174'],
      title: 'Maybe an interstate authority.',
      text: 'At a facility run by the Port Authority of New York and New Jersey, neither state’s DOT nor any city decides alone.',
      href: '#interstate-compact-authorities',
      link: 'Compact authorities',
    },
    {
      label: 'The new streets',
      tag: 'New subdivision',
      pin: [1225, 146],
      tagAt: [1230, 72],
      marks: ['M1203 710L1120 590L1066 508L1047 454L1055 415L1099 383L1159 361L1230 333L1273 301L1263 268L1203 246L1120 232L1122 222L1215 232L1285 248L1326 282L1328 312L1285 344L1213 372L1153 394L1121 421L1115 454L1148 508L1230 596L1312 710Z', 'M1228 182L1238 244'],
      title: 'Maybe a special district.',
      text: 'In a newer Colorado subdivision, a metropolitan district may be the one to ask. Check your property tax bill.',
      href: '#special-and-metropolitan-districts',
      link: 'Special districts',
    },
  ],
}

export interface ExceptionCase {
  /** The button's words. */
  label: string
  title: string
  /** ISO 3166-2 codes of the places highlighted on the map. */
  regions: string[]
  /** The same places in words. */
  where: string
  /** What changes for a request. */
  ask: string
}

export const exceptions: ExceptionCase[] = [
  { label: 'Merged city-county', title: 'A consolidated government', regions: ['US-FL', 'US-IN'], where: 'Jacksonville, Florida, and Indianapolis, Indiana', ask: 'Check whether your address is in the consolidated city or a town that stayed out.' },
  { label: 'Independent city', title: 'A city in no county', regions: ['US-VA', 'US-MD', 'US-MO', 'US-NV'], where: 'Virginia (38 cities), plus Baltimore (Maryland), St. Louis (Missouri) and Carson City (Nevada)', ask: 'In a Virginia city, go to city hall. In most Virginia counties, a neighborhood road goes to the state DOT.' },
  { label: 'Dillon\u2019s Rule', title: 'Limited local power', regions: ['US-VA'], where: 'Virginia. About half the states follow the rule; this page names Virginia.', ask: '\u201CWe don\u2019t have the authority\u201D may be accurate. If it is, the next step is the legislature.' },
  { label: 'Tribal land', title: 'Tribes are governments too', regions: ['US-WA'], where: 'Washington is the example here: its speed limit rule for state highways on reservations.', ask: 'Find out whose system the road is in: BIA, tribal, or state and local.' },
  { label: 'Metro district', title: 'A metropolitan district', regions: ['US-CO'], where: 'Colorado', ask: 'Check your property tax bill for a district. If one is there, its board may be the one to ask.' },
  { label: 'Bridge compact', title: 'An interstate compact authority', regions: ['US-NY', 'US-NJ'], where: 'New York and New Jersey: the Port Authority', ask: 'At a compact facility, the authority is in charge. Neither state\u2019s DOT nor any city decides alone.' },
  { label: 'No counties', title: 'Towns and the state', regions: ['US-CT'], where: 'Connecticut', ask: 'On a town road, start with the town\u2019s traffic authority. On a state route, the state decides.' },
  { label: 'Road commission', title: 'A county road commission', regions: ['US-MI'], where: 'Michigan', ask: 'Outside cities and villages, call the county road commission, not the township. In Wayne and Macomb counties, a county department does this job.' },
  { label: 'Federal parkland', title: 'A federal land agency', regions: ['US-DC'], where: 'Washington, D.C.: Beach Drive and the Rock Creek and Potomac Parkway', ask: 'On park roads, the agency that manages the park decides.' },
  { label: 'Territory', title: 'A territorial government', regions: ['US-PR', 'US-GU', 'US-VI', 'US-AS', 'US-MP'], where: 'Puerto Rico, Guam, the U.S. Virgin Islands, American Samoa and the Northern Mariana Islands', ask: 'Ask whether the road is in the federal-aid system. Funding rules differ, and Puerto Rico\u2019s differ from the other territories\u2019.' },
]

export const localPower: DiagramData = {
  kind: 'grid',
  wide: true,
  title: 'Two starting points for local power',
  items: [
    { title: 'Dillon\u2019s Rule', text: 'A local government has only the powers the state grants, those fairly implied, and those essential to its purpose.', points: ['About half the states follow it, Virginia among them.'] },
    { title: 'Home rule', text: 'A local government can act unless state law forbids it.', points: ['Some states tie it to size.', 'Washington: only cities over 10,000 people.', 'Texas: cities over 5,000 can vote to adopt it.'] },
  ],
}

export const michiganMiles: DiagramData = {
  kind: 'bars',
  title: 'Who holds Michigan\u2019s road miles',
  max: 100,
  bars: [
    { label: 'County road commissions', value: 75, display: 'about 75%', strong: true },
    { label: 'Cities and villages', value: 17, display: '17%' },
    { label: 'State', value: 8, display: '8%' },
  ],
  caption: 'Figures: see references 25 and 26 below.',
}
