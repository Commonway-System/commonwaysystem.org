// "What changed" between two versions, whatever kind of drawing they are. The
// code that compares each kind comes in with the page's data (`differs`, added
// beside the renderers by viewerRenderers() in vite.config.ts), so a page with
// two street drawings doesn't download the network map or cutaway code.
// StreetBeforeAfter calls diffStreets directly and doesn't need this file.

import type { Change, ConfigEntry, Units, ViewerData } from './types'

/** Changes between two entries of the same kind, or none when their kinds differ. */
export function diffEntries(differs: ViewerData['differs'], current: ConfigEntry | undefined, previous: ConfigEntry | undefined, units: Units): Change[] {
  const a = current?.config
  const b = previous?.config
  if (!a || !b || a.kind !== b.kind)
    return []
  const diff = differs?.[a.kind]
  if (!diff) {
    // Without this, a missing one would only look like "nothing changed".
    if (import.meta.env.SSR)
      throw new Error(`PatternViewer: no "what changed" code for ${a.kind} drawings on this page. See viewerRenderers() in vite.config.ts.`)
    return []
  }
  return diff(a, b, units)
}
