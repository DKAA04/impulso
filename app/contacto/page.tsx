import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { Enlace } from "@/components/sitio/enlace";
import { contacto, redes } from "@/content/site";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Contacto",
  descripcion:
    "Contacta con Incuba School e Impulso por WhatsApp (+51 992 008 397) o por correo. Alejandro Tirado 217, oficina 505, Jesús María, Lima.",
  ruta: "/contacto/",
});

// Sin formulario por ahora (decisión de Angel, 2B).
// TODO(Angel): ¿formulario con Formspree/Getform o mailto:? (BRIEF.md §4)
export default function Contacto() {
  return (
    <TransicionPagina>
      <EncabezadoPagina titulo="Contacto" bajada="Escríbenos por WhatsApp o por correo." />

      <Section tono="marfil" aria-label="Medios de contacto">
        <Container>
          <Grid>
            <div className="md:col-span-5">
              <h2 className="text-h2">WhatsApp</h2>
              <p className="mt-5 font-heading text-h3 font-extrabold text-titulo">{contacto.whatsapp.numero}</p>
              <Enlace href={contacto.whatsapp.href} className={`${buttonVariants({ variant: "primario", size: "sitio" })} mt-6`}>
                Escribir por WhatsApp
              </Enlace>
              <h2 className="mt-16 text-h2">Dirección</h2>
              <address className="mt-5 max-w-[30ch] text-lead not-italic">{contacto.direccion}</address>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <h2 className="text-h2">Correo</h2>
              <ul className="mt-5 border-t border-filete">
                {contacto.correos.map((c) => (
                  <li key={c.direccion} className="border-b border-filete py-5">
                    <p className="text-small text-suave">{c.para}</p>
                    <a
                      href={`mailto:${c.direccion}`}
                      className="subrayado mt-1 inline-block font-heading text-[1.25rem] font-extrabold break-all text-noche"
                    >
                      {c.direccion}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section tono="noche" aria-labelledby="redes-titulo">
        <Container>
          <h2 id="redes-titulo" className="text-h2">
            Redes
          </h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {redes.map(({ grupo, enlaces }) => (
              <div key={grupo} className="border-t border-filete pt-5">
                <h3 className="font-heading text-h3 font-extrabold">{grupo}</h3>
                <ul className="mt-4 space-y-3">
                  {enlaces.map((r) => (
                    <li key={r.href}>
                      <Enlace href={r.href} className="subrayado text-lead">
                        {r.etiqueta}
                        <span className="sr-only"> de {grupo}</span>
                      </Enlace>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </TransicionPagina>
  );
}
