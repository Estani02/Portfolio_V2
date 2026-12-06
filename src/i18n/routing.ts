import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['es', 'en', 'pt'],
  defaultLocale: 'es',
  // Español sin prefijo (/ y /projects), el resto con prefijo (/en, /pt/projects).
  // Es el mismo comportamiento que tenía la versión anterior del sitio.
  localePrefix: 'as-needed',
})

export type Locale = (typeof routing.locales)[number]
