import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { BotonesEnlace } from "@/components/sitio/botones-enlace";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { Tarjeta } from "@/components/sitio/tarjeta";
import { SoloDev } from "@/components/sitio/texto-rico";
import { contacto, eventosAcademicos2022, titulo, webinars2020 } from "@/content/formacion";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Formación",
  descripcion:
    "Formación y capacitación de Impulso: grabaciones de los webinars gratuitos de 2020 para docentes y talleres de Reto Impulso 2022.",
  ruta: "/impulso/formacion/",
});

const migas = [{ etiqueta: "Impulso", href: "/impulso/" }];

export default function Formacion() {
  return (
    <TransicionPagina>
      <EncabezadoPagina titulo={titulo} migas={migas} />

      <Section tono="marfil" aria-labelledby="webinars-titulo">
        <Container>
          <h2 id="webinars-titulo" className="text-h2">
            {webinars2020.titulo}
          </h2>
          <p className="mt-5 max-w-prose text-lead">{webinars2020.texto}</p>
          <Grid className="mt-12 gap-y-gutter">
            {webinars2020.lista.map((w) => (
              <Tarjeta
                key={w.href}
                className="md:col-span-6 lg:col-span-4"
                titulo={w.titulo}
                antetitulo={`${w.fecha} de 2020, ${w.horario.toLowerCase()}`}
                href={w.href}
                etiquetaEnlace="Ver la grabación en Facebook"
                imagen={w.imagen}
              >
                {w.ponentes && <p>{w.ponentes}</p>}
                <p className="mt-2 text-small text-carbon-suave">Dirigido a: {w.dirigidoA.join(", ")}</p>
              </Tarjeta>
            ))}
          </Grid>
        </Container>
      </Section>

      <SeccionTitulada titulo="Talleres de Reto Impulso 2022" tono="noche">
        <p className="max-w-prose text-lead">
          Las grabaciones de los talleres de capacitación de la tercera edición están en la página de Reto Impulso 2022.
        </p>
        <BotonesEnlace enlaces={[{ etiqueta: "Ver los talleres de 2022", href: "/impulso/reto/2022/#talleres-de-capacitacion" }]} className="mt-8" />
      </SeccionTitulada>

      {/* TODO(Angel): «Eventos académicos 2022» está vacía en el original. Se omite en producción. */}
      <SoloDev motivo={`«${eventosAcademicos2022.titulo}» está vacía en el original.`}>
        <p>{eventosAcademicos2022.texto}</p>
      </SoloDev>

      <CierreContacto texto={contacto.texto} />
    </TransicionPagina>
  );
}
