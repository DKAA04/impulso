import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { Imagen } from "@/components/sitio/imagen";
import { ListaBloques } from "@/components/sitio/lista-bloques";
import { LogosAliados } from "@/components/sitio/logos-aliados";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { Tarjeta } from "@/components/sitio/tarjeta";
import { MarcaPendiente, Parrafos, SoloDev } from "@/components/sitio/texto-rico";
import { aliadosEdicionesPasadas } from "@/content/aliados";
import { ediciones } from "@/content/ediciones";
import { cifras, contacto, edicionDestacada2024, edicionesPasadas, encabezado, porQueParticipar, queEs } from "@/content/reto";
import { ordinalEdicion } from "@/lib/ediciones";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Reto Impulso",
  descripcion:
    "Reto Impulso, Competencia Nacional de Innovación y Emprendimiento Escolar fundada en 2020: qué es, por qué participar y sus ediciones pasadas.",
  ruta: "/impulso/reto/",
});

const migas = [{ etiqueta: "Impulso", href: "/impulso/" }];

export default function Reto() {
  return (
    <TransicionPagina>
      <EncabezadoPagina titulo={encabezado.titulo} bajada={encabezado.bajada} migas={migas} />

      <Section tono="marfil" aria-labelledby="que-es-titulo">
        <Container>
          <Grid className="items-center">
            <div className="md:col-span-7">
              <h2 id="que-es-titulo" className="text-h2">
                {queEs.titulo}
              </h2>
              <Parrafos textos={queEs.parrafos} className="mt-6 max-w-prose text-lead" />
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <Imagen clave={encabezado.logo} className="w-full max-w-sm" />
            </div>
          </Grid>
        </Container>
      </Section>

      {/* TODO(Angel): cifras del Reto en conflicto (CONTENT.md §3). No se publican. */}
      <SoloDev motivo="cifras del Reto en conflicto (CONTENT.md §3).">
        <dl className="grid gap-6 sm:grid-cols-3">
          {cifras.map((c) => (
            <div key={c.etiqueta}>
              <dt className="font-bold">{c.etiqueta}</dt>
              <dd>
                <MarcaPendiente cifra={c.valor} /> {c.detalle}
              </dd>
            </div>
          ))}
        </dl>
      </SoloDev>

      <SeccionTitulada titulo={porQueParticipar.titulo} tono="noche" disposicion="completa">
        <ListaBloques bloques={porQueParticipar.bloques} />
      </SeccionTitulada>

      {/* TODO(Angel): ¿edición vigente? El bloque «Reto Impulso 2024» del original ya no está vigente. */}
      <SoloDev motivo="edición vigente sin confirmar; el bloque del original es de 2024.">
        <p className="font-bold">{edicionDestacada2024.titulo}</p>
        <p>{edicionDestacada2024.texto}</p>
        <p>{edicionDestacada2024.auspicio}</p>
      </SoloDev>

      <SeccionTitulada titulo={edicionesPasadas.titulo} disposicion="completa">
        {/* TODO(Angel): el original tiene un texto de relleno en estas tarjetas; aquí solo va el ordinal. */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ediciones.map((e) => (
            <li key={e.slug} className="flex">
              <Tarjeta
                className="w-full"
                titulo={`Reto Impulso ${e.anio}`}
                antetitulo={ordinalEdicion(e)}
                href={`/impulso/reto/${e.slug}/`}
                etiquetaEnlace="Ver la edición"
              />
            </li>
          ))}
        </ul>
      </SeccionTitulada>

      <SeccionTitulada
        titulo={aliadosEdicionesPasadas.titulo}
        intro={<p>{aliadosEdicionesPasadas.texto}</p>}
        tono="blanco"
        filete
      >
        <LogosAliados ids={aliadosEdicionesPasadas.ids} />
      </SeccionTitulada>

      <CierreContacto texto={contacto.texto} />
    </TransicionPagina>
  );
}
