// /impulso/red. Texto literal de https://cidedidactica.org/impulso/red/ (modificada 2022-07-13).
import { pendiente, type Bloque, type CifraPendiente, type Enlace, type Fuente, type Texto } from "./tipos";

export const fuentes: Fuente[] = [{ url: "https://cidedidactica.org/impulso/red/", modificada: "2022-07-13" }];

export const encabezado = {
  titulo: "Red Impulso",
  bajada: "Comunidad escolar de aprendizaje sobre emprendimiento",
};

export const queEs: { titulo: string; parrafos: Texto[] } = {
  titulo: "¿Qué es la Red Impulso?",
  parrafos: [
    "La Red Impulso es una comunidad de aprendizaje conformada por colegios que desean promover una sólida cultura de innovación y emprendimiento. Nuestra Red permite que sus miembros puedan participar en actividades formativas y competitivas durante todo el año, de manera gratuita.",
    "La mayoría de nuestras actividades son virtuales, lo que permite que puedan incorporarse instituciones educativas de todo el país.",
  ],
};

// TODO(Angel): «8 colegios», «4 regiones» (y el detalle solo nombra Lima, Ancash y Piura) y «2 meses» están desactualizados (CONTENT.md §3).
export const cifras: { valor: CifraPendiente; etiqueta: string; detalle: string | CifraPendiente }[] = [
  { valor: pendiente("8", "Miembros de 2022; pedir lista vigente (CONTENT.md §3)."), etiqueta: "Colegios", detalle: "Públicos y privados" },
  {
    valor: pendiente("4", "Dice 4 regiones pero el detalle nombra 3; la lista de miembros suma 4 (con Arequipa)."),
    etiqueta: "Regiones del país",
    detalle: pendiente("Lima, Ancash y Piura", "Falta Arequipa respecto de la lista de miembros."),
  },
  { valor: pendiente("2", "«Meses desde el inicio de actividades»: desactualizado (CONTENT.md §3)."), etiqueta: "Meses", detalle: "Desde el inicio de actividades" },
];

export const principios: { titulo: string; bloques: Bloque[] } = {
  titulo: "Nuestros principios",
  bloques: [
    { titulo: "Autonomía e independencia", texto: "Ningún colegio miembro tiene obligación de estandarizar alguna actividad que realice. Asimismo, ninguna decisión que involucre a todos los miembros será condicionante para su permanencia, salvo que se decida así por consenso total." },
    { titulo: "Carácter no lucrativo", texto: "La membresía es gratuita, así como todas las actividades que realiza. Asimismo, en caso de que alguna actividad posea un costo de inscripción, no será condicionante para su permanencia. Ningún miembro puede lucrar con la imagen de la Red." },
    // Corrección (Fase 3): «todas la actividades» → «todas las actividades».
    { titulo: "Compromiso y solidaridad", texto: "Ser miembro implica comprometerse con los fines y los objetivos de la institución. Si bien participar en todas las actividades no es obligatorio, esperamos que los miembros puedan asistir a las que les sean posibles, a fin de mantener activa la Red." },
    { titulo: "Equidad", texto: "La Red Impulso permite a sus miembros tener las mismas oportunidades en los espacios de toma de decisiones, así como en las actividades académicas programadas. Además, siempre procuramos mantener espacios de consulta activos disponibles." },
    { titulo: "Cooperación", texto: "La RED IMPULSO sirve de apoyo y soporte a todos sus miembros en el desarrollo de sus actividades individuales y conjuntas, en la medida de sus posibilidades. Asimismo, promovemos que los miembros cooperen entre sí." },
    { titulo: "Apertura", texto: "Cualquier institución educativa, sin ninguna distinción, puede incorporarse a la RED IMPULSO, siempre y cuando comparta los principios de la misma, se comprometa a la consecución de sus objetivos y envíe su solicitud de anexión en el plazo establecido." },
  ],
};

/**
 * En el texto, «Reto Impulso» es un enlace. `enlace` indica el destino.
 */
