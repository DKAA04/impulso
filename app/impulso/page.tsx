import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { BotonesEnlace } from "@/components/sitio/botones-enlace";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { Imagen } from "@/components/sitio/imagen";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { Tarjeta } from "@/components/sitio/tarjeta";
import { Parrafo, Parrafos, SoloDev } from "@/components/sitio/texto-rico";
import { encabezado, formacion, paginaProyecto2020, presentacion, proyectos, publicaciones } from "@/content/impulso";
import { contacto } from "@/content/nosotros";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Impulso",
  descripcion:
    "Impulso promueve el emprendimiento y la innovación en colegios públicos y privados del Perú con Reto Impulso, la Red Impulso y capacitaciones gratuitas.",
  ruta: "/impulso/",
});

export default function Impulso() {
  return (
    <TransicionPagina>
      {/* TODO(Angel): jerarquía antigua en bajada y presentación (texto literal de /impulso/). */}
      <EncabezadoPagina titulo={encabezado.titulo} bajada={encabezado.bajada} />

      <Section tono="marfil" aria-labelledby="presentacion-titulo">
        <Container>
          <Grid className="items-center">
            <div className="md:col-span-7">
              <h2 id="presentacion-titulo" className="sr-only">
                Presentación
              </h2>
              <Parrafos textos={presentacion} className="max-w-prose text-lead" />
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <Imagen clave={encabezado.logo} className="w-full max-w-xs" />
            </div>
          </Grid>
        </Container>
      </Section>

      <Section tono="noche" aria-labelledby="proyectos-titulo">
        <Container>
          <h2 id="proyectos-titulo" className="text-h2">
            Nuestros proyectos
          </h2>
          <Parrafo texto={proyectos.intro} className="mt-5 max-w-prose text-suave" />
          <Grid className="mt-12">
            {proyectos.tarjetas.map((t) => (
              <Tarjeta
                key={t.titulo}
                className="md:col-span-4"
                titulo={t.titulo}
                href={t.href}
                etiquetaEnlace={t.etiquetaEnlace}
                imagen={t.imagen}
              >
                <Parrafo texto={t.texto} />
              </Tarjeta>
            ))}
          </Grid>
        </Container>
      </Section>

      <SeccionTitulada titulo={formacion.titulo}>
        <Parrafo texto={formacion.texto} className="max-w-prose text-lead" />
        <BotonesEnlace enlaces={[formacion.enlace]} className="mt-8" />
      </SeccionTitulada>

      <SeccionTitulada titulo="Objetivos" tono="blanco" filete>
        <h3 className="font-heading text-h3 font-extrabold">Objetivo general</h3>
        <p className="mt-3 max-w-prose text-lead">{paginaProyecto2020.objetivoGeneral}</p>
        <h3 className="mt-10 font-heading text-h3 font-extrabold">Objetivos específicos</h3>
        <ul className="mt-4 max-w-prose list-disc space-y-3 pl-5 marker:text-noche">
          {paginaProyecto2020.objetivosEspecificos.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </SeccionTitulada>

      {/* TODO(Angel): «Publicaciones» solo tiene «Pronto...» en el original. Se omite en producción. */}
      <SoloDev motivo={`sección «${publicaciones.titulo}»: en el original solo dice «${publicaciones.estado}».`}>
        <p>{publicaciones.texto}</p>
      </SoloDev>

      <CierreContacto texto={contacto.texto} />
    </TransicionPagina>
  );
}
