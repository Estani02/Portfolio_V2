'use client'

import type { StaticImageData } from 'next/image'

import Image from 'next/image'
import { useState } from 'react'

/** Imagen del proyecto; si no carga (URL rota, 402, etc.) muestra el nombre sobre un degradado */
export function ProjectImage({
  src,
  alt,
  name,
  priority,
}: {
  src: StaticImageData | string
  alt: string
  name: string
  priority?: boolean
}) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tl from-[#cc2b5e]/60 to-[#753a88]/60 p-6 text-center text-3xl font-bold">
        {name}
      </div>
    )
  }

  return (
    <Image
      fill
      alt={alt}
      className="object-cover object-top"
      placeholder={typeof src === 'string' ? 'empty' : 'blur'}
      priority={priority}
      sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
      src={src}
      onError={() => setFailed(true)}
    />
  )
}
