import type { routing } from '@/i18n/routing'
import type messages from '../messages/es.json'

// Tipado de idiomas y claves de traducción: si falta una clave, TypeScript avisa
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number]
    Messages: typeof messages
  }
}
