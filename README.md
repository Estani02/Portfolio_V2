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
- [next-themes](https://github.com/pacocoursey/next-themes) para el modo claro/oscuro
- Datos: Spotify Web API, OpenWeather, API-Football y Firestore (lectura por REST)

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

- **Spotify:** si la tarjeta dice "No disponible", el `SPOTIFY_REFRESH_TOKEN` probablemente expiró o fue revocado. Hay que generar uno nuevo con el flujo _Authorization Code_ de Spotify (scope `user-read-recently-played`) y actualizarlo en Vercel.
- **Fútbol:** el plan gratuito de API-Football puede no permitir los parámetros `last`/`next`; en ese caso la tarjeta muestra el modo "Proyecto en producción".
- **Proyectos:** se leen de la colección `projects` de Firestore. Firebase Storage ya no sirve archivos en el plan gratuito, así que las capturas de los proyectos actuales están en `src/assets/images/projects` (ver `src/lib/projects.ts`).

## 📦 Cómo se cargan los datos

Las tarjetas de Spotify, clima, fútbol y proyectos se renderizan en el servidor y se cachean (ISR):

| Dato                       | Se actualiza cada |
| -------------------------- | ----------------- |
| Spotify (página de inicio) | 1 minuto          |
| Clima                      | 10 minutos        |
| Partidos de Talleres       | 1 hora            |
| Proyectos                  | 1 hora            |
