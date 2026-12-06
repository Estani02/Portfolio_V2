'use client'

import type { CSSProperties } from 'react'

import { useEffect, useRef, useState } from 'react'

// Velocidad de lectura cómoda, en píxeles por segundo
const SPEED = 40
// Espacio entre el final del texto y la copia que entra detrás (pr-12)
const GAP = 48
// Parte del ciclo en la que el texto se queda quieto al principio (ver `marquee-hold`)
const HOLD = 0.15

/**
 * Texto de una sola línea. Si no entra, se desplaza en loop para mostrarlo entero: arranca quieto
 * un momento, avanza y vuelve a empezar sin salto (va duplicado). Con el mouse encima se frena.
 * Si entra, queda quieto como un texto común.
 *
 * `textClassName` va en cada copia del texto (por ejemplo, el subrayado animado del título).
 */
export function MarqueeText({
  text,
  className = '',
  textClassName = '',
}: {
  text: string
  className?: string
  textClassName?: string
}) {
  const boxRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const [width, setWidth] = useState(0)
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    const box = boxRef.current
    const content = textRef.current

    if (!box || !content) return

    const measure = () => {
      setWidth(content.offsetWidth)
      setOverflows(content.offsetWidth > box.clientWidth + 1)
    }

    measure()
    // La tarjeta cambia de ancho con la pantalla, y la fuente puede terminar de cargar después
    const observer = new ResizeObserver(measure)

    observer.observe(box)
    observer.observe(content)

    return () => observer.disconnect()
  }, [text])

  const duration = (width + GAP) / SPEED / (1 - HOLD)

  return (
    <span
      ref={boxRef}
      className={`group/marquee block overflow-hidden whitespace-nowrap ${
        overflows
          ? '[mask-image:linear-gradient(to_right,transparent,#000_3%,#000_88%,transparent)]'
          : ''
      } ${className}`}
    >
      <span
        className={`inline-flex ${
          overflows
            ? 'can-hover:group-hover/marquee:[animation-play-state:paused] motion-safe:animate-marquee-hold'
            : ''
        }`}
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      >
        <span className={overflows ? 'pr-12' : ''}>
          <span ref={textRef} className={textClassName}>
            {text}
          </span>
        </span>
        {/* La copia que entra detrás; los lectores de pantalla leen el texto una sola vez */}
        {overflows ? (
          <span aria-hidden className="pr-12 motion-reduce:hidden">
            <span className={textClassName}>{text}</span>
          </span>
        ) : null}
      </span>
    </span>
  )
}
