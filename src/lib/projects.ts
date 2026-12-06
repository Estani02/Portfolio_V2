/* eslint-disable no-console */
import type { StaticImageData } from 'next/image'
import type { Locale } from '@/i18n/routing'

import portfolioV1 from '@/assets/images/projects/portfoliov1.jpg'
import food from '@/assets/images/projects/food.jpg'
import solaz from '@/assets/images/projects/solaz.jpg'
import refugio from '@/assets/images/projects/refugio.jpg'

export interface Project {
  id: string
  name: string
  description: Record<Locale, string>
  img: StaticImageData | string
  url: string
  github: string
  technologies: string[]
}

// Los proyectos viven en la colección "projects" de Firestore.
// Se leen con la API REST pública (las reglas permiten lectura), sin el SDK de Firebase.
const PROJECT_ID = process.env.PROJECT_ID ?? 'portfolio-7aed7'

type FirestoreValue =
  { stringValue: string } | { arrayValue: { values?: FirestoreValue[] } } | Record<string, unknown>

interface FirestoreDocument {
  name: string
  fields: Record<string, FirestoreValue | undefined>
}

// Firebase Storage dejó de servir archivos en el plan gratuito (responde 402),
// así que las capturas de los proyectos conocidos se guardan en el repo (id del documento → imagen).
// Un proyecto nuevo usa la URL de "img" que tenga en Firestore.
const LOCAL_IMAGES: Record<string, StaticImageData> = {
  '3Tal18gkpTk4qoPD8tRD': portfolioV1,
  '7Clm9WZqKvjxFHKh3BbX': food,
  Ur7JEdevBkuaUw0KndaS: solaz,
  ykuo06JJpV0ycb8bBhV9: refugio,
}

const str = (value: FirestoreValue | undefined) =>
  value && 'stringValue' in value ? String(value.stringValue) : ''

const strArray = (value: FirestoreValue | undefined) =>
  value && 'arrayValue' in value
    ? ((value.arrayValue as { values?: FirestoreValue[] }).values ?? []).map(str).filter(Boolean)
    : []

export async function getProjects(): Promise<Project[] | null> {
  try {
    const res = await fetch(
      `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/projects?pageSize=100`,
      // Si se agrega un proyecto en Firestore aparece solo en menos de una hora, sin redeploy
      { next: { revalidate: 3600 } },
    )

    if (!res.ok) {
      console.error('Proyectos: error de Firestore', res.status)

      return null
    }

    const data = (await res.json()) as { documents?: FirestoreDocument[] }

    return (data.documents ?? []).map(({ name, fields }) => {
      const id = name.split('/').pop() ?? name

      return {
        id,
        name: str(fields.name),
        description: { es: str(fields.es), en: str(fields.en), pt: str(fields.pt) },
        img: LOCAL_IMAGES[id] ?? str(fields.img),
        url: str(fields.url),
        github: str(fields.github),
        technologies: strArray(fields.technologies),
      }
    })
  } catch (error) {
    console.error('Proyectos: error inesperado', error)

    return null
  }
}
