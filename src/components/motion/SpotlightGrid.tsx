'use client'

import type { ComponentProps } from 'react'

import { useEffect, useRef } from 'react'

/**
 * Contenedor que hace que las tarjetas `.tile` se iluminen siguiendo al mouse.
 * Solo escribe dos variables CSS por tarjeta (--mx y --my); el brillo se dibuja en globals.css.
 * En pantallas táctiles no hace nada.
 */
export function SpotlightGrid({ className = '', ...props }: ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = ref.current

    if (!grid || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let frame = 0
    let x = 0
    let y = 0

    const update = () => {
      frame = 0
      for (const tile of grid.querySelectorAll<HTMLElement>('.tile')) {
        const rect = tile.getBoundingClientRect()

        tile.style.setProperty('--mx', `${x - rect.left}px`)
        tile.style.setProperty('--my', `${y - rect.top}px`)
      }
    }

    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      // Como mucho una actualización por cuadro
      if (!frame) frame = requestAnimationFrame(update)
    }

    grid.addEventListener('pointermove', onMove)

    return () => {
      grid.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} className={`spotlight ${className}`} {...props} />
}
