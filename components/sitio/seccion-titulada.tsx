import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section, type Tono } from "@/components/layout/section";
import { slug } from "@/lib/slug";
import { cn } from "@/lib/utils";

type SeccionTituladaProps = {
  titulo: string;
  /** Texto bajo el titular (columna estrecha o encima del contenido). */
  intro?: ReactNode;
  tono?: Tono;
  filete?: boolean;
  /** "dividida": titular 4/12 + contenido 8/12. "completa": titular arriba, contenido a todo el ancho. */
  disposicion?: "dividida" | "completa";
  id?: string;
  children?: ReactNode;
  className?: string;
};

/** Sección con h2. Composición asimétrica por defecto (4/8). */
export function SeccionTitulada({
  titulo,
  intro,
  tono = "marfil",
  filete = false,
  disposicion = "dividida",
  id,
  children,
  className,
}: SeccionTituladaProps) {
  const idTitulo = `${id ?? slug(titulo)}-titulo`;
  return (
    <Section tono={tono} filete={filete} id={id ?? slug(titulo)} aria-labelledby={idTitulo} className={className}>
      <Container>
        {disposicion === "dividida" ? (
          <Grid>
            <div className="md:col-span-4">
              <h2 id={idTitulo} className="text-h2">
                {titulo}
              </h2>
              {intro && <div className="mt-5 text-suave">{intro}</div>}
            </div>
            <div className="md:col-span-8">{children}</div>
          </Grid>
        ) : (
          <>
            <div className="max-w-3xl">
              <h2 id={idTitulo} className="text-h2">
                {titulo}
              </h2>
              {intro && <div className="mt-5 max-w-prose text-suave">{intro}</div>}
            </div>
            <div className={cn(children ? "mt-12" : undefined)}>{children}</div>
          </>
        )}
      </Container>
    </Section>
  );
}
