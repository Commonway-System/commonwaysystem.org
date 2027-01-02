import { getBlogPosts } from '$lib/server/blog.js'

// The list of posts, for the line map, the library and each post's own header
// and "Where to next". Built at prerender time.
export function load() {
  return { blogPosts: getBlogPosts() }
}
