// /impulso/formacion. Texto literal de:
//   https://cidedidactica.org/impulso/formacion/                               (modificada 2024-10-26)
//   https://cidedidactica.org/proyectos/impulso/jornadas-de-capacitacion/      (modificada 2021-05-23)
// Los títulos, fechas y ponentes de los webinars solo existían dentro de las
// miniaturas: están TRANSCRITOS.
import type { ClaveImagen } from "./imagenes";
import type { Fuente } from "./tipos";

export const fuentes: Fuente[] = [
  { url: "https://cidedidactica.org/impulso/formacion/", modificada: "2024-10-26" },
  { url: "https://cidedidactica.org/proyectos/impulso/jornadas-de-capacitacion/", modificada: "2021-05-23" },
];

export const titulo = "Formación y capacitación";

export type Webinar = {
  titulo: string;
  /** Tal como aparece en la miniatura (el año, 2020, va implícito). */
  fecha: string;
  horario: string;
  /** Rótulo de la miniatura: «Webinar gratuito» o «Taller virtual gratuito». */
  tipo: string;
  ponentes: string | null;
  dirigidoA: string[];
  /** Grabación en Facebook (enlace de /impulso/formacion/). */
  href: string;
  /** null = la miniatura tiene fotos de personas en un aula: pendiente de consentimiento. */
  imagen: ClaveImagen | null;
};

