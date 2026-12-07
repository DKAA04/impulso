// /impulso (sitio nuevo). Texto literal de:
//   https://cidedidactica.org/impulso/            (hub, modificada 2023-01-25)
//   https://cidedidactica.org/proyectos/impulso/  (página de proyecto, modificada 2020-09-26)
import type { ClaveImagen } from "./imagenes";
import { pendiente, type Enlace, type Fuente, type Texto } from "./tipos";

export const fuentes: Fuente[] = [
  { url: "https://cidedidactica.org/impulso/", modificada: "2023-01-25" },
  { url: "https://cidedidactica.org/proyectos/impulso/", modificada: "2020-09-26" },
];

export const encabezado = {
  titulo: "Impulso",
  // TODO(Angel): jerarquía antigua — presenta a Impulso como «programa» de CIDE Didáctica.
  bajada: "Programa de promoción de emprendimiento escolar de CIDE Didáctica",
  logo: "marca/impulso" as const satisfies ClaveImagen,
};

export const presentacion: Texto[] = [
  // TODO(Angel): jerarquía antigua — «El Programa Impulso es una iniciativa…».
  "El Programa Impulso es una iniciativa de CIDE Didáctica responsable de promover la cultura del emprendimiento y la innovación a nivel escolar, tanto en colegios públicos como privados.",
  // TODO(Angel): jerarquía antigua — Impulso «se compone de 3 proyectos», incluido «nuestro programa formativo» (hoy Incuba School).
  // Corrección (OK de Angel, 2B): «sobre sobre emprendimiento» → «sobre emprendimiento».
  "Nuestro programa se compone de 3 proyectos. Por un lado, Reto Impulso, nace en 2020, y se ha posicionado como una de las competencias de innovación y emprendimiento más importantes del país, recibiendo el apoyo de entidades como la SBS y SUNAT. Por otro lado, la Red Impulso nace como espacio de difusión permanente de formación y competencia sobre emprendimiento. Finalmente, nuestro programa formativo que viene operando desde 2020.",
];

export type TarjetaProyecto = {
  titulo: string;
  texto: Texto;
  imagen: ClaveImagen;
  /** Ruta del sitio nuevo. */
  href: string;
  etiquetaEnlace: string;
};

export const proyectos = {
  // TODO(Angel): jerarquía antigua — «El programa Impulso se compone de tres proyectos…».
  intro: "El programa Impulso se compone de tres proyectos que benefician a estudiantes y docentes:",
  tarjetas: [
    {
      titulo: "Reto Impulso",
      texto: [
        // Corrección (Fase 3): «Durante sus dos ediciones pasadas» → «En sus ediciones anteriores» (hay cuatro ediciones; decisión de Angel).
        "Fundado en 2020, el Concurso Nacional de Innovación y Emprendimiento Escolar «Reto Impulso» es uno de los más importantes del país. En sus ediciones anteriores, ha convocado a ",
        pendiente("más de 45 equipos de más de 17 regiones", "Alcance acumulado del Reto en conflicto (CONTENT.md §3).", "equipos de distintas regiones"),
        " de Perú, recibiendo el apoyo de entidades como la SBS, SUNAT, la CCL y varias universidades.",
      ],
      imagen: "impulso/reto-impulso",
      href: "/impulso/reto/",
      etiquetaEnlace: "Ver más",
    },
    {
      titulo: "Red Impulso",
      texto:
        "La Red Impulso nace para generar un espacio permanente de difusión y aprendizaje sobre innovación y emprendimiento a nivel nacional, dirigido a colegios públicos y privados. Los miembros de la red pueden participar en diversas actividades formativas durante el año. Ser parte de la red no posee costo alguno.",
      imagen: "impulso/red-impulso",
      href: "/impulso/red/",
      etiquetaEnlace: "Ver más",
    },
    {
      // TODO(Angel): jerarquía antigua — tarjeta «PROGRAMA FORMATIVO» de Impulso; en el sitio nuevo es Incuba School (/programa).
      titulo: "Programa formativo",
      texto:
        "Impulso brinda capacitaciones a escolares, docentes y colegios que requieren de formación en técnicas y herramientas para la gestión y creación de emprendimientos, así como para la innovación. La mayoría de estas capacitaciones son gratuitas y la inscripción es libre. Les dejamos nuestras capacitaciones pasadas.",
      imagen: "impulso/programa-formativo",
      href: "/programa/",
      etiquetaEnlace: "Ver más",
    },
  ] satisfies TarjetaProyecto[],
};

