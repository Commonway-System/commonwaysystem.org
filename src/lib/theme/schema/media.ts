import type { CollectionPage, WithContext } from 'schema-dts'
import type { MediaItem } from '$lib/data/media/types.js'

// The Media Gallery's JSON-LD, rendered by src/routes/media/+page.md, never by
// schema/page.ts (see the note there).
export function buildMediaGallerySchemas(fm: Record<string, any>, items: MediaItem[]): WithContext<CollectionPage>[] {
  return [{
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': fm.title,
    ...(fm.description ? { description: fm.description } : {}),
    'mainEntity': {
      '@type': 'ItemList',
      'itemListElement': items.map((item, i) => ({
        '@type': 'ListItem',
        'position': i + 1,
        'name': item.title,
        'url': item.url,
      })),
    },
  }]
}
