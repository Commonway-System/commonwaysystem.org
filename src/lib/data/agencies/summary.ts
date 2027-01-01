import type { AgencyLevel, ContactType } from './types.js'

// What a state page's controls need to know about its list, and the marker
// that carries it. No agency data here: the browser loads this file.

/** Contact types worth filtering on, in the order the checkboxes appear. */
export const filterableContacts: ContactType[] = ['request', 'report', 'ownership-map', 'bike-ped', 'ada', 'safety-plan']

export interface AgencySummary {
  total: number
  /** Agencies at each level that has any, in display order. */
  levels: Partial<Record<AgencyLevel, number>>
  /** Agencies with each filterable contact, when any has it. */
  has: Partial<Record<ContactType, number>>
}

export interface AgencyListData {
  html: string
  summary: AgencySummary
}

/** The id of the element holding a state page's entries; its data-summary is the AgencySummary. */
export const LIST_ID = 'agency-list'
