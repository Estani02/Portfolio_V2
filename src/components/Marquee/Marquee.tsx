'use client'

import { useEffect, useRef, useState } from 'react'

import s from './Marquee.module.css'

/**
 * Muestra el texto en una línea. Si no entra, lo desplaza de ida y vuelta
 * exactamente lo que sobra (se recalcula si cambia el tamaño de la tarjeta).
 */
export function Marquee({ text, link }: { text: string; link: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLAnchorElement>(null)
  const [overflow, setOverflow] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    const content = textRef.current

    if (!container || !content) return

    const measure = () => setOverflow(Math.max(0, content.scrollWidth - container.clientWidth))
    const observer = new ResizeObserver(measure)

    observer.observe(container)
    measure()

    return () => observer.disconnect()
  }, [text])

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden py-2 md:py-3">
      <a
        ref={textRef}
        className={`link inline-block whitespace-nowrap text-sm font-bold text-white md:text-base ${
          overflow > 0 ? s.marquee : ''
        }`}
        href={link}
        rel="noopener noreferrer"
        style={
          {
            '--marquee-distance': `-${overflow}px`,
            '--marquee-duration': `${Math.max(6, overflow / 15)}s`,
          } as React.CSSProperties
        }
        target="_blank"
      >
        {text}
      </a>
    </div>
  )
}
