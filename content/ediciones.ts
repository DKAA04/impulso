// /impulso/reto/[edicion]: una plantilla, cuatro ediciones (I 2020, II 2021, III 2022, IV 2024).
// Texto literal de las páginas del sitio viejo (ver `fuentes` de cada edición).
// Cronogramas, finalistas y ganadores que solo existían como imagen están
// TRANSCRITOS; la imagen queda como respaldo en `imagen`.
// Fotos con estudiantes: en pendiente-consentimiento/ (no se usan). Solo se
// nombra colegio y proyecto, nunca estudiantes.
import type { IdAliado } from "./aliados";
import type { ClaveImagen, ClaveRespaldo } from "./imagenes";
import { pendiente, type Enlace, type Fuente, type HitoCronograma, type Persona, type Texto, type Video } from "./tipos";

export type SlugEdicion = "2020" | "2021" | "2022" | "2024";

export type Finalista = { colegio: string; region: string; proyecto?: string };
export type Ganador = { premio: string; colegio: string; proyecto: string; region: string; respaldo?: ClaveRespaldo };

export type Edicion = {
  slug: SlugEdicion;
  numero: "I" | "II" | "III" | "IV";
  anio: number;
  titulo: string;
  bajada?: string;
  fuentes: Fuente[];
  avisos?: Texto[];
  organizacion?: { texto: string; logos: ClaveImagen[] };
  presentacion: { titulo: string; parrafos: Texto[]; respaldo?: ClaveRespaldo };
  aspectosGenerales?: { titulo: string; parrafos: Texto[] };
  cronograma: {
    titulo: string;
    intro: Texto[];
    /** Transcrito de la imagen. El año va implícito (`anio` de la edición). */
    hitos: HitoCronograma[];
    /** Imagen original del cronograma (fuera de public/). */
    respaldo: ClaveRespaldo;
    nota?: Texto;
  };
  inscripciones?: {
    titulo: string;
    parrafos: Texto[];
    preguntas?: string[];
    tutorial?: Video;
    cierre?: Texto;
    enlaces: Enlace[];
  };
  aliados: { titulo: string; texto?: string; grupos: { rol?: string; ids: IdAliado[] }[] };
  videos?: { titulo: string; texto: string; videos: Video[] }[];
  clasificados?: { texto: Texto; regiones?: { region: string; cantidad?: number }[]; respaldo?: ClaveRespaldo };
  finalistas?: { titulo: string; texto?: Texto; lista: Finalista[]; respaldo?: ClaveRespaldo };
  ganadores: { titulo: string; texto: string; lista: Ganador[] } | null;
  equipo?: { titulo: string; texto: string; personas: Persona[] };
  /** Vacía hasta confirmar consentimiento (fotos con menores). */
  galeria: ClaveImagen[];
  contacto: string;
};

const CONTACTO = "Recuerda que puedes contactarnos, en cualquier momento, escribiendo al correo impulso@cidedidactica.org";

const yt = (id: string, titulo: string): Video => ({ titulo, url: `https://www.youtube.com/watch?v=${id}`, youtubeId: id });

/* ───────────────────────────── I · 2020 ───────────────────────────── */

