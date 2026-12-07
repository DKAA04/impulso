// Índice de imágenes migradas (Fase 2A). Rutas sin basePath: usar asset(img.src) en <img>.
// Origen: https://cidedidactica.org/wp-content/uploads/
//
// - `imagenes`: en public/images/, se sirven y se renderizan.
// - `respaldos`: en recursos/imagenes/ (fuera de public/, NO se sirven). Son el
//   original de algo que está transcrito a texto, o fotos de secciones omitidas.

export type Imagen = { src: string; alt: string; width: number; height: number };

export const imagenes = {
  "aliados/sunat": { src: "/images/aliados/sunat.webp", alt: "Logo de SUNAT", width: 191, height: 119 }, // 2022/04/sunat-logo-2.jpg
  "aliados/sbs": { src: "/images/aliados/sbs.webp", alt: "Logo de la Superintendencia de Banca, Seguros y AFP (SBS)", width: 215, height: 140 }, // 2022/04/sbs-logo-2.png
  "aliados/bicentenario": { src: "/images/aliados/bicentenario.webp", alt: "Logo del Proyecto Especial Bicentenario Perú 2021", width: 234, height: 100 }, // 2021/07/PEB2-1.png
  "aliados/ccl": { src: "/images/aliados/ccl.webp", alt: "Logo de la Cámara de Comercio de Lima", width: 1004, height: 323 }, // 2021/07/CCLalta.jpeg
  "aliados/municipalidad-lima": { src: "/images/aliados/municipalidad-lima.webp", alt: "Logo de la Municipalidad de Lima", width: 528, height: 171 }, // 2021/07/unnamed.jpeg
  "aliados/incubadora-1551": { src: "/images/aliados/incubadora-1551.webp", alt: "Logo de 1551 Incubadora de Empresas Innovadoras (UNMSM)", width: 372, height: 183 }, // 2022/05/incubadora-1551.jpg
  "aliados/hub-udep": { src: "/images/aliados/hub-udep.webp", alt: "Logo de HUB UDEP", width: 364, height: 230 }, // 2022/05/hubudep-logo.jpg
  "aliados/pecap": { src: "/images/aliados/pecap.webp", alt: "Logo de PECAP, Asociación Peruana de Capital Semilla y Emprendedor", width: 331, height: 97 }, // 2022/05/PECAP-1.png
  "aliados/ormiga": { src: "/images/aliados/ormiga.webp", alt: "Logo de Ormiga Studio", width: 743, height: 247 }, // 2022/05/ormiga.png
  "aliados/repensar-educativo": { src: "/images/aliados/repensar-educativo.webp", alt: "Logo de Repensar Educativo", width: 170, height: 89 }, // 2022/05/REed.jpg
  "aliados/jas-solutions": { src: "/images/aliados/jas-solutions.webp", alt: "Logo de JAS Solutions", width: 178, height: 177 }, // 2022/05/has.jpg
  "aliados/terapify": { src: "/images/aliados/terapify.webp", alt: "Logo de Terapify", width: 287, height: 77 }, // 2022/05/terapifyy.jpg
  "aliados/starter": { src: "/images/aliados/starter.webp", alt: "Logo de Starter", width: 528, height: 132 }, // 2022/05/starterlogo.png
  "aliados/upc": { src: "/images/aliados/upc.webp", alt: "Logo de la Universidad Peruana de Ciencias Aplicadas (UPC)", width: 1175, height: 405 }, // 2024/10/UPC_LOGO_COMPLETO1.webp
  "aliados/incuba-lima": { src: "/images/aliados/incuba-lima.webp", alt: "Logo de Incuba Lima", width: 252, height: 112 }, // 2022/08/Incuba-Lima.png
  "aliados/gremio-pequena-empresa": { src: "/images/aliados/gremio-pequena-empresa.webp", alt: "Logo del Gremio de la Pequeña Empresa", width: 375, height: 155 }, // 2021/05/fRcRSagA_400x400.png
  "aliados/ife-tec-monterrey": { src: "/images/aliados/ife-tec-monterrey.webp", alt: "Logo del Institute for the Future of Education del Tecnológico de Monterrey", width: 216, height: 86 }, // 2023/01/descarga-3.png
  "aliados/tec-monterrey": { src: "/images/aliados/tec-monterrey.webp", alt: "Logo del Tecnológico de Monterrey", width: 663, height: 187 }, // 2023/01/monterrey-1.jpg
  "marca/impulso": { src: "/images/marca/impulso.webp", alt: "Logo de Impulso", width: 1600, height: 636 }, // 2022/08/Logo-Impulso-actual.png
  "marca/reto-impulso": { src: "/images/marca/reto-impulso.webp", alt: "Logo de Reto Impulso, Competencia Nacional de Innovación y Emprendimiento Escolar", width: 1600, height: 831 }, // 2022/05/reto-IMPULSOO-2.0-rojo-letras-1.png
  "marca/cide-didactica": { src: "/images/marca/cide-didactica.webp", alt: "Logo de CIDE Didáctica, Centro de Investigación para el Desarrollo Educativo", width: 399, height: 126 }, // 2021/07/LOGO-MEMBRETE-sin-fondo-4-3.png
  "impulso/reto-impulso": { src: "/images/impulso/reto-impulso.webp", alt: "Ilustración de una persona pintando un foco con ideas en una pared", width: 1080, height: 1080 }, // 2022/05/Reto-impulso-imagen.png
  "impulso/red-impulso": { src: "/images/impulso/red-impulso.webp", alt: "Manos sobre un portátil con íconos de conexión alrededor", width: 1080, height: 1080 }, // 2022/05/red-impulso-imagen.png
  "impulso/programa-formativo": { src: "/images/impulso/programa-formativo.webp", alt: "Estudiante pensando frente a una pared con dibujos de ideas y planes", width: 1080, height: 1080 }, // 2022/05/incuba-school-imagen.png
  "noticias/dia-del-maestro-2022": { src: "/images/noticias/dia-del-maestro-2022.webp", alt: "Ilustración de una docente en el aula con el texto «¡Feliz Día, Maestros(as)!»", width: 1080, height: 1080 }, // 2022/07/Dia-del-Maestro-Impulso.png
  "noticias/primeros-miembros-red-impulso": { src: "/images/noticias/primeros-miembros-red-impulso.webp", alt: "Escudos de los colegios con el texto «¡Muchas gracias por ser parte de la Red Impulso!»", width: 1080, height: 1080 }, // 2022/07/Primeros-miembros-Red-Impulso.png
  "noticias/ife-explora-2022": { src: "/images/noticias/ife-explora-2022.webp", alt: "Portada de Explora 2022, programa de incubación para emprendimientos educativos del Tecnológico de Monterrey", width: 400, height: 400 }, // 2022/11/IFE-Explora-2.png
  "nosotros/reconocimiento-municipalidad-lima": { src: "/images/nosotros/reconocimiento-municipalidad-lima.webp", alt: "Trofeo de reconocimiento de la Municipalidad de Lima a CIDE Didáctica", width: 1080, height: 1080 }, // 2022/05/munireconocimiento.jpg
  "red/miembros-2022": { src: "/images/red/miembros-2022.webp", alt: "Escudos de los ocho colegios miembros de la Red Impulso en 2022", width: 1082, height: 552 }, // 2022/07/Miembros-2022.png
  "formacion/webinars-2020/02-como-formalizar": { src: "/images/formacion/webinars-2020/02-como-formalizar.webp", alt: "Afiche del webinar «Cómo formalizar pequeños emprendimientos», por Renato Caballero", width: 940, height: 788 }, // 2020/09/98207593_139452410998868_7701823462146310144_n.jpg
  "formacion/webinars-2020/03-uso-de-facebook": { src: "/images/formacion/webinars-2020/03-uso-de-facebook.webp", alt: "Afiche del webinar «Uso de Facebook para pequeños emprendimientos», por Claudia Llona", width: 940, height: 788 }, // 2020/09/100753093_142364964040946_1077896646513131520_n.png
  "formacion/webinars-2020/04-microimportaciones": { src: "/images/formacion/webinars-2020/04-microimportaciones.webp", alt: "Afiche del webinar «Microimportaciones para pequeños emprendimientos», por Dante León", width: 940, height: 788 }, // 2020/09/101844764_144107023866740_7768910202769768448_n.png
  "formacion/webinars-2020/05-administrar-creditos": { src: "/images/formacion/webinars-2020/05-administrar-creditos.webp", alt: "Afiche del webinar «Cómo administrar tus créditos en esta cuarentena», por Renato Caballero", width: 940, height: 788 }, // 2020/09/103433205_147552730188836_4819592741380977671_n.png
  "formacion/webinars-2020/06-presupuestar": { src: "/images/formacion/webinars-2020/06-presupuestar.webp", alt: "Afiche del webinar «Cómo presupuestar pequeños emprendimientos», por Dante León Saavedra", width: 940, height: 788 }, // 2020/09/107700092_154672256143550_2195442866089456722_n.png
  "formacion/webinars-2020/07-derecho-laboral": { src: "/images/formacion/webinars-2020/07-derecho-laboral.webp", alt: "Afiche del webinar «Lecciones sobre derecho laboral que debemos enseñar desde la secundaria», por Christian Montero", width: 940, height: 788 }, // 2020/09/109162708_156325759311533_7713176706425451488_n.png
  "formacion/webinars-2020/08-lienzo-canvas": { src: "/images/formacion/webinars-2020/08-lienzo-canvas.webp", alt: "Afiche del webinar «Elaboración de lienzo canvas para emprendimientos escolares», por Claudia Llona", width: 940, height: 788 }, // 2020/09/117762468_164166141860828_780816389945869478_n.png
  "formacion/webinars-2020/09-lean-canvas": { src: "/images/formacion/webinars-2020/09-lean-canvas.webp", alt: "Afiche del webinar «Elaboración de lienzo Lean Canvas y diferencias con el lienzo canvas», por Dante León", width: 940, height: 788 }, // 2021/01/118839581_169211868022922_6315501460966357050_n-1.png
  "formacion/webinars-2020/10-abc-ambiental": { src: "/images/formacion/webinars-2020/10-abc-ambiental.webp", alt: "Afiche del webinar «El ABC ambiental para mypes y microemprendimientos», por Sofía Pacheco y Leslie Terrones", width: 940, height: 788 }, // 2020/09/119203015_172614924349283_4119463870834007927_n.png
} as const satisfies Record<string, Imagen>;

