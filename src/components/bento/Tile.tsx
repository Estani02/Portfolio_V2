import type { CSSProperties, ReactNode } from 'react'
import type { IconType } from 'react-icons'

import * as motion from 'motion/react-client'

import { enter, lift } from '@/components/motion/tile'

interface TileProps {
  children: ReactNode
  /** Tamaño y posición en la grilla (los define la página) más los estilos propios de la tarjeta */
  className?: string
  /** Segundos de espera antes de entrar, para escalonar las tarjetas de una misma fila */
  delay?: number
  /**
   * Para las tarjetas de la primera pantalla: entran con una animación CSS, que se ve desde el
   * HTML del servidor. Las demás entran con Motion al aparecer en pantalla.
   */
  eager?: boolean
  /** Se eleva con un resorte al pasar el mouse (para las tarjetas que son links) */
  interactive?: boolean
  style?: CSSProperties
  id?: string
  role?: string
  'aria-label'?: string
}

/** Tarjeta del bento: misma superficie, borde y radio para todas */
export function Tile({
  children,
  className = '',
  delay = 0,
  eager = false,
  interactive = false,
  style,
  ...attributes
}: TileProps) {
  return (
    <motion.div
      className={`tile card ${eager ? 'motion-safe:animate-rise' : ''} ${className}`}
      style={eager ? { ...style, animationDelay: `${delay}s` } : style}
      {...(eager ? {} : enter(delay))}
      {...(interactive ? lift : {})}
      {...attributes}
    >
      {children}
    </motion.div>
  )
}

/** Etiqueta chica arriba de cada tarjeta: ícono + texto en mayúsculas */
export function TileLabel({
  icon: Icon,
  children,
  iconClassName = '',
}: {
  icon: IconType
  children: ReactNode
  iconClassName?: string
}) {
  return (
    <p className="relative flex min-w-0 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/80 dark:text-white/60">
      <Icon aria-hidden className={`size-3.5 shrink-0 ${iconClassName}`} />
      <span className="truncate">{children}</span>
    </p>
  )
}
