import type { ReactNode } from "react";

import { Parrafo } from "@/components/sitio/texto-rico";
import type { Texto } from "@/content/tipos";
import { cn } from "@/lib/utils";

export type ItemBloque = { titulo: string; texto: Texto; extra?: ReactNode };

/**
 * Lista de bloques título + texto separados por filetes (principios, ejes,
 * beneficios). Sin números: no son una secuencia.
 */
export function ListaBloques({ bloques, columnas = 2, className }: { bloques: ItemBloque[]; columnas?: 2 | 3; className?: string }) {
  return (
    <ul className={cn("grid gap-x-gutter", columnas === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2", className)}>
      {bloques.map((b) => (
        <li key={b.titulo} className="border-t border-filete pt-6 pb-10">
          <h3 className="font-heading text-[1.3125rem] leading-tight font-extrabold">{b.titulo}</h3>
          {b.texto !== "" && <Parrafo texto={b.texto} className="mt-3" />}
          {b.extra}
        </li>
      ))}
    </ul>
  );
}
