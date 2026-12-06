import '@/assets/LiveIcon.css'

import type { Locale } from '@/i18n/routing'
import type { Match } from '@/lib/football'

import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import * as motion from 'motion/react-client'

import players from '@/assets/images/Talleres-min.png'
import bg from '@/assets/images/bg_talleres.jpg'
import mario from '@/assets/images/mario.gif'
import { getMatches, isLive } from '@/lib/football'
import { enter, lift } from '@/components/motion/tile'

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
    <div className="absolute bottom-0 left-0 hidden flex-col items-center gap-2 p-5 xl:flex">
      <div className="flex flex-col items-center gap-1">
        <p className="text-sm font-semibold">{title}</p>
        <div className="flex items-center gap-1">
          <Image alt="" height={20} src={match.league.logo} width={20} />
          <p className="text-sm text-[#b0b0b0]">{match.league.name}</p>
        </div>
      </div>
      <div className="flex h-fit items-center gap-8">
        <Image
          alt={match.home.name}
          className="h-auto"
          height={30}
          src={match.home.logo}
          width={30}
        />
        <div className="flex flex-col items-center justify-center gap-1 text-center">
          <p className="text-lg">
            {match.goals.home ?? 0}-{match.goals.away ?? 0}
          </p>
          {isLive(match) ? <LiveBadge label={liveLabel} /> : null}
          {hasPenalties ? (
            <p className="text-[12px] text-[#b0b0b0]">
              ({match.penalty.home}-{match.penalty.away})
            </p>
          ) : null}
        </div>
        <Image
          alt={match.away.name}
          className="h-auto"
          height={30}
          src={match.away.logo}
          width={30}
        />
      </div>
    </div>
  )
}

async function FootballCard({ locale }: { locale: Locale }) {
  const [{ last, next }, t] = await Promise.all([getMatches(), getTranslations('football')])

  // Sin datos (sin claves o la API no devuelve partidos) se muestra el modo "en producción"
  if (!next) {
    return (
      <motion.div
        className="tile relative col-span-2 min-h-48 w-full overflow-hidden rounded-2xl text-white shadow-2xl shadow-[#040d2d]/30 xl:col-start-1 xl:row-start-5"
        {...enter(0)}
      >
        <Image
          fill
          unoptimized
          alt=""
          className="object-cover"
          sizes="(min-width: 1280px) 50vw, 100vw"
          src={mario}
        />
        <p className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold backdrop-blur-sm md:text-sm">
          {t('in_production')}
        </p>
      </motion.div>
    )
  }

  const date = formatMatchDate(next.date, locale)

  return (
    <motion.div
      className="tile group relative col-span-2 h-full min-h-56 w-full overflow-hidden rounded-2xl text-white shadow-2xl shadow-[#040d2d]/30 xl:col-start-1 xl:row-start-5"
      {...enter(0)}
      {...lift}
    >
      <Image
        fill
        alt={t('bg_alt')}
        className="-z-20 object-cover brightness-[.32]"
        sizes="(min-width: 1280px) 50vw, 100vw"
        src={bg}
      />
      <Image
        alt={t('players_alt')}
        className="absolute -right-28 bottom-0 -z-10 h-3/5 w-3/5 object-cover brightness-[.77] transition-transform duration-200 group-hover:z-50 group-hover:scale-110"
        sizes="30vw"
        src={players}
      />
      <div className="relative flex h-full flex-col items-center gap-4 p-5">
        <p className="text-center font-bold md:text-lg xl:text-3xl">{t('next_match')}</p>
        <div className="flex items-center gap-2 border-b border-[#b0b0b0] pb-1">
          <Image alt="" height={20} src={next.league.logo} width={20} />
          <p className="text-xs md:text-sm xl:text-base">{next.league.name}</p>
        </div>
        <div className="flex h-fit items-center gap-4 text-xs md:text-sm xl:gap-14 xl:text-base">
          <Image
            alt={next.home.name}
            className="h-auto w-full max-w-[48px] md:max-w-[80px]"
            height={80}
            src={next.home.logo}
            width={80}
          />
          {isLive(next) ? (
            <LiveBadge label={t('live')} />
          ) : (
            <div className="flex flex-col text-center font-bold">
              <p className="text-lg xl:text-3xl">{date.time}</p>
              <span className="text-[10px] text-[#b0b0b0]">(GMT-3)</span>
              <p className="text-[#b0b0b0] xl:text-lg">{date.day}</p>
            </div>
          )}
          <Image
            alt={next.away.name}
            className="h-auto w-full max-w-[48px] md:max-w-[80px]"
            height={80}
            src={next.away.logo}
            width={80}
          />
        </div>
        {last ? <LastMatch liveLabel={t('live')} match={last} title={t('last_match')} /> : null}
      </div>
    </motion.div>
  )
}

export default FootballCard
