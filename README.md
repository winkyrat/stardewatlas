# Cuaderno de campo · Stardew Valley 1.6

Calculadora de cultivos de Stardew Valley 1.6 con estética de cuaderno pastel.

- Oro y XP por parcela, por día y por temporada, con tablas, barras y dispersión.
- Programación lineal visible (LP 1, LP 2 y LP 3 solo oro) con precios sombra y tabla simplex.
- Mi plantación: plantas, día de siembra, destino crudo / barril / encurtidora y calendario combinado.
- Calidad y fertilizantes (básico, calidad, delujo), nivel de Farming y XP hacia un nivel objetivo.
- Interfaz en español, inglés, italiano, francés y alemán.

Datos contrastados con la wiki de Stardew Valley. Los verificadores de `tools/` comprueban oro/día, XP, procesado y calidad.

## Uso local

Abre `index.html` o sirve la carpeta con cualquier servidor estático:

```sh
npx serve .
```

## Analítica y SEO

- **Google Analytics 4**: el código está en `assets/analytics.js` y espera tu ID `G-...`. Mientras esté vacío no se carga nada. Guía completa en [`docs/analytics.md`](docs/analytics.md).
- **Ver tráfico**: GA4 → Tiempo real, o `https://github.com/winkyrat/stardew-crops/graphs/traffic` (14 días, sin configurar nada).
- **SEO**: title/description por idioma, canonical, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml`, `llms.txt` y navegación crawlable. Detalle y pasos pendientes en [`docs/seo.md`](docs/seo.md).
- **Skill de SEO**: instalada desde [`AgriciDaniel/claude-seo`](https://github.com/AgriciDaniel/claude-seo) con `npx skills add AgriciDaniel/claude-seo`; queda registrada en `skills-lock.json`.
- **Diseño**: revisado con `anthropics/skills@frontend-design`. Tipografía Baloo 2 + Nunito, mantel de cuadros, fichas de semillas y nada de versalitas ni numeración decorativa.
- **Privacidad**: `privacidad.html`, con consentimiento previo y opción de revocarlo.

## Estructura

```
index.html            app de una página con 8 secciones
privacidad.html       política de privacidad y consentimiento
assets/               estilos, datos, cálculo, i18n, analítica y sprites
tools/                verificadores de datos
docs/                 guías de analítica y SEO
robots.txt            rastreo + sitemap
sitemap.xml           home y privacidad
llms.txt              resumen para asistentes de IA
```
