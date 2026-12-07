import { resolverValor } from "@/components/sitio/texto-rico";
import type { HitoCronograma } from "@/content/tipos";

/**
 * Cronograma de una edición (transcrito de la imagen original). Es una
 * secuencia real: lista ordenada, sin numeración visible (la fecha ordena).
 * Las fechas en conflicto salen como «Fecha por confirmar» en producción.
 */
export function Cronograma({ hitos, anio }: { hitos: HitoCronograma[]; anio: number }) {
  return (
    <ol aria-label={`Cronograma ${anio}`} className="border-t border-filete">
      {hitos.map((h) => (
        <li
          key={h.evento}
          className="grid grid-cols-1 gap-1 border-b border-filete py-4 sm:grid-cols-[minmax(9rem,13rem)_1fr] sm:gap-6"
        >
          <span className="font-heading font-extrabold text-titulo">{resolverValor(h.fecha, "Fecha por confirmar")}</span>
          <span>{h.evento}</span>
        </li>
      ))}
    </ol>
  );
}
