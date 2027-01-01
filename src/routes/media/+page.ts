import { getMediaItems } from '$lib/data/media/index.js'

// Every media item, for the gallery and its filters (read as
// page.data.mediaItems). A universal load, so the items ship once, as a script
// only this page loads. MediaFilters is mounted by GlobalLayout: if it imported
// the items itself, every page on the site would download all of them.
export function load({ data }) {
  return { ...data, mediaItems: getMediaItems() }
}
