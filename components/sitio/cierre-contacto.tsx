import { Container } from "@/components/layout/container";
import { CtaLink } from "@/components/layout/cta-link";
import { Section } from "@/components/layout/section";
import { Parrafo } from "@/components/sitio/texto-rico";

type CierreContactoProps = {
  titulo?: string;
  /** Texto literal de la página de origen (su bloque «Contacto»). */
  texto: string;
};

/** Último bloque de cada página: texto de contacto + el CTA único del sitio. */
export function CierreContacto({ titulo = "Contacto", texto }: CierreContactoProps) {
  return (
    <Section tono="marfil" filete aria-labelledby="cierre-contacto-titulo">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2 id="cierre-contacto-titulo" className="text-h2">
            {titulo}
          </h2>
          <Parrafo texto={texto} className="mt-5 text-lead" />
        </div>
        <CtaLink />
      </Container>
    </Section>
  );
}
