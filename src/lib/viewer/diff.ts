// "What changed" between two versions, whatever kind of drawing they are.
// Kept out of geometry.ts on purpose: the homepage loads geometry.ts, and the
// junction, side view and network map code would come with it.

import { diffCorridors } from './corridor/diff'
import { diffCutaways } from './cutaway/diff'
import { diffFaces } from './faces/diff'
import { diffStreets } from './geometry'
import { diffJunctions } from './junction/diff'
import { diffNetworks } from './network/diff'
import { diffProfiles } from './profile/diff'
import { diffSites } from './site/diff'
import type { Change, ConfigEntry, Units } from './types'

/** Changes between two entries of the same kind, or none when their kinds differ. */
export function diffEntries(current: ConfigEntry | undefined, previous: ConfigEntry | undefined, units: Units): Change[] {
  const a = current?.config
  const b = previous?.config
  if (a?.kind === 'street' && b?.kind === 'street')
    return diffStreets(a, b, units)
  if (a?.kind === 'intersection' && b?.kind === 'intersection')
    return diffJunctions(a, b, units)
  if (a?.kind === 'profile' && b?.kind === 'profile')
    return diffProfiles(a, b, units)
  if (a?.kind === 'network' && b?.kind === 'network')
    return diffNetworks(a, b, units)
  if (a?.kind === 'corridor' && b?.kind === 'corridor')
    return diffCorridors(a, b, units)
  if (a?.kind === 'site' && b?.kind === 'site')
    return diffSites(a, b, units)
  if (a?.kind === 'cutaway' && b?.kind === 'cutaway')
    return diffCutaways(a, b, units)
  if (a?.kind === 'faces' && b?.kind === 'faces')
    return diffFaces(a, b)
  return []
}