export const webinars2020: { titulo: string; texto: string; lista: Webinar[] } = {
  titulo: "Webinars 2020",
  texto: "A continuación, podrás revisar las capacitaciones que realizamos durante 2020:",
  lista: [
    {
      titulo: "5 lecciones sobre gestión y emprendimiento en tiempos del COVID-19",
      fecha: "Domingo 26 de abril",
      horario: "De 5 a 7 PM",
      tipo: "Taller virtual gratuito",
      ponentes: null,
      dirigidoA: ["Educación para el trabajo", "Gestión", "Economía"],
      href: "https://www.facebook.com/watch/live/?v=896808924096283",
      imagen: null,
    },
    {
      titulo: "Cómo formalizar pequeños emprendimientos",
      fecha: "Sábado 23 de mayo",
      horario: "De 5 a 7 PM",
      tipo: "Webinar gratuito",
      ponentes: "Por Renato Caballero, Administración y Finanzas, Universidad ESAN",
      dirigidoA: ["Docentes de EPT", "Docentes de gestión", "Especialistas de UGEL", "Estudiantes de educación"],
      href: "https://www.facebook.com/watch/live/?v=536624950338568",
      imagen: "formacion/webinars-2020/02-como-formalizar",
    },
    {
      titulo: "Uso de Facebook para pequeños emprendimientos",
      fecha: "Domingo 31 de mayo",
      horario: "De 5 a 7 PM",
      tipo: "Webinar gratuito",
      ponentes: "Por Claudia Llona, Administración y Marketing, Universidad ESAN",
      dirigidoA: ["Docentes de EPT", "Docentes de gestión", "Especialistas de UGEL", "Estudiantes de educación"],
      href: "https://www.facebook.com/watch/live/?v=569121220675766",
      imagen: "formacion/webinars-2020/03-uso-de-facebook",
    },
    {
      titulo: "Microimportaciones para pequeños emprendimientos",
      fecha: "Domingo 7 de junio",
      horario: "De 5 a 7 PM",
      tipo: "Webinar gratuito",
      ponentes: "Por Dante León, Economía y Negocios Internacionales, Universidad ESAN",
      dirigidoA: ["Docentes de EPT", "Docentes de gestión", "Especialistas de UGEL", "Estudiantes de educación"],
      href: "https://www.facebook.com/watch/live/?v=251212362813524",
      imagen: "formacion/webinars-2020/04-microimportaciones",
    },
    {
      titulo: "Cómo administrar tus créditos en esta cuarentena",
      fecha: "Sábado 20 de junio",
      horario: "De 5 a 7 PM",
      tipo: "Webinar gratuito",
      ponentes: "Por Renato Caballero, Administración y Finanzas, Universidad ESAN",
      dirigidoA: ["Docentes de EPT, gestión", "Especialistas de UGEL", "Estudiantes de educación", "Público en general"],
      href: "https://www.facebook.com/watch/live/?v=251315729497605",
      imagen: "formacion/webinars-2020/05-administrar-creditos",
    },
    {
      titulo: "Cómo presupuestar pequeños emprendimientos",
      fecha: "Domingo 12 de julio",
      horario: "De 5 a 7 PM",
      tipo: "Webinar gratuito",
      ponentes: "Por Dante León Saavedra, Economía y Negocios Internacionales",
      dirigidoA: ["Docentes de EPT, gestión", "Especialistas de UGEL", "Estudiantes de educación"],
      href: "https://www.facebook.com/watch/live/?v=563162194349237",
      imagen: "formacion/webinars-2020/06-presupuestar",
    },
    {
      titulo: "Lecciones sobre derecho laboral que debemos enseñar desde la secundaria",
      fecha: "Domingo 19 de julio",
      horario: "De 5 a 7 PM",
      tipo: "Webinar gratuito",
      ponentes: "Por Christian Montero, Abogado Laboralista (PUCP), Director General de CIDE DIDÁCTICA",
      dirigidoA: ["Docentes de EPT, gestión", "Especialistas de UGEL", "Estudiantes de educación"],
      href: "https://www.facebook.com/watch/live/?v=634483600502621",
      imagen: "formacion/webinars-2020/07-derecho-laboral",
    },
    {
      titulo: "Elaboración de lienzo canvas para emprendimientos escolares",
      fecha: "Domingo 16 de agosto",
      horario: "De 5 a 7 PM",
      tipo: "Webinar gratuito",
      ponentes: "Por Claudia Llona, Administración y Marketing, Universidad ESAN",
      dirigidoA: ["Docentes de EPT, gestión", "Especialistas de UGEL", "Estudiantes de educación"],
      href: "https://www.facebook.com/watch/live/?v=621225738526349",
      imagen: "formacion/webinars-2020/08-lienzo-canvas",
    },
    {
      titulo: "Elaboración de lienzo Lean Canvas y diferencias con el lienzo canvas",
      fecha: "Domingo 6 de septiembre",
      horario: "De 5 a 7 pm",
      tipo: "Webinar gratuito",
      ponentes: "Por Dante León, Staff Académico Programa Impulso",
      dirigidoA: ["Docentes de EPT, gestión y afines.", "Estudiantes de educación.", "Especialistas de UGEL."],
      href: "https://www.facebook.com/watch/live/?v=240444563929504",
      imagen: "formacion/webinars-2020/09-lean-canvas",
    },
    {
      titulo: "El ABC ambiental para mypes y microemprendimientos",
      fecha: "Domingo 20 de septiembre",
      horario: "De 5 a 7 pm",
      tipo: "Webinar gratuito",
      ponentes: "Por Sofía Pacheco y Leslie Terrones",
      dirigidoA: ["Docentes de EPT, gestión y afines", "Estudiantes de educación.", "Especialistas de UGEL"],
      href: "https://www.facebook.com/watch/live/?v=2661210954118088",
      imagen: "formacion/webinars-2020/10-abc-ambiental",
    },
  ],
};

export const jornadasDeCapacitacion = {
  titulo: "Jornadas de capacitación",
  texto:
    "Estimada comunidad, a continuación les dejamos todos los webinars de Impulso organizados por orden cronológico. Pueden ingresar haciendo clic en cada imagen:",
  // Misma lista que webinars2020 (los enlaces de esa página son /109490780661698/videos/<id>, mismo vídeo).
};

/** En el original la sección existe pero está vacía. */
// TODO(Angel): «Eventos académicos 2022» está vacía en el original. ¿Hay eventos de 2022 en adelante para poner aquí?
export const eventosAcademicos2022 = {
  titulo: "Eventos académicos 2022",
  texto: "Aquí podrás encontrar los talleres, webinars y entrevistas que realizaremos durante 2022:",
  lista: [] as const,
};

/** Talleres de Reto Impulso 2022: ver content/ediciones.ts (edición 2022, «Talleres de capacitación»). */
export const talleresReto2022 = { slugEdicion: "2022" as const };

export const contacto = {
  titulo: "Contacto",
  texto:
    // Corrección (Fase 3): «puede» → «puedes».
    "¿Te gustaría que IMPULSO realice una capacitación para tu colegio o evento académico? Recuerda que puedes contactarnos, en cualquier momento, escribiendo al correo impulso@cidedidactica.org",
};
