import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/site'

const PAGES = [
  { es: '/', en: '/en', pt: '/pt' },
  { es: '/servicios', en: '/en/servicios', pt: '/pt/servicios' },
  { es: '/projects', en: '/en/projects', pt: '/pt/projects' },
]

// Una entrada por idioma, cada una con sus versiones en los otros (y la propia), como pide Google.
// Sin `lastModified`: poner la fecha del build le diría a Google que todo cambia en cada deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((paths) => {
    const languages = {
      es: `${SITE_URL}${paths.es}`,
      en: `${SITE_URL}${paths.en}`,
      pt: `${SITE_URL}${paths.pt}`,
      'x-default': `${SITE_URL}${paths.es}`,
    }

    return (['es', 'en', 'pt'] as const).map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }))
  })
}
