// Props de Motion que comparten las tarjetas. Son objetos planos (sin funciones), así que también
// se pueden pasar desde componentes de servidor a los `motion.*` de 'motion/react-client'.

const snappy = { type: 'spring', stiffness: 320, damping: 22 } as const

/** Entrada al hacer scroll: sube y aparece una sola vez. `delay` escalona las tarjetas de una fila. */
export function enter(delay = 0) {
  return {
    initial: { opacity: 0, y: 40, scale: 0.96 },
    whileInView: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 90, damping: 18, mass: 0.9, delay },
    },
    viewport: { once: true, amount: 0.2 },
  } as const
}

/**
 * Elevación con resorte para las tarjetas que son links. `out: true` hace que al salir del hover
 * se use este mismo resorte, y no el de la entrada (que tiene delay).
 */
export const lift = {
  whileHover: { y: -6, scale: 1.02, transition: { ...snappy, out: true } },
  whileTap: { scale: 0.97, transition: { ...snappy, out: true } },
} as const
