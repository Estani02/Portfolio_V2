// Spotify ya no devuelve `preview_url` para apps nuevas (desde fines de 2024). Deezer sí tiene los
// 30 segundos de casi todo su catálogo y se puede buscar el mismo tema por ISRC, sin clave.

/** Código internacional de la grabación: 2 letras de país, 3 del registrante, 7 dígitos */
export const ISRC_PATTERN = /^[A-Z]{2}[A-Z0-9]{3}\d{7}$/

/**
 * El link del MP3 de Deezer vence a los ~15 minutos, así que no se guarda en la página: se busca
 * en el momento con `/api/preview/<isrc>`.
 *
 * `revalidate` define cuánto se reusa la respuesta; `false` la pide siempre de nuevo. La caché de
 * Next entrega la copia vieja mientras actualiza la nueva por detrás, así que para el link que se
 * va a reproducir no sirve: después de un rato sin uso devolvería uno vencido.
 */
export async function getDeezerPreview(isrc: string, revalidate: number | false) {
  if (!ISRC_PATTERN.test(isrc)) return null

  try {
    const res = await fetch(
      `https://api.deezer.com/2.0/track/isrc:${isrc}`,
      revalidate === false ? { cache: 'no-store' } : { next: { revalidate } },
    )

    if (!res.ok) return null
    // Si no lo encuentra responde 200 con { error: ... }
    const data = (await res.json()) as { preview?: string }

    return data.preview || null
  } catch {
    return null
  }
}
