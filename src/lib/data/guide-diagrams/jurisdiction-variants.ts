import type { DiagramData } from './types'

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