export type ClaveImagen = keyof typeof imagenes;

export type Respaldo = { ruta: string; alt: string };

export const respaldos = {
  "marca/impulso-blanco": { ruta: "recursos/imagenes/marca/impulso-blanco.webp", alt: "Logo de Impulso" }, // 2022/07/Logo-Impulso-blanco.png
  "nosotros/equipo/dante-leon": { ruta: "recursos/imagenes/nosotros/equipo/dante-leon.webp", alt: "Dante León" }, // 2022/05/Foto-Dante-Leon-1.jpg
  "nosotros/equipo/antonella-luque": { ruta: "recursos/imagenes/nosotros/equipo/antonella-luque.webp", alt: "Antonella Luque" }, // 2022/05/aluque.png
  "nosotros/equipo/nicole-poma": { ruta: "recursos/imagenes/nosotros/equipo/nicole-poma.webp", alt: "Nicole Poma" }, // 2022/05/npoma.jpg
  "nosotros/equipo/claudia-llona": { ruta: "recursos/imagenes/nosotros/equipo/claudia-llona.webp", alt: "Claudia Llona" }, // 2022/05/claullona.jpg
  "reto/2020/cronograma": { ruta: "recursos/imagenes/reto/2020/cronograma.webp", alt: "Cronograma de Reto Impulso 2020 (transcrito en el texto de la página)" }, // 2020/09/Cronograma.png
  "reto/2020/clasificados-por-region": { ruta: "recursos/imagenes/reto/2020/clasificados-por-region.webp", alt: "Mapa del Perú con el número de colegios clasificados a la segunda fase por región (transcrito en el texto)" }, // 2021/05/122509738_182022266741882_2927696741813040725_n.jpg
  "reto/2020/primer-lugar": { ruta: "recursos/imagenes/reto/2020/primer-lugar.webp", alt: "Tarjeta del 1.er lugar de Reto Impulso 2020 (transcrita en el texto)" }, // 2021/05/123653370_184884666455642_4741771215178044786_n.png
  "reto/2020/segundo-lugar": { ruta: "recursos/imagenes/reto/2020/segundo-lugar.webp", alt: "Tarjeta del 2.º lugar de Reto Impulso 2020 (transcrita en el texto)" }, // 2021/05/123435495_184884686455640_8291009809266225949_n.png
  "reto/2020/tercer-lugar": { ruta: "recursos/imagenes/reto/2020/tercer-lugar.webp", alt: "Tarjeta del 3.er lugar de Reto Impulso 2020 (transcrita en el texto)" }, // 2021/05/123546054_184884713122304_34490535684911379_n.png
  "reto/2020/premio-ormiga": { ruta: "recursos/imagenes/reto/2020/premio-ormiga.webp", alt: "Tarjeta del Premio Ormiga de Reto Impulso 2020 (transcrita en el texto)" }, // 2021/05/123712905_184884739788968_1994951748100140227_n.png
  "reto/2020/equipo/daria-cabezas": { ruta: "recursos/imagenes/reto/2020/equipo/daria-cabezas.webp", alt: "Daria Paula Cabezas Barreda" }, // 2020/09/106111464_3991351464272591_194006116124804984_n.jpg
  "reto/2020/equipo/renato-caballero": { ruta: "recursos/imagenes/reto/2020/equipo/renato-caballero.webp", alt: "Renato Caballero Esteban" }, // 2020/09/WhatsApp-Image-2020-04-26-at-3.32.01-PM.jpg
  "reto/2020/equipo/abril-la-forgia": { ruta: "recursos/imagenes/reto/2020/equipo/abril-la-forgia.webp", alt: "Abril La Forgia Flórez" }, // 2020/09/WhatsApp-Image-2020-09-25-at-7.16.20-AM-3.jpeg
  "reto/2020/equipo/ximena-falckenheiner": { ruta: "recursos/imagenes/reto/2020/equipo/ximena-falckenheiner.webp", alt: "Ximena Falckenheiner Cardenas" }, // 2020/09/80730506_2537167272998818_1708067261933158400_o-2.jpg
  "reto/2020/equipo/claudia-llona": { ruta: "recursos/imagenes/reto/2020/equipo/claudia-llona.webp", alt: "Claudia Llona Zapata" }, // 2020/10/Claudia.jpeg
  "reto/2021/presentacion": { ruta: "recursos/imagenes/reto/2021/presentacion.webp", alt: "Afiche de Reto Impulso Edición Bicentenario, segunda edición (transcrito en el texto)" }, // 2022/05/Retoimpulso2021.jpg
  "reto/2021/cronograma": { ruta: "recursos/imagenes/reto/2021/cronograma.webp", alt: "Cronograma de Reto Impulso 2021 (transcrito en el texto de la página)" }, // 2022/05/FASES-RETO-IMPULSO.png
  "reto/2021/equipos-por-region": { ruta: "recursos/imagenes/reto/2021/equipos-por-region.webp", alt: "Mapa del Perú con las 14 regiones de los 45 equipos inscritos en Reto Impulso 2021 (transcrito en el texto)" }, // 2022/05/45-equipos.jpg
  "reto/2021/finalistas": { ruta: "recursos/imagenes/reto/2021/finalistas.webp", alt: "Lista de colegios clasificados a la fase final de Reto Impulso 2021 (transcrita en el texto)" }, // 2022/05/finalistas.jpg
  "reto/2021/primer-puesto": { ruta: "recursos/imagenes/reto/2021/primer-puesto.webp", alt: "Tarjeta del primer puesto de la categoría principal 2021 (transcrita en el texto)" }, // 2022/05/1erpuesto.jpg
  "reto/2021/segundo-puesto": { ruta: "recursos/imagenes/reto/2021/segundo-puesto.webp", alt: "Tarjeta del segundo puesto de la categoría principal 2021 (transcrita en el texto)" }, // 2022/05/2dopuesto.jpg
  "reto/2021/tercer-puesto": { ruta: "recursos/imagenes/reto/2021/tercer-puesto.webp", alt: "Tarjeta del tercer puesto de la categoría principal 2021 (transcrita en el texto)" }, // 2022/05/3erpuesto.jpg
  "reto/2021/premio-emprendedores-bicentenario": { ruta: "recursos/imagenes/reto/2021/premio-emprendedores-bicentenario.webp", alt: "Tarjeta del Premio Emprendedores del Bicentenario 2021 (transcrita en el texto)" }, // 2022/05/PremioEB.jpg
  "reto/2021/premio-impacto-redes": { ruta: "recursos/imagenes/reto/2021/premio-impacto-redes.webp", alt: "Tarjeta del premio al proyecto con mayor impacto en redes sociales 2021 (transcrita en el texto)" }, // 2022/05/premio-impacto.jpg
  "reto/2022/cronograma": { ruta: "recursos/imagenes/reto/2022/cronograma.webp", alt: "Cronograma de Reto Impulso 2022 (transcrito en el texto de la página)" }, // 2022/08/Cronograma-RI2022.png
  "reto/2024/cronograma": { ruta: "recursos/imagenes/reto/2024/cronograma.webp", alt: "Cronograma de Reto Impulso 2024 (transcrito en el texto de la página)" }, // 2024/10/Cronograma-2024.jpg
} as const satisfies Record<string, Respaldo>;

export type ClaveRespaldo = keyof typeof respaldos;
