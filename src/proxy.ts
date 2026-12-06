import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

// En Next 16 el antiguo "middleware" se llama "proxy"
export default createMiddleware(routing)

export const config = {
  // Ignora la API, los archivos internos de Next y cualquier ruta con extensión (favicon.ico, etc.)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