export const formacion = {
  titulo: "Formación y capacitación",
  // TODO(Angel): jerarquía antigua — «El Programa Impulso realiza webinars…».
  texto:
    "El Programa Impulso realiza webinars y cursos gratuitos, dirigidos a docentes y estudiantes. A continuación, podrás revisar las grabaciones de las capacitaciones pasadas y enterarte de las próximas:",
  enlace: { etiqueta: "Acceder aquí", href: "/impulso/formacion/" } satisfies Enlace,
};

/** Sección "Publicaciones": en el original solo hay un botón «Pronto...». */
export const publicaciones = {
  titulo: "Publicaciones",
  texto: "Aquí puedes encontrar todas las publicaciones que realiza el equipo académico de Impulso.",
  // TODO(Angel): en el original el botón dice «Pronto...» y no lleva a nada. ¿Mostrar «Próximamente» o quitar la sección?
  estado: "Pronto...",
};

export const redesSociales = {
  titulo: "Redes sociales",
  texto:
    // Corrección (Fase 3): «en al tanto» → «al tanto».
    "Síganos en nuestras redes sociales para mantenerse al tanto de todas nuestras novedades (clic en los íconos):",
  correo: "También puedes escribirnos a impulso@cidedidactica.org",
};

/**
 * /proyectos/impulso/ (2020). Muy desactualizada: habla de 4 proyectos, de la
 * «certificación Incuba School» y de la «Comunidad Impulso» como PRONTO.
 * Se guarda literal por los objetivos; decidir qué se publica.
 */
export const paginaProyecto2020 = {
  // TODO(Angel): jerarquía antigua — Impulso «se compone de 4 proyectos», uno es «la certificación Incuba School».
  presentacion: [
    "El programa Impulso, una iniciativa de la asociación DIDÁCTICA, surge de la necesidad de promover el emprendimiento y la innovación en colegios públicos y privados de Lima y el interior del país.",
    "Impulso se compone de 4 proyectos: Las jornadas de capacitación, que se realizan con el apoyo de universidades de Lima y provincia, y están dirigidas a docentes de gestión, educación para el trabajo o cursos similares; el Reto Impulso, una competencia en donde participan los mejores proyectos de negocio desarrollados en los colegios participantes; la certificación Incuba School, que implementa, en las instituciones que deseen adquirirla, una incubadora de proyectos escolares; y nuestra Comunidad Impulso, una red conformada por colegios que promueven o desean promover una cultura de emprendimiento e innovación y que hayan obtenido la certificación Incuba School.",
  ] satisfies Texto[],
  objetivoGeneral: "Promover la innovación y el emprendimiento en colegios públicos y privados de Lima y el interior del país.",
  objetivosEspecificos: [
    "Capacitar a docentes de educación para el trabajo y gestión, en la enseñanza y promoción de emprendimiento en escolares.",
    "Contribuir, mediante apoyo logístico y económico, a la ejecución de proyectos de innovación escolar.",
    "Implementar incubadoras de negocio en colegios públicos y privados.",
    "Generar y gestionar una red de colegios para el intercambio de buenas prácticas de enseñanza del emprendimiento.",
  ],
  proyectos: [
    {
      titulo: "Jornadas de capacitación",
      texto:
        "Las jornadas de capacitación son talleres dirigidos a docentes de los cursos de educación para el trabajo, negocios, gestión o similares. Estas actividades son gratuitas y, si desea participar en alguna de ellas, siga nuestras redes sociales para mantenerse al tanto.",
    },
    {
      titulo: "Reto Impulso",
      // TODO(Angel): texto de 2020 («inscripciones ya se encuentran abiertas hasta el 15 de octubre»). No publicar tal cual.
      texto: [
        "Reto Impulso es una competencia de emprendimiento en el que podrán participar, de manera gratuita, colegios públicos y privados de Lima y el interior del país. Se realizan de manera anual y las inscripciones ya se encuentran abiertas hasta el ",
        pendiente("15 de octubre", "Fecha de inscripción 2020 en conflicto: 15 oct vs 26 sep (CONTENT.md §3)."),
        ".",
      ],
    },
    {
      // TODO(Angel): jerarquía antigua — Incuba School descrita como «certificación» (PRONTO).
      titulo: "Incuba School",
      texto:
        "(PRONTO) Incuba School es una certificación otorgada a colegios y, a mediano plazo, a institutos. En términos generales, esta certificación les brinda a las instituciones que la adquieran todas las herramientas necesarias para que implementen y gestionen una incubadora de negocio escolar.",
    },
    {
      titulo: "Comunidad Impulso",
      texto:
        "(PRONTO) La Comunidad Impulso es una red de colegios comprometidos con la implementación de una cultura transversal de emprendimiento. La adhesión a la comunidad será gratuita y se requiere como único requisito poseer la certificación Incuba School.",
    },
  ] satisfies { titulo: string; texto: Texto }[],
};
