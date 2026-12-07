// Datos del sitio que se usan en varias páginas: metadata, sitemap, datos estructurados y contacto

/** Dominio principal: el de Vercel redirige acá (ver next.config.ts) */
export const SITE_URL = 'https://estaniolmedo.com'

export const OG_IMAGE =
  'https://user-images.githubusercontent.com/74038190/212259468-9e0679b0-d909-41f0-9ed2-80ca3d51ce90.png'

export const EMAIL = 'estaniolmedo@gmail.com'

/** Videollamada de 45 minutos en Calendly */
export const MEETING_URL = 'https://calendly.com/estaniolmedo/45min'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/estanislao-olmedo-208510247/'

export const GITHUB_URL = 'https://github.com/Estani02'

/** Año en que empecé a trabajar como desarrollador: de acá salen los "años construyendo software" */
export const CAREER_START_YEAR = 2023

export const careerYears = () => Math.max(1, new Date().getFullYear() - CAREER_START_YEAR)
