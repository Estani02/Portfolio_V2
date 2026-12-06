import { getDeezerPreview } from '@/lib/deezer'

/**
 * Redirige a los 30 segundos del tema en Deezer. Se pide al darle play, así el link (que vence a los
 * ~15 minutos) siempre está fresco aunque la página se haya cargado hace rato.
 */
export async function GET(_request: Request, { params }: RouteContext<'/api/preview/[isrc]'>) {
  const { isrc } = await params
  // 5 minutos: bastante menos que lo que dura el link
  const preview = await getDeezerPreview(isrc.toUpperCase(), 300)

  if (!preview) return new Response('Preview not found', { status: 404 })

  return new Response(null, {
    status: 302,
    headers: { Location: preview, 'Cache-Control': 'public, max-age=300' },
  })
}
