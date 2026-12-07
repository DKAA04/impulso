import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { BotonesEnlace } from "@/components/sitio/botones-enlace";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { Cronograma } from "@/components/sitio/cronograma";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { Enlace } from "@/components/sitio/enlace";
import { Imagen } from "@/components/sitio/imagen";
import { LogosAliados } from "@/components/sitio/logos-aliados";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { Parrafo, Parrafos, resolverTexto, SoloDev } from "@/components/sitio/texto-rico";
import { edicionPorSlug, ediciones, type Edicion } from "@/content/ediciones";
import { ordinalEdicion } from "@/lib/ediciones";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

// Solo las cuatro ediciones; cualquier otra ruta es 404 (requisito del export estático).
export const dynamicParams = false;

export function generateStaticParams() {
  return ediciones.map((e) => ({ edicion: e.slug }));
}

type Props = { params: Promise<{ edicion: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = edicionPorSlug((await params).edicion);
  if (!e) return {};
  return metadatosPagina({
    titulo: `Reto Impulso ${e.anio}`,
    descripcion: `${ordinalEdicion(e)} de Reto Impulso (${e.anio}), Competencia Nacional de Innovación y Emprendimiento Escolar: presentación, cronograma, bases, aliados y resultados.`,
    ruta: `/impulso/reto/${e.slug}/`,
  });
}

const migas = [
  { etiqueta: "Impulso", href: "/impulso/" },
  { etiqueta: "Reto Impulso", href: "/impulso/reto/" },
];

export default async function PaginaEdicion({ params }: Props) {
  const e = edicionPorSlug((await params).edicion);
  if (!e) notFound();

  return (
    <TransicionPagina>
      <EncabezadoPagina titulo={`Reto Impulso ${e.anio}`} bajada={ordinalEdicion(e)} migas={migas} />

      <Presentacion e={e} />

      {e.aspectosGenerales && (
        <SeccionTitulada titulo={e.aspectosGenerales.titulo} tono="blanco" filete>
          <Parrafos textos={e.aspectosGenerales.parrafos} className="max-w-prose" />
        </SeccionTitulada>
      )}

      {e.avisos && (
        // Avisos del afiche/cabecera original. Los que tienen fechas en conflicto se omiten en producción.
        <SeccionTitulada titulo="Avisos de la convocatoria" tono="blanco" filete>
          <ul className="max-w-prose space-y-3">
            {e.avisos.map((a, i) => (
              <AvisoItem key={i} texto={a} />
            ))}
          </ul>
        </SeccionTitulada>
      )}

      <SeccionTitulada titulo={e.cronograma.titulo} tono="noche" id="cronograma">
        <Parrafos textos={e.cronograma.intro} className="mb-8 max-w-prose text-suave" />
        <Cronograma hitos={e.cronograma.hitos} anio={e.anio} />
        {e.cronograma.nota && <Parrafo texto={e.cronograma.nota} className="mt-6 font-bold" />}
      </SeccionTitulada>

      {e.inscripciones && (
        <SeccionTitulada titulo={e.inscripciones.titulo} id="inscripciones">
          <div className="max-w-prose">
            <Parrafos textos={e.inscripciones.parrafos} />
            {e.inscripciones.preguntas && (
              <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-noche">
                {e.inscripciones.preguntas.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {e.inscripciones.tutorial && (
              <p className="mt-6">
                Tutorial:{" "}
                <Enlace href={e.inscripciones.tutorial.url} className="font-bold text-noche underline underline-offset-[0.25em]">
                  {e.inscripciones.tutorial.titulo}
                </Enlace>
              </p>
            )}
            {e.inscripciones.cierre && <Parrafo texto={e.inscripciones.cierre} className="mt-6" />}
          </div>
          <BotonesEnlace enlaces={e.inscripciones.enlaces} className="mt-8" />
          <p className="mt-6 text-small text-suave">Las inscripciones de esta edición ya cerraron.</p>
        </SeccionTitulada>
      )}

      {e.videos?.map((bloque) => (
        <SeccionTitulada key={bloque.titulo} titulo={bloque.titulo} tono="blanco" filete intro={<p>{bloque.texto}</p>}>
          <ul className="grid gap-x-gutter border-t border-filete sm:grid-cols-2">
            {bloque.videos.map((v) => (
              <li key={v.url} className="border-b border-filete py-4">
                <Enlace href={v.url} className="subrayado font-bold text-noche">
                  {v.titulo}
                </Enlace>
              </li>
            ))}
          </ul>
        </SeccionTitulada>
      ))}

      <SeccionTitulada titulo={e.aliados.titulo} intro={e.aliados.texto && <p>{e.aliados.texto}</p>} tono="blanco" filete>
        {e.aliados.grupos.map((g, i) => (
          <div key={i} className={i > 0 ? "mt-10" : undefined}>
            {g.rol && <h3 className="mb-4 font-heading text-[1.3125rem] font-extrabold">{g.rol}</h3>}
            <LogosAliados ids={g.ids} />
          </div>
        ))}
      </SeccionTitulada>

      <Resultados e={e} />

      {/* TODO(Angel): equipo organizador de la edición (2020) omitido hasta confirmar si se publica. */}

      <OtrasEdiciones actual={e.slug} />

      <CierreContacto texto={e.contacto} />
    </TransicionPagina>
  );
}

function AvisoItem({ texto }: { texto: Edicion["presentacion"]["parrafos"][number] }) {
  // null si el aviso tiene una cifra pendiente sin frase neutra (se omite en producción).
  const contenido = resolverTexto(texto);
  if (contenido === null) return null;
  return <li className="border-l-2 border-noche pl-4">{contenido}</li>;
}

function Presentacion({ e }: { e: Edicion }) {
  return (
    <Section tono="marfil" aria-labelledby="presentacion-titulo">
      <Container>
        <Grid>
          <div className="md:col-span-4">
            <h2 id="presentacion-titulo" className="text-h2">
              {e.presentacion.titulo}
            </h2>
            {e.organizacion && (
              <div className="mt-8">
                <p className="text-small text-suave">{e.organizacion.texto}</p>
                <div className="mt-4 flex flex-wrap items-center gap-6">
                  {e.organizacion.logos.map((l) => (
                    <Imagen key={l} clave={l} className="h-14 w-auto" />
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="md:col-span-8">
            <Parrafos textos={e.presentacion.parrafos} className="max-w-prose" />
          </div>
        </Grid>
      </Container>
    </Section>
  );
}

function Resultados({ e }: { e: Edicion }) {
  return (
    <>
      {(e.clasificados || e.finalistas) && (
        <SeccionTitulada titulo={e.finalistas?.titulo ?? "Clasificados"} id="finalistas">
          {e.clasificados && <Parrafo texto={e.clasificados.texto} className="max-w-prose text-lead" />}
          {e.clasificados?.regiones && (
            // Solo nombres de región: los conteos por región forman parte del conflicto (CONTENT.md §3).
            <p className="mt-4 max-w-prose text-suave">
              Regiones: {e.clasificados.regiones.map((r) => r.region).join(", ")}.
            </p>
          )}
          {e.finalistas && (
            <table className="mt-8 w-full border-collapse text-left">
              <caption className="sr-only">Finalistas de Reto Impulso {e.anio}</caption>
              <thead>
                <tr className="border-b-2 border-noche">
                  <th scope="col" className="py-3 pr-4 font-heading font-extrabold">Colegio</th>
                  <th scope="col" className="py-3 pr-4 font-heading font-extrabold">Región</th>
                  {e.finalistas.lista.some((f) => f.proyecto) && (
                    <th scope="col" className="py-3 font-heading font-extrabold">Proyecto</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {e.finalistas.lista.map((f, i) => (
                  <tr key={i} className="border-b border-filete align-top">
                    <td className="py-3 pr-4">{f.colegio}</td>
                    <td className="py-3 pr-4">{f.region}</td>
                    {f.proyecto !== undefined && <td className="py-3">{f.proyecto}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </SeccionTitulada>
      )}

      {e.ganadores ? (
        <Section tono="noche" aria-labelledby="ganadores-titulo">
          <Container>
            <h2 id="ganadores-titulo" className="text-h2">
              {e.ganadores.titulo}
            </h2>
            <p className="mt-5 max-w-prose text-suave">{e.ganadores.texto}</p>
            <ul className="mt-12 grid gap-x-gutter sm:grid-cols-2 lg:grid-cols-3">
              {e.ganadores.lista.map((g) => (
                <li key={g.premio} className="border-t border-filete pt-6 pb-10">
                  {/* Mostaza como texto: solo sobre azul noche (6.57:1). */}
                  <p className="font-heading font-extrabold text-mostaza">{g.premio}</p>
                  <h3 className="mt-3 font-heading text-h3 font-extrabold">{g.proyecto}</h3>
                  <p className="mt-2">{g.colegio}</p>
                  <p className="text-suave">{g.region}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : (
        // TODO(Angel): faltan resultados de esta edición.
        <SoloDev motivo={`no hay resultados publicados de la edición ${e.anio} en el sitio viejo.`} />
      )}
    </>
  );
}

function OtrasEdiciones({ actual }: { actual: Edicion["slug"] }) {
  return (
    <Section tono="blanco" filete aria-labelledby="otras-ediciones-titulo" className="py-12">
      <Container>
        <h2 id="otras-ediciones-titulo" className="font-heading text-h3 font-extrabold">
          Otras ediciones
        </h2>
        <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
          {ediciones
            .filter((o) => o.slug !== actual)
            .map((o) => (
              <li key={o.slug}>
                <Link href={`/impulso/reto/${o.slug}/`} className="font-bold text-noche underline underline-offset-[0.25em]">
                  Reto Impulso {o.anio}
                </Link>
              </li>
            ))}
        </ul>
      </Container>
    </Section>
  );
}
