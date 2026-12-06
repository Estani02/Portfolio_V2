'use client'

import { useState } from 'react'

// Papel térmico de la impresora de tickets
const PAPER = '#f3efe4'

const DIVIDER = 'my-1.5 border-t border-dashed border-black/25'

// Lo que "imprime" cada ticket: compras cualquiera de un comercio argentino, en pesos. Los nombres
// son cortos porque el ticket es angosto (entran unos 15 caracteres por renglón)
const SALES: [name: string, price: number][][] = [
  [
    ['Yerba', 4500],
    ['Alfajor', 1200],
    ['Café', 2300],
  ],
  [
    ['Pan', 2100],
    ['Leche', 1500],
    ['Facturas', 3600],
  ],
  [
    ['Fernet', 12500],
    ['Gaseosa', 3800],
    ['Hielo', 1700],
  ],
  [
    ['Agua', 1300],
    ['Chicles', 900],
  ],
  [
    ['Mate', 9000],
    ['Bombilla', 4200],
    ['Yerba', 4500],
  ],
]

// Número del primer ticket; cada venta nueva suma uno
const FIRST_NUMBER = 42

// Separador de miles con punto, a mano: así el servidor y el navegador muestran lo mismo
const pesos = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

/**
 * Un ticket que se imprime de arriba hacia abajo; queda un rato, se corta y cae, y sale otro con
 * otra compra (cambia cada vez que la animación vuelve a empezar). Es solo decorativo. Entre lg y
 * xl la tarjeta es una celda angosta y el ticket se cruzaría con la etiqueta, así que ahí no va.
 */
export function BookflowTicket() {
  const [sale, setSale] = useState(0)
  const items = SALES[sale % SALES.length]
  const total = items.reduce((sum, [, price]) => sum + price, 0)

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-4 top-0 h-[60%] w-24 sm:right-5 lg:hidden xl:block"
    >
      {/* La ranura de la impresora */}
      <div className="relative z-10 h-2 rounded-b-md bg-black/70 shadow-md shadow-black/40" />
      <div className="-mt-1 h-full overflow-hidden px-1.5 [mask-image:linear-gradient(to_bottom,#000_78%,transparent)]">
        <div
          className="origin-top-right will-change-transform motion-safe:animate-print"
          // Al empezar cada vuelta el ticket anterior ya cayó y no se ve: ahí cambia la compra
          onAnimationIteration={() => setSale((current) => current + 1)}
        >
          <div
            className="px-2 pb-2.5 pt-3 font-mono text-[7px] font-medium uppercase leading-[10px] text-black/60"
            style={{ backgroundColor: PAPER }}
          >
            <p className="text-center text-[9px] font-bold leading-3 tracking-[0.2em] text-black/85">
              Bookflow
            </p>
            <p className="text-center text-black/40">
              Caja 1 · #{String(FIRST_NUMBER + sale).padStart(4, '0')}
            </p>
            <div className={DIVIDER} />
            {items.map(([name, price]) => (
              <p key={name} className="flex justify-between">
                <span>{name}</span>
                <span>{pesos(price)}</span>
              </p>
            ))}
            <div className={DIVIDER} />
            <p className="flex justify-between font-bold text-black/85">
              <span>Total</span>
              <span>${pesos(total)}</span>
            </p>
            {/* Código de barras */}
            <div className="mx-auto mt-2 h-4 w-4/5 bg-[repeating-linear-gradient(90deg,#000_0_1px,transparent_1px_3px,#000_3px_5px,transparent_5px_6px,#000_6px_7px,transparent_7px_9px)] opacity-60" />
          </div>
          {/* Borde cortado en zigzag */}
          <div
            className="h-1.5 bg-[length:8px_6px] bg-repeat-x"
            style={{
              backgroundImage: `linear-gradient(135deg, ${PAPER} 50%, transparent 50%), linear-gradient(225deg, ${PAPER} 50%, transparent 50%)`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
