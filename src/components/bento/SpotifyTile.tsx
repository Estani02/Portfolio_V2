import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { FaSpotify } from 'react-icons/fa6'
import { LuRadioTower } from 'react-icons/lu'

import { MarqueeText } from '@/components/Spotify/MarqueeText'
import { PlayedAgo } from '@/components/Spotify/PlayedAgo'
import { PreviewSong } from '@/components/Spotify/PreviewSong'
import { getRecentTrack } from '@/lib/spotify'

import { Tile, TileLabel } from './Tile'

// Mi perfil, para cuando Spotify no responde y no hay canción para mostrar
const PROFILE_URL = 'https://open.spotify.com/user/21duv4u2k7w4y365deuoxjhmq'

const PRIMARY = 'bg-[#1ed760] text-black hover:brightness-110'
// El botón de play avisa con `data-status=error` cuando la vista previa no carga
const PRIMARY_ON_ERROR =
  'group-has-[[data-status=error]]:border-transparent group-has-[[data-status=error]]:bg-[#1ed760] group-has-[[data-status=error]]:text-black'

// Subrayado que se dibuja de izquierda a derecha al pasar el mouse por el título (o al enfocarlo)
const UNDERLINE =
  'inline-block bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-300 ease-out group-hover/title:bg-[length:100%_2px] group-focus-visible/title:bg-[length:100%_2px]'

// La hora se pliega (se desvanece y su lugar se cierra) mientras suenan las ondas o si la vista
// previa falla, y vuelve igual al pausar. El margen negativo se come el `gap` de la fila al cerrarse
const FOLDS_WHILE_PLAYING =
  'inline-block max-w-24 overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-500 ease-out motion-reduce:transition-none group-has-[[data-playing=true]]:-ml-3 group-has-[[data-playing=true]]:max-w-0 group-has-[[data-playing=true]]:opacity-0 group-has-[[data-status=error]]:-ml-3 group-has-[[data-status=error]]:max-w-0 group-has-[[data-status=error]]:opacity-0'

// Surcos del vinilo
const GROOVES = 'repeating-radial-gradient(circle, #111 0 1.5px, #1b1b1b 1.5px 3px)'

/**
 * El disco que asoma detrás de la portada: con el mouse encima, o mientras suena la vista previa
 * (`data-playing` del botón), sale un poco más y gira.
 */
