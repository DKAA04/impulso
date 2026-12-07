"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
};

export function NavLinks({ className, enlaceClassName, onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {navegacion.map(({ href, etiqueta }) => {
        const activo = esRutaActiva(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={activo ? "page" : undefined}
              className={cn(
                "font-heading font-bold text-blanco decoration-2 underline-offset-[0.35em] hover:underline",
                activo && "underline decoration-mostaza",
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
}
