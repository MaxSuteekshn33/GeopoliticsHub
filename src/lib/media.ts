/** Free, keyless image sources used for swipe-card covers across the site. */

/** Deterministic photographic cover, seeded so the same slug always gets the same image. */
export function coverImage(seed: string, size = 720): string {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${size}/${size}`;
}

/** Official flag art for a real country, by ISO 3166-1 alpha-2 code. */
export function flagImage(iso2: string): string {
  return `https://flagcdn.com/w640/${iso2.toLowerCase()}.png`;
}