const edicion2020: Edicion = {
  slug: "2020",
  numero: "I",
  anio: 2020,
  titulo: "Reto Impulso 2020",
  fuentes: [
    { url: "https://cidedidactica.org/impulso/reto/primera-edicion/", modificada: "2022-05-16" },
    { url: "https://cidedidactica.org/reto-impulso-20201/", modificada: "2021-05-27" },
  ],
  presentacion: {
    titulo: "Presentación",
    parrafos: [
      "Según el Índice Mundial de Innovación 2019 (OMPI), Perú es uno de los 5 países más innovadores de Latinoamérica. Sumado a ello, un estudio del Global Entrepreneurship Monitor (GEM) y ESAN sitúan a Perú como el país con mayor espíritu emprendedor de la región.",
      "Lamentablemente, según el Blog de la Fundación Romero, el 75% de los emprendimientos peruanos fracasan antes de los 4 años y casi el 50% fracasa antes de cumplir un año. Estas cifras nos muestran que, pese a que somos un país con gran capital humano para la innovación y el emprendimiento, la mayoría de emprendedores peruanos no se encuentran capacitados para asumir el reto de liderar sus negocios.",
      "En nuestro país, según el MINEDU (2018), solo 3 de cada 10 jóvenes acceden a educación superior (técnica o universitaria); si queremos enseñar emprendimiento, es necesario que esto se haga desde la escuela.",
      // TODO(Angel): jerarquía antigua — «El PROGRAMA IMPULSO nace…».
      // Corrección (OK de Angel, 2B): «COMPENTENCIA» → «COMPETENCIA».
      "El PROGRAMA IMPULSO nace para contribuir a la reducción de esta problemática social. En ese sentido, en 2020 lanzamos la primera edición de uno de nuestros proyectos más importantes; RETO IMPULSO – COMPETENCIA NACIONAL DE INNOVACIÓN Y EMPRENDIMIENTO ESCOLAR.",
    ],
  },
  aspectosGenerales: {
    titulo: "Aspectos generales",
    parrafos: [
      [
        // Corrección (Fase 3): doble espacio.
        "RETO IMPULSO es una competencia de emprendimiento e innovación escolar, dirigida a colegios públicos, privados y de administración mixta, de Lima y el interior del país. Durante esta primera edición, participaron ",
        pendiente("casi 400 estudiantes y docentes, de 53 colegios de 19 regiones", "Alcance 2020 en conflicto (CONTENT.md §3).", "estudiantes y docentes de colegios de distintas regiones"),
        " del país.",
      ],
      // De la página de convocatoria (/reto-impulso-20201/).
      // TODO(Angel): jerarquía antigua — «IMPULSO, un programa de CIDE DIDÁCTICA».
      "Esta primera edición se encuentra coorganizada por IMPULSO, un programa de CIDE DIDÁCTICA (www.cidedidactica.org).",
      "Pueden participar en el concurso estudiantes de 4to a 5to de secundaria (IB, Bachillerato Alemán, Bachillerato Italiano). Los equipos están conformados por un mínimo de 3 estudiantes y 1 docente, y por un máximo de 5 estudiantes y 2 docentes. Los docentes podrán ser de cualquier especialidad.",
      [
        "Las inscripciones deberán ser realizadas por el o uno de los docentes responsables. Cada institución podrá presentar hasta 2 equipos. Las inscripciones estarán disponibles desde la publicación del presente reglamento hasta el ",
        pendiente("15 de octubre (hasta las 11:59 PM)", "Fecha de inscripción 2020 en conflicto: 15 oct (página) vs 26 sep (avisos UGEL) (CONTENT.md §3).", "cierre de inscripciones"),
        ".",
      ],
    ],
  },
  cronograma: {
    titulo: "Cronograma del concurso",
    intro: ["El evento se desarrolló de manera virtual acorde al siguiente cronograma:"],
    // Transcrito de Cronograma.png (2020/09, «actualizado») = Cronograma-1.png (2021/05): idénticos.
    hitos: [
      { fecha: pendiente("15/10", "Fecha de inscripción 2020 en conflicto (CONTENT.md §3)."), evento: "Cierre de inscripciones" },
      { fecha: "17/10", evento: "Anuncio de clasificados a la Fase II" },
      { fecha: "18/10", evento: "Capacitación para clasificados" },
      { fecha: "25/10", evento: "Límite de envío de Lienzo Lean Canvas" },
      { fecha: "28/10", evento: "Anuncio de finalistas" },
      { fecha: "02/11", evento: "Capacitación para finalistas" },
      { fecha: "07/11", evento: "Gran Final" },
      { fecha: "14/11", evento: "Reunión de coordinación con los ganadores" },
    ],
    respaldo: "reto/2020/cronograma",
  },
  inscripciones: {
    titulo: "Formulario de registro",
    parrafos: [
      "Antes de completar el formulario, es necesario leer detenidamente las bases que aparecen al final de esta página. En el formulario, se le preguntará lo siguiente, respecto a su idea de negocio:",
    ],
    preguntas: [
      "Describa brevemente su producto o servicio.",
      "¿Quiénes son sus posibles consumidores? (Cliente potencial)",
      "¿Existe competencia para su producto actualmente? De existir, ¿cuál es?",
      // Corrección (Fase 3): «de la empresas» → «de las empresas».
      "Considerando la etapa inicial de las empresas: ¿Cuánto podría costar producir una unidad del producto (o del servicio)?",
      "¿En cuánto venderían una unidad del producto (o servicio)?",
      "¿Cuánto dinero se necesitaría como mínimo para implementar su idea de negocio? Indique un estimado en soles.",
      "De contar con el dinero, ¿en cuánto tiempo se podría implementar el negocio?",
      "Si tu producto tiene éxito en el lanzamiento, ¿cuáles serían tus estrategias de crecimiento a mediano y a largo plazo?",
      "Anexe a continuación el enlace de su publicidad (video, afiche, documento o ppt). Revisar más detalles en las bases*",
    ],
    tutorial: yt("c7nH-heA2TY", "Cómo Inscribirse a Reto Impulso"),
    cierre:
      "A continuación, les dejamos el formulario de inscripción (que debe ser llenado por uno de los docentes responsables) y las bases del concurso (si se enviará a 2 equipos, deberán completar el formulario 2 veces):",
    // Corrección §0: en el original eran imágenes «DEBATE-DE-MUESTRA-VIRTUAL-EN-WSDC» (restos de otro evento); aquí son enlaces de texto.
    enlaces: [
      { etiqueta: "Bases de la competencia", href: "https://drive.google.com/file/d/1SB1ZmWpEmLgxEwDuLR0THtDyA25CC7PP/view" },
      { etiqueta: "Formulario de inscripción de equipos", href: "https://forms.gle/nuCtwL2HPKKyqWe18" },
    ],
  },
  aliados: {
    titulo: "Instituciones aliadas",
    texto: "Las siguientes instituciones colaboraron con la realización de Reto Impulso:",
    // Roles transcritos del pie de las tarjetas de ganadores 2020 («Organiza / Auspicia / Con el apoyo de»). Organiza: CIDE Didáctica.
    grupos: [
      { rol: "Auspicia", ids: ["sbs", "ormiga", "gremioPequenaEmpresa", "incubadora1551"] },
      { rol: "Con el apoyo de", ids: ["pecap", "sunat", "hubUdep"] },
    ],
  },
  clasificados: {
    texto: [
      "Luego de la primera fase, clasificaron ",
      pendiente("30 colegios", "El mapa de clasificados por región suma 27, no 30.", "varios colegios"),
      " a la segunda etapa, de los cuales, solo 10 clasificaron a la fase final:",
    ],
    // Transcrito del mapa «¿De qué regiones provienen los clasificados a la segunda fase de Reto Impulso?».
    regiones: [
      { region: "Tumbes", cantidad: 1 },
      { region: "Piura", cantidad: 1 },
      { region: "Lambayeque", cantidad: 1 },
      { region: "La Libertad", cantidad: 1 },
      { region: "Cajamarca", cantidad: 3 },
      { region: "Ancash", cantidad: 3 },
      { region: "Pasco", cantidad: 1 },
      { region: "Lima Provincias", cantidad: 1 },
      { region: "Lima Metropolitana", cantidad: 1 },
      { region: "Junín", cantidad: 2 },
      { region: "Cusco", cantidad: 1 },
      { region: "Ayacucho", cantidad: 5 },
      { region: "Puno", cantidad: 2 },
      { region: "Arequipa", cantidad: 2 },
      { region: "Moquegua", cantidad: 1 },
      { region: "Tacna", cantidad: 1 },
    ],
    respaldo: "reto/2020/clasificados-por-region",
  },
  finalistas: {
    titulo: "Finalistas",
    lista: [
      { colegio: "Colegio Bolivariano", region: "Cusco" },
      { colegio: "I.E.E. Bartolomé Herrera", region: "Lima Metropolitana" },
      { colegio: "I.E. Nuestra Señora del Patrocinio", region: "Junín" },
      { colegio: "I.E. 1044 María Reiche Newmann", region: "Lima Metropolitana" },
      { colegio: "I.E. General Córdova de Vilcas Huamán", region: "Ayacucho" },
      { colegio: "Colegio San Juan", region: "Piura" },
      { colegio: "Colegio Robert Cagne", region: "Moquegua" },
      // TODO(Angel): «Romero» aquí; en la Red figura «CEBA Romeo Luna Victoria». ¿Cuál es el nombre correcto?
      { colegio: "CEBA Romero Luna Victoria", region: "Arequipa" },
      { colegio: "COAR Arequipa", region: "Arequipa" },
      { colegio: "I.E. María Asunción Galindo", region: "Puno" },
    ],
  },
  ganadores: {
    titulo: "Ganadores",
    texto: "A continuación, podrán conocer a los ganadores de nuestra primera edición:",
    // Transcrito de las 4 tarjetas (2021/05/123653370…, 123435495…, 123546054…, 123712905…).
    // Los nombres de colegio van como en la tarjeta («Gagne»), aunque la lista de finalistas dice «Cagne».
    lista: [
      { premio: "1er lugar", colegio: "General Cordova de Vilcashuaman", proyecto: "Lejía de ceniza y alcohol natural", region: "Ayacucho", respaldo: "reto/2020/primer-lugar" },
      { premio: "2do lugar", colegio: "IES Maria Asunción Galindo", proyecto: "Healthy Life", region: "Puno", respaldo: "reto/2020/segundo-lugar" },
      { premio: "3er lugar", colegio: "Colegio Robert Gagne", proyecto: "Easyorder", region: "Moquegua", respaldo: "reto/2020/tercer-lugar" },
      { premio: "Premio Ormiga", colegio: "Colegio San Juan", proyecto: "Perfume desinfectante Paraíso Sanqueño", region: "Piura", respaldo: "reto/2020/premio-ormiga" },
    ],
  },
  // TODO(Angel): equipo organizador de 2020 (adultos). ¿Se publica en la página de la edición? Falta la foto de Dante (la URL original no descarga).
  equipo: {
    titulo: "Nuestro equipo",
    texto:
      "Para que Reto Impulso sea gratuito y de alcance nacional, se requiere de mucho talento y entrega. Por eso es importante reconocer el esfuerzo de nuestro equipo, conformado por estudiantes y profesionales de diversas ramas del conocimiento. Conócelos:",
    personas: [
      { nombre: "Daria Paula Cabezas Barreda", rol: "Comunicación Audiovisual – Toulouse Lautrec", respaldo: "reto/2020/equipo/daria-cabezas" },
      { nombre: "Renato Caballero Esteban", rol: "Administración y Finanzas – Universidad ESAN", respaldo: "reto/2020/equipo/renato-caballero" },
      { nombre: "Abril La Forgia Flórez", rol: "Administración – Universidad de Lima", respaldo: "reto/2020/equipo/abril-la-forgia" },
      { nombre: "Dante León Saavedra", rol: "Economía y Negocios Internacionales – Universidad ESAN" },
      { nombre: "Ximena Falckenheiner Cardenas", rol: "Derecho – Universidad Peruana de Ciencias Aplicadas", respaldo: "reto/2020/equipo/ximena-falckenheiner" },
      { nombre: "Claudia Llona Zapata", rol: "Administración y Marketing – Universidad ESAN", respaldo: "reto/2020/equipo/claudia-llona" },
    ],
  },
  galeria: [],
  contacto: CONTACTO,
};

