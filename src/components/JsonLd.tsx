import { EMAIL, GITHUB_URL, LINKEDIN_URL, OG_IMAGE, SITE_URL } from '@/lib/site'

/*
  Datos estructurados (schema.org) para Google y los buscadores con IA: quién soy y qué ofrezco.
  Cada entidad tiene un `@id` fijo para que las páginas se refieran a la misma persona.
*/

export const PERSON_ID = `${SITE_URL}/#person`

export const ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Córdoba',
  addressRegion: 'Córdoba',
  addressCountry: 'AR',
}

export const person = (jobTitle: string) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Estanislao Olmedo',
  url: SITE_URL,
  image: OG_IMAGE,
  email: `mailto:${EMAIL}`,
  jobTitle,
  address: ADDRESS,
  sameAs: [LINKEDIN_URL, GITHUB_URL],
})

/** Escapa `<` para que un texto no pueda cerrar el <script> (lo recomienda la guía de Next) */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(
          /</g,
          '\\u003c',
        ),
      }}
      type="application/ld+json"
    />
  )
}
