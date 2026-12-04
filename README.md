# Stardew Atlas — calculadoras de Stardew Valley 1.6

Una landing con tres calculadoras de Stardew Valley 1.6 con estética de cuaderno pastel: cultivos, pesca y animales.

- Landing en `/` con las tres herramientas y el fondo del mapa del juego.
- Oro y XP por parcela, por día y por temporada, con tablas, barras y dispersión.
- Programación lineal visible (oro y XP) con precios sombra y tabla simplex.
- Mi plantación: plantas, día de siembra, destino crudo / barril / encurtidora y calendario combinado.
- Calidad y fertilizantes (básico, calidad, delujo), nivel de Farming y XP hacia un nivel objetivo.
- Interfaz base en inglés, se adapta al idioma del navegador; también español, italiano, francés y alemán.
- Página de pesca con mapa real del juego, peces por estación, clima y hora, y la zona más rentable marcada en dorado.
- Página de animales: oro neto/día, crudo vs procesado, heno, máquinas, payback, “mi granero” y plan con presupuesto.

Datos contrastados con la wiki de Stardew Valley. Los verificadores de `tools/` comprueban oro/día, XP, procesado y calidad.

## Uso local

Abre `index.html` o sirve la carpeta con cualquier servidor estático:

```sh
npx serve .
```

## Analítica y SEO

- **Google Analytics 4**: activo con `G-FBY9Z80VX9` en `assets/analytics.js`. Solo carga después de aceptar el consentimiento. Guía completa en [`docs/analytics.md`](docs/analytics.md).
- **Ver tráfico**: GA4 → Tiempo real, o `https://github.com/winkyrat/stardewatlas/graphs/traffic` (14 días, sin configurar nada).
- **SEO**: title/description por idioma, canonical, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml`, `llms.txt` y navegación crawlable. Detalle y pasos pendientes en [`docs/seo.md`](docs/seo.md).
- **Skill de SEO**: instalada desde [`AgriciDaniel/claude-seo`](https://github.com/AgriciDaniel/claude-seo) con `npx skills add AgriciDaniel/claude-seo`; queda registrada en `skills-lock.json`.
- **Privacidad**: `privacidad.html`, con consentimiento previo y opción de revocarlo.

## Estructura

```
index.html            landing con las tres calculadoras
crops/index.html      calculadora de cultivos (7 secciones)
fishing/index.html    mapa de pesca por estación, clima y hora
animals/index.html    calculadora de animales y plan con presupuesto
privacidad.html       política de privacidad y consentimiento
assets/               estilos, datos, cálculo, i18n, analítica y sprites
tools/                verificadores de datos
docs/                 guías de analítica, SEO y lanzamiento
robots.txt            rastreo + sitemap
sitemap.xml           las 5 páginas públicas
llms.txt              resumen para asistentes de IA
```
