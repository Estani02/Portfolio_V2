import type { StaticImageData } from 'next/image'

import viajaya from '@/assets/images/projects/viajaya.jpg'
import wayla from '@/assets/images/projects/wayla.jpg'
import waylaMobile from '@/assets/images/projects/wayla-mobile.jpg'

/** Id del proyecto: también es la clave de sus textos en messages/*.json (projects.items.<id>) */
export type ProjectId = 'viajaya' | 'wayla' | 'magnetohr' | 'iquo' | 'aginpro'

export interface Project {
  id: ProjectId
  name: string
  /** Año de inicio y de fin; sin `to` es un proyecto en curso */
  period: { from: number; to?: number }
  stack: string[]
  /** Color de acento de la marca, para el brillo y los detalles de la tarjeta */
  accent: string
  url?: string
  image?: StaticImageData
  /** Captura de la versión mobile, para las tarjetas altas del bento */
  mobileImage?: StaticImageData
  featured?: boolean
}

// Los proyectos viven en el repo (antes estaban en Firestore): así se versionan junto al código
// y las capturas no dependen de Firebase Storage. Los textos traducidos están en messages/*.json.
export const PROJECTS: Project[] = [
  {
    id: 'viajaya',
    name: 'ViajáYa',
    period: { from: 2025 },
    // Ordenado por peso en el proyecto: ~25 microservicios NestJS que se hablan por Pub/Sub y guardan
    // en MongoDB, un servicio de Socket.io para el tiempo real, apps en React Native y deploy en
    // Cloud Run con Docker. OSRM es el servidor propio de ruteo.
    stack: [
      'NestJS',
      'Google Pub/Sub',
      'MongoDB',
      'Socket.io',
      'React Native',
      'Cloud Run',
      'Docker',
      'OSRM',
    ],
    accent: '#7c8bff',
    url: 'https://viajaya.app',
    image: viajaya,
    featured: true,
  },
  {
    id: 'wayla',
    name: 'Wayla',
    period: { from: 2025 },
    // Misma base que ViajáYa (microservicios NestJS + Pub/Sub + MongoDB + Socket.io), con apps en
    // Expo, servicios en Go y servidores MCP para el copiloto de IA.
    stack: [
      'NestJS',
      'Google Pub/Sub',
      'MongoDB',
      'Socket.io',
      'React Native',
      'Expo',
      'Go',
      'MCP',
    ],
    accent: '#ff5a1f',
    url: 'https://wayla.net',
    image: wayla,
    mobileImage: waylaMobile,
    featured: true,
  },
  {
    id: 'magnetohr',
    name: 'MagnetoHR',
    period: { from: 2024, to: 2025 },
    stack: ['React', 'Wagmi', 'Viem', 'NFTs'],
    accent: '#a855f7',
  },
  {
    id: 'iquo',
    name: 'Iquo',
    period: { from: 2024, to: 2025 },
    stack: ['NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'GraphQL', 'JWT'],
    accent: '#14b8a6',
  },
  {
    id: 'aginpro',
    name: 'Aginpro',
    period: { from: 2023, to: 2024 },
    stack: ['React', 'JavaScript', 'Redux', 'CSS3'],
    accent: '#f59e0b',
  },
]
