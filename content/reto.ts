// /impulso/reto (hub). Texto literal de https://cidedidactica.org/impulso/reto/ (modificada 2024-10-27).
import type { IdAliado } from "./aliados";
import { pendiente, type Bloque, type CifraPendiente, type Fuente, type Texto } from "./tipos";

export const fuentes: Fuente[] = [{ url: "https://cidedidactica.org/impulso/reto/", modificada: "2024-10-27" }];

export const encabezado = {
  titulo: "Reto Impulso",
  bajada: "Competencia Nacional de Innovación y Emprendimiento Escolar",
  logo: "marca/reto-impulso" as const,
};

export const queEs: { titulo: string; parrafos: Texto[] } = {
  titulo: "¿Qué es Reto Impulso?",
  parrafos: [
    [
      // Corrección (OK de Angel, 2B): se quita la coma suelta inicial del original («,Reto Impulso…»).
      "Reto Impulso es un espacio competitivo, pero también de aprendizaje, que congrega a jóvenes de secundaria de colegios públicos y privados de Lima y de todo el país. Desde su fundación, en Reto Impulso han participado ",
      pendiente("más de 100 instituciones educativas de 17 de las 26 regiones", "Alcance acumulado en conflicto (CONTENT.md §3).", "instituciones educativas de distintas regiones"),
      // Corrección (Fase 3): «esta competencias» → «esta competencia».
      " del Perú. A fin de lograr romper las barreras demográficas, y debido a los protocolos sanitarios, esta competencia se realiza de manera virtual.",
    ],
  ],
};

// TODO(Angel): ninguna de estas cifras se publica hasta tener las oficiales (CONTENT.md §3).
export const cifras: { valor: CifraPendiente; etiqueta: string; detalle: string }[] = [
  { valor: pendiente("+115", "Alcance acumulado en conflicto (CONTENT.md §3)."), etiqueta: "Colegios", detalle: "De 19 regiones (2020-23)" },
  { valor: pendiente("+780", "Alcance acumulado sin confirmar (CONTENT.md §3)."), etiqueta: "Participantes", detalle: "Entre docentes y alumnos" },
  {
    valor: pendiente("+3040", "Choca con «3652 docentes» capacitados solo en 2020 (Nosotros)."),
    etiqueta: "Personas capacitadas",
    // TODO(Angel): jerarquía antigua — «A través del programa formativo» (hoy Incuba School).
    detalle: "A través del programa formativo",
  },
];

export const porQueParticipar: { titulo: string; bloques: Bloque[] } = {
  titulo: "¿Por qué participar?",
  bloques: [
    { titulo: "Un espacio de aprendizaje en serio", texto: "Reto Impulso es la única competencia de emprendimiento nacional en la que puedes participar sin la necesidad de tener una idea de negocio bien definida; nosotros te acompañamos en su diseño." },
    { titulo: "Gratuidad e inclusión", texto: "Reto Impulso es un concurso de libre inscripción. Es decir, no necesitas recibir una invitación para participar. Asimismo, la inscripción, así como todas las capacitaciones para los concursantes, es gratis." },
    {
      titulo: "Espacio multicultural",
      texto: [
        "Tenemos el enorme placer de ser un concurso realmente nacional. Hemos llegado a ",
        pendiente("más del 80% de las regiones", "Alcance acumulado en conflicto (CONTENT.md §3).", "distintas regiones"),
        " del país. Ello permitirá que vivas una experiencia multicultural sin precedentes.",
      ],
    },
    { titulo: "Jurado de primer nivel", texto: "Procuramos que siempre nuestro panel de jueces esté compuesto por especialistas en innovación, emprendimiento escolar, y por CEOs de Startups y Pymes de Perú y el extranjero." },
  ],
};

/**
 * Bloque «RETO IMPULSO 2024» del hub. En el original es la edición vigente;
 * hoy (dic. 2026) ya no lo es.
 */
// TODO(Angel): ¿cuál es la edición vigente? ¿Hay V edición (2025/2026) y está abierta? (CONTENT.md §3)
export const edicionDestacada2024 = {
  titulo: "Reto Impulso 2024",
  // Corrección (OK de Angel, 2B): «sen encuentran» → «se encuentran».
  texto:
    "¡Ya pueden inscribirse a la cuarta edición de Reto Impulso! El cronograma, las bases, el formulario de registro y todos los demás detalles se encuentran a continuación:",
  enlace: { etiqueta: "Inscríbete aquí", href: "/impulso/reto/2024/" },
  auspicio: "Para esta edición, así como en la 3era, contamos con el apoyo de la Universidad Peruana de Ciencias Aplicadas como auspiciador estratégico.",
  auspiciador: "upc" satisfies IdAliado,
  // Foto de fondo «Campeones-2023-scaled.jpg»: en pendiente-consentimiento/ (menores).
  foto: null,
};

/**
 * Tarjetas «EDICIONES PASADAS». En el original, 2020 y 2021 llevan un texto de
 * relleno copiado del principio «Actualización» de Nosotros; no describe la
 * edición. No hay tarjeta para 2022.
 */
// TODO(Angel): texto de relleno en las tarjetas de ediciones pasadas. Pedir una línea por edición.
export const edicionesPasadas = {
  titulo: "Ediciones pasadas",
  textoDeRellenoOriginal:
    "Nuestros programas educativos y contenido académico están constantemente renovándose. Ello nos permite estar a la vanguardia de la educación en emprendimiento para adolescentes.",
};

export const contacto = {
  titulo: "Contacto",
  texto:
    // Corrección (Fase 3): «puede» → «puedes».
    "¿Te gustaría que IMPULSO realice una capacitación para tu colegio o evento académico? Recuerda que puedes contactarnos, en cualquier momento, escribiendo al correo impulso@cidedidactica.org",
};

// TODO(Angel): «Campeones 2023» en el hub vs pie «Campeones de Reto Impulso 2022 – UPC Campus San Miguel» en la página 2024. Pedir resultados 2022 y 2023.
