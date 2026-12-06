/* eslint-disable no-console */
import type { Locale } from '@/i18n/routing'

export interface Weather {
  city: string
  country: string
  temp: number
  description: string
  icon: string
  isDaytime: boolean
}

interface OpenWeatherResponse {
  name: string
  weather: { description: string; icon: string }[]
  main: { temp: number }
  sys: { country: string; sunrise: number; sunset: number }
}

// OpenWeather usa "pt_br" para portugués de Brasil
const LANG: Record<Locale, string> = { es: 'es', en: 'en', pt: 'pt_br' }

export async function getWeather(locale: Locale): Promise<Weather | null> {
  const key = process.env.WEATHER_KEY

  if (!key) return null

  try {
    const url = new URL('https://api.openweathermap.org/data/2.5/weather')

    url.search = new URLSearchParams({
      q: 'cordoba,argentina',
      appid: key,
      units: 'metric',
      lang: LANG[locale],
    }).toString()

    // El clima no cambia tan rápido: se pide como mucho cada 10 minutos
    const res = await fetch(url, { next: { revalidate: 600 } })

    if (!res.ok) {
      console.error('Clima: error de OpenWeather', res.status)

      return null
    }

    const data = (await res.json()) as OpenWeatherResponse
    const now = Date.now()

    return {
      city: data.name,
      country: data.sys.country,
      temp: Math.round(data.main.temp),
      description: data.weather[0]?.description ?? '',
      icon: data.weather[0]?.icon ?? '01d',
      isDaytime: now >= data.sys.sunrise * 1000 && now < data.sys.sunset * 1000,
    }
  } catch (error) {
    console.error('Clima: error inesperado', error)

    return null
  }
}
