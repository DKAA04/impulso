// /noticias. Posts enlazados desde https://cidedidactica.org/impulso/ y /impulso/red/
// (sección «Últimos eventos y noticias») y del «Incuba Blog» de https://cidedidactica.org/incuba-school/.
// El blog viejo no tiene nada de Impulso/Incuba (CONTENT.md §2.8).
import type { ClaveImagen } from "./imagenes";
import type { Fuente } from "./tipos";

export const fuentes: Fuente[] = [
  { url: "https://cidedidactica.org/impulso/", modificada: "2023-01-25" },
  { url: "https://cidedidactica.org/impulso/red/", modificada: "2022-07-13" },
  { url: "https://cidedidactica.org/incuba-school/", modificada: "2023-08-18" },
];

export type Noticia = {
  titulo: string;
  /** Texto literal; null si el original solo era una imagen con enlace. */
  texto: string | null;
  imagen: ClaveImagen | null;
  href: string | null;
  /** Año aproximado según la ruta de la imagen en wp-content/uploads. */
  anio: number;
};

export const titulo = "Últimos eventos y noticias";

export const noticias: Noticia[] = [
  {
    // TODO(Angel): en el original estos dos posts son solo imagen + enlace a Facebook, sin título. Títulos tomados de la imagen.
    titulo: "¡Feliz Día, Maestros(as)!",
    texto: null,
    imagen: "noticias/dia-del-maestro-2022",
    href: "https://www.facebook.com/impulso.didactica/posts/pfbid02xdomShb5tx1gDj8JDTFEat1LuFuAwJxHqUAVZwtHDNRwozdit9b91rvZUQCVSmbYl",
    anio: 2022,
  },
  {
    titulo: "¡Muchas gracias por ser parte de la Red Impulso!",
    texto: null,
    imagen: "noticias/primeros-miembros-red-impulso",
    href: "https://www.facebook.com/impulso.didactica/posts/pfbid0286NSjvXCXZRFdxb4SSEnn2aJ2Z1TbYwrDKvRP2RSTNoann2NmpLr8mMoS55c1s38l",
    anio: 2022,
  },
  {
    titulo: "¡Somos parte del IFE Explora 2022!",
    texto:
      // Corrección (Fase 3): «emprendimiento educativos» → «emprendimientos educativos».
      "Estamos muy felices de anunciarles que hemos sido aceptados en el IFE Explora, el programa de incubación de emprendimientos educativos del Tecnológico de Monterrey.",
    imagen: "noticias/ife-explora-2022",
    // El botón «VER MÁS» del original no tiene enlace.
    href: null,
    anio: 2022,
  },
  {
    titulo: "Empezamos con la validación",
    texto:
      "¡Cada vez estamos más cerca de nuestro lanzamiento! El pasado 24 de octubre empezamos en el proceso de validación de nuestro prototipo, a través de los colegios miembros de Impulso.",
    // Imagen original «ValidacionIS.png» (captura de videollamada con participantes): en pendiente-consentimiento/.
    imagen: null,
    href: null,
    anio: 2022,
  },
];

// TODO(Angel): no hay noticias posteriores a 2022. ¿Nuevas para 2023-2026?
