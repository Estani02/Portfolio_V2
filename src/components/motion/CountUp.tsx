'use client'

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { useEffect, useRef } from 'react'

/**
 * Número que cuenta desde 0 cuando aparece en pantalla.
 * El servidor ya renderiza el valor final, así que sin JavaScript se ve igual.
 */
export function CountUp({ value, prefix = '' }: { value: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(value)
  const text = useTransform(count, (latest) => `${prefix}${Math.round(latest)}`)

  // Antes de que se vea (la tarjeta todavía está transparente) se pone en 0 para contar desde ahí
  useEffect(() => {
    if (!reduceMotion) count.set(0)
  }, [count, reduceMotion])

  useEffect(() => {
    if (!inView || reduceMotion) return

    const controls = animate(count, value, { duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 })

    return () => controls.stop()
  }, [count, inView, reduceMotion, value])

  return <motion.span ref={ref}>{text}</motion.span>
}
