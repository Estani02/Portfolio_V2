import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { FaSpotify } from 'react-icons/fa6'

import noise from '@/assets/images/loading.gif'
import { Marquee } from '@/components/Marquee/Marquee'
import { PreviewSong } from '@/components/Spotify/PreviewSong'
import { getRecentTrack } from '@/lib/spotify'

import { Tile, TileLabel } from './Tile'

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
  const alt = track ? t('cover_alt', { name: track.name }) : ''

  return (
    <Tile className={`flex flex-col gap-3 p-4 sm:p-5 ${className}`} delay={delay}>
      {/* La portada, desenfocada, tiñe el fondo de la tarjeta */}
      <Image
        fill
        alt=""
        className="-z-10 scale-125 object-cover opacity-25 blur-2xl"
        draggable={false}
        sizes="200px"
        src={cover}
        unoptimized={!track}
      />
      <TileLabel icon={FaSpotify} iconClassName="text-[#1ed760]">
        {t('recently')}
      </TileLabel>
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Image
          alt={alt}
          className="size-20 shrink-0 rounded-xl object-cover shadow-lg shadow-black/40 xl:size-24"
          draggable={false}
          height={96}
          src={cover}
          unoptimized={!track}
          width={96}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          {track ? (
            <>
              <Marquee link={track.url} text={track.name} />
              <p className="truncate text-xs text-white/60 sm:text-sm">{track.artist}</p>
              <PreviewSong
                labels={{ play: t('play'), pause: t('pause') }}
                song={track.previewUrl}
              />
            </>
          ) : (
            <p className="text-sm text-white/60">{t('unavailable')}</p>
          )}
        </div>
      </div>
    </Tile>
  )
}
