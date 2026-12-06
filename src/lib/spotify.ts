/* eslint-disable no-console */
import { getDeezerPreview } from './deezer'

export interface RecentTrack {
  name: string
  artist: string
  url: string
  cover: string | null
  previewUrl: string | null
  /** Cuándo la escuché (ISO 8601) */
  playedAt: string
}

interface SpotifyTrack {
  id: string
  name: string
  preview_url: string | null
  external_ids?: { isrc?: string }
  external_urls: { spotify: string }
  artists: { name: string }[]
  album: { images: { url: string }[] }
}

// La portada y la canción se refrescan como mucho una vez por minuto
const REVALIDATE_SECONDS = 60

async function getAccessToken() {
  const clientId = process.env.SPOTIFY_CLIENT
  const clientSecret = process.env.SPOTIFY_SECRET
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN

  if (!clientId || !clientSecret || !refreshToken) return null

  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }),
    next: { revalidate: REVALIDATE_SECONDS },
  })

  if (!res.ok) {
    // Ej: "Refresh token revoked" → hay que generar un refresh token nuevo
    console.error('Spotify: no se pudo renovar el token', res.status, await res.text())

    return null
  }

  const data = (await res.json()) as { access_token: string }

  return data.access_token
}

/**
 * Ruta propia que lleva a los 30 segundos en Deezer. Se chequea acá que exista (cacheado un día)
 * para mostrar el botón de play solo cuando hay algo para escuchar.
 */
async function getPreviewPath(isrc?: string) {
  if (!isrc) return null
  const preview = await getDeezerPreview(isrc.toUpperCase(), 60 * 60 * 24)

  return preview ? `/api/preview/${isrc.toUpperCase()}` : null
}

export async function getRecentTrack(): Promise<RecentTrack | null> {
  try {
    const token = await getAccessToken()

    if (!token) return null

    const res = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=1', {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: REVALIDATE_SECONDS },
    })

    if (!res.ok) {
      console.error('Spotify: error al pedir la última canción', res.status)

      return null
    }

    const data = (await res.json()) as { items?: { track: SpotifyTrack; played_at: string }[] }
    const item = data.items?.[0]

    if (!item) return null
    const { track } = item

    return {
      name: track.name,
      artist: track.artists.map((a) => a.name).join(', '),
      url: track.external_urls.spotify,
      cover: track.album.images[0]?.url ?? null,
      previewUrl: track.preview_url ?? (await getPreviewPath(track.external_ids?.isrc)),
      playedAt: item.played_at,
    }
  } catch (error) {
    console.error('Spotify: error inesperado', error)

    return null
  }
}
