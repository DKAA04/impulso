// /nosotros. Texto literal de https://cidedidactica.org/impulso/nosotros/ (modificada 2022-05-18).
// Datos de CIDE Didáctica y Metadidactas: docs/CONTENT.md §1 (resumen, no hay página fuente literal).
import { pendiente, type Bloque, type Fuente, type Persona, type Texto } from "./tipos";

export const fuentes: Fuente[] = [{ url: "https://cidedidactica.org/impulso/nosotros/", modificada: "2022-05-18" }];

export const titulo = "¿Quiénes somos?";

export const historia = {
  titulo: "Historia",
  imagen: "nosotros/reconocimiento-municipalidad-lima" as const,
  parrafos: [
    // TODO(Angel): jerarquía antigua — «El Programa IMPULSO, una iniciativa de la ONG CIDE Didáctica…».
    // Corrección (Fase 3): «públicos, privados» → «públicos y privados».
    "El Programa IMPULSO, una iniciativa de la ONG CIDE Didáctica, surge de la necesidad de promover el emprendimiento y la innovación en colegios públicos y privados de Lima y el interior del país. Nace como iniciativa en 2019, cuando CIDE DIDÁCTICA colaboró con la FASE I (capacitación docente) del Concurso Lima Emprende, de la Municipalidad de Lima Metropolitana.",
    [
      "En 2020, capacitamos a ",
      pendiente("miles de docentes (3652)", "Cifra de alcance en conflicto: el hub del Reto dice +3040 personas capacitadas en total (CONTENT.md §3).", "docentes"),
      // Corrección (Fase 3): «nuestros ciclo» → «nuestro ciclo».
      " a través de nuestro ciclo de webinars, y organizamos un concurso nacional de emprendimiento escolar en el que participaron ",
      pendiente("53 equipos de 19 regiones", "Alcance 2020 en conflicto (CONTENT.md §3).", "equipos de distintas regiones"),
      " del país. En 2021, organizamos un curso gratuito sobre emprendimiento donde participaron ",
      pendiente("más de 700 docentes", "Cifra de alcance sin confirmar (CONTENT.md §3).", "docentes"),
      " y lanzamos la segunda edición de Reto Impulso, que convocó a ",
      pendiente("más de 40 colegios de 17 regiones", "Alcance 2021 en conflicto: la página de 2021 dice 45 inscritos de 14 regiones (CONTENT.md §3).", "colegios de distintas regiones"),
      " de Perú. ",
      // TODO(Angel): «Para este 2022, tenemos muchas novedades.» está desactualizado. ¿Texto nuevo? En producción se omite.
      pendiente("Para este 2022, tenemos muchas novedades.", "Frase desactualizada (habla de 2022).", ""),
    ],
  ] satisfies Texto[],
};

export const misionVision = {
  titulo: "Misión y visión",
  mision: "Servir como plataforma de capacitación y networking sobre emprendimiento e innovación a nivel escolar en Lima y todas las regiones del país.",
  // TODO(Angel): la visión apunta a 2025 (CONTENT.md §3). Pedir texto nuevo a Dante; no publicar esta.
  vision: pendiente(
    "Convertirnos, en 2025, en una de las organizaciones referentes de la enseñanza de emprendimiento e innovación, a nivel escolar, en América Latina.",
    "Visión con meta a 2025, desactualizada (CONTENT.md §3).",
  ),
};

export const principios: { titulo: string; bloques: Bloque[] } = {
  titulo: "Principios",
  bloques: [
    // Corrección (Fase 3): «En impulso» → «En Impulso» (nombre propio) y doble espacio en «emprendimiento  e».
    { titulo: "Inclusión", texto: "En Impulso estamos comprometidos en hacer llegar la educación en emprendimiento e innovación a todos los rincones del país, para ello, eliminamos la barrera de costos y de infraestructura." },
    { titulo: "Actualización", texto: "Nuestros programas educativos y contenido académico están constantemente renovándose. Ello nos permite estar a la vanguardia de la educación en emprendimiento para adolescentes." },
    { titulo: "Comunidad", texto: "Buscamos generar un espacio de interacción y cooperación, a través de nuestra Red Impulso, cuya membresía es gratuita, y está disponible para colegios públicos y privados." },
    { titulo: "Práctica", texto: "El contenido de nuestras capacitaciones es 100% práctico, enfocado a aprovechar lo aprendido en la implementación y gestión de pequeños emprendimientos escolares en su etapa inicial." },
    { titulo: "Experiencia", texto: "Buscamos generar interacción entre nuestra red y la comunidad de emprendedores en América Latina, a través de entrevistas, conversatorios y otros espacios que potencian la formación de los estudiantes." },
    // El original termina en coma («…en nuestros programas,»): se deja literal.
    { titulo: "RR.SS.", texto: "Al ser Impulso una iniciativa de la ONG CIDE Didáctica, la responsabilidad social empresarial juega un rol fundamental, tanto en nuestro modelo, como en la educación impartida en nuestros programas," },
  ],
};

