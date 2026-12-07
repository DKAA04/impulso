import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";

export type Miga = { etiqueta: string; href: string };

type EncabezadoPaginaProps = {
  titulo: string;
  bajada?: ReactNode;
  /** Rutas anteriores (sin la página actual). */
  migas?: Miga[];
  /** Columna derecha (4/12) en escritorio. */
  aside?: ReactNode;
};

/** Encabezado de página interior: azul noche a sangre, titular grande a la izquierda. */
export function EncabezadoPagina({ titulo, bajada, migas, aside }: EncabezadoPaginaProps) {
  return (
    <header className="tono-noche border-b border-filete">
      <Container className="pt-14 pb-14 md:pt-20 md:pb-20">
        {migas && migas.length > 0 && (
          <nav aria-label="Ruta de navegación">
            <ol className="flex flex-wrap items-center gap-x-2 text-small text-suave">
              {migas.map((m) => (
                <li key={m.href} className="flex items-center gap-2">
                  <Link href={m.href} className="underline-offset-[0.25em] hover:underline">
                    {m.etiqueta}
                  </Link>
                  <span aria-hidden>/</span>
                </li>
              ))}
              <li aria-current="page" className="text-blanco">
                {titulo}
              </li>
            </ol>
          </nav>
        )}
        <Grid className="mt-8 items-end">
          <div className={aside ? "md:col-span-8" : "md:col-span-10"}>
            <h1 className="text-h1">{titulo}</h1>
            {bajada && <p className="mt-6 max-w-[42ch] text-lead text-suave">{bajada}</p>}
          </div>
          {aside && <div className="md:col-span-4">{aside}</div>}
        </Grid>
      </Container>
    </header>
  );
}
