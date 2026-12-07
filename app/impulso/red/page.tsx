import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { BotonesEnlace } from "@/components/sitio/botones-enlace";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { Enlace } from "@/components/sitio/enlace";
import { Imagen } from "@/components/sitio/imagen";
import { ListaBloques, type ItemBloque } from "@/components/sitio/lista-bloques";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { MarcaPendiente, Parrafo, Parrafos, resolverValor, SoloDev } from "@/components/sitio/texto-rico";
import { cifras, dudas, encabezado, enlacesDeInteres, miembros, porQueSerMiembro, principios, queEs } from "@/content/red";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Red Impulso",
  descripcion:
    "Red Impulso: comunidad escolar gratuita de aprendizaje sobre innovación y emprendimiento para colegios públicos y privados del Perú. Principios, beneficios y cómo unirse.",
  ruta: "/impulso/red/",
});

const migas = [{ etiqueta: "Impulso", href: "/impulso/" }];

/** El primer beneficio enlaza «Reto Impulso» dentro del texto (como en el original). */
function beneficios(): ItemBloque[] {
  return porQueSerMiembro.bloques.map((b) => {
    if (!b.enlace || typeof b.texto !== "string" || !b.texto.includes(b.enlace.etiqueta)) return b;
    const [antes, despues] = b.texto.split(b.enlace.etiqueta);
    return {
      titulo: b.titulo,
      texto: "",
      extra: (
        <p className="mt-3">
          {antes}
          <Enlace href={b.enlace.href} className="font-bold underline underline-offset-[0.2em]">
            {b.enlace.etiqueta}
          </Enlace>
          {despues}
        </p>
      ),
    };
  });
}

export default function Red() {
  return (
    <TransicionPagina>
      <EncabezadoPagina titulo={encabezado.titulo} bajada={encabezado.bajada} migas={migas} />

      <SeccionTitulada titulo={queEs.titulo}>
        <Parrafos textos={queEs.parrafos} className="max-w-prose text-lead" />
      </SeccionTitulada>

      {/* TODO(Angel): cifras de la Red desactualizadas (CONTENT.md §3). No se publican. */}
      <SoloDev motivo="cifras de la Red desactualizadas (8 colegios, 4 regiones, 2 meses).">
        <dl className="grid gap-6 sm:grid-cols-3">
          {cifras.map((c) => (
            <div key={c.etiqueta}>
              <dt className="font-bold">{c.etiqueta}</dt>
              <dd>
                <MarcaPendiente cifra={c.valor} /> {resolverValor(c.detalle, "")}
              </dd>
            </div>
          ))}
        </dl>
      </SoloDev>

      <SeccionTitulada titulo={principios.titulo} tono="noche" disposicion="completa">
        <ListaBloques bloques={principios.bloques} columnas={3} />
      </SeccionTitulada>

      <SeccionTitulada titulo={porQueSerMiembro.titulo} disposicion="completa">
        <ListaBloques bloques={beneficios()} />
      </SeccionTitulada>

      {/* Decisión de Angel (2B): los miembros se muestran como «Primeros miembros de la Red (2022)». */}
      <Section tono="blanco" filete aria-labelledby="miembros-titulo">
        <Container>
          <Grid>
            <div className="md:col-span-5">
              <h2 id="miembros-titulo" className="text-h2">
                Primeros miembros de la Red (2022)
              </h2>
              <Imagen clave={miembros.imagen} className="mt-8 w-full max-w-md" />
            </div>
            <div className="md:col-span-7">
              <ul className="border-t border-filete">
                {miembros.lista.map((m) => (
                  <li key={m} className="border-b border-filete py-3">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </Grid>
        </Container>
      </Section>

      <SeccionTitulada titulo={enlacesDeInteres.titulo}>
        <Parrafo texto={enlacesDeInteres.texto} className="max-w-prose" />
        <BotonesEnlace enlaces={enlacesDeInteres.enlaces} className="mt-8" />
      </SeccionTitulada>

      <CierreContacto titulo={dudas.titulo} texto={dudas.texto} />
    </TransicionPagina>
  );
}
