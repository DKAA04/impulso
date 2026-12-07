// /programa (Incuba School). Texto literal de:
//   https://cidedidactica.org/incuba-school/                        (modificada 2023-08-18)
//   https://incuba-school.thinkific.com/courses/escolares           (curso; consultado 2026-12-07)
// Certificación: https://cidedidactica.org/servicios/certificacion-incuba-school/ → 404.
import type { IdAliado } from "./aliados";
import type { Enlace, Fuente, Texto } from "./tipos";

export const fuentes: Fuente[] = [
  { url: "https://cidedidactica.org/incuba-school/", modificada: "2023-08-18" },
  { url: "https://incuba-school.thinkific.com/courses/escolares" },
];

export const encabezado = {
  titulo: "Incuba School",
  // En el original el encabezado solo tiene un botón «SOBRE NOSOTROS» sin enlace; no hay titular ni bajada.
  // TODO(Angel): ¿bajada para Incuba School? El original no tiene.
};

export const queHacemos: { titulo: string; parrafos: Texto[] } = {
  // El rótulo pequeño «NUESTROS SERVICIOS» del original se omite (es un eyebrow sin contenido).
  titulo: "Enseñamos a innovar y a emprender",
  parrafos: [
    "Perú es el 7mo país más innovador de América Latina (OMPI, 2021) y el 40% de los peruanos están dispuestos a iniciar un negocio en los próximos tres años (GEM Perú y ESAN, 2021). Pese a ello, según la Fundación Romero, el 75% de los emprendimientos fracasan antes de los 4 años, principalmente por falta de conocimiento técnico empresarial y habilidades emprendedoras (PQS, 2020).",
    "En Incuba School brindamos las herramientas que necesitan los emprendedores del mañana y capacitamos a maestros para que puedan ser agentes de cambio.",
  ],
};

export type Programa = {
  titulo: string;
  texto: string;
  estado: "activo" | "pronto";
  enlace: Enlace | null;
};

export const programas: Programa[] = [
  {
    titulo: "Para escolares",
    texto: "Conoce nuestro programa de formación para escolares emprendedores haciendo clic a continuación:",
    estado: "activo",
    enlace: { etiqueta: "Ver más", href: "https://incuba-school.thinkific.com/courses/escolares" },
  },
  {
    titulo: "Para docentes",
    texto: "Muy pronto estará disponible nuestro programa para docentes mentores de innovación y emprendimiento.",
    estado: "pronto",
    enlace: null,
  },
  {
    titulo: "Para colegios",
    texto: "¿Deseas implementar una sólida cultura de innovación en tu escuela? Pronto te ayudaremos a hacerlo.",
    estado: "pronto",
    enlace: null,
  },
];
// TODO(Angel): ¿siguen «pronto» los programas para docentes y colegios? (original de 2022-2023)

/** Curso activo en Thinkific (texto literal de la página del curso). */
export const cursoEscolares = {
  titulo: "Programa de Innovación y Emprendimiento para Escolares",
  precio: "Gratis",
  lecciones: "14 lecciones",
  video: "2.5 horas de contenido en video",
  lema: "Empieza a cambiar el mundo...",
  unidades: [
    {
      titulo: "UNIDAD 0: Bienvenida e indicaciones",
      items: ["Diapositivas: Bienvenida", "Lectura: Manual Thinkific", "Video: Estructura del programa", "Video: Evaluaciones y plazos"],
    },
    {
      titulo: "UNIDAD 1: Autodescubrimiento",
      items: [
        "Diapositivas: ¿Qué aprenderemos en esta unidad?",
        "Lectura: Mitos sobre el emprendimiento",
        "Video: ¿Qué debo saber de mí antes de emprender?",
        // Corrección (Fase 3): «¿Qué es que lo que…?» → «¿Qué es lo que…?» (typo en Thinkific: avisar para corregirlo allí también).
        "Video: ¿Qué es lo que más me gusta?",
        "Video: ¿Qué es lo que nunca me cansaría de aprender?",
        "Video: ¿Cuáles son mis fortalezas y debilidades?",
        "Video: ¿Cuál es mi estilo de trabajo?",
        "Plantilla: FODA Personal",
        "Evaluación: Trabajo Final de la Unidad 1",
        "Micropodcast: ¿Siempre somos los mismos?",
      ],
    },
  ],
  enlaces: {
    inscripcion: { etiqueta: "Inscribirse gratis", href: "https://incuba-school.thinkific.com/enroll/2209147?et=free" },
    curso: { etiqueta: "Ver el curso", href: "https://incuba-school.thinkific.com/courses/escolares" },
    catalogo: { etiqueta: "Nuestros programas", href: "https://incuba-school.thinkific.com/collections" },
  },
};

export const modeloEducativo = {
  titulo: "Conoce nuestro modelo educativo",
  texto:
    "INCUBA SCHOOL combina lo mejor de dos mundos: Aprendizaje asincrónico, para que los participantes puedan adquirir conocimientos a su propio ritmo, a través de microcápsulas de aprendizaje, y sesiones sincrónicas, que nos permiten mantener una interacción cercana con los estudiantes. Todo ello, en el marco de la metodología de Aprendizaje Basado en Proyectos (ABP), que permite a nuestros alumnos aplicar de manera práctica sus conocimientos.",
  // Imagen original «Modelo-IS.png» (niño frente a un portátil): en pendiente-consentimiento/.
  imagen: null,
  // El botón «CONOCE TODOS LOS DETALLES» del original no tiene enlace.
};

/** Aclaración obligatoria sobre el Tec de Monterrey (CONTENT.md §2.7). Literal. */
export const apoyo = {
  titulo: "Con el apoyo de:",
  aliados: ["ifeTec", "tecMonterrey"] satisfies IdAliado[],
  aclaracion: "** Incuba School no es una marca de (ni pertenece al) Tecnológico de Monterrey (ITEMS).",
  texto:
    // Corrección (Fase 3): «reconocido» → «reconocida» (concuerda con «esta iniciativa»).
    "Esta iniciativa fue incubada por su programa IFE Explora SUMMER 2022 y fue reconocida como uno de los diez mejores proyectos de la temporada.",
};

/** Bloque de contacto de la página (el formulario original tenía: Name, Email Address, Message). */
export const contacto = {
  ubicacion: "Lima – Perú",
  // Así figura en esta página; en content/site.ts está como +51 992 008 397.
  whatsapp: "(051) 992 008 397",
  correo: "incubaschool@cidedidactica.org",
  // TODO(Angel): formulario de contacto en sitio estático: ¿Formspree/Getform o mailto:? (BRIEF.md §4)
  campos: ["Nombre", "Correo electrónico", "Mensaje"],
};

// TODO(Angel): la página de Certificación Incuba School da 404. Pedir el contenido a Dante (CONTENT.md §2.7, §3).
export const certificacion = null;
