'use client'

import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'

// De la unidad más grande a la más chica, en segundos
const UNITS = [
  ['year', 31_536_000],
  ['month', 2_592_000],
  ['week', 604_800],
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60],
] as const

function format(date: string, locale: string) {
  const seconds = (Date.parse(date) - Date.now()) / 1000
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style: 'short' })

  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.trunc(seconds / size), unit)
  }

  // "ahora" / "now" / "agora" (con minutos diría "este minuto")
  return rtf.format(0, 'second')
}

/**
 * "Hace 5 min". Se calcula en el navegador (y se actualiza cada minuto) porque la página se
 * cachea: si se armara en el servidor podría mostrar una hora vieja.
 */
export function PlayedAgo({ date, className = '' }: { date: string; className?: string }) {
  const locale = useLocale()
  const [label, setLabel] = useState('')

  useEffect(() => {
    const update = () => setLabel(format(date, locale))

    update()
    const id = window.setInterval(update, 60_000)

    return () => window.clearInterval(id)
  }, [date, locale])

  return (
    <time className={className} dateTime={date}>
      {label}
    </time>
  )
}
