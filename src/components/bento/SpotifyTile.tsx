import type { StaticImageData } from 'next/image'

import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { FaSpotify } from 'react-icons/fa6'

import noise from '@/assets/images/loading.gif'
import { PlayedAgo } from '@/components/Spotify/PlayedAgo'
import { PreviewSong } from '@/components/Spotify/PreviewSong'
import { getRecentTrack } from '@/lib/spotify'

import { Tile, TileLabel } from './Tile'

// Surcos del vinilo
const GROOVES = 'repeating-radial-gradient(circle, #111 0 1.5px, #1b1b1b 1.5px 3px)'

/**
 * El disco que asoma detrás de la portada: con el mouse encima, o mientras suena la vista previa
 * (`data-playing` del botón), sale un poco más y gira.
 */
function Vinyl({ cover, unoptimized }: { cover: string | StaticImageData; unoptimized: boolean }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-[5%] translate-x-[26%] transition-transform duration-700 ease-out group-has-[[data-playing=true]]:translate-x-[36%] can-hover:group-hover:translate-x-[36%]`}
    >
      <div
        className={`relative size-full rounded-full shadow-xl shadow-black/60 ring-1 ring-white/15 [animation-play-state:paused] group-has-[[data-playing=true]]:[animation-play-state:running] can-hover:group-hover:[animation-play-state:running] motion-safe:animate-[spin_4s_linear_infinite]`}
        style={{ background: GROOVES }}
      >
        <div className="absolute inset-[31%] overflow-hidden rounded-full ring-2 ring-black/70">
          <Image
            fill
            alt=""
            className="object-cover"
            draggable={false}
            sizes="64px"
            src={cover}
            unoptimized={unoptimized}
          />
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
  const cover = track?.cover ?? noise
  const unoptimized = !track?.cover

  return (
    <Tile className={`group flex items-center p-4 sm:p-5 ${className}`} delay={delay}>
      {/* La portada, desenfocada, tiñe el fondo de la tarjeta */}
      <Image
        fill
        alt=""
        className="-z-10 scale-125 object-cover opacity-30 blur-2xl"
        draggable={false}
        sizes="200px"
        src={cover}
        unoptimized={unoptimized}
      />

      {/* Portada con el disco detrás; el margen derecho deja lugar para lo que asoma el disco */}
      <div className="relative mr-9 aspect-square h-28 shrink-0 sm:mr-12 sm:h-36 lg:mr-11 lg:h-full xl:mr-16">
        <Vinyl cover={cover} unoptimized={unoptimized} />
        <Image
          fill
          alt={track ? t('cover_alt', { name: track.name }) : ''}
          className="z-10 rounded-xl object-cover shadow-2xl shadow-black/50"
          draggable={false}
          sizes="(min-width: 1280px) 184px, (min-width: 640px) 160px, 112px"
          src={cover}
          unoptimized={unoptimized}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 self-stretch">
        <TileLabel icon={FaSpotify} iconClassName="text-[#1ed760]">
          {t('recently')}
        </TileLabel>

        {track ? (
          <>
            <div className="min-w-0">
              <a
                className="line-clamp-2 text-lg font-bold leading-tight hover:underline sm:text-xl xl:text-2xl"
                data-track="spotify_open"
                href={track.url}
                rel="noopener noreferrer"
                target="_blank"
                title={track.name}
              >
                {track.name}
              </a>
              <p className="mt-1 truncate text-sm text-white/60">{track.artist}</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {track.previewUrl ? (
                <PreviewSong
                  labels={{ play: t('play'), pause: t('pause') }}
                  song={track.previewUrl}
                />
              ) : null}
              <a
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  track.previewUrl
                    ? 'border border-white/20 text-white hover:bg-white/10'
                    : 'bg-[#1ed760] text-black hover:brightness-110'
                }`}
                data-track="spotify_open"
                href={track.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <FaSpotify aria-hidden className="size-3.5" />
                {t('open')}
              </a>
              <PlayedAgo className="text-xs text-white/50" date={track.playedAt} />
            </div>
          </>
        ) : (
          <p className="text-sm text-white/60">{t('unavailable')}</p>
        )}
      </div>
    </Tile>
  )
}
