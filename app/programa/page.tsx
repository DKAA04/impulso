import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { Enlace } from "@/components/sitio/enlace";
import { LogosAliados } from "@/components/sitio/logos-aliados";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { Parrafo, Parrafos, SoloDev } from "@/components/sitio/texto-rico";
import { apoyo, certificacion, cursoEscolares, modeloEducativo, programas, queHacemos } from "@/content/programa";
import { cn } from "@/lib/utils";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Programa",
  descripcion:
    "Incuba School: programa gratuito de innovación y emprendimiento para escolares en Thinkific, con programas para docentes y colegios en preparación.",
  ruta: "/programa/",
});

export default function Programa() {
  const { enlaces } = cursoEscolares;
  return (
    <TransicionPagina>
      <EncabezadoPagina titulo="Incuba School" bajada={queHacemos.titulo} />

      <SeccionTitulada titulo="Qué hacemos" id="que-hacemos">
        <Parrafos textos={queHacemos.parrafos} className="max-w-prose text-lead" />
      </SeccionTitulada>

      {/* Programas: escolares (activo), docentes y colegios (pronto). */}
      <Section tono="noche" aria-labelledby="programas-titulo">
        <Container>
          <h2 id="programas-titulo" className="text-h2">
            Nuestros programas
          </h2>
          <ul className="mt-12 grid gap-x-gutter md:grid-cols-3">
            {programas.map((p) => (
              <li key={p.titulo} className="border-t border-filete pt-6 pb-8">
                <h3 className="font-heading text-h3 font-extrabold">{p.titulo}</h3>
                <p className="mt-3">{p.texto}</p>
                {p.enlace ? (
                  <Enlace href={p.enlace.href} className={cn(buttonVariants({ variant: "cta", size: "sitio" }), "mt-6")}>
                    {p.enlace.etiqueta}
                  </Enlace>
                ) : (
                  // TODO(Angel): ¿siguen «pronto» los programas para docentes y colegios?
                  <p className="mt-6 font-heading font-bold text-mostaza">Próximamente</p>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Curso activo en Thinkific */}
      <Section tono="marfil" aria-labelledby="curso-titulo">
        <Container>
          <Grid>
            <div className="md:col-span-5">
              <h2 id="curso-titulo" className="text-h2">
                {cursoEscolares.titulo}
              </h2>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-filete pt-6">
                {[
                  ["Precio", cursoEscolares.precio],
                  ["Contenido", cursoEscolares.lecciones],
                  ["Video", cursoEscolares.video],
                ].map(([dt, dd]) => (
                  <div key={dt}>
                    <dt className="text-small text-suave">{dt}</dt>
                    <dd className="mt-1 font-heading font-extrabold text-titulo">{dd}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Enlace href={enlaces.inscripcion.href} className={buttonVariants({ variant: "primario", size: "sitio" })}>
                  {enlaces.inscripcion.etiqueta}
                </Enlace>
                <Enlace href={enlaces.catalogo.href} className="font-bold text-noche underline underline-offset-[0.25em]">
                  {enlaces.catalogo.etiqueta}
                </Enlace>
              </div>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <h3 className="font-heading text-h3 font-extrabold">Contenido del curso</h3>
              {cursoEscolares.unidades.map((u) => (
                <div key={u.titulo} className="mt-6 border-t border-filete pt-4">
                  <h4 className="font-heading font-extrabold">{u.titulo}</h4>
                  <ul className="mt-3 space-y-1.5">
                    {u.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Grid>
        </Container>
      </Section>

      <SeccionTitulada titulo={modeloEducativo.titulo} tono="blanco" filete>
        <Parrafo texto={modeloEducativo.texto} className="max-w-prose text-lead" />
      </SeccionTitulada>

      <SeccionTitulada titulo="Con el apoyo de" id="apoyo">
        <LogosAliados ids={apoyo.aliados} className="lg:grid-cols-2" />
        <p className="mt-8 max-w-prose font-bold">{apoyo.aclaracion}</p>
        <p className="mt-3 max-w-prose">{apoyo.texto}</p>
      </SeccionTitulada>

      {certificacion === null && (
        <SoloDev motivo="Certificación Incuba School: la página original da 404; falta el contenido." />
      )}

      <CierreContacto texto="Escríbenos a incubaschool@cidedidactica.org o por WhatsApp al (051) 992 008 397." />
    </TransicionPagina>
  );
}
