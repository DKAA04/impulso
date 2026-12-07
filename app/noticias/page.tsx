import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { Tarjeta } from "@/components/sitio/tarjeta";
import { SoloDev } from "@/components/sitio/texto-rico";
import { noticias } from "@/content/noticias";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Noticias",
  descripcion:
    "Últimos eventos y noticias de Incuba School, Reto Impulso y la Red Impulso.",
  ruta: "/noticias/",
});

export default function Noticias() {
  return (
    <TransicionPagina>
      <EncabezadoPagina titulo="Noticias" bajada="Últimos eventos y noticias" />
      <Section tono="marfil" aria-label="Lista de noticias">
        <Container>
          <Grid className="gap-y-gutter">
            {noticias.map((n) => (
              <Tarjeta
                key={n.titulo}
                nivel="h2"
                className="md:col-span-6 lg:col-span-3"
                titulo={n.titulo}
                antetitulo={String(n.anio)}
                href={n.href}
                etiquetaEnlace={n.href ? "Ver en Facebook" : undefined}
                imagen={n.imagen}
              >
                {n.texto && <p>{n.texto}</p>}
              </Tarjeta>
            ))}
          </Grid>
          {/* TODO(Angel): no hay noticias posteriores a 2022. */}
          <SoloDev motivo="no hay noticias posteriores a 2022." />
        </Container>
      </Section>
      <CierreContacto texto="Para enterarte de las próximas actividades, síguenos en Facebook e Instagram o escríbenos a impulso@cidedidactica.org." />
    </TransicionPagina>
  );
}
