import { buttonVariants } from "@/components/ui/button";
import { Enlace } from "@/components/sitio/enlace";
import type { Enlace as TipoEnlace } from "@/content/tipos";
import { cn } from "@/lib/utils";

/** Fila de botones de contorno (documentos, formularios, recursos). */
export function BotonesEnlace({ enlaces, className }: { enlaces: TipoEnlace[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {enlaces.map((e) => (
        <li key={e.href}>
          <Enlace href={e.href} className={cn(buttonVariants({ variant: "contorno", size: "sitio" }), "whitespace-normal text-left")}>
            {e.etiqueta}
          </Enlace>
        </li>
      ))}
    </ul>
  );
}
