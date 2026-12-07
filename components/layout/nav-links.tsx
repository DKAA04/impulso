"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { navegacion } from "@/content/site";
import { cn } from "@/lib/utils";

const sinBarra = (ruta: string) => (ruta.length > 1 ? ruta.replace(/\/$/, "") : ruta);

/** Activo si es la ruta o una subruta (p. ej. /impulso/reto/ marca "Impulso"). */
export function esRutaActiva(pathname: string, href: string) {
  const actual = sinBarra(pathname);
  const destino = sinBarra(href);
  return actual === destino || actual.startsWith(`${destino}/`);
}

type NavLinksProps = {
  className?: string;
  enlaceClassName?: string;
  onNavigate?: () => void;
  /**
   * Menú de escritorio: una píldora clara sigue al ratón (o al foco) de un
   * enlace a otro; el activo lleva la raya mostaza.
   */
  indicador?: boolean;
};

type Posicion = { x: number; w: number; visible: boolean };

export function NavLinks({ className, enlaceClassName, onNavigate, indicador = false }: NavLinksProps) {
  const pathname = usePathname();
  const contenedorRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<Posicion>({ x: 0, w: 0, visible: false });
  // La primera aparición no se desliza desde x=0: entra en su sitio y solo crece.
  const [colocado, setColocado] = useState(false);

  const seguir = (el: HTMLElement) => {
    const caja = contenedorRef.current?.getBoundingClientRect();
    if (!caja) return;
    const r = el.getBoundingClientRect();
    setPos({ x: r.left - caja.left, w: r.width, visible: true });
    if (!pos.visible) setColocado(false);
    else setColocado(true);
  };
  const ocultar = () => setPos((p) => ({ ...p, visible: false }));

  const lista = (
    <ul className={className} onMouseLeave={indicador ? ocultar : undefined}>
      {navegacion.map(({ href, etiqueta }) => {
        const activo = esRutaActiva(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              onMouseEnter={indicador ? (e) => seguir(e.currentTarget) : undefined}
              onFocus={indicador ? (e) => seguir(e.currentTarget) : undefined}
              onBlur={indicador ? ocultar : undefined}
              aria-current={activo ? "page" : undefined}
              className={cn(
                indicador ? "nav-enlace" : "subrayado",
                "font-heading font-bold text-blanco",
                enlaceClassName,
              )}
            >
              {etiqueta}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  if (!indicador) return lista;

  return (
    <div ref={contenedorRef} className="relative">
      <span
        aria-hidden
        className="nav-pildora"
        data-visible={pos.visible || undefined}
        data-colocado={colocado || undefined}
        style={{ transform: `translateX(${pos.x}px)`, width: pos.w }}
      />
      {lista}
    </div>
  );
}
