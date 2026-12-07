# BRIEF.md — Mapa del sitio, diseño y despliegue (Incuba School)

## 1. Qué es

Sitio de **Incuba School** (programa de CIDE Didáctica / Metadidactas) que contiene a **Impulso** (Reto Impulso, Red Impulso, formación).
Vive en **https://www.metadidactas.org/incuba-school**. La raíz www.metadidactas.org queda tal cual (Hostinger "Coming soon"): Felipe la trabajará después. No tocarla.
Lo mantiene Angel (codirector de Impulso) con Claude Code. Stack: Next.js (App Router) + TypeScript + Tailwind v4 + shadcn/ui.
Proyecto local: `C:\Users\angel\dev\impulso-web` (ya creado con create-next-app 16.5 + `shadcn init -d`).

## 2. Mapa del sitio (todo bajo /incuba-school)

Menú corto (5 + 1 CTA), como en Palermo: un solo CTA repetido en header y footer.

| Ruta | Contenido | Origen (ver CONTENT.md) |
|---|---|---|
| `/` | Hero con partículas del foco · qué es Incuba School · tres puertas: Programa, Reto Impulso, Red Impulso · cifras (solo las confirmadas) · gancho con fecha (próximo Reto) · aliados · contacto | 2.1, 2.3, 1 |
| `/programa` | Incuba School: Estudiantes (Thinkific, gratis), Docentes y Colegios (próximamente), modelo educativo, aclaración IFE Explora/Tec, Certificación | 2.7 |
| `/impulso` | Qué es Impulso dentro de Incuba; tarjetas a Reto, Red, Formación | 2.1 |
| `/impulso/reto` | Hub del Reto: cifras, ¿por qué participar?, edición vigente, ediciones pasadas | 2.3 |
| `/impulso/reto/[edicion]` | I (2020), II (2021), III (2022), IV (2024): misma plantilla (formato, elegibilidad, cronograma en texto, bases, formulario, ganadores, galería) | 2.4 |
| `/impulso/red` | Principios, beneficios, miembros, cómo unirse (enlaces a reglamento, calendario, solicitud) | 2.5 |
| `/impulso/formacion` | Webinars 2020 (10 videos), jornadas de capacitación, eventos académicos | 2.6 |
| `/nosotros` | Historia, misión y visión, principios, ejes transversales, equipo, CIDE Didáctica y Metadidactas | 2.2, 1 |
| `/aliados` | Logos con enlace, agrupados (Estado, universidades, empresa) | 1 |
| `/noticias` | Los 2 posts de Facebook + espacio para nuevas | 2.1, 2.8 |
| `/contacto` | WhatsApp, 3 correos, dirección, redes, formulario (nombre, correo, mensaje) | 1 |

Redirecciones/legado: el sitio viejo se queda en cidedidactica.org; no hay que preservar URLs, pero conviene enlazar desde allí al nuevo.

## 3. Dirección de diseño (aprobada por Dante y Angel)

Referencia: palermo.edu → **editorial, formal, pero más moderno**. Patrones a tomar de Palermo (la "vibra", no el layout): un solo CTA repetido
en header y footer; un gancho con fecha; tarjetas consistentes; testimonios con foto, cita y rol; canal de WhatsApp; menú corto.

**Paleta** (la de Dante):
| Token | Hex | Uso |
|---|---|---|
| Dorado mostaza | #D9A408 | Identidad. Solo como relleno o texto SOBRE azul noche/carbón. Nunca texto sobre marfil/blanco |
| Azul noche | #18283D | Secciones a sangre completa, hero, footer, texto principal sobre claro |
| Marfil | #F8F5ED | Fondo claro |
| Negro carbón | #292929 | Texto cuerpo |
| Blanco | #FFFFFF | Tarjetas, texto sobre azul |

**Contrastes ya calculados (WCAG)**: mostaza/marfil 2.08:1 ✗ · mostaza/blanco 2.27:1 ✗ · mostaza/azul noche 6.57:1 ✓ · mostaza/carbón 6.42:1 ✓ ·
azul/marfil 13.67:1 ✓ · carbón/marfil 13.35:1 ✓ · blanco/azul 14.90:1 ✓. Botón CTA = fondo mostaza con texto azul noche (≈6.5:1) o fondo azul con texto blanco.

