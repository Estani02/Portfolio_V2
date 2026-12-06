'use client'

import { useEffect } from 'react'
import { GoogleAnalytics, sendGAEvent } from '@next/third-parties/google'

// `data-track-content-id` → dataset.trackContentId → content_id
const toParam = (key: string) =>
  key
    .slice('track'.length)
    .replace(/^./, (c) => c.toLowerCase())
    .replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`)

function paramsFrom(element: HTMLElement) {
  const params: Record<string, string> = {}

  for (const [key, value] of Object.entries(element.dataset)) {
    if (key.startsWith('track') && key !== 'track' && value) params[toParam(key)] = value
  }

  return params
}

/**
 * Google Analytics 4 y los eventos de la página.
 *
 * Los eventos se declaran en el HTML, así las tarjetas pueden seguir siendo componentes de servidor:
 *   <a data-track="contact_click" data-track-method="linkedin" data-track-location="contact_tile">
 * Un solo listener escucha los clicks y manda `contact_click` con { method, location, page_locale }.
 *
 * `gaId` llega solo en producción; en desarrollo (o en los deploys de preview) los eventos se
 * muestran en la consola en lugar de mandarse, para no ensuciar las estadísticas.
 */
export function Analytics({ gaId }: { gaId?: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null
      const element = target?.closest<HTMLElement>('[data-track]')
      const name = element?.dataset.track

      if (!element || !name) return

      const params = { ...paramsFrom(element), page_locale: document.documentElement.lang }

      if (gaId) {
        sendGAEvent('event', name, params)
      } else {
        // eslint-disable-next-line no-console
        console.debug('[analytics]', name, params)
      }
    }

    // En la fase de captura: se registra aunque el link navegue o algún componente frene el evento
    document.addEventListener('click', onClick, { capture: true })

    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [gaId])

  return gaId ? <GoogleAnalytics gaId={gaId} /> : null
}
