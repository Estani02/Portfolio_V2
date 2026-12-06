import '@/assets/LiveIcon.css'

import type { Locale } from '@/i18n/routing'
import type { Match } from '@/lib/football'

import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { FaFutbol } from 'react-icons/fa6'

import players from '@/assets/images/Talleres-min.png'
import bg from '@/assets/images/bg_talleres.jpg'
import mario from '@/assets/images/mario.gif'
import { getMatches, isLive } from '@/lib/football'

import { Tile, TileLabel } from './Tile'

const DATE_LOCALE: Record<Locale, string> = { es: 'es-AR', en: 'en-US', pt: 'pt-BR' }

function formatMatchDate(date: string, locale: Locale) {
  const d = new Date(date)
  const options = { timeZone: 'America/Argentina/Cordoba' } as const

  return {
    time: d.toLocaleTimeString(DATE_LOCALE[locale], {
      ...options,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }),
    day: d
      .toLocaleDateString(DATE_LOCALE[locale], { ...options, day: 'numeric', month: 'short' })
      .replace('.', ''),
  }
}

function LiveBadge({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <div className="circle" />
      <p className="font-bold">{label}</p>
    </div>
  )
}

/** Resultado del partido anterior, en una línea */
function LastMatch({
  match,
  title,
  liveLabel,
}: {
  match: Match
  title: string
  liveLabel: string
}) {
  const hasPenalties = match.status === 'PEN' && match.penalty.home !== null

  return (
    <div className="flex items-center gap-2 text-xs text-white/70">
      <span>{title}:</span>
      <Image
        alt={match.home.name}
        className="size-5 object-contain"
        height={20}
        src={match.home.logo}
        width={20}
      />
      <span className="font-bold text-white">
        {match.goals.home ?? 0}-{match.goals.away ?? 0}
        {hasPenalties ? ` (${match.penalty.home}-${match.penalty.away})` : ''}
      </span>
      <Image
        alt={match.away.name}
        className="size-5 object-contain"
        height={20}
        src={match.away.logo}
        width={20}
      />
      {isLive(match) ? <span className="font-bold text-emerald-300">{liveLabel}</span> : null}
    </div>
  )
}

/**
 * Próximo partido de Talleres; sin datos de la API muestra el modo "en producción".
 * Desde lg ocupa una sola celda: se esconde la foto de los jugadores y se achican los escudos.
 */
export default async function FootballTile({
  locale,
  className = '',
  delay = 0,
}: {
  locale: Locale
  className?: string
  delay?: number
}) {
  const [{ last, next }, t] = await Promise.all([getMatches(), getTranslations('football')])

  if (!next) {
    return (
      <Tile className={`p-4 sm:p-5 ${className}`} delay={delay}>
        <Image
          fill
          unoptimized
          alt=""
          className="-z-10 object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
          src={mario}
        />
        <div className="flex h-full flex-col justify-between">
          <span className="w-fit rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-sm">
            <TileLabel icon={FaFutbol}>Talleres</TileLabel>
          </span>
          <p className="w-fit rounded-full bg-black/60 px-3 py-1 text-xs font-bold backdrop-blur-sm md:text-sm">
            {t('in_production')}
          </p>
        </div>
      </Tile>
    )
  }

  const date = formatMatchDate(next.date, locale)

  return (
    <Tile interactive className={`group flex flex-col gap-3 p-4 sm:p-5 ${className}`} delay={delay}>
      <Image
        fill
        alt={t('bg_alt')}
        className="-z-20 object-cover brightness-[.25]"
        sizes="(min-width: 1024px) 50vw, 100vw"
        src={bg}
      />
      <Image
        alt={t('players_alt')}
        className="absolute -right-24 bottom-0 -z-10 hidden h-4/5 w-auto object-contain brightness-75 transition-transform duration-300 group-hover:scale-105 sm:block lg:hidden"
        sizes="30vw"
        src={players}
      />
      <TileLabel icon={FaFutbol}>{t('next_match')}</TileLabel>
      <div className="flex flex-1 flex-col justify-center gap-2 sm:max-w-[70%] lg:max-w-none">
        <div className="flex items-center justify-center gap-4 sm:gap-8 lg:gap-3 xl:gap-5">
          <Image
            alt={next.home.name}
            className="size-12 object-contain md:size-14 lg:size-12"
            height={80}
            src={next.home.logo}
            width={80}
          />
          {isLive(next) ? (
            <LiveBadge label={t('live')} />
          ) : (
            <div className="flex flex-col text-center font-bold">
              <p className="text-2xl leading-none">{date.time}</p>
              <p className="text-xs text-white/60">{date.day} · GMT-3</p>
            </div>
          )}
          <Image
            alt={next.away.name}
            className="size-12 object-contain md:size-14 lg:size-12"
            height={80}
            src={next.away.logo}
            width={80}
          />
        </div>
        <div className="flex items-center justify-center gap-2 text-xs text-white/70">
          <Image
            alt=""
            className="size-4 object-contain"
            height={16}
            src={next.league.logo}
            width={16}
          />
          {next.league.name}
        </div>
      </div>
      {last ? (
        <div className="flex justify-center sm:max-w-[70%] lg:max-w-none">
          <LastMatch liveLabel={t('live')} match={last} title={t('last_match')} />
        </div>
      ) : null}
    </Tile>
  )
}
