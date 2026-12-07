import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function esExterno(href: string) {
  return /^https?:\/\//.test(href);
}

type EnlaceProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Icono de enlace externo (solo si es externo). */
  icono?: boolean;
};

/**
 * Interno → next/link (añade el basePath). Externo → nueva pestaña, avisado a
 * lectores de pantalla. mailto:/tel: → <a> normal.
 */
export function Enlace({ href, children, className, icono = true }: EnlaceProps) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  if (!esExterno(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn(icono && "inline-flex items-baseline gap-1", className)}>
      {children}
      {icono && <ArrowUpRight aria-hidden className="size-[0.9em] shrink-0 self-center" />}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  );
}
