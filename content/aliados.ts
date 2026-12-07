// Aliados: logos y enlaces de las secciones "Aliados de eventos pasado(s)" de
// /impulso/ y /impulso/reto/, más auspiciadores de cada edición del Reto.
import type { ClaveImagen } from "./imagenes";
import type { Fuente } from "./tipos";

export const fuentes: Fuente[] = [
  { url: "https://cidedidactica.org/impulso/", modificada: "2023-01-25" },
  { url: "https://cidedidactica.org/impulso/reto/", modificada: "2024-10-27" },
];

export type Aliado = {
  nombre: string;
  href: string | null;
  logo: ClaveImagen;
};

export const aliados = {
  sunat: { nombre: "SUNAT – Cultura Tributaria", href: "https://cultura.sunat.gob.pe/", logo: "aliados/sunat" },
  sbs: { nombre: "SBS – Educación Financiera", href: "https://www.sbs.gob.pe/educacion-financiera/", logo: "aliados/sbs" },
  bicentenario: { nombre: "Proyecto Especial Bicentenario", href: "https://bicentenario.gob.pe/", logo: "aliados/bicentenario" },
  municipalidadLima: { nombre: "Municipalidad de Lima", href: "https://www.munlima.gob.pe/", logo: "aliados/municipalidad-lima" },
  incubaLima: { nombre: "Incuba Lima", href: "https://web.facebook.com/incubalima", logo: "aliados/incuba-lima" },
  ccl: { nombre: "Cámara de Comercio de Lima", href: "https://www.camaralima.org.pe/", logo: "aliados/ccl" },
  // Aparece en las tarjetas de 2020 como «Gremio de la Pequeña Empresa» y enlaza a la CCL.
  gremioPequenaEmpresa: { nombre: "Gremio de la Pequeña Empresa", href: "https://www.camaralima.org.pe/", logo: "aliados/gremio-pequena-empresa" },
  incubadora1551: { nombre: "Incubadora 1551 (UNMSM)", href: "https://1551.unmsm.edu.pe/", logo: "aliados/incubadora-1551" },
  hubUdep: { nombre: "HUB UDEP", href: "https://hub.udep.pe/", logo: "aliados/hub-udep" },
  upc: {
    nombre: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    href: "https://pregrado.upc.edu.pe/landings/carreras/administracion-y-gerencia-del-emprendimiento/",
    logo: "aliados/upc",
  },
  ifeTec: { nombre: "Institute for the Future of Education – Tecnológico de Monterrey", href: null, logo: "aliados/ife-tec-monterrey" },
  tecMonterrey: { nombre: "Tecnológico de Monterrey", href: null, logo: "aliados/tec-monterrey" },
  pecap: { nombre: "PECAP", href: "https://www.pecap.pe/", logo: "aliados/pecap" },
  ormiga: { nombre: "Ormiga Studio", href: "https://www.facebook.com/ormiga.studio/", logo: "aliados/ormiga" },
  repensarEducativo: { nombre: "Repensar Educativo", href: "https://www.repensareducativo.com/", logo: "aliados/repensar-educativo" },
  jasSolutions: { nombre: "JAS Solutions", href: "http://jassolutions.com.pe/", logo: "aliados/jas-solutions" },
  terapify: { nombre: "Terapify", href: "https://www.terapify.com/", logo: "aliados/terapify" },
  starter: { nombre: "Starter", href: "https://starter.pe/", logo: "aliados/starter" },
} as const satisfies Record<string, Aliado>;

export type IdAliado = keyof typeof aliados;

/**
 * Muro único de /aliados (decisión de Angel, Fase 3): sin agrupar, en el orden
 * del sitio viejo (/impulso/ → /impulso/reto/ → ediciones), con las
 * instituciones del Estado primero.
 */
export const muroAliados = [
  // Estado (orden de /impulso/)
  "sunat", "sbs", "bicentenario", "municipalidadLima",
  // Resto de /impulso/
  "ccl", "incubadora1551", "hubUdep", "pecap", "ormiga",
  // /impulso/reto/ (2021)
  "repensarEducativo", "jasSolutions", "terapify", "starter",
  // Reto 2022 y 2024
  "upc", "incubaLima",
  // Reto 2020
  "gremioPequenaEmpresa",
  // /incuba-school/
  "ifeTec", "tecMonterrey",
] as const satisfies readonly IdAliado[];

/** /impulso/ → "ALIADOS DE EVENTOS PASADO". Corrección (OK de Angel, 2B): «pasado» → «pasados». */
export const aliadosEventosPasados = {
  titulo: "Aliados de eventos pasados",
  texto: "Estas son algunas de las organizaciones que han colaborado con nosotros a lo largo de estos años:",
  ids: ["sunat", "sbs", "bicentenario", "ccl", "municipalidadLima", "incubadora1551", "hubUdep", "pecap", "ormiga"],
} as const satisfies { titulo: string; texto: string; ids: readonly IdAliado[] };

/** /impulso/reto/ → "ALIADOS DE EDICIONES PASADAS". */
export const aliadosEdicionesPasadas = {
  titulo: "Aliados de ediciones pasadas",
  texto:
    "Estas son las organizaciones que han colaborado con Reto Impulso en calidad de auspiciadores y colaboradores, brindándonos su respaldo institucional, talleres, premios y/o adjudicando la fase final.",
  ids: [
    "sunat", "sbs", "bicentenario", "ccl", "incubadora1551", "pecap", "hubUdep", "ormiga",
    "repensarEducativo", "jasSolutions", "terapify", "starter",
  ],
} as const satisfies { titulo: string; texto: string; ids: readonly IdAliado[] };
