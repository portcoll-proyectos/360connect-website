# 360°Connect · sitio corporativo

Sitio público de 360°Connect: contact center, gestión de cobranza y experiencia del cliente. Parte de la base técnica del sitio de Evoluth (componentes, animaciones, diagrama de ciclo, visor de presentación), pero con un lenguaje visual propio: fondos índigo luminosos en lugar de oscuros, cortes diagonales entre secciones, bandas en azul corporativo con íconos, íconos en anillo, la escalera del ciclo de vida del cliente para los servicios y un hero con el dial de canales de 360° sobre ondas de voz. Paleta del manual de 360°Connect: índigo #0F2C59, aguamarina #00A88F, chispa naranja #FFAE00 (solo acento), plata #A0A8B6 y nocturno #081325 (reservado; los fondos oscuros usan índigo).

## Stack

| Pieza | Versión |
| --- | --- |
| Next.js (App Router) | 16.4.6 |
| React | 19.3.1 |
| TypeScript | 5.9.3 |
| Lucide | 1.71.0 |
| GSAP (ScrollTrigger) | 3.15.1 |
| Lenis (scroll suave) | 1.3.27 |

Tipografía: Montserrat variable, servida localmente desde `app/fonts/` (es la letra del logotipo; Segoe UI queda como respaldo).

Estilos: `app/globals.css`, `app/sections.css` y `app/pages.css` vienen del sistema de Evoluth con la paleta cambiada; `app/connect.css` reúne las piezas propias y manda sobre las anteriores (cortes diagonales, hero con el dial de canales, quiénes somos, banda de pilares, lo incluido y canales, escalera de servicios, respaldo y cumplimiento, proceso de trabajo, ciclo de cobranza y subpáginas).

## Puesta en marcha

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # compilación de producción
npm run start      # sirve el build
npm run typecheck
```

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Hero con dial de canales y ondas de voz, quiénes somos y direccionamiento, banda de pilares, lo incluido en cada campaña (72 h, reportes y dashboard) y canales, escalera de los cuatro servicios, ciclo de Cobranza 360°, cómo trabajamos contigo, respaldo y cumplimiento, y contacto |
| `/nosotros` | Direccionamiento estratégico, pilares, modelo de relación y capacidades |
| `/servicios` | Detalle de cada servicio (fases o productos, qué incluye, valor agregado y finalidad) y cómo trabajamos contigo |
| `/cobranza` | Ciclo interactivo de seis etapas, sectores, propuesta de valor y seguimiento |
| `/indicadores` | Presentación interactiva Gestión 2026 y planificación 2027 (no indexada) |
| `/privacidad` | Política de privacidad |

## Contenido

Todo el texto está en `lib/content.ts`. Fuentes, en la carpeta `360 CONNECT/`:

- `PLANIFICACION 360 CONNECT.pptx`: propósito, misión, visión 2030 y enfoque (propuesta del direccionamiento 2027), propuesta de valor, canales, relación con clientes, capacidades y segmentos.
- `PORTAFOLIO DE SERVICIOS.pptx`: servicios, ofertas de valor y ciclo de cobranza.
- `Brochure_Ventas_Contact_Center_V1_19112026.pptx`: productos de Ventas, proceso de trabajo en seis pasos, 72 horas de configuración, reportes diarios y dashboard. Manda sobre el portafolio para Ventas.
- `Manual_de_Identidad_360Connect.pdf`: eslogan, pilares, colores y tipografía.

## Presentación de indicadores

La página `/indicadores` muestra `public/indicadores/gestion-2026.html` (Gestión 2026 y planificación 2027) dentro de un marco, con botones de pantalla completa y de abrir en otra pestaña. La presentación es un HTML autocontenido: trae su navegación, índice y gráficos (Chart.js y la fuente Poppins se cargan desde CDN).

Para actualizarla, reemplaza ese archivo y conserva en su `<head>` la línea `<meta name="robots" content="noindex, nofollow">`. Si cambia el nombre, ajusta `indicatorsDeck.src` en `lib/content.ts`.

**Contenido confidencial:** la presentación incluye estados de resultados, cobranza por cliente con nombres, proyectos con responsables y el FODA. La página y el HTML no se indexan y no están en el sitemap, pero cualquiera con el enlace puede verlos: protégela con autenticación o publica una versión sin esos datos antes de poner el sitio en internet.

## Formulario de contacto

`app/api/contacto/route.ts` valida, aplica honeypot y limita a cinco envíos cada diez minutos por IP. Con estas variables en `.env.local` envía el correo por Resend:

```bash
NEXT_PUBLIC_SITE_URL=        # opcional: en Vercel se usa solo el dominio de producción
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

Sin ellas guarda los mensajes en `.data/contacto.jsonl` (solo sirve en desarrollo).

## Marca

Colores: Azul Índigo `#0F2C59`, Verde Aguamarina `#00A88F`, Chispa Naranja `#FFAE00`, Gris Plata `#A0A8B6`, Azul Nocturno `#081325`. El aguamarina no tiene contraste suficiente como texto sobre blanco: para texto se usa `#007A68`.

El isotipo (`components/Brand.tsx`) es **provisional**: se dibuja en SVG imitando el vórtice del manual porque no existe el vector oficial; el logo raster del portafolio trae fondo blanco y no sirve sobre fondo oscuro. Cuando llegue el SVG oficial, reemplaza `BrandMark` y `app/icon.svg`.