export const porQueSerMiembro: { titulo: string; bloques: (Bloque & { enlace?: Enlace })[] } = {
  titulo: "¿Por qué ser miembro?",
  bloques: [
    {
      titulo: "Somos una red nacional",
      texto: "Las TICs nos permiten conectar a colegios de todas las regiones del país en nuestros eventos virtuales, al igual que lo hemos logrado con Reto Impulso.",
      // Corrección §0: el original enlazaba «www.cidedidactica.org/impulso/reto» sin protocolo (enlace roto). Ahora va a la ruta interna.
      enlace: { etiqueta: "Reto Impulso", href: "/impulso/reto/" },
    },
    {
      titulo: "Promovemos un espacio intercultural",
      texto: [
        // Corrección (Fase 3): «En evento pasados» → «En eventos pasados».
        "Nuestro alcance nacional nos permite generar un espacio intercultural. En eventos pasados, hemos logrado contar con colegios de ",
        pendiente("17 regiones", "Alcance acumulado en conflicto (CONTENT.md §3).", "distintas regiones"),
        ".",
      ],
    },
    { titulo: "Eventos académicos de calidad", texto: "Las alianzas estratégicas con las que contamos, y la experiencia obtenida durante estos años, nos permiten garantizar eventos de primer nivel." },
    {
      titulo: "Vinculación no contractual",
      // Corrección §0: «nos colegios» → «los colegios».
      texto: "Ser parte de la red no vincula legalmente a las instituciones educativas con la Red Impulso. El compromiso que los colegios asumen es simbólico.",
    },
  ],
};

// TODO(Angel): lista de miembros de 2022. Pedir la lista vigente (CONTENT.md §3).
export const miembros = {
  titulo: "Nuestros miembros",
  vigente: false,
  imagen: "red/miembros-2022" as const,
  texto: "Hasta la fecha, las instituciones educativas miembros de Impulso son las siguientes:",
  // Literal del párrafo original, separado en lista. Ortografía tal cual («Nº», «N°», «N86477»).
  lista: [
    "I.E. Nº 3071 Manuel Tobías García Cerrón (Puente Piedra, Lima)",
    "Colegio Santa Rosa de Chosica (Chosica, Lima)",
    "Colegio Nuestra Señora del Patrocinio (Rímac – Lima)",
    "I.E. N°1248 5 de Abril (Ate Vitarte – Lima)",
    "I.E. YMCA Abraham Valdelomar (Pueblo Libre – Lima)",
    "Colegio Vallesol (Piura – Piura)",
    "I.E N86477 Estenio Torres Ramos (Caraz – Ancash)",
    "CEBA Romeo Luna Victoria (Arequipa)",
  ],
};

export const noticias = {
  titulo: "Últimos eventos y noticias",
  texto: "Haz clic en las imágenes para más detalles:",
  // Mismos 2 posts que en /impulso/: ver content/noticias.ts.
};

export const enlacesDeInteres: { titulo: string; texto: string; enlaces: Enlace[] } = {
  titulo: "Enlaces de interés",
  texto:
    "A continuación, puedes revisar el reglamento de nuestra Red, nuestra charla informativa, nuestro calendario de actividades y el formato de solicitud para nuevos miembros:",
  // En el original eran tarjetas-imagen; las etiquetas son el texto de cada tarjeta.
  enlaces: [
    { etiqueta: "Reglamento", href: "https://drive.google.com/file/d/16FLm8b5qljlVR0X4YXr7MZOQwUP5N_Js/view" },
    { etiqueta: "Charla informativa", href: "https://youtu.be/hGpW2zVbu_w" },
    { etiqueta: "Calendario de actividades", href: "https://drive.google.com/file/d/1WcpbK1gS-Ahx6Lwoz2NevtRacKuek09J/view" },
    { etiqueta: "Formato de solicitud para nuevos miembros", href: "https://docs.google.com/document/d/1FgLtVBWWTGn2TGya5f19wrs4A_BfzwbB/edit" },
  ],
};

export const dudas = {
  titulo: "¿Tienes dudas?",
  texto: "Escríbenos a impulso@cidedidactica.org para poder esclarecer cualquier consulta.",
};
