'use client'

import type { PointerEvent, ReactNode } from 'react'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

/** Envuelve un botón para que se acerque un poco al cursor cuando el mouse pasa cerca */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 250, damping: 15, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 250, damping: 15, mass: 0.4 })

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()

    x.set((event.clientX - rect.left - rect.width / 2) * strength)
    y.set((event.clientY - rect.top - rect.height / 2) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      className="inline-flex"
      style={{ x: springX, y: springY }}
      onPointerLeave={reset}
      onPointerMove={onPointerMove}
    >
      {children}
    </motion.span>
  )
}
