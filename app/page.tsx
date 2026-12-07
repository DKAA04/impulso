import type { Metadata } from "next";
import Link from "next/link";

import { HeroInicio } from "@/components/home/hero-inicio";
import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { LogosAliados } from "@/components/sitio/logos-aliados";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { Tarjeta } from "@/components/sitio/tarjeta";
import { Parrafo, Parrafos, SoloDev } from "@/components/sitio/texto-rico";
import { aliadosEventosPasados } from "@/content/aliados";
import { proyectos } from "@/content/impulso";
import { queHacemos } from "@/content/programa";
import { contacto } from "@/content/site";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Incuba School · Innovación y emprendimiento escolar",
  descripcion:
    "Incuba School, programa de CIDE Didáctica: formación en innovación y emprendimiento para estudiantes, docentes y colegios del Perú. Incluye Reto Impulso y la Red Impulso.",
  ruta: "/",
  tituloAbsoluto: true,
});

const [reto, red] = [proyectos.tarjetas[0], proyectos.tarjetas[1]];

export default function Inicio() {
  return (
    <TransicionPagina>
      <HeroInicio />

      {/* Qué es Incuba School (texto de /incuba-school/) */}
      <SeccionTitulada titulo={queHacemos.titulo}>
        <Parrafos textos={queHacemos.parrafos} className="max-w-prose text-lead" />
        <Link
          href="/programa/"
          className="mt-8 inline-block font-bold text-noche underline decoration-1 underline-offset-[0.25em] hover:decoration-2"
        >
          Conoce el programa
        </Link>
      </SeccionTitulada>

      {/* Tres puertas */}
      <Section tono="noche" aria-labelledby="puertas-titulo">
        <Container>
          <h2 id="puertas-titulo" className="max-w-2xl text-h2">
            Programa, competencia y comunidad
          </h2>
          <Grid className="mt-12">
            <Tarjeta
              className="md:col-span-4"
              titulo="Incuba School"
              href="/programa/"
              etiquetaEnlace="Ver el programa"
              imagen="impulso/programa-formativo"
            >
              <Parrafo texto={queHacemos.parrafos[1]} />
            </Tarjeta>
            <Tarjeta className="md:col-span-4" titulo={reto.titulo} href={reto.href} etiquetaEnlace="Ver Reto Impulso" imagen={reto.imagen}>
              <Parrafo texto={reto.texto} />
            </Tarjeta>
            <Tarjeta className="md:col-span-4" titulo={red.titulo} href={red.href} etiquetaEnlace="Ver la Red Impulso" imagen={red.imagen}>
              <Parrafo texto={red.texto} />
            </Tarjeta>
          </Grid>
        </Container>
      </Section>

      {/* TODO(Angel): gancho con fecha del próximo Reto. No hay edición vigente confirmada (CONTENT.md §3). */}
      <SoloDev motivo="gancho con fecha del próximo Reto: falta confirmar si hay V edición y sus fechas." />
      {/* Sin sección de cifras mientras estén en conflicto (CONTENT.md §3). */}

      <SeccionTitulada
        titulo={aliadosEventosPasados.titulo}
        intro={<p>{aliadosEventosPasados.texto}</p>}
        filete
        tono="blanco"
      >
        <LogosAliados ids={aliadosEventosPasados.ids} />
        <Link
          href="/aliados/"
          className="mt-8 inline-block font-bold text-noche underline decoration-1 underline-offset-[0.25em] hover:decoration-2"
        >
          Ver todos los aliados
        </Link>
      </SeccionTitulada>

      <CierreContacto
        texto={`Escríbenos por WhatsApp al ${contacto.whatsapp.numero} o a ${contacto.correos[1].direccion}.`}
      />
    </TransicionPagina>
  );
}
