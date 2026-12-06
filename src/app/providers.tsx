'use client'

import { ThemeProvider } from 'next-themes'

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider disableTransitionOnChange attribute="class">
      {children}
    </ThemeProvider>
  )
}

export default Providers