/* ───────────────────────────── II · 2021 ───────────────────────────── */

const edicion2021: Edicion = {
  slug: "2021",
  numero: "II",
  anio: 2021,
  titulo: "Reto Impulso 2021",
  bajada: "Edición Bicentenario",
  fuentes: [{ url: "https://cidedidactica.org/impulso/reto/segunda-edicion/", modificada: "2022-05-16" }],
  presentacion: {
    titulo: "Presentación",
    respaldo: "reto/2021/presentacion",
    parrafos: [
      "La segunda edición de Reto Impulso, recibió el respaldo institucional del Proyecto Bicentenario y también con el apoyo de SUNAT y la SBS.",
      [
        "Esta edición contó con la participación de ",
        pendiente("45 inscritos de 14 regiones", "Alcance 2021 en conflicto: Nosotros dice «más de 40 colegios de 17 regiones» (CONTENT.md §3).", "equipos de distintas regiones"),
        " del país. La categoría principal del curso no tuvo ninguna temática en especial, por lo que pudieron participar emprendimientos sobre diversos sectores. El único requisito que cumplieron los proyectos es no haber sido premiados por concursos similares. Adicionalmente, en el marco de los 200 años de independencia, se realizó la categoría «Emprendedores del Bicentenario» que buscaba premiar proyectos culturales que difunden nuestro patrimonio. La participación en esta categoría fue opcional.",
      ],
    ],
  },
  // Transcrito del afiche Retoimpulso2021.jpg.
  // TODO(Angel): el afiche dice preinscripciones hasta el 5 de octubre y charlas el 10 y 25 de septiembre; el cronograma dice cierre de preinscripciones 10/10 y charla 29/10. ¿Cuál vale?
  avisos: [
    // «SEGUNDA EDICIÓN» del afiche se omite: ya es el subtítulo de la página.
    "Dirigido a estudiantes de 3ero, 4to y 5to de secundaria de colegios de todo el Perú.",
    [pendiente("Preinscripciones hasta el 5 de octubre.", "Choca con el cronograma (cierre de preinscripciones 10/10).")],
    [pendiente("Charlas informativas: 10 y 25 de septiembre por Facebook a las 7 pm.", "Choca con el cronograma (charla informativa 29/10).")],
  ],
  cronograma: {
    titulo: "Etapas del concurso",
    intro: ["RETO IMPULSO Edición Bicentenario se desarrolló en dos fases. El evento se desarrolló de manera virtual acorde al siguiente cronograma:"],
    // Transcrito de FASES-RETO-IMPULSO.png (2022/05).
    hitos: [
      { fecha: "27/08", evento: "Inicio de preinscripción" },
      { fecha: pendiente("10/10", "El afiche de 2021 dice «Preinscripciones hasta el 5 de octubre»."), evento: "Cierre de preinscripciones" },
      { fecha: "11/10", evento: "Inicio de inscripciones" },
      { fecha: pendiente("29/10", "El afiche de 2021 dice «Charlas informativas: 10 y 25 de septiembre»."), evento: "Charla informativa" },
      { fecha: "10/11", evento: "Cierre de inscripciones" },
      { fecha: "Del 11/11 al 27/11", evento: "Talleres y Mentorías grupales" },
      { fecha: "27/11", evento: "Cierre de inscripción extemporánea" },
      { fecha: "28/11", evento: "Entrega de modelo de negocio" },
      { fecha: "29/11", evento: "Anuncio de finalistas" },
      { fecha: "01/12", evento: "Taller de preparación de finalistas" },
      { fecha: "11/12", evento: "Fase final" },
      { fecha: "Del 13/12 al 22/12", evento: "Entrega de premio" },
    ],
    respaldo: "reto/2021/cronograma",
  },
  aliados: {
    titulo: "Instituciones aliadas",
    texto: "Las siguientes instituciones colaboraron con la realización de Reto Impulso:",
    // Roles del pie de las tarjetas 2021: «Con el apoyo de: SUNAT, SBS» · «Con el respaldo de: Bicentenario».
    grupos: [
      { rol: "Con el respaldo de", ids: ["bicentenario"] },
      { rol: "Con el apoyo de", ids: ["sunat", "sbs"] },
      { ids: ["repensarEducativo", "jasSolutions", "terapify", "starter"] },
    ],
  },
  clasificados: {
    texto: "Luego de la primera fase, clasificaron solo 10 instituciones educativas a la fase final:",
    // Transcrito del mapa «45 equipos inscritos en Reto Impulso 2021 · De 14 regiones del país».
    regiones: [
      { region: "Piura" }, { region: "Lambayeque" }, { region: "Cajamarca" }, { region: "La Libertad" },
      { region: "Ancash" }, { region: "Lima Metropolitana" }, { region: "Callao" }, { region: "Lima Provincias" },
      { region: "Ica" }, { region: "Ayacucho" }, { region: "Arequipa" }, { region: "Junín" },
      { region: "Cusco" }, { region: "Puno" },
    ],
    respaldo: "reto/2021/equipos-por-region",
  },
  finalistas: {
    titulo: "Colegios clasificados a la fase final de Reto Impulso 2021",
    // Transcrito de finalistas.jpg (2022/05). Hay colegios con dos proyectos finalistas.
    lista: [
      { colegio: "I.E.S. María Asunción Galindo", region: "Puno", proyecto: "Shampoo Power Hair" },
      { colegio: "I.E.T. María Inmaculada", region: "Junín", proyecto: "Fibrabar Mix" },
      { colegio: "I.E. Solidaridad II Nº 143", region: "Lima M.", proyecto: "Postres Dulcymazch" },
      { colegio: "I.E.S. María Asunción Galindo", region: "Puno", proyecto: "Galletas de Cushuro y Quinua" },
      { colegio: "Colegio Santa Rita de Casia", region: "Lima M.", proyecto: "DLE" },
      { colegio: "I.E. Estenio Torres Ramos", region: "Ancash", proyecto: "Belleza Artesanal Caraz" },
      { colegio: "Institución Educativa N°2024", region: "Lima M.", proyecto: "Misky Micuy" },
      { colegio: "Colegio María Alvarado Lima High School", region: "Lima M.", proyecto: "Rupha Wasi" },
      { colegio: "I.E. Estenio Torres Ramos", region: "Ancash", proyecto: "Nutrix" },
      { colegio: "Fe y Alegría N°66 Buen Socorro", region: "Junín", proyecto: "Allinallinmi Chay Yachay" },
    ],
    respaldo: "reto/2021/finalistas",
  },
  ganadores: {
    titulo: "Ganadores",
    texto: "A continuación, podrán conocer a los ganadores de nuestra segunda edición:",
    // Transcrito de 1erpuesto.jpg, 2dopuesto.jpg, 3erpuesto.jpg, PremioEB.jpg y premio-impacto.jpg (2022/05).
    lista: [
      { premio: "Primer puesto de la categoría principal", colegio: "I.E.S. María Asunción Galindo", proyecto: "Shampoo Power Hair", region: "Puno", respaldo: "reto/2021/primer-puesto" },
      { premio: "Segundo puesto de la categoría principal", colegio: "I.E. Fe y Alegría N°66 Buen Socorro", proyecto: "Allinallinmi Chay Yachay", region: "Junín", respaldo: "reto/2021/segundo-puesto" },
      { premio: "Tercer puesto de la categoría principal", colegio: "I.E. Estenio Torres Ramos", proyecto: "Nutrix", region: "Ancash", respaldo: "reto/2021/tercer-puesto" },
      { premio: "Premio Emprendedores del Bicentenario", colegio: "I.E. Estenio Torres Ramos", proyecto: "Belleza Artesanal Caraz", region: "Ancash", respaldo: "reto/2021/premio-emprendedores-bicentenario" },
      { premio: "Premio al proyecto con mayor impacto en redes sociales", colegio: "I.E. Solidaridad II Nº 143", proyecto: "Postres Dulcymazch", region: "Lima Metropolitana", respaldo: "reto/2021/premio-impacto-redes" },
    ],
  },
  galeria: [],
  contacto: CONTACTO,
};

