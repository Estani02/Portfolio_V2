import type { MetadataRoute } from 'next'

const SITE_URL = 'https://estaniolmedo.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { es: '/', en: '/en', pt: '/pt' },
    { es: '/projects', en: '/en/projects', pt: '/pt/projects' },
  ]

  return pages.map((paths) => ({
    url: `${SITE_URL}${paths.es}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        es: `${SITE_URL}${paths.es}`,
        en: `${SITE_URL}${paths.en}`,
        pt: `${SITE_URL}${paths.pt}`,
      },
    },
  }))
}
