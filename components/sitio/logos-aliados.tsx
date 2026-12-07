import { Enlace } from "@/components/sitio/enlace";
import { Imagen } from "@/components/sitio/imagen";
import { aliados, type IdAliado } from "@/content/aliados";
import { cn } from "@/lib/utils";

/** Rejilla de logos sobre baldosas blancas (los logos traen fondo blanco). */
export function LogosAliados({ ids, className }: { ids: readonly IdAliado[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4", className)}>
      {ids.map((id) => {
        const a = aliados[id];
        const logo = (
          <Imagen clave={a.logo} alt={a.nombre} className="max-h-16 w-auto object-contain transition-transform duration-[var(--dur-media)] ease-[var(--ease-suave)] group-hover/logo:scale-[1.08]" />
        );
        const baldosa = "flex h-28 items-center justify-center rounded-lg border border-[rgb(24_40_61_/_0.12)] bg-blanco p-5";
        return (
          <li key={id}>
            {a.href ? (
              <Enlace href={a.href} icono={false} className={cn(baldosa, "group/logo transition-[border-color,box-shadow,transform] duration-[420ms] ease-[var(--ease-suave)] hover:-translate-y-1 hover:border-noche hover:shadow-[0_14px_30px_-16px_rgb(24_40_61_/_0.45)]")}>
                {logo}
              </Enlace>
            ) : (
              <div className={baldosa}>{logo}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
