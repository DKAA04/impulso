import type { ReactNode } from "react";

import { Enlace } from "@/components/sitio/enlace";
import { Imagen } from "@/components/sitio/imagen";
import type { ClaveImagen } from "@/content/imagenes";
import { cn } from "@/lib/utils";

type TarjetaProps = {
  titulo: string;
  href?: string | null;
  /** Texto visible del enlace al pie (toda la tarjeta es clicable). */
  etiquetaEnlace?: string;
  imagen?: ClaveImagen | null;
  /** Línea pequeña sobre el título con información real (fecha, tipo). */
  antetitulo?: ReactNode;
  children?: ReactNode;
  className?: string;
  nivel?: "h2" | "h3";
};

/**
 * Tarjeta blanca con filete. Colores fijos (no dependen de la superficie):
 * funciona igual sobre marfil que sobre azul noche.
 */
export function Tarjeta({ titulo, href, etiquetaEnlace, imagen, antetitulo, children, className, nivel = "h3" }: TarjetaProps) {
  const Titulo = nivel;
  return (
    <article
      className={cn(
        "group/tarjeta relative flex flex-col overflow-hidden rounded-xl border border-[rgb(24_40_61_/_0.16)] bg-blanco text-carbon",
        href && "transition-[border-color,box-shadow,transform] duration-[420ms] ease-[var(--ease-suave)] hover:-translate-y-1 hover:border-noche hover:shadow-[0_18px_40px_-18px_rgb(24_40_61_/_0.45)] has-[a:focus-visible]:outline-[3px] has-[a:focus-visible]:outline-offset-[3px] has-[a:focus-visible]:outline-[color:var(--superficie-foco)] has-[a:focus-visible]:outline-solid",
        className,
      )}
    >
      {imagen && (
        <div className="overflow-hidden bg-marfil">
          {/* Zoom muy leve al pasar: solo si la tarjeta es un enlace. */}
          <Imagen
            clave={imagen}
            decorativa
            className={cn(
              "aspect-[4/3] w-full object-cover",
              href && "transition-transform duration-[var(--dur-lenta)] ease-[var(--ease-suave)] group-hover/tarjeta:scale-[1.06]",
            )}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        {antetitulo && <p className="mb-2 text-small text-carbon-suave">{antetitulo}</p>}
        <Titulo className="font-heading text-[1.375rem] leading-tight font-extrabold text-noche">
          {href ? (
            <Enlace href={href} icono={false} className="outline-none after:absolute after:inset-0 after:content-['']">
              {titulo}
            </Enlace>
          ) : (
            titulo
          )}
        </Titulo>
        {children && <div className="mt-3 flex-1 text-carbon">{children}</div>}
        {href && etiquetaEnlace && (
          <span aria-hidden className="mt-6 font-bold text-noche underline decoration-1 underline-offset-[0.25em] transition-[text-decoration-thickness] duration-200 group-hover/tarjeta:decoration-2">
            {etiquetaEnlace}
          </span>
        )}
      </div>
    </article>
  );
}