/* ───────────────────────────── III · 2022 ───────────────────────────── */

const edicion2022: Edicion = {
  slug: "2022",
  numero: "III",
  anio: 2022,
  titulo: "III Reto Impulso",
  bajada: "Competencia Nacional de Innovación y Emprendimiento Escolar",
  fuentes: [{ url: "https://cidedidactica.org/reto-impulso-2022/", modificada: "2022-09-28" }],
  avisos: ["¡Las inscripciones se han extendido hasta el 30 de septiembre!"],
  organizacion: { texto: "Reto Impulso es una iniciativa de:", logos: ["marca/impulso", "marca/cide-didactica"] },
  presentacion: {
    titulo: "Presentación",
    parrafos: [
      "Según el Índice Mundial de Innovación 2019 (OMPI), el Perú es uno de los 5 países más innovadores de Latinoamérica. El Perú también se sitúa como el país con mayor espíritu emprendedor en la región según un estudio del Global Entrepreneurship Monitor (GEM) y ESAN Business School. Pese a ello, el 75% de los emprendimientos peruanos fracasan antes de los 4 años y casi el 50% fracasa antes de cumplir el año, como reporta PQS de la Fundación Romero. A pesar del gran capital humano para la innovación y el emprendimiento, la mayoría de emprendedores peruanos no se encuentran capacitados para el reto de liderar sus negocios. Por lo tanto, existe un claro desafío en fortalecer las capacidades de emprendedoras y emprendedores en el país. Según el MINEDU (2018), apenas 3 de cada 10 jóvenes en el Perú acceden a educación superior (universitaria o técnica). Por esta razón, iniciativas educativas sobre el emprendimiento deberían apuntar a centros educativos con mayor alcance, como las escuelas.",
      "Es en este contexto que nace Reto Impulso; para contribuir con la educación de emprendedoras y emprendedores en su etapa escolar. Así como en su edición pasada, esta tercera entrega de la competencia considera como esencial el componente formativo. Por ello, los equipos no se registran con un plan de negocios elaborado. En su lugar, cada equipo presenta una idea de negocio que desarrollarán apoyándose en la asesoría que recibirán durante el concurso, con el objetivo de hacer de su idea un proyecto autosostenible.",
      // TODO(Angel): jerarquía antigua — «Desde el Programa IMPULSO…».
      "En línea con concursos y organizaciones de alcance internacional, y sumándose a los esfuerzos de organismos internacionales, esta tercera edición del Reto Impulso propone un nuevo premio. Este se enfocará en los proyectos de emprendimiento destinados a contribuir con los Objetivos de Desarrollo Sostenible 2030 (ODS). De esta manera, buscamos desarrollar en cada participante una visión de un futuro sostenible y con impacto positivo en el mundo. Desde el Programa IMPULSO, esperamos que esta Tercera edición del Reto Impulso pueda contribuir positivamente en la formación de cada participante; así como proveer un espacio para la formación de nuevos lazos de amistad y generar conciencia sobre el impacto positivo que la juventud puede generar en nuestra sociedad.",
    ],
  },
  cronograma: {
    titulo: "Cronograma del evento",
    intro: [
      "RETO IMPULSO es una competencia de emprendimiento e innovación escolar, dirigida a colegios públicos, privados y de administración mixta, de Lima y el interior del país.",
      // Corrección (OK de Angel, 2B): original «…en modalidad híbrida, siendo evento se desarrolló de manera virtual acorde al…».
      // La frase estaba rota y se contradecía (híbrida/virtual); se deja con la misma forma que la página de 2024.
      "La tercera edición se desarrolla en modalidad híbrida, acorde al siguiente cronograma:",
    ],
    // Transcrito de Cronograma-RI2022.png (2022/08).
    hitos: [
      { fecha: "8 de agosto", evento: "Inicio de inscripciones" },
      { fecha: "2 de septiembre", evento: "Charla informativa" },
      // TODO(Angel): la imagen dice 11 de septiembre; el texto de la página dice que se amplió al 30 de septiembre.
      { fecha: pendiente("11 de septiembre", "La página dice que las inscripciones se ampliaron hasta el 30 de septiembre."), evento: "Cierre de inscripciones" },
      { fecha: "12 de septiembre", evento: "Bienvenida de inscritos" },
      { fecha: "Del 12 al 30 de septiembre", evento: "Fase de talleres" },
      { fecha: "3 de octubre", evento: "Límite para entrega del formato final" },
      { fecha: "5 de octubre", evento: "Anuncio de finalistas" },
      { fecha: "15 de octubre", evento: "Fase final presencial" },
    ],
    respaldo: "reto/2022/cronograma",
    nota: "IMPORTANTE: Las inscripciones han sido extendidas hasta el 30 de septiembre.",
  },
  inscripciones: {
    titulo: "Inscripciones",
    parrafos: [
      "Las inscripciones son por colegios. Para participar en Reto Impulso, no necesitas tener un negocio en marcha o un plan de negocio, basta con tener una idea preliminar y querer planificarla y aterrizarla junto a nosotros.",
      "Cada colegio podrá enviar a máximo 2 equipos. Si este es su caso, deberá completar el formulario de inscripción 2 veces.",
      "A continuación, te dejamos nuestro reglamento y formulario de inscripción. Ampliamos inscripciones hasta el 30 de septiembre ¡Los esperamos!",
    ],
    enlaces: [
      { etiqueta: "Reglamento general", href: "https://drive.google.com/file/d/19pLQARsiaNRToup3mr_h4kDF4xgwYffk/view" },
      { etiqueta: "Formulario de registro", href: "https://forms.gle/GC3JL87aZX6KnN8k8" },
      { etiqueta: "Formato de autorización", href: "https://docs.google.com/document/d/1MqwJyUVv9xIPU0i0PSlJHIP8yp8zknbZ/edit" },
      { etiqueta: "Material de estudio", href: "/impulso/formacion/" },
    ],
  },
  aliados: {
    titulo: "Auspiciadores 2022",
    texto: "La Tercera Edición de Reto Impulso llega gracias a:",
    // Corrección §0: en el original el logo de la SBS enlazaba a munlima.gob.pe; aquí usa el enlace de la SBS (aliados.sbs).
    grupos: [{ ids: ["upc", "sunat", "municipalidadLima", "incubaLima", "sbs"] }],
  },
  videos: [
    { titulo: "Video informativo", texto: "Les dejamos el video promocional de Reto Impulso 2022. Les invitamos a compartirlo.", videos: [yt("dOeA8deJ-KM", "Video Promocional - Reto Impulso 2022")] },
    {
      titulo: "Charla informativa",
      texto: "La charla informativa se realizó el 2 de septiembre. A continuación, podrá encontrar la grabación:",
      videos: [yt("iNiOi7MH-Ys", "Charla Informativa Reto Impulso 2022 (02/09/2022)")],
    },
    {
      titulo: "Talleres de capacitación",
      texto: "Hasta el momento, se han venido realizando las siguientes capacitaciones:",
      // Títulos tomados del atributo title de cada vídeo incrustado. Son 11 (CONTENT.md decía 10).
      videos: [
        yt("_p7A5_YbEAk", "Taller de bienvenida Reto Impulso"),
        yt("W_nSRfH1pTc", "Reto Impulso: Taller complementario sobre cultura tributaria - SUNAT"),
        yt("fWg74c3aZ5s", "Taller de motivación para estudiantes"),
        yt("ZFPmCEeWMLs", "Taller sobre Lean Canvas"),
        yt("mAEyQaFjD5s", "Taller sobre Design Thinking"),
        yt("GAmjh9D4fGE", "Reto Impulso: Taller Ruta Tributaria y Regímenes Tributarios"),
        yt("OyzVPJEKXr8", "Taller de Marketing: Planificación de contenido"),
        yt("aO_LYskxEK8", "Reto Impulso: Taller Aprendiendo sobre el sistema financiero - SBS"),
        yt("B-_py5Q64lA", "Taller de Marketing: Branding"),
        yt("NMrqhCRwKDw", "Taller de Marketing: Social Media"),
        yt("L4BQZJDpok4", "Taller de Finanzas en los Emprendimientos"),
      ],
    },
  ],
  // TODO(Angel): no hay resultados de 2022 en el sitio viejo. La foto «Campeones-2023» lleva el pie «Campeones de Reto Impulso 2022 – UPC Campus San Miguel».
  ganadores: null,
  galeria: [],
  contacto: CONTACTO,
};

