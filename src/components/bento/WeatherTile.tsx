import type { Locale } from '@/i18n/routing'

import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { LuMapPin } from 'react-icons/lu'

import Moon from '@/assets/weatherMoon/Moon'
import Sun from '@/assets/weatherSun/Sun'
import Clock from '@/components/Weather/Clock'
import { getWeather } from '@/lib/weather'

import { Tile, TileLabel } from './Tile'

// Si la API del clima falla, se estima día/noche con la hora de Córdoba
function isDaytimeInCordoba() {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Argentina/Cordoba',
      hour: 'numeric',
      hourCycle: 'h23',
    }).format(new Date()),
  )

  return hour >= 7 && hour < 20
}

/** Dónde estoy: hora local de Córdoba y, si la API responde, la temperatura */
export default async function WeatherTile({
  locale,
  className = '',
  delay = 0,
}: {
  locale: Locale
  className?: string
  delay?: number
}) {
  const [weather, t] = await Promise.all([getWeather(locale), getTranslations('weather')])
  const isDaytime = weather?.isDaytime ?? isDaytimeInCordoba()

  return (
    <Tile className={`flex flex-col justify-between gap-2 p-4 sm:p-5 ${className}`} delay={delay}>
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-12 -top-12 -z-10 size-48 rounded-full blur-3xl ${
          isDaytime ? 'bg-sky-400/40' : 'bg-indigo-500/40'
        }`}
      />
      <TileLabel icon={LuMapPin}>
        {weather ? `${weather.city}, ${weather.country}` : 'Córdoba, AR'}
      </TileLabel>
      {/* El sol y la luna animados del portfolio original, achicados en la esquina */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-1 origin-top-right scale-[0.5] sm:scale-[0.6] lg:scale-[0.55] xl:scale-[0.65]"
      >
        {isDaytime ? <Sun /> : <Moon />}
      </div>
      {weather ? (
        <div>
          <div className="flex items-end gap-1">
            <p className="text-5xl font-bold leading-none xl:text-6xl">{weather.temp}°</p>
            <Image
              alt={t('icon_alt')}
              className="-mb-2 hidden size-12 xl:block"
              draggable={false}
              height={100}
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              width={100}
            />
          </div>
          <p className="mt-1 truncate text-xs capitalize text-white/70 sm:text-sm">
            {weather.description}
          </p>
          <Clock className="text-sm text-white/70" />
        </div>
      ) : (
        <Clock className="text-4xl font-bold sm:text-5xl" />
      )}
    </Tile>
  )
}