**Tipografía**: el logo usa una sans geométrica gruesa. Titulares con una sans geométrica/grotesca con carácter (no serif sobre crema: es el sello típico de diseño
generado por IA con esta paleta), cuerpo con sans legible. Elegir con la skill frontend-design; probar 2 pares y quedarse con uno. Escala amplia, titulares grandes, interlínea ajustada.

**Layout**: grilla asimétrica, filetes finos (hairlines), secciones a sangre completa en azul noche alternando con marfil, mucho espacio, tarjetas consistentes.

**Evitar** (según la skill): fade-up en todo, etiquetas en mayúsculas por sistema, "eyebrows" innecesarios, numeración donde no hay secuencia real, una sola palabra del titular en otro color.

**Movimiento**: un solo momento orquestado: el hero. El resto, transiciones discretas. Respetar `prefers-reduced-motion`.

**Hero (liquid-sculpture-hero)**: partículas WebGL que se forman con el foco del logo (`public/brand/incuba-school-bulb-dorado.png`, fondo transparente). Recomendado: hero SIEMPRE sobre azul noche
con foco dorado (6.57:1), `themeToggle={false}`, sin `textColor` propio, quitar el texto de la agencia (marca "Forma®", `backdropText`), revisar la licencia antes de dejar `showCredit`.
Titular propio en español. Tiene fallback estático y modo bajo consumo: probarlos.

**Logos** (`public/brand/`): `incuba-school-logo-{dorado,blanco,negro}.png` (recortados, 1694×670) y `incuba-school-bulb-{...}.png` (solo el foco, 645×670).
Dorado/blanco sobre azul noche; negro sobre marfil. Pedir versión vectorial (SVG) cuando se pueda.

## 4. Despliegue bajo /incuba-school

El sitio es 100% estático (contenido, formularios en Google Forms/Thinkific/WhatsApp), así que:

**Recomendado: export estático** subido a `public_html/incuba-school/` en Hostinger. No interfiere con la raíz que va a trabajar Felipe.

```ts
// next.config.ts
const nextConfig = {
  output: "export",
  basePath: "/incuba-school",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: "/incuba-school" },
};
export default nextConfig;
```

- `npm run build` genera `out/`; subir **el contenido** de `out/` a `public_html/incuba-school/` (File Manager o FTP).
- `basePath` prefija enlaces de `next/link` y `next/image`, pero NO las rutas de un `<img src>` ni las que se pasen al hero como `src`.
  Crear `lib/asset.ts` con `export const asset = (p: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + p`
  y usarlo para todo lo que viva en `public/` (incluidos `src`/`darkSrc` del hero).
- Sin rutas dinámicas en runtime: `generateStaticParams` para `[edicion]`. Sin route handlers ni server actions.
- 404: Apache no sirve `out/404.html` solo desde una subcarpeta → agregar `.htaccess` en `public_html/incuba-school/` con `ErrorDocument 404 /incuba-school/404.html`.
- Formulario de contacto en un sitio estático: usar un servicio externo (p. ej. Formspree/Getform) o un `mailto:`; decidirlo con Angel antes de construirlo.

**Alternativa**: Node.js Web App de Hostinger (`output: "standalone"`). Está atada a un dominio entero, así que chocaría con la raíz de metadidactas.org. Solo si Dante confirma
que la ruta /incuba-school se creó como app/subdominio independiente.

**Pendiente de confirmar con Dante**: cómo creó la ruta /incuba-school en Hostinger (¿carpeta en public_html? ¿página del constructor?). Si es una carpeta, el export estático encaja tal cual.

## 5. Calidad antes de entregar

- Todas las páginas del mapa existen y cada dato de CONTENT.md está o fue descartado a propósito.
- Ninguna cifra publicada que esté en conflicto (ver sección 3 de CONTENT.md) sin confirmación.
- `npm run build` sin errores; revisar `out/` con un servidor estático bajo `/incuba-school/`.
- Lighthouse móvil: accesibilidad ≥ 95; contraste verificado; teclado y foco visibles.
- Todos los enlaces externos (Drive, Forms, Thinkific, YouTube, Facebook) responden.
- Sin fotos de menores sin consentimiento confirmado.
