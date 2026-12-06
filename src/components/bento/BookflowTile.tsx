import { getTranslations } from 'next-intl/server'
import { LuConstruction } from 'react-icons/lu'

import { BookflowRegister } from './BookflowRegister'
import { Tile, TileLabel } from './Tile'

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

      <TileLabel icon={LuConstruction} iconClassName="text-amber-300">
        {t('label')}
      </TileLabel>

      <BookflowRegister />

      <div>
        <h3 className="text-2xl font-bold leading-tight">Bookflow</h3>
        <p className="mt-1 text-sm text-white/60">{t('description')}</p>
      </div>
    </Tile>
  )
}
