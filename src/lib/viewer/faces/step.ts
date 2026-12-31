// Which step each viewer is on, by its description's id. Kept outside the
// component so two drawings side by side move together, and full view (which
// draws the viewer again) opens on the same step. Written only in the browser.
import { writable } from 'svelte/store'

export const stepAt = writable<Record<string, number>>({})
