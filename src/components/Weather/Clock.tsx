'use client'

import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('es-AR', {
  timeZone: 'America/Argentina/Cordoba',
  hour12: false,
  hour: '2-digit',
  minute: '2-digit',
})

// Hora actual de Córdoba. Se calcula solo en el navegador (la página se cachea en el servidor)
function Clock({ className = 'text-xl font-semibold md:text-3xl' }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()))

    tick()
    const interval = setInterval(tick, 1000)

    return () => clearInterval(interval)
  }, [])

  return <p className={`min-h-[1.2em] tabular-nums ${className}`}>{time ?? '--:--'}</p>
}

export default Clock
