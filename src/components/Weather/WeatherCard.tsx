import type { Locale } from '@/i18n/routing'

import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import * as motion from 'motion/react-client'

import Clock from '@/components/Weather/Clock'
import Sun from '@/assets/weatherSun/Sun'
import Moon from '@/assets/weatherMoon/Moon'
import { getWeather } from '@/lib/weather'
import { enter } from '@/components/motion/tile'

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

async function WeatherCard({ locale }: { locale: Locale }) {
  const [weather, t] = await Promise.all([getWeather(locale), getTranslations('weather')])
  const isDaytime = weather?.isDaytime ?? isDaytimeInCordoba()

  return (
    <motion.div
      className={`tile relative col-span-2 w-full rounded-2xl xl:col-start-3 xl:row-start-4 ${
        isDaytime
          ? 'bg-gradient-to-tr from-[#66aee2] to-[#039be5]/40 shadow-2xl shadow-[#66aee2]'
          : 'bg-gradient-to-tr from-[#374387] to-[#040f2d] shadow-2xl shadow-[#374387]'
      }`}
      {...enter(0.12)}
    >
      <div className="flex h-full w-full flex-row-reverse items-center justify-between gap-2 overflow-hidden rounded-2xl bg-clip-padding p-4 text-white backdrop-blur-sm sm:justify-around sm:p-6">
        <div className="shrink-0 scale-75 sm:scale-100">{isDaytime ? <Sun /> : <Moon />}</div>
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-col text-sm md:text-base">
            <p className="text-xl font-bold md:text-3xl">
              {weather ? `${weather.city}, ${weather.country}` : 'Córdoba, AR'}
            </p>
            <Clock />
          </div>
          {weather ? (
            <>
              <div className="flex items-center">
                <p className="text-[50px] font-semibold leading-tight md:text-[80px]">
                  {weather.temp}°
                </p>
                <Image
                  alt={t('icon_alt')}
                  className="hidden size-20 lg:block"
                  draggable={false}
                  height={100}
                  src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  width={100}
                />
              </div>
              <p className="text-sm capitalize md:text-base">{weather.description}</p>
            </>
          ) : null}
        </div>
      </div>
    </motion.div>
  )
}

export default WeatherCard
