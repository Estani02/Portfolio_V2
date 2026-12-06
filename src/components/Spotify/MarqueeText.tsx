'use client'

import { useEffect, useRef, useState } from 'react'

// Velocidad de lectura cómoda, en píxeles por segundo
const SPEED = 50
// Pausa en cada punta para poder leer el principio y el final
const HOLD_MS = 1500
// Para que un desborde chico no haga un movimiento brusco
const MIN_MOVE_MS = 1200

/**
 * Texto de una sola línea. Si no entra, va hasta el final y vuelve (como un rebote), con una pausa
 * en cada punta. Con el mouse encima se frena. Si entra, queda quieto como un texto común.
 *
 * Se anima con la Web Animations API y no con CSS porque así la pausa dura siempre lo mismo y la
 * velocidad no depende del largo del texto (con keyframes en porcentajes, las dos irían juntas).
 *
 * El `px-3` (compensado con `-mx-3`) deja lugar para el degradé de los bordes: en cada punta, la
 * primera y la última letra quedan fuera del degradé y se leen enteras.
 *
 * `textClassName` va en el texto (por ejemplo, el subrayado animado del título).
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
  const contentRef = useRef<HTMLSpanElement>(null)
  // Cuántos píxeles le sobran al texto (0 si entra)
  const [shift, setShift] = useState(0)

  useEffect(() => {
    const box = boxRef.current
    const content = contentRef.current

    if (!box || !content) return

    const measure = () => {
      const overflow = content.offsetWidth - box.clientWidth

      setShift(overflow > 1 ? Math.ceil(overflow) : 0)
    }

    measure()
    // La tarjeta cambia de ancho con la pantalla, y la fuente puede terminar de cargar después
    const observer = new ResizeObserver(measure)

    observer.observe(box)
    observer.observe(content)

    return () => observer.disconnect()
  }, [text])

  useEffect(() => {
    const box = boxRef.current
    const content = contentRef.current

    if (!box || !content || !shift) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const move = Math.max(MIN_MOVE_MS, (shift / SPEED) * 1000)
    const cycle = 2 * HOLD_MS + 2 * move
    const at = (ms: number) => ms / cycle
    const end = `translateX(-${shift}px)`
    // La `easing` de cada keyframe vale para el tramo que empieza ahí: suave al ir y al volver
    const animation = content.animate(
      [
        { transform: 'translateX(0)', offset: 0 },
        { transform: 'translateX(0)', offset: at(HOLD_MS), easing: 'ease-in-out' },
        { transform: end, offset: at(HOLD_MS + move) },
        { transform: end, offset: at(2 * HOLD_MS + move), easing: 'ease-in-out' },
        { transform: 'translateX(0)', offset: 1 },
      ],
      { duration: cycle, iterations: Infinity },
    )

    // Solo con mouse: en pantallas táctiles el "hover" queda pegado después de tocar
    const pause = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') animation.pause()
    }
    const resume = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') animation.play()
    }

    box.addEventListener('pointerenter', pause)
    box.addEventListener('pointerleave', resume)

    return () => {
      animation.cancel()
      box.removeEventListener('pointerenter', pause)
      box.removeEventListener('pointerleave', resume)
    }
  }, [shift])

  return (
    <span
      ref={boxRef}
      className={`-mx-3 block overflow-hidden whitespace-nowrap ${
        shift
          ? '[mask-image:linear-gradient(to_right,transparent,#000_12px,#000_calc(100%-12px),transparent)]'
          : ''
      } ${className}`}
    >
      <span ref={contentRef} className="inline-block px-3">
        <span className={textClassName}>{text}</span>
      </span>
    </span>
  )
}
