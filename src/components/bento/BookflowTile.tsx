import { getTranslations } from 'next-intl/server'
import { LuConstruction } from 'react-icons/lu'

import { Tile, TileLabel } from './Tile'

// Papel térmico y tinta de la impresora de tickets
const PAPER = '#f3efe4'

// Lo que "imprime" el ticket: el stack de Bookflow, como si fueran los ítems de una venta
const TICKET_ITEMS = ['Rust · Axum', 'Tauri · SolidJS', 'PostgreSQL']

// Fases de la v1: la planificación ya está; ahora va la base técnica
const PHASES = 6
const DONE = 1

/**
 * El ticket que cuelga de la impresora: las líneas aparecen de arriba hacia abajo, de a saltos
 * (como una térmica), queda un rato y se corta para imprimir otro. Ocupa solo la parte de arriba
 * de la tarjeta y se desvanece hacia abajo, así nunca tapa la barra de avance. Es decorativo: lo
 * importante está en el texto. Desde lg la tarjeta es una sola celda y no entra hasta xl.
 */
function Ticket({ status }: { status: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-4 top-0 h-[58%] w-32 sm:right-6 sm:w-36 lg:hidden xl:block"
    >
      {/* La ranura de la impresora */}
      <div className="relative z-10 h-2 rounded-b-md bg-black/70 shadow-md shadow-black/40" />
      <div className="-mt-1 h-full overflow-hidden px-1.5 [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
        <div className="motion-safe:animate-print">
          <div
            className="px-2.5 pb-2 pt-3 font-mono text-[8.5px] uppercase leading-[1.55] text-black/75 sm:text-[9px]"
            style={{ backgroundColor: PAPER }}
          >
            <p className="text-center font-bold tracking-widest text-black">Bookflow POS</p>
            <p className="my-1 overflow-hidden whitespace-nowrap text-black/40">
              ------------------------------
            </p>
            {TICKET_ITEMS.map((item) => (
              <p key={item} className="flex justify-between gap-2">
                <span className="truncate">{item}</span>
                <span>1</span>
              </p>
            ))}
            <p className="my-1 overflow-hidden whitespace-nowrap text-black/40">
              ------------------------------
            </p>
            <p className="flex justify-between gap-2 font-bold text-black">
              <span>v1</span>
              <span className="truncate">{status}</span>
            </p>
            {/* Código de barras */}
            <div className="mx-auto mt-2 h-5 w-4/5 bg-[repeating-linear-gradient(90deg,#000_0_1px,transparent_1px_3px,#000_3px_5px,transparent_5px_6px,#000_6px_7px,transparent_7px_9px)] opacity-70" />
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

/**
 * Bookflow, el proyecto que estoy armando ahora: un punto de venta para comercios argentinos.
 * Todavía está en planificación, así que la tarjeta lo muestra "en obra": el ticket que se
 * imprime con el stack y la barra de avance de la v1 con la fase actual en franjas de obra.
 */
export default async function BookflowTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const t = await getTranslations('bookflow')

  // Desde lg (una sola celda de 200px de alto) se achican un poco el relleno y los textos para que
  // entren los idiomas con la descripción más larga
  return (
    <Tile
      className={`flex flex-col justify-between gap-4 p-4 sm:p-5 lg:gap-2 lg:p-4 xl:gap-4 xl:p-5 ${className}`}
      delay={delay}
    >
      {/* Fondo de plano, con un brillo ámbar de obra */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(circle_at_80%_10%,#000,transparent_75%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_0%,rgba(251,191,36,0.16),transparent_55%)]" />

      <Ticket status={t('ticket_status')} />

      <TileLabel icon={LuConstruction} iconClassName="text-amber-300">
        {t('label')}
      </TileLabel>

      <div className="max-w-[55%] sm:max-w-[60%] lg:max-w-none xl:max-w-[56%]">
        <h3 className="text-2xl font-bold leading-tight lg:text-xl xl:text-2xl">Bookflow</h3>
        <p className="mt-1 text-sm leading-snug text-white/60 lg:text-[13px] xl:text-sm">
          {t('description')}
        </p>
      </div>

      <div>
        <div aria-label={t('progress')} className="flex gap-1" role="img">
          {Array.from({ length: PHASES }, (_, phase) => (
            <span
              key={phase}
              className={`h-1.5 flex-1 rounded-full ${
                phase < DONE
                  ? 'bg-amber-300'
                  : phase === DONE
                    ? // La fase en curso, con franjas de obra que avanzan
                      'bg-amber-300/30 bg-[repeating-linear-gradient(-45deg,#fcd34d_0_4px,transparent_4px_8px)] bg-[length:11.31px_11.31px] motion-safe:animate-stripes'
                    : 'bg-white/10'
              }`}
            />
          ))}
        </div>
        <p className="mt-2 flex items-center gap-2 text-xs text-white/60">
          {/* Punto que late: sigue en obra */}
          <span aria-hidden className="relative flex size-2 shrink-0">
            <span className="absolute inline-flex size-full rounded-full bg-amber-300 opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-amber-300" />
          </span>
          <span className="truncate">{t('status')}</span>
        </p>
      </div>
    </Tile>
  )
}
