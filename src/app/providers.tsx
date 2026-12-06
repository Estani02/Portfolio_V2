'use client'

import { MotionConfig } from 'motion/react'
import { ThemeProvider } from 'next-themes'

function Providers({ children }: { children: React.ReactNode }) {
  // Sin `disableTransitionOnChange`: esa opción apaga todas las transiciones al cambiar el tema,
  // incluida la animación del interruptor de sol y luna
  return (
    <ThemeProvider attribute="class">
      {/* Si el sistema pide menos movimiento, Motion salta las animaciones de transform */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  )
}

export default Providers