/* ───────────────────────────── IV · 2024 ───────────────────────────── */

const edicion2024: Edicion = {
  slug: "2024",
  numero: "IV",
  anio: 2024,
  titulo: "IV Reto Impulso",
  bajada: "Competencia Nacional de Innovación y Emprendimiento Escolar",
  fuentes: [{ url: "https://cidedidactica.org/reto-impulso-2024/", modificada: "2024-10-30" }],
  organizacion: { texto: "Reto Impulso es una iniciativa de:", logos: ["marca/impulso", "marca/cide-didactica"] },
  presentacion: {
    titulo: "Presentación",
    parrafos: [
      "En 2019, el Índice Mundial de Innovación (OMPI) reportó que el Perú es uno de los 5 países más innovadores de Latinoamérica. Nuestro país también se sitúa como el país con mayor espíritu emprendedor en la región según un estudio del Global Entrepreneurship Monitor (GEM). Pese a ello, el 75% de los emprendimientos peruanos fracasan antes de los 4 años y casi el 50% fracasa antes de cumplir el año, como reporta la Fundación Romero. A pesar del gran capital humano para la innovación y el emprendimiento, la mayoría de emprendedores peruanos no se encuentran capacitados para el reto de liderar sus negocios. Por lo tanto, existe un claro desafío en fortalecer las capacidades de los emprendedores en el país. Según el MINEDU (2018), apenas 3 de cada 10 jóvenes en el Perú acceden a educación superior (universitaria o técnica), por ello, iniciativas educativas sobre el emprendimiento deben apuntar a centros educativos con mayor alcance, como las escuelas.",
      // Corrección (Fase 3): doble espacio.
      // Corrección (Fase 3): «Es en este contexto nace» → «Es en este contexto que nace».
      "Es en este contexto que nace la primera edición de Reto Impulso en 2020; para contribuir con la educación de emprendedoras y emprendedores en su etapa escolar. Para nuestra cuarta entrega, no hemos dejado de considerar el componente formativo. Por ello, los equipos no se registran con un plan de negocios elaborado. En su lugar, cada equipo presenta una idea de negocio que desarrollarán apoyándose en la asesoría que recibirán durante el concurso, con el objetivo de hacer de su idea un proyecto autosostenible.",
      // TODO(Angel): jerarquía antigua — «Desde el Programa IMPULSO…».
      // Corrección (OK de Angel, 2B): «cuarte entrega» → «cuarta entrega».
      "En línea con concursos y organizaciones de alcance internacional, y sumándose a los esfuerzos de organismos internacionales, esta cuarta edición del Reto Impulso ha mantenido el Premio ODS propuesto desde 2022. Este se enfocará en los proyectos de emprendimiento destinados a contribuir con los Objetivos de Desarrollo Sostenible 2030 (ODS). De esta manera, buscamos desarrollar en cada participante una visión de un futuro sostenible y con impacto positivo en el mundo. Desde el Programa IMPULSO, esperamos que esta cuarta entrega pueda contribuir positivamente en la formación de cada participante; así como proveer un espacio para la formación de nuevos lazos de amistad y generar conciencia sobre el impacto positivo que la juventud puede generar en nuestra sociedad.",
    ],
  },
  cronograma: {
    titulo: "Cronograma del evento 2024",
    intro: [
      "RETO IMPULSO es una competencia de emprendimiento e innovación escolar, dirigida a colegios públicos, privados y de administración mixta, de Lima y el interior del país.",
      "La cuarta edición se desarrolla en modalidad híbrida, acorde al siguiente cronograma:",
    ],
    // Transcrito de Cronograma-2024.jpg (2024/10).
    hitos: [
      { fecha: "26 de octubre", evento: "Inicio de inscripciones" },
      { fecha: "10 de noviembre", evento: "Charla informativa" },
      { fecha: "20 de noviembre", evento: "Cierre de inscripciones" },
      { fecha: "23 de noviembre", evento: "Charla para inscritos" },
      { fecha: "Del 24 al 28 de noviembre", evento: "Fase de capacitación" },
      { fecha: "29 de noviembre", evento: "Entrega de proyecto" },
      { fecha: "1 de diciembre", evento: "Anuncio de finalistas" },
      { fecha: "7 de diciembre", evento: "Gran final" },
    ],
    respaldo: "reto/2024/cronograma",
    nota: "IMPORTANTE: Las inscripciones finalizan el 20 de noviembre.",
  },
  inscripciones: {
    titulo: "Inscripciones",
    parrafos: [
      "Las inscripciones se realizan por colegios. Para participar en Reto Impulso, no necesitas tener un negocio en marcha o un plan de negocio, basta con tener una idea preliminar y querer planificarla y aterrizarla junto a nosotros.",
      "Cada colegio podrá participar hasta con 4 equipos. Si este es su caso, deberá completar el formulario de inscripción por cada vez.",
      "A continuación, les dejamos nuestro reglamento y el formulario de inscripción. ¡Los esperamos!",
    ],
    enlaces: [
      { etiqueta: "¡Inscríbanse a la charla informativa!", href: "https://forms.gle/MHAiC1EAjb7ocbPo7" },
      { etiqueta: "Reglamento general", href: "https://drive.google.com/file/d/1EoYw7jbMx-UAQ-5zWzmSLSH0XpivUc-c/view" },
      { etiqueta: "Formulario de inscripción", href: "https://forms.gle/4J8nTWKfgwM6B8bS6" },
    ],
  },
  aliados: {
    titulo: "Organización y auspiciadores",
    texto: "Con el auspicio estratégico de:",
    grupos: [{ ids: ["upc"] }],
  },
  // TODO(Angel): no hay resultados de 2024 en el sitio viejo. ¿Ganadores y finalistas?
  ganadores: null,
  // Foto «Campeones-2023-scaled.jpg» con pie «Campeones de Reto Impulso 2022 – UPC Campus San Miguel»: en pendiente-consentimiento/.
  galeria: [],
  contacto: CONTACTO,
};

export const ediciones: readonly Edicion[] = [edicion2020, edicion2021, edicion2022, edicion2024];

export function edicionPorSlug(slug: string): Edicion | undefined {
  return ediciones.find((e) => e.slug === slug);
}
