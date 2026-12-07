import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { Enlace } from "@/components/sitio/enlace";
import { Imagen } from "@/components/sitio/imagen";
import { ListaBloques } from "@/components/sitio/lista-bloques";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { MarcaPendiente, Parrafos, SoloDev } from "@/components/sitio/texto-rico";
import { contacto, ejesTransversales, equipoDirectivo2022, historia, misionVision, organizacion, principios, titulo } from "@/content/nosotros";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Nosotros",
  descripcion:
    "Historia, misión, principios y ejes transversales de Impulso e Incuba School, iniciativas de CIDE Didáctica (Centro de Investigación para el Desarrollo Educativo).",
  ruta: "/nosotros/",
});

export default function Nosotros() {
  return (
    <TransicionPagina>
      <EncabezadoPagina titulo={titulo} />

      <Section tono="marfil" aria-labelledby="historia-titulo">
        <Container>
          <Grid>
            <div className="md:col-span-4">
              <h2 id="historia-titulo" className="text-h2">
                {historia.titulo}
              </h2>
              <Imagen clave={historia.imagen} className="mt-8 w-full max-w-xs rounded-lg" />
            </div>
            <div className="md:col-span-8">
              <Parrafos textos={historia.parrafos} className="max-w-prose text-lead" />
            </div>
          </Grid>
        </Container>
      </Section>

      {/* Misión: el momento tipográfico de la página. Visión omitida (meta a 2025). */}
      <Section tono="noche" aria-labelledby="mision-titulo">
        <Container>
          <Grid>
            <h2 id="mision-titulo" className="text-h2 md:col-span-4">
              Misión
            </h2>
            <p className="font-heading text-h3 leading-snug font-bold md:col-span-8">{misionVision.mision}</p>
          </Grid>
          {/* TODO(Angel): visión nueva; la actual apunta a 2025 (CONTENT.md §3). */}
          <SoloDev motivo="visión con meta a 2025, desactualizada.">
            <MarcaPendiente cifra={misionVision.vision} />
          </SoloDev>
        </Container>
      </Section>

      <SeccionTitulada titulo={principios.titulo} disposicion="completa">
        <ListaBloques bloques={principios.bloques} columnas={3} />
      </SeccionTitulada>

      <SeccionTitulada
        titulo={ejesTransversales.titulo}
        intro={<p>{ejesTransversales.intro}</p>}
        tono="blanco"
        filete
        disposicion="completa"
      >
        <ListaBloques bloques={ejesTransversales.bloques} columnas={3} />
      </SeccionTitulada>

      {/* TODO(Angel): equipo vigente (falta Angel Aparicio). Se omite hasta confirmar. */}
      <SoloDev motivo="equipo directivo de 2022, no vigente.">
        <ul>
          {equipoDirectivo2022.personas.map((p) => (
            <li key={p.nombre}>
              {p.nombre}, {p.rol}
            </li>
          ))}
        </ul>
      </SoloDev>

      {/* TODO(Angel): párrafo institucional de CIDE Didáctica y Metadidactas (no hay texto fuente literal). */}
      <SeccionTitulada titulo="CIDE Didáctica y Metadidactas" filete>
        <Grid className="items-center">
          <div className="md:col-span-8">
            <p className="max-w-prose text-lead">
              Incuba School es un programa de {organizacion.cide.nombre} ({organizacion.cide.nombreCompleto}).{" "}
              {organizacion.metadidactas.nombre} es la plataforma de educación en línea de {organizacion.cide.nombre}.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <Enlace href={organizacion.cide.href} className="font-bold text-noche underline underline-offset-[0.25em]">
                  {organizacion.cide.nombre}
                </Enlace>
              </li>
              <li>
                <Enlace href={organizacion.metadidactas.href} className="font-bold text-noche underline underline-offset-[0.25em]">
                  {organizacion.metadidactas.nombre}
                </Enlace>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <Imagen clave={organizacion.cide.logo} className="w-full max-w-xs" />
          </div>
        </Grid>
      </SeccionTitulada>

      <CierreContacto texto={contacto.texto} />
    </TransicionPagina>
  );
}
