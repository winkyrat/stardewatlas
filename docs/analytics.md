# Analítica: Google Analytics 4

La página ya trae el código y el ID está activo (`G-FBY9Z80VX9`). El banner de consentimiento aparece en la primera visita; sin aceptar, no se carga Google Analytics.

## 1. Crear la propiedad (2 minutos, una sola vez)

1. Entrá a <https://analytics.google.com> con tu cuenta de Google.
2. **Administrar → Crear → Propiedad**. Nombre: `Stardew crops`. Zona horaria: la tuya. Moneda: EUR.
3. Elegí **Web** como plataforma.
4. URL del sitio: `https://winkyrat.github.io/stardew-crops/`
   Nombre del flujo: `GitHub Pages`.
5. Copiá el **ID de medición**, el que empieza con `G-` (ej. `G-ABC123DEF4`).

## 2. Pegar el ID

En `assets/analytics.js`, primera línea de configuración:

```js
const GA_ID = 'G-ABC123DEF4';
```

Después:

```sh
git add assets/analytics.js
git commit -m "Activar Google Analytics"
git push
```

GitHub Pages tarda ~1 minuto. Abrí la web con `Ctrl+F5`.

## 3. Ver el tráfico

- **Tiempo real** (lo más rápido para comprobar que funciona):
  `https://analytics.google.com/analytics/web/#/p<PROPERTY_ID>/reports/realtime`
  El `PROPERTY_ID` es el número que aparece en Administrar → Detalles de la propiedad.
- **Resumen**: Informes → **Informes de instantánea**.
- **Páginas más vistas**: Informes → **Compromiso → Páginas y pantallas**.
- **De dónde llega la gente**: Informes → **Adquisición → Adquisición de tráfico**.
- **Países e idiomas**: Informes → **Usuario → Datos demográficos → Descripción general**.

### Atajo sin GA: tráfico del repo

GitHub también cuenta visitas, sin configurar nada:
<https://github.com/winkyrat/stardew-crops/graphs/traffic>
Muestra vistas y clones de los últimos 14 días. Es tráfico de la página del repo, no de la web, pero sirve como termómetro.

## 4. Qué se mide

| Evento | Cuándo |
|---|---|
| `page_view` | Cada carga de la página (incluye `?lang=`, `?tab=`, `?plant=`) |
| `tab_view` | Cambio de pestaña (`verdict`, `charts`, `optimizer`, `money`, `planting`, `xp`, `ledger`, `notes`) |
| `language_change` | Cambio de idioma, con idioma anterior y nuevo |
| `crop_select` | Clic en un cultivo del veredicto o la tabla |
| `process_change` | Crudo / barril / encurtidora |
| `fertilizer_change` | Fertilizante y nivel de Farming |
| `planting_add` | Agregar plantas en Mi plantación |
| `consent_granted` | Aceptar la analítica |

## 5. Consentimiento y privacidad

- Sin aceptar el cartelito, `gtag.js` **no se descarga**.
- La elección se guarda en `localStorage` con la clave `sdv-consent`.
- Para volver a preguntar: `privacidad.html` → **Volver a decidir**, o borrar esa clave en DevTools.
- `anonymize_ip: true` y consentimiento de anuncios en `denied`.
- En `localhost` no se carga nunca, salvo que agregues `?ga=1` para probar.

## 6. Probar sin esperar

1. Poné un ID de prueba y abrí `http://127.0.0.1:8123/index.html?ga=1`.
2. Aceptá el banner.
3. En DevTools → Network filtrá `googletagmanager` y `google-analytics`.
4. En GA4 → Administrar → **DebugView** (con la extensión Google Analytics Debugger) o **Tiempo real**.
