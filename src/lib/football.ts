/* eslint-disable no-console */

export interface Team {
  name: string
  logo: string
}

export interface Match {
  date: string
  /** Código corto de estado de API-Football: NS, 1H, HT, 2H, FT, AET, PEN, etc. */
  status: string
  league: { name: string; logo: string }
  home: Team
  away: Team
  goals: { home: number | null; away: number | null }
  penalty: { home: number | null; away: number | null }
}

export interface Matches {
  last: Match | null
  next: Match | null
}

// Estados que indican que el partido se está jugando
const LIVE_STATUSES = new Set(['1H', 'HT', '2H', 'ET', 'BT', 'P', 'SUSP', 'INT', 'LIVE'])

export const isLive = (match: Match) => LIVE_STATUSES.has(match.status)

const TALLERES_ID = 456

interface FixtureResponse {
  errors: unknown[] | Record<string, string>
  response: {
    fixture: { date: string; status: { short: string } }
    league: { name: string; logo: string }
    teams: { home: Team; away: Team }
    goals: { home: number | null; away: number | null }
    score: { penalty: { home: number | null; away: number | null } }
  }[]
}

function getApiKeys() {
  // Acepta FOOTBALL_KEY_1, FOOTBALL_KEY_2, ... (las que estén definidas)
  return Object.entries(process.env)
    .filter(([name, value]) => /^FOOTBALL_KEY_\d+$/.test(name) && value)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, value]) => value!)
}

const hasErrors = (errors: FixtureResponse['errors']) =>
  Array.isArray(errors) ? errors.length > 0 : Object.keys(errors).length > 0

async function getFixture(query: 'last=1' | 'next=1'): Promise<Match | null> {
  const url = `https://v3.football.api-sports.io/fixtures?team=${TALLERES_ID}&${query}&timezone=America/Argentina/Cordoba`

  for (const apiKey of getApiKeys()) {
    try {
      // El plan gratuito permite 100 pedidos por día: se cachea 1 hora
      const res = await fetch(url, {
        headers: { 'x-rapidapi-host': 'v3.football.api-sports.io', 'x-rapidapi-key': apiKey },
        next: { revalidate: 3600 },
      })

      if (!res.ok) continue
      const data = (await res.json()) as FixtureResponse

      if (hasErrors(data.errors)) {
        console.error('Fútbol: la API devolvió un error', data.errors)
        continue
      }

      const item = data.response[0]

      // Respuesta válida pero sin partidos: no tiene sentido probar otra clave
      if (!item) return null

      return {
        date: item.fixture.date,
        status: item.fixture.status.short,
        league: { name: item.league.name, logo: item.league.logo },
        home: { name: item.teams.home.name, logo: item.teams.home.logo },
        away: { name: item.teams.away.name, logo: item.teams.away.logo },
        goals: item.goals,
        penalty: item.score.penalty,
      }
    } catch (error) {
      console.error('Fútbol: error inesperado', error)
    }
  }

  return null
}

export async function getMatches(): Promise<Matches> {
  const [last, next] = await Promise.all([getFixture('last=1'), getFixture('next=1')])

  return { last, next }
}
