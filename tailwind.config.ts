import type { Config } from 'tailwindcss'

import plugin from 'tailwindcss/plugin'

/**
 * El ticket de Bookflow crece hacia abajo desde la ranura, de corrido y frenando suave al final
 * (primero el encabezado, como se lee); queda colgando, se corta (cae un poco inclinado y se
 * desvanece) y la impresora queda vacía un momento. Los números son porcentajes de la animación:
 * cuándo termina de imprimir, cuándo se corta y cuándo ya no se ve.
 */
function printKeyframes(
  printed: number,
  cut: number,
  gone: number,
): Record<string, Record<string, string>> {
  return {
    '0%': {
      clipPath: 'inset(0 0 100% 0)',
      transform: 'translateY(-6px) rotate(0deg)',
      opacity: '1',
      animationTimingFunction: 'cubic-bezier(0.35, 0.1, 0.25, 1)',
    },
    [`${printed}%, ${cut}%`]: {
      clipPath: 'inset(0 0 0 0)',
      transform: 'translateY(0) rotate(0deg)',
      opacity: '1',
      animationTimingFunction: 'cubic-bezier(0.5, 0, 0.75, 0)',
    },
    [`${gone}%, 100%`]: {
      clipPath: 'inset(0 0 0 0)',
      transform: 'translateY(18px) rotate(4deg)',
      opacity: '0',
    },
  }
}

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(100px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        // Usa `translate` (y no `transform`) para no pisar el transform que maneja Motion en el hover
        rise: {
          from: { opacity: '0', translate: '0 24px' },
          to: { opacity: '1', translate: '0 0' },
        },
        // Cinta infinita: el contenido va duplicado, así que correrlo la mitad lo deja igual que al principio
        'marquee-x': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        // Pulso que recorre un tramo de la línea en el primer 20% del ciclo y después espera su turno
        signal: {
          '0%': { transform: 'translateY(-100%)' },
          '20%, 100%': { transform: 'translateY(100%)' },
        },
        // Un nodo se enciende cuando le llega el pulso y se apaga enseguida
        node: {
          '0%, 24%, 100%': { opacity: '0' },
          '4%, 12%': { opacity: '1' },
        },
        // Ticket de Bookflow (ver `printKeyframes`): uno automático y el que pide el visitante, que
        // imprime igual de rápido pero queda más tiempo colgando para que lo pueda leer
        print: printKeyframes(42, 80, 92),
        'print-yours': printKeyframes(28, 82, 90),
        // Se corta antes de tiempo: cuando el visitante empieza una compra o cobra
        tear: {
          from: { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          to: { transform: 'translateY(18px) rotate(4deg)', opacity: '0' },
        },
        // La cantidad de un producto aparece con un saltito
        pop: {
          '0%': { transform: 'scale(0.4)' },
          '60%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        // Ondas de la vista previa cuando el navegador no deja leer el audio real
        eq: {
          from: { transform: 'scaleY(0.2)' },
          to: { transform: 'scaleY(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 1s ease-out both',
        'fade-up': 'fade-up 0.5s ease-out both',
        rise: 'rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'marquee-x': 'marquee-x var(--marquee-duration, 40s) linear infinite',
        // Una vuelta por ticket: al terminar, el componente pasa al siguiente
        print: 'print 8s linear both',
        'print-yours': 'print-yours 12s linear both',
        tear: 'tear 0.6s cubic-bezier(0.5, 0, 0.75, 0) both',
        pop: 'pop 0.25s ease-out',
        // Los dos duran un ciclo completo; el retraso de cada nodo y tramo los encadena
        signal: 'signal 6s linear infinite backwards',
        node: 'node 6s ease-out infinite',
      },
    },
  },
  plugins: [
    // `can-hover:` aplica solo en dispositivos con mouse (no en celulares/tablets táctiles)
    plugin(({ addVariant }) => {
      addVariant('can-hover', '@media (hover: hover) and (pointer: fine)')
    }),
  ],
}

export default config