export const ejesTransversales: { titulo: string; intro: string; bloques: Bloque[] } = {
  titulo: "Ejes transversales",
  intro:
    "Nosotros sabemos que los adolescentes emprendedores de hoy, son los empresarios del mañana. Por ello, estamos convencidos de que la enseñanza del emprendimiento no solo implica el uso de técnicas y metodologías, sino también los siguientes principios:",
  bloques: [
    { titulo: "Responsabilidad tributaria", texto: "Ser conscientes de que un empresario debe cumplir con las obligaciones tributarias, no solo por las consecuencias negativas que implica no hacerlo, sino porque con ello colabora con el progreso del país, es vital en la formación de jóvenes emprendedores." },
    { titulo: "Responsabilidad laboral", texto: "Cuando sus iniciativas se conviertan en empresas, será necesario contratar empleados. Un adecuado entendimiento de los derechos laborales y de la importancia de hacer cumplir los mismos, es importante para emprender éticamente." },
    {
      titulo: "Responsabilidad medioambiental",
      // Corrección §0: «respresarial» → «empresarial».
      texto: "Todo emprendedor debe conocer que el ser humano tiene el deber de preservar su entorno, evitando o reduciendo el impacto ambiental de su actividad empresarial. Para ello, deberá conocer la normativa medioambiental vigente.",
    },
    { titulo: "Cultura previsional", texto: "Los jóvenes emprendedores deben ser conscientes de que llegará el momento de jubilarse, y que para ello necesitarán una pensión que les garantice seguridad social. Por ello, es crucial que aprendan el funcionamiento de la ONP y AFPs." },
    // Corrección (Fase 3): «de su empresas» → «de sus empresas».
    { titulo: "Sensibilidad comunitaria", texto: "Los empresarios que necesita el país, deben estar comprometidos, no solo con el progreso de sus empresas y sus empleados, sino también con el desarrollo de la comunidad en donde desarrollan sus actividades." },
    { titulo: "Cultura financiera", texto: "Resulta fundamental que nuestros emprendedores comprendan cómo funciona el sistema financiero, a fin de que puedan aprovechar sus beneficios. Esto, debe ir acompañado de un sólido conocimiento sobre finanzas personales." },
  ],
};

// TODO(Angel): equipo de 2022. Falta Angel Aparicio (codirector) y puede haber cambios (CONTENT.md §3).
// No publicar hasta tener el equipo vigente con fotos y roles.
export const equipoDirectivo2022: { titulo: string; personas: Persona[]; vigente: false } = {
  titulo: "Equipo directivo",
  vigente: false,
  personas: [
    { nombre: "Dante León", rol: "Director General", respaldo: "nosotros/equipo/dante-leon" },
    { nombre: "Antonella Luque", rol: "Directora de Imagen y Alianzas Estratégicas", respaldo: "nosotros/equipo/antonella-luque" },
    { nombre: "Nicole Poma", rol: "Directora de Reto Impulso", respaldo: "nosotros/equipo/nicole-poma" },
    { nombre: "Claudia Llona", rol: "Directora de Gestión de Talento", respaldo: "nosotros/equipo/claudia-llona" },
  ],
};

export const contacto = {
  titulo: "Contacto",
  texto:
    // Corrección (Fase 3): «puede contactarnos» → «puedes contactarnos» (tuteo del resto de la frase).
    "¿Te gustaría que IMPULSO realice una capacitación para tu colegio o evento académico? Recuerda que puedes contactarnos, en cualquier momento, escribiendo al correo impulso@cidedidactica.org",
};

/**
 * CIDE Didáctica y Metadidactas. No hay página fuente que copiar literal:
 * son datos de docs/CONTENT.md §1, que es un resumen.
 */
// TODO(Angel): pedir a Dante un párrafo institucional de CIDE Didáctica y Metadidactas para publicar.
export const organizacion = {
  cide: {
    nombre: "CIDE Didáctica",
    nombreCompleto: "Centro de Investigación para el Desarrollo Educativo",
    logo: "marca/cide-didactica" as const,
    // La portada de cidedidactica.org devuelve 404 (dic. 2026); se enlaza «Quiénes somos», que responde.
    href: "https://cidedidactica.org/quienes-somos/",
  },
  metadidactas: { nombre: "Metadidactas", href: "https://www.metadidactas.org/" },
};
