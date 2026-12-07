// Datos globales del sitio (docs/CONTENT.md §1). Rutas internas con barra final
// porque next.config.ts usa trailingSlash: true y el export no tiene redirecciones.

/**
 * Indexación en buscadores. false = cada página lleva <meta name="robots"
 * content="noindex"> (sitio en revisión). Para publicar: poner true, `npm run
 * build` y volver a subir out/ (ver docs/DESPLIEGUE.md).
 */
export const INDEXABLE = false;

/** URL pública del sitio, con la ruta base. Sin barra final. */
export const SITIO_URL = "https://www.metadidactas.org/incuba-school";

export const NOMBRE_SITIO = "Incuba School";

export type EnlaceNav = { href: string; etiqueta: string };

export const navegacion: EnlaceNav[] = [
  { href: "/programa/", etiqueta: "Programa" },
  { href: "/impulso/", etiqueta: "Impulso" },
  { href: "/nosotros/", etiqueta: "Nosotros" },
  { href: "/aliados/", etiqueta: "Aliados" },
  { href: "/noticias/", etiqueta: "Noticias" },
];

/** Único CTA del sitio: se repite en header y footer. */
export const cta: EnlaceNav = { href: "/contacto/", etiqueta: "Contáctanos" };

export const contacto = {
  whatsapp: {
    numero: "+51 992 008 397",
    href: "https://wa.link/x6zn7z",
  },
  correos: [
    { direccion: "impulso@cidedidactica.org", para: "Reto e Impulso" },
    { direccion: "incubaschool@cidedidactica.org", para: "Incuba School" },
    { direccion: "didactica@cidedidactica.org", para: "Consultas generales" },
  ],
  direccion: "Alejandro Tirado 217, oficina 505, Jesús María, Lima, Perú",
} as const;

export type Red = { etiqueta: string; href: string };

export const redes: { grupo: string; enlaces: Red[] }[] = [
  {
    grupo: "Impulso",
    enlaces: [
      { etiqueta: "Facebook", href: "https://www.facebook.com/impulso.didactica" },
      { etiqueta: "Instagram", href: "https://www.instagram.com/impulso.didactica" },
    ],
  },
  {
    grupo: "CIDE Didáctica",
    enlaces: [
      { etiqueta: "Facebook", href: "https://www.facebook.com/cide.didactica" },
      { etiqueta: "Instagram", href: "https://www.instagram.com/cide.didactica" },
      { etiqueta: "LinkedIn", href: "https://www.linkedin.com/company/cide-didactica" },
    ],
  },
];