function Vinyl({ cover }: { cover: string | null }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-[5%] translate-x-[26%] transition-transform duration-700 ease-out group-has-[[data-playing=true]]:translate-x-[36%] can-hover:group-hover:translate-x-[36%]`}
    >
      <div
        className={`relative size-full rounded-full shadow-xl shadow-black/60 ring-1 ring-white/15 [animation-play-state:paused] group-has-[[data-playing=true]]:[animation-play-state:running] can-hover:group-hover:[animation-play-state:running] motion-safe:animate-[spin_4s_linear_infinite]`}
        style={{ background: GROOVES }}
      >
        {/* Sin portada, la etiqueta es lisa y verde, como la de un disco sin imprimir */}
        <div className="absolute inset-[31%] overflow-hidden rounded-full bg-[#1ed760] ring-2 ring-black/70">
          {cover ? (
            <Image
              fill
              alt=""
              className="object-cover"
              draggable={false}
              sizes="64px"
              src={cover}
            />
          ) : null}
        </div>
        <div className="absolute inset-[47%] rounded-full bg-[#0a0a0a]" />
      </div>
      {/* El reflejo queda quieto mientras el disco gira, como la luz sobre un vinilo de verdad */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_210deg,transparent_0deg,rgba(255,255,255,0.12)_25deg,transparent_60deg,transparent_180deg,rgba(255,255,255,0.07)_205deg,transparent_240deg)]" />
    </div>
  )
}

/** Última canción que escuché en Spotify (se actualiza como mucho una vez por minuto) */
export default async function SpotifyTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const [track, t] = await Promise.all([getRecentTrack(), getTranslations('spotify')])
  const cover = track?.cover ?? null

  return (
    <Tile className={`group flex items-center p-4 sm:p-5 ${className}`} delay={delay}>
      {/* La portada, desenfocada, tiñe el fondo de la tarjeta; sin portada, un brillo verde */}
      {cover ? (
        <Image
          fill
          alt=""
          className="-z-10 scale-125 object-cover opacity-30 blur-2xl"
          draggable={false}
          sizes="200px"
          src={cover}
        />
      ) : (
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_50%,rgba(30,215,96,0.14),transparent_55%)]" />
      )}

      {/* Portada con el disco detrás; el margen derecho deja lugar para lo que asoma el disco */}
      <div className="relative mr-9 aspect-square h-28 shrink-0 sm:mr-12 sm:h-36 lg:mr-11 lg:h-full xl:mr-16">
        <Vinyl cover={cover} />
        {cover ? (
          <Image
            fill
            alt={track ? t('cover_alt', { name: track.name }) : ''}
            className="z-10 rounded-xl object-cover shadow-2xl shadow-black/50"
            draggable={false}
            sizes="(min-width: 1280px) 184px, (min-width: 640px) 160px, 112px"
            src={cover}
          />
        ) : (
          // Funda vacía: sin canción (o sin portada) no queda un hueco
          <div className="absolute inset-0 z-10 grid place-items-center rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 shadow-2xl shadow-black/50 ring-1 ring-inset ring-white/10">
            <LuRadioTower aria-hidden className="size-1/3 text-white/25" />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 self-stretch">
        <TileLabel icon={FaSpotify} iconClassName="text-[#1ed760]">
          {t('recently')}
        </TileLabel>

        {track ? (
          <>
            <div className="min-w-0">
              <a
                className="group/title block text-lg font-bold leading-tight sm:text-xl xl:text-2xl"
                data-track="spotify_open"
                href={track.url}
                rel="noopener noreferrer"
                target="_blank"
                title={track.name}
              >
                <MarqueeText text={track.name} textClassName={UNDERLINE} />
              </a>
              <MarqueeText className="mt-1 text-sm text-white/60" text={track.artist} />
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {track.previewUrl ? (
                <PreviewSong
                  labels={{
                    play: t('play'),
                    pause: t('pause'),
                    loading: t('loading'),
                    error: t('no_preview'),
                  }}
                  song={track.previewUrl}
                />
              ) : null}
              {/* Sin vista previa (o si falla al darle play) este link pasa a ser la acción principal.
                  En mobile va abajo: así la hora y las ondas comparten la línea del play y la
                  tarjeta no cambia de alto al darle play */}
              <a
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition max-sm:order-last ${
                  track.previewUrl
                    ? `border border-white/20 text-white hover:bg-white/10 ${PRIMARY_ON_ERROR}`
                    : PRIMARY
                }`}
                data-track="spotify_open"
                href={track.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <FaSpotify aria-hidden className="size-3.5" />
                {track.previewUrl ? t('open') : t('listen')}
              </a>
              {/* Mientras suena (o si la vista previa falla) se pliega: al lado del play van las ondas */}
              <PlayedAgo
                className={`text-xs text-white/50 ${FOLDS_WHILE_PLAYING}`}
                date={track.playedAt}
              />
            </div>
          </>
        ) : (
          <>
            <div className="min-w-0">
              <p className="text-lg font-bold leading-tight sm:text-xl xl:text-2xl">
                {t('offline_title')}
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-white/60">{t('offline_detail')}</p>
            </div>
            <div>
              <a
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${PRIMARY}`}
                data-track="spotify_open"
                data-track-content="profile"
                href={PROFILE_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                <FaSpotify aria-hidden className="size-3.5" />
                {t('profile')}
              </a>
            </div>
          </>
        )}
      </div>
    </Tile>
  )
}
