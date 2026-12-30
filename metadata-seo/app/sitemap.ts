import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://esempio.test/', lastModified: new Date('2026-12-01') },
    { url: 'https://esempio.test/about', lastModified: new Date('2026-12-01') },
  ]
}
