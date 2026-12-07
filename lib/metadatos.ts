import type { Metadata } from "next";

import { NOMBRE_SITIO } from "@/content/site";

type Opciones = {
  /** Título corto; el layout añade « · Incuba School». */
  titulo: string;
  descripcion: string;
  /** Ruta del sitio con barra final, sin basePath: "/programa/". */
  ruta: string;
  /** true = el título se usa tal cual, sin la plantilla del layout. */
  tituloAbsoluto?: boolean;
};

/**
 * Metadata de una página: title, description, canonical y Open Graph.
 * Las URLs son relativas: se componen con `metadataBase` del layout, que ya
 * incluye /incuba-school (ver app/layout.tsx).
 */
export function metadatosPagina({ titulo, descripcion, ruta, tituloAbsoluto = false }: Opciones): Metadata {
  const tituloOg = tituloAbsoluto ? titulo : `${titulo} · ${NOMBRE_SITIO}`;
  return {
    title: tituloAbsoluto ? { absolute: titulo } : titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      type: "website",
      locale: "es_PE",
      siteName: NOMBRE_SITIO,
      title: tituloOg,
      description: descripcion,
      url: ruta,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Logo de Incuba School sobre fondo azul noche" }],
    },
    twitter: { card: "summary_large_image", title: tituloOg, description: descripcion, images: ["/og.png"] },
  };
}
