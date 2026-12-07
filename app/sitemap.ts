import type { MetadataRoute } from "next";

import { ediciones } from "@/content/ediciones";
import { navegacion, SITIO_URL } from "@/content/site";

// Con output: "export" la ruta tiene que ser estática (static-exports.md, Route Handlers).
export const dynamic = "force-static";

/** /incuba-school/sitemap.xml. URLs absolutas con la ruta base. */
export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "/",
    ...navegacion.map((n) => n.href),
    "/impulso/reto/",
    "/impulso/red/",
    "/impulso/formacion/",
    ...ediciones.map((e) => `/impulso/reto/${e.slug}/`),
    "/contacto/",
  ];
  return [...new Set(rutas)].map((ruta) => ({
    url: `${SITIO_URL}${ruta}`,
    changeFrequency: "monthly",
    priority: ruta === "/" ? 1 : 0.7,
  }));
}
