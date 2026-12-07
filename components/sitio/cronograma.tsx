import { MarcaPendiente, MODO_DEV } from "@/components/sitio/texto-rico";
import { esPendiente, type HitoCronograma } from "@/content/tipos";
import { cn } from "@/lib/utils";

/**
 * Cronograma de una edición (transcrito de la imagen original). Es una
 * secuencia real: lista ordenada, sin numeración visible (la fecha ordena).
 * Filas con fecha pendiente: en producción se omiten enteras (decisión de
 * Angel, Fase 3); en `npm run dev` se muestran resaltadas.
 */
export function Cronograma({ hitos, anio }: { hitos: HitoCronograma[]; anio: number }) {
  const visibles = MODO_DEV ? hitos : hitos.filter((h) => !esPendiente(h.fecha));
  return (
    <ol aria-label={`Cronograma ${anio}`} className="border-t border-filete">
      {visibles.map((h) => {
        const pendienteFila = esPendiente(h.fecha);
        return (
          <li
            key={h.evento}
            className={cn(
              "grid grid-cols-1 gap-1 border-b border-filete py-4 sm:grid-cols-[minmax(9rem,13rem)_1fr] sm:gap-6",
              pendienteFila && "bloque-dev",
            )}
          >
            <span className="font-heading font-extrabold text-titulo">
              {esPendiente(h.fecha) ? <MarcaPendiente cifra={h.fecha} /> : h.fecha}
            </span>
            <span>{h.evento}</span>
          </li>
        );
      })}
    </ol>
  );
}
