# Bienvenidos a Mi Mundo Creativo

¡Hola a todos! Me complace darles la bienvenida a mi portafolio personal, un lugar donde la creatividad se une con la tecnología. Aquí encontrarás una ventana a mi vida y a mis pasiones. Permíteme mostrarte lo que te espera:

## 🌎 Explora Mi Rincón Personal

- 📌 **Ubicación:** Aquí, podrás adentrarte en mi entorno, conocer detalles de mi hora local en tiempo real y obtener información sobre la temperatura actual.

- 🎶 **Música:** Descubre las canciones que me han inspirado recientemente en Spotify. La música es una parte fundamental de mi vida y espero que encuentres algo que te guste.

- 💼 **Proyectos:** Mi portafolio alberga una colección de proyectos emocionantes en los que he trabajado. Cada uno cuenta una historia única y demuestra mi pasión por la creatividad y la innovación.

- 🚀 **Próximos Pasos:** Estoy emocionado por lo que depara el futuro. Echa un vistazo a mis próximos proyectos y descubre hacia dónde me dirijo.

- 📚 **Experiencia y Educación:** Obtén información sobre mi experiencia en diferentes tecnologías y mi formación académica.

- 📱 **Responsive:** Mi portafolio está diseñado para ser completamente responsive, lo que significa que se adapta perfectamente a diferentes dispositivos y tamaños de pantalla.

## 🌙 Modo de Visualización

Puedes explorar mi portafolio en dos modos de visualización diferentes:

- 🌙 **Modo Nocturno:** Si prefieres un aspecto más oscuro y elegante, el modo nocturno está diseñado para ti.

- 🌞 **Modo Claro:** Para aquellos que disfrutan de un diseño más luminoso y fresco, el modo claro te ofrecerá una experiencia brillante.

## 🌐 Idiomas Disponibles

Mi portafolio está disponible en tres idiomas diferentes:

- 🇺🇸 **Inglés**
- 🇪🇸 **Español**
- 🇵🇹 **Portugués**

Gracias por visitar mi portafolio creativo. Espero que disfrutes de tu viaje a través de mi mundo. ¡Hablemos pronto! 😊

---

## 🕰️ Historia del repositorio: antes y después de la IA

Este portfolio lo escribí a mano en 2023, antes de usar herramientas de IA. Ese estado quedó guardado tal cual:

| Qué                            | Dónde                                                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Versión original, sin IA       | tag [`v1-pre-ia`](../../tree/v1-pre-ia) y rama [`legacy/pre-ia`](../../tree/legacy/pre-ia) (commit `a9fe9bf`) |
| Cambios hechos con ayuda de IA | rama `ia/mejoras`: cada commit lleva la línea `Co-Authored-By: Claude`                                        |

Para ver todo lo que cambió desde la versión original:

```bash
git diff v1-pre-ia..ia/mejoras --stat
```

