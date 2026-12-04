# Plan de lanzamiento y enlaces (para llegar a 100 visitas/mes)

El SEO técnico ya está: títulos, descripciones, guías/FAQ, JSON-LD, sitemap, robots e IndexNow. Lo que mueve la aguja a corto plazo son **enlaces reales** y **comunidad**. Regla de oro: aportar primero, linkear después. Nada de spamear el mismo enlace en todos lados.

## 1. Search Console (10 minutos, una vez)

1. <https://search.google.com/search-console> → propiedad `https://winkyrat.github.io/stardewatlas/`.
2. **Sitemaps** → enviar `sitemap.xml`.
3. **Inspección de URL** → pegar y pedir indexación para:
   - `https://winkyrat.github.io/stardewatlas/`
   - `https://winkyrat.github.io/stardewatlas/crops/`
   - `https://winkyrat.github.io/stardewatlas/fishing/`
   - `https://winkyrat.github.io/stardewatlas/animals/`
4. En 3-7 días mirar **Páginas** (indexadas) y **Rendimiento** (consultas). Las consultas reales dicen qué contenido ampliar.

## 2. Bing / Copilot

1. <https://www.bing.com/webmasters> → importar desde Search Console.
2. Enviar el sitemap. IndexNow ya se envió (200 OK) para las 4 URLs.

## 3. Reddit (el que más tráfico puede dar)

Reglas: leer las normas del subreddit, participar antes, no publicar solo el enlace. Si el subreddit tiene hilo de herramientas o autopromoción, usarlo.

**r/StardewValley (inglés)** — post de texto:

> **I made Stardew Atlas, a free animal profit calculator for 1.6 (payback, raw vs processed, budget planner)**
>
> I kept doing the same math for “is a pig worth it if I only have 50k?” so I built a calculator. It shows net gold/day after hay, raw vs processed (cheese, mayo, cloth, truffle oil), animal and building payback, how many machines you need, and a budget mode that finds the best mix of animals + buildings for a given amount of gold. It also has a “my barn” mode for the animals you already own.
>
> Stardew Atlas also has crop and fishing calculators, in English/Spanish/Italian/French/German. No ads, no account.
>
> https://winkyrat.github.io/stardewatlas/animals/
>
> Happy to add anything that’s missing (e.g. cask aging or Coopmaster/Shepherd).

**Comentario (mejor que un post si las normas son estrictas):** cuando alguien pregunte “¿qué animal conviene?”, responder con el número concreto y, si suma, el enlace.

## 4. Comunidades en español

- Buscar “Stardew Valley español” en Reddit, Discord y grupos de Facebook; muchas permiten compartir herramientas en un canal de recursos.
- Post corto:

> **Stardew Atlas: calculadora de animales de Stardew 1.6 (gratis, sin ads)**
>
> Calcula oro neto/día después del heno, crudo vs procesado, payback del animal y del edificio, máquinas necesarias y la mejor combinación para un presupuesto. También tiene “mi granero” para lo que ya tenés, y calculadoras de cultivos y pesca.
>
> https://winkyrat.github.io/stardewatlas/animals/

## 5. Discord

- Servidores de Stardew y de mods: usar el canal `#tools`, `#recursos` o `#self-promo`. Presentar la herramienta en 2 líneas y el enlace. No repetir en varios servidores el mismo día.

## 6. X / Bluesky / Mastodon

Texto corto + captura (la OG image ya está):

> Pig math for Stardew 1.6: ~3,145g/day at 5 hearts (truffle oil, no profession), ~4,423g with Artisan. It stops in winter/rain. I built Stardew Atlas with payback, machines and a budget planner: https://winkyrat.github.io/stardewatlas/animals/

## 7. Foros y wikis

- Fandom / foros de Stardew en español: responder preguntas de rentabilidad y enlazar solo si aporta.
- No editar la wiki oficial para insertar el enlace (se considera spam).

## 8. Medición

- **GA4**: <https://analytics.google.com> → Informes → Tiempo real / Adquisición. ID `G-FBY9Z80VX9`.
- **Search Console** → Rendimiento: consultas, clics, CTR y posición media.
- **Objetivo**: 100 visitas/mes. Con 2-3 enlaces buenos (Reddit/Discord) y las páginas indexadas suele alcanzar; el SEO tarda 2-6 semanas en estabilizarse.

## 9. Siguientes mejoras (si hace falta más)

1. Rutas de idioma propias (`/en/`, `/es/`, …) con canonical y hreflang.
2. Artículos largos por intención: “pig profit per day”, “best animal for money 1.6”, “keg vs preserves jar”.
3. Video corto (TikTok/YouTube Shorts) mostrando el cálculo; los vídeos y menciones ayudan a la visibilidad en IA.
4. Dominio propio (opcional): github.io funciona, pero un dominio como `stardewcalc.com` da más autoridad y control.
