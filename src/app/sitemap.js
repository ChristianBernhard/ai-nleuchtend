import { SITE_URL } from '@/lib/seo'

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/imprint`,
      changeFrequency: 'yearly',
      priority: 0.1,
    },
    {
      url: `${SITE_URL}/dataprotection`,
      changeFrequency: 'yearly',
      priority: 0.1,
    },
  ]
}