## 🛠️ Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19 + TypeScript
- [next-intl 4](https://next-intl.dev) para los tres idiomas
- Tailwind CSS 3 + CSS Modules
- [Motion](https://motion.dev) para las animaciones (entradas al scrollear, resortes, parallax)
- [next-themes](https://github.com/pacocoursey/next-themes) para el modo claro/oscuro
- Datos: Spotify Web API y OpenWeather

## 🚀 Cómo correrlo

Requiere Node 20.9 o más nuevo y pnpm.

```bash
pnpm install
cp .env.example .env.local   # completar las claves que tengas
pnpm dev
```

| Script                      | Qué hace                                        |
| --------------------------- | ----------------------------------------------- |
| `pnpm dev`                  | Servidor de desarrollo en http://localhost:3000 |
| `pnpm build` / `pnpm start` | Build de producción y servidor                  |
| `pnpm lint`                 | ESLint                                          |
| `pnpm typecheck`            | Chequeo de tipos de TypeScript                  |
| `pnpm format`               | Formatea todo con Prettier                      |

## 🔑 Variables de entorno

Están todas en [`.env.example`](.env.example). Ninguna es obligatoria: si falta una, la tarjeta correspondiente muestra un estado alternativo en vez de romperse.

- **Spotify:** si la tarjeta dice "Sin señal de Spotify", el `SPOTIFY_REFRESH_TOKEN` probablemente expiró o fue revocado. Hay que generar uno nuevo con el flujo _Authorization Code_ de Spotify (scope `user-read-recently-played`) y actualizarlo en Vercel. La vista previa de 30 s sale de Deezer (Spotify ya no la da): `/api/preview/<isrc>` busca el mismo tema por ISRC y redirige al audio.
- **Proyectos:** están en [`src/data/projects.ts`](src/data/projects.ts) (antes se leían de Firestore). Las capturas van en `src/assets/images/projects` y los textos de cada idioma en `messages/*.json`, dentro de `projects.items`.
- **Página de servicios:** [`/servicios`](src/app/%5Blocale%5D/servicios/page.tsx) ofrece desarrollo a medida; en el inicio la enlaza un link debajo de los botones de la presentación. Los textos están en `messages/*.json`, dentro de `services`. El mail, la agenda y el año desde el que se cuentan los años de experiencia están en [`src/lib/site.ts`](src/lib/site.ts).
- **Mapa de ViajáYa:** las calles son del centro de Córdoba y salen de OpenStreetMap (© OpenStreetMap contributors, licencia ODbL; la tarjeta muestra la atribución). Están en [`src/data/cordoba-map.json`](src/data/cordoba-map.json); para regenerarlo o cambiar la zona (`BBOX`) se corre `node scripts/build-cordoba-map.mjs`.

## 🔎 SEO

- El dominio es `estaniolmedo.com` (`SITE_URL` en [`src/lib/site.ts`](src/lib/site.ts)): de ahí salen el canonical, los hreflang, el sitemap y robots. `estaniolmedo.vercel.app` redirige al dominio con un 308 ([`next.config.ts`](next.config.ts)).
- Datos estructurados en [`src/components/JsonLd.tsx`](src/components/JsonLd.tsx): `Person` y `WebSite` en el inicio; `ProfessionalService` con los servicios y `FAQPage` en `/servicios`. Se validan con el [Rich Results Test](https://search.google.com/test/rich-results).
- Después de un cambio de dominio o de una página nueva: enviar `https://estaniolmedo.com/sitemap.xml` en Google Search Console y pedir la indexación de `/servicios`.

## 📊 Google Analytics

GA4 se carga solo en producción (`VERCEL_ENV=production`, o `NODE_ENV=production` fuera de Vercel) y solo si está `NEXT_PUBLIC_GA_MEASUREMENT_ID`. En `next dev` y en los deploys de preview los eventos se muestran en la consola (`[analytics]`) en vez de mandarse.

Los eventos se declaran en el HTML con `data-track` y cada `data-track-*` pasa a ser un parámetro (`data-track-content-id` → `content_id`); un solo listener en [`src/components/Analytics.tsx`](src/components/Analytics.tsx) los manda. Todos llevan `page_locale`.

| Evento             | Cuándo                                  | Parámetros                                      |
| ------------------ | --------------------------------------- | ----------------------------------------------- |
| `contact_click`    | LinkedIn, GitHub, mail o agenda         | `method`, `location` (ver abajo)                |
| `cta_click`        | "Ver proyectos" o el link a servicios   | `target` (`projects` / `services`)              |
| `select_content`   | Tarjeta de ViajáYa o Wayla en el inicio | `content_type` (`project`), `content_id`        |
| `project_visit`    | Ir al sitio de un proyecto              | `project`, `location` (`screenshot` / `button`) |
| `change_language`  | ES / EN / PT                            | `language`                                      |
| `change_theme`     | Interruptor de tema                     | `theme` (el que se elige)                       |
| `spotify_open`     | Abrir la canción en Spotify             |                                                 |
| `spotify_preview`  | Play / pausa de la vista previa         | `action`                                        |
| `certificate_open` | Certificado de Henry                    |                                                 |
| `bookflow_charge`  | Cobrar en la caja de Bookflow           | `items` (cantidad de productos)                 |

`location` de `contact_click` dice desde dónde se escribió: `intro` y `contact_tile` en el inicio; `services_nav`, `services_hero` y `services_final` en `/servicios`.

Para medir conversiones, marcar `contact_click` (y si se quiere `project_visit`) como **evento clave** en GA (_Administrar → Eventos_). Para filtrar por `method`, `location` o `project` en los informes hay que crearlos como **dimensiones personalizadas** con alcance de evento.

## 📦 Cómo se cargan los datos

Las tarjetas de Spotify y clima se renderizan en el servidor y se cachean (ISR):

| Dato                       | Se actualiza cada |
| -------------------------- | ----------------- |
| Spotify (página de inicio) | 1 minuto          |
| Clima                      | 10 minutos        |
