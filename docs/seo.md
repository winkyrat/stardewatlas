# SEO: qué se hizo y qué falta

Aplicado con la skill [`AgriciDaniel/claude-seo`](https://github.com/AgriciDaniel/claude-seo) (MIT, 33k estrellas), instalada en `.agents/skills/`.

## Ya está en la página

- **Title y description orientados a búsqueda**, traducidos a los 5 idiomas:
  - ES: `Calculadora de cultivos Stardew Valley 1.6 | Oro y XP`
  - EN: `Stardew Valley 1.6 Crop Calculator | Gold & XP`
- **Canonical** de la landing a `https://winkyrat.github.io/stardewatlas/`; la calculadora de cultivos vive en `https://winkyrat.github.io/stardewatlas/crops/` con su propio canonical.
- **Open Graph y Twitter Card** con imagen 1200×630 (`assets/og.png`) para que el link se vea lindo en WhatsApp, Discord, X y Reddit.
- **Datos estructurados JSON-LD**: `WebApplication` + `WebSite`, con `inLanguage`, `featureList` y `isBasedOn`.
- **`robots.txt`** con el sitemap declarado.
- **`sitemap.xml`** con la landing, `/crops/`, `/fishing/`, `/animals/` y la página de privacidad.
- **`llms.txt`** para que los asistentes de IA (ChatGPT, Claude, Perplexity) entiendan y citen la página.
- **Navegación crawlable en el footer**: enlaces a las 7 secciones, a los 5 idiomas y a privacidad.
- **`privacidad.html`** con política de cookies/analítica y botón para revocar el consentimiento.
- **Metadatos sincronizados con el idioma**: `<html lang>`, `document.title`, description, `og:title` y `og:description` cambian al elegir idioma.
- **Performance**: sin frameworks, fuentes con `preconnect`, sprites locales, gráficos en SVG.

## Lo que tenés que hacer vos (necesita tu cuenta de Google)

### 1. Search Console

1. Entrá a <https://search.google.com/search-console>.
2. **Agregar propiedad → Prefijo de URL**: `https://winkyrat.github.io/stardewatlas/`.
3. Verificá con **etiqueta HTML**: te da un `<meta name="google-site-verification" content="...">`. Pegalo en el `<head>` de `index.html` y hacé push.
4. Volvé a Search Console y tocá **Verificar**.
5. En **Sitemaps**, enviá: `sitemap.xml`.
6. En **Inspección de URL**, pegá la landing y pedí **Solicitar indexación**. Repetí con `/crops/`, `/fishing/` y `/animals/`.

Sin este paso Google igual puede encontrar la página por enlaces, pero tarda semanas. Con Search Console tarda días.

### 2. Bing / Copilot

<https://www.bing.com/webmasters> permite importar la propiedad directamente desde Search Console. Sirve para que Copilot y Bing citen la página.

### 3. Consecuencia realista

Nadie posiciona primero por tener SEO técnico. La página compite contra calculadoras viejas y el wiki. Lo que mueve la aguja:

- **Enlaces reales**: postear la calculadora en r/StardewValley, r/StardewValleyExpanded, foros de Stardew en español, Discord de mods. Sin spam: aportar la respuesta y linkear.
- **Contenido que responde búsquedas**: la página ya tiene casos ("cuánto oro por día da el arándano", "XP de la fresa"). Un artículo corto por cultivo o por temporada, enlazado desde la app, multiplica las puertas de entrada.
- **Actualizar** cuando cambie el juego o la wiki; Google premia frescura.
- **Medir**: Search Console → Rendimiento (consultas, clics, posición media). Eso dice qué buscar.

## Palabras clave objetivo

| Idioma | Consultas |
|---|---|
| ES | calculadora cultivos stardew valley, qué plantar stardew, oro por día stardew, xp farming stardew, barril stardew precios |
| EN | stardew valley crop calculator, stardew gold per day, stardew xp farming, best crops stardew 1.6 |
| IT | calcolatore colture stardew valley, oro al giorno stardew |
| FR | calculateur cultures stardew valley, or par jour stardew |
| DE | stardew valley kultur rechner, gold pro tag stardew |

## Limitación conocida: idiomas

Los idiomas viven en `?lang=`, no en rutas propias (`/en/`, `/it/`). Google indexa la URL base y consolida las variantes. Para posicionar en inglés, italiano, francés y alemán por separado conviene, más adelante:

1. Generar `en/index.html`, `it/index.html`, etc. con el mismo shell.
2. Poner `canonical` propio en cada una y `hreflang` cruzado.
3. Sumar esas rutas al sitemap.

No se hizo ahora para no romper los enlaces compartidos ni el estado de la app.

## Cómo comprobar el SEO técnico

- Rich Results: <https://search.google.com/test/rich-results?url=https://winkyrat.github.io/stardewatlas/>
- Vista previa social: <https://www.opengraph.xyz/url/https%3A%2F%2Fwinkyrat.github.io%2Fstardewatlas%2F>
- PageSpeed: <https://pagespeed.web.dev/analysis?url=https://winkyrat.github.io/stardewatlas/>
- `robots.txt`: <https://winkyrat.github.io/stardewatlas/robots.txt>
- `sitemap.xml`: <https://winkyrat.github.io/stardewatlas/sitemap.xml>
- `llms.txt`: <https://winkyrat.github.io/stardewatlas/llms.txt>

## Actualización 2026-12-03

- **Títulos y descripciones con intención de búsqueda** en las tres herramientas y en los 5 idiomas:
  - Cultivos: «Calculadora de cultivos Stardew Valley 1.6 | Oro y XP».
  - Pesca: «Mapa de pesca Stardew Valley 1.6 | Mejor pez y oro».
  - Animales: «Calculadora de animales Stardew Valley 1.6 | Oro y payback».
- **Guías/FAQ visibles al pie** de cada herramienta (5-6 preguntas), traducidas a los 5 idiomas, con respuesta corta, cifras concretas y enlace interno a las otras herramientas. Añaden contenido textual indexable a páginas que antes eran casi solo interfaz.
- **JSON-LD** WebApplication + BreadcrumbList + WebPage en pesca y animales (la home ya tenía WebApplication + WebSite).
- **Open Graph y Twitter Card completos** en las tres páginas.
- **Sitemap** con las 5 URLs (landing, crops, fishing, animals, privacidad) y lastmod real (sin priority/changefreq, que Google ignora); **robots.txt** con .agents/, docs/ y tools/ fuera del rastreo.
- **IndexNow**: archivo de clave 8095a1d04124210b7d48be167d44c6b.txt en la raíz del proyecto.
- **Enlaces internos con anclas descriptivas** en los pies: calculadora de cultivos, mapa de pesca y calculadora de animales.

### Pendiente (requiere cuenta o decisión)

1. **Search Console**: enviar sitemap.xml y pedir indexación de `/crops/`, `/fishing/` y `/animals/` (la landing ya está indexada). Bing Webmaster: importar desde Search Console.
2. **Idiomas**: los idiomas siguen en ?lang=, no en rutas propias. Para competir por separado en inglés, italiano, francés y alemán conviene generar /en/, /it/, /fr/, /de/ con canonical y hreflang propios. No se hizo para no romper enlaces ni el estado de la app.
3. **Enlaces reales**: publicar la calculadora en r/StardewValley, r/StardewValleyExpanded, Discord de mods y foros en español, aportando la respuesta y no solo el enlace. Es lo que más mueve la aguja a corto plazo.
4. **Medición**: GA4 (G-FBY9Z80VX9) para visitas; Search Console para consultas, clics y posición media. Objetivo: 100 visitas/mes.

### Cómo comprobar

- Rich Results: <https://search.google.com/test/rich-results?url=https://winkyrat.github.io/stardewatlas/animals/>
- PageSpeed: <https://pagespeed.web.dev/analysis?url=https://winkyrat.github.io/stardewatlas/animals/>
- Sitemap: <https://winkyrat.github.io/stardewatlas/sitemap.xml>
- Robots: <https://winkyrat.github.io/stardewatlas/robots.txt>
