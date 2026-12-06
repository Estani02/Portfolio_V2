import { getTranslations } from 'next-intl/server'
import { LuConstruction } from 'react-icons/lu'

import { Tile, TileLabel } from './Tile'

// Papel térmico de la impresora de tickets
const PAPER = '#f3efe4'

// Lo que "imprime" el ticket: una venta cualquiera de un comercio argentino, en pesos
const ITEMS = [
  ['Yerba', '4.500'],
  ['Alfajor', '1.200'],
  ['Café', '2.300'],
] as const
const TOTAL = '$8.000'

const DIVIDER = 'my-1.5 border-t border-dashed border-black/25'

/**
 * Un ticket que cuelga de la impresora y se imprime de arriba hacia abajo, a saltos (como una
 * térmica); queda un rato y se corta para imprimir otro. Es solo decorativo. Entre lg y xl la
 * tarjeta es una celda angosta y el ticket se cruzaría con la etiqueta, así que ahí no va.
 */
function Ticket() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-4 top-0 h-[60%] w-24 sm:right-5 lg:hidden xl:block"
    >
      {/* La ranura de la impresora */}
      <div className="relative z-10 h-2 rounded-b-md bg-black/70 shadow-md shadow-black/40" />
      <div className="-mt-1 h-full overflow-hidden px-1.5 [mask-image:linear-gradient(to_bottom,#000_78%,transparent)]">
        <div className="motion-safe:animate-print">
          <div
            className="px-2 pb-2.5 pt-3 font-mono text-[7px] font-medium uppercase leading-[10px] text-black/60"
            style={{ backgroundColor: PAPER }}
          >
            <p className="text-center text-[9px] font-bold leading-3 tracking-[0.2em] text-black/85">
              Bookflow
            </p>
            <p className="text-center text-black/40">Caja 1 · #0042</p>
            <div className={DIVIDER} />
            {ITEMS.map(([name, price]) => (
              <p key={name} className="flex justify-between">
                <span>{name}</span>
                <span>{price}</span>
              </p>
            ))}
            <div className={DIVIDER} />
            <p className="flex justify-between font-bold text-black/85">
              <span>Total</span>
              <span>{TOTAL}</span>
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

/** Bookflow, el proyecto que estoy armando ahora: un punto de venta para comercios */
export default async function BookflowTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const t = await getTranslations('bookflow')

  return (
    <Tile className={`flex flex-col justify-between p-4 sm:p-5 ${className}`} delay={delay}>
      {/* Fondo de plano, con un brillo ámbar de obra */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(circle_at_80%_10%,#000,transparent_75%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_0%,rgba(251,191,36,0.16),transparent_55%)]" />

      <Ticket />

      <TileLabel icon={LuConstruction} iconClassName="text-amber-300">
        {t('label')}
      </TileLabel>

      <div>
        <h3 className="text-2xl font-bold leading-tight">Bookflow</h3>
        <p className="mt-1 text-sm text-white/60">{t('description')}</p>
      </div>
    </Tile>
  )
}
