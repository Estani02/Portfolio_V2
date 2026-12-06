'use client'

import { MotionConfig } from 'motion/react'
import { ThemeProvider } from 'next-themes'

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider disableTransitionOnChange attribute="class">
      {/* Si el sistema pide menos movimiento, Motion salta las animaciones de transform */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  )
}

export default Providers
