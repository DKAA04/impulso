// Aliados: logos y enlaces de las secciones "Aliados de eventos pasado(s)" de
// /impulso/ y /impulso/reto/, más auspiciadores de cada edición del Reto.
import type { ClaveImagen } from "./imagenes";
import type { Fuente } from "./tipos";

export const fuentes: Fuente[] = [
  { url: "https://cidedidactica.org/impulso/", modificada: "2023-01-25" },
  { url: "https://cidedidactica.org/impulso/reto/", modificada: "2024-10-27" },
];

// TODO(Angel): la agrupación Estado / universidades / empresa es nuestra
// (BRIEF.md §2), no viene del sitio viejo. Confirmar, sobre todo Incuba Lima.
export type GrupoAliado = "estado" | "universidades" | "empresa";

export const gruposAliados: Record<GrupoAliado, string> = {
  estado: "Estado",
  universidades: "Universidades",
  empresa: "Empresas y gremios",
};

export type Aliado = {
  nombre: string;
  href: string | null;
  logo: ClaveImagen;
  grupo: GrupoAliado;
};

export const aliados = {
  sunat: { nombre: "SUNAT – Cultura Tributaria", href: "https://cultura.sunat.gob.pe/", logo: "aliados/sunat", grupo: "estado" },
  sbs: { nombre: "SBS – Educación Financiera", href: "https://www.sbs.gob.pe/educacion-financiera/", logo: "aliados/sbs", grupo: "estado" },
  bicentenario: { nombre: "Proyecto Especial Bicentenario", href: "https://bicentenario.gob.pe/", logo: "aliados/bicentenario", grupo: "estado" },
  municipalidadLima: { nombre: "Municipalidad de Lima", href: "https://www.munlima.gob.pe/", logo: "aliados/municipalidad-lima", grupo: "estado" },
  incubaLima: { nombre: "Incuba Lima", href: "https://web.facebook.com/incubalima", logo: "aliados/incuba-lima", grupo: "estado" },
  ccl: { nombre: "Cámara de Comercio de Lima", href: "https://www.camaralima.org.pe/", logo: "aliados/ccl", grupo: "empresa" },
  // Aparece en las tarjetas de 2020 como «Gremio de la Pequeña Empresa» y enlaza a la CCL.
  gremioPequenaEmpresa: { nombre: "Gremio de la Pequeña Empresa", href: "https://www.camaralima.org.pe/", logo: "aliados/gremio-pequena-empresa", grupo: "empresa" },
  incubadora1551: { nombre: "Incubadora 1551 (UNMSM)", href: "https://1551.unmsm.edu.pe/", logo: "aliados/incubadora-1551", grupo: "universidades" },
  hubUdep: { nombre: "HUB UDEP", href: "https://hub.udep.pe/", logo: "aliados/hub-udep", grupo: "universidades" },
  upc: {
    nombre: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    href: "https://pregrado.upc.edu.pe/landings/carreras/administracion-y-gerencia-del-emprendimiento/",
    logo: "aliados/upc",
    grupo: "universidades",
  },
  ifeTec: { nombre: "Institute for the Future of Education – Tecnológico de Monterrey", href: null, logo: "aliados/ife-tec-monterrey", grupo: "universidades" },
  tecMonterrey: { nombre: "Tecnológico de Monterrey", href: null, logo: "aliados/tec-monterrey", grupo: "universidades" },
  pecap: { nombre: "PECAP", href: "https://www.pecap.pe/", logo: "aliados/pecap", grupo: "empresa" },
  ormiga: { nombre: "Ormiga Studio", href: "https://www.facebook.com/ormiga.studio/", logo: "aliados/ormiga", grupo: "empresa" },
  repensarEducativo: { nombre: "Repensar Educativo", href: "https://www.repensareducativo.com/", logo: "aliados/repensar-educativo", grupo: "empresa" },
  jasSolutions: { nombre: "JAS Solutions", href: "http://jassolutions.com.pe/", logo: "aliados/jas-solutions", grupo: "empresa" },
  terapify: { nombre: "Terapify", href: "https://www.terapify.com/", logo: "aliados/terapify", grupo: "empresa" },
  starter: { nombre: "Starter", href: "https://starter.pe/", logo: "aliados/starter", grupo: "empresa" },
} as const satisfies Record<string, Aliado>;

export type IdAliado = keyof typeof aliados;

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
