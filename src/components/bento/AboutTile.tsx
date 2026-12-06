import type { CSSProperties } from 'react'
import type { IconType } from 'react-icons'

import { useTranslations } from 'next-intl'
import { LuBoxes, LuRadioTower, LuSparkles, LuUser, LuUsers, LuWorkflow } from 'react-icons/lu'

import { Tile, TileLabel } from './Tile'

const NODES = [
  { id: 'products', Icon: LuBoxes, color: '#a78bfa' },
  { id: 'realtime', Icon: LuRadioTower, color: '#34d399' },
  { id: 'architecture', Icon: LuWorkflow, color: '#22d3ee' },
  { id: 'leadership', Icon: LuUsers, color: '#fbbf24' },
  { id: 'ai', Icon: LuSparkles, color: '#f472b6' },
] as const satisfies readonly { id: string; Icon: IconType; color: string }[]

// Lo que tarda el pulso en pasar de un nodo al siguiente: el 20% del ciclo de 6s de `signal` y `node`
const STEP = 1.2
// El nodo se enciende un poco antes de que el pulso arranque el tramo y justo cuando llega al final del anterior
const NODE_LEAD = -0.5

/**
 * Cómo trabajo, dibujado como un flujo de eventos: cinco nodos unidos por una línea por la que
 * viaja un pulso que los va encendiendo de a uno. Con el mouse encima se enciende el nodo de esa fila.
 */
export default function AboutTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const t = useTranslations('about')
  const tb = useTranslations('bento')

  return (
    <Tile className={`flex flex-col gap-4 p-4 sm:p-5 ${className}`} delay={delay}>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-16 -z-10 size-64 rounded-full bg-[#7f00ff]/20 blur-3xl"
      />
      <TileLabel icon={LuUser}>{tb('about')}</TileLabel>

      {/* Filas de igual alto: así los nodos quedan parejos y la línea los une con tramos iguales */}
      <ol className="grid flex-1 grid-rows-5 gap-5 lg:gap-4">
        {NODES.map(({ id, Icon, color }, index) => (
          <li
            key={id}
            className="group relative flex items-center gap-3"
            style={{ '--accent': color } as CSSProperties}
          >
            {index < NODES.length - 1 ? (
              // Tramo hasta el nodo siguiente: arranca 2px debajo de este y termina 2px arriba del otro.
              // Mide el alto de la fila + el gap - 40px (nodo de 36px y 2px de aire de cada lado)
              <span
                aria-hidden
                className="absolute left-[17.5px] top-[calc(50%+20px)] h-[calc(100%-20px)] w-px overflow-hidden bg-white/10 lg:h-[calc(100%-24px)]"
              >
                <span
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-[color:var(--accent)] to-transparent opacity-0 motion-safe:animate-signal motion-safe:opacity-100"
                  style={{ animationDelay: `${index * STEP}s` }}
                />
              </span>
            ) : null}

            <span className="relative grid size-9 shrink-0 place-items-center rounded-xl bg-black/30 ring-1 ring-white/10 transition duration-300 can-hover:group-hover:shadow-[0_0_20px_-4px_var(--accent)] can-hover:group-hover:ring-[color:var(--accent)]">
              {/* Halo que se prende cuando le llega el pulso */}
              <span
                aria-hidden
                className="absolute inset-0 rounded-xl opacity-0 shadow-[0_0_0_1px_var(--accent),0_0_22px_-2px_var(--accent)] motion-safe:animate-node"
                style={{ animationDelay: `${index * STEP + NODE_LEAD}s` }}
              />
              <Icon aria-hidden className="size-[18px]" style={{ color }} />
            </span>

            <div className="min-w-0">
              <p className="text-[15px] font-bold leading-tight sm:text-base">{t(`${id}.title`)}</p>
              <p className="text-xs leading-snug text-white/70 sm:text-[13px] lg:text-xs xl:text-[13px]">
                {t(`${id}.detail`)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Tile>
  )
}
