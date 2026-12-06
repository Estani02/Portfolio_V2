'use client'

import { motion, useScroll, useSpring } from 'motion/react'

/** Barra fina arriba de todo que muestra cuánto se scrolleó la página */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#7f00ff] via-[#ff00ff] to-[#00ffff]"
      style={{ scaleX }}
    />
  )
}
