"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { CtaLink } from "@/components/layout/cta-link";
import { NavLinks } from "@/components/layout/nav-links";
import { cn } from "@/lib/utils";

/**
 * Menú desplegable para móvil y tablet (bajo lg).
 * Abre con un deslizamiento suave y los enlaces entran escalonados; una capa
 * oscura cubre la página (tocarla cierra). Cierra con Escape o al navegar.
 * Cerrado: `inert`, fuera del orden de tabulación y del árbol de accesibilidad.
 */
export function MobileNav({ className }: { className?: string }) {
  const [abierto, setAbierto] = useState(false);
  const panelId = useId();
  const botonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        botonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", alPulsar);
    return () => document.removeEventListener("keydown", alPulsar);
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <div className={className} data-abierto={abierto || undefined}>
      <button
        ref={botonRef}
        type="button"
        aria-expanded={abierto}
        aria-controls={panelId}
        onClick={() => setAbierto((v) => !v)}
        className="inline-flex h-11 items-center gap-2 rounded-full px-3 font-heading font-bold text-blanco transition-colors duration-200 hover:bg-white/10"
      >
        <span aria-hidden className="relative size-5">
          <Menu className="menu-icono absolute inset-0 size-5" data-visible={!abierto} />
          <X className="menu-icono absolute inset-0 size-5" data-visible={abierto} />
        </span>
        {abierto ? "Cerrar" : "Menú"}
      </button>

      {/* Capa sobre la página: oscurece y cierra al tocar. */}
      <div
        aria-hidden
        onClick={cerrar}
        className={cn(
          "menu-velo fixed inset-x-0 top-18 bottom-0 z-[-1] bg-noche/55 backdrop-blur-[2px]",
          !abierto && "pointer-events-none",
        )}
      />

      <div
        id={panelId}
        inert={!abierto}
        className={cn(
          "menu-panel tono-noche absolute inset-x-0 top-full border-y border-filete",
          "max-h-[calc(100dvh-4.5rem)] overflow-y-auto",
        )}
      >
        <nav aria-label="Principal" className="px-gutter py-8">
          <NavLinks
            onNavigate={cerrar}
            className="menu-lista flex flex-col"
            enlaceClassName="inline-block text-h3"
          />
          <div className="menu-cta mt-8">
            <CtaLink onClick={cerrar} className="w-full sm:w-auto" />
          </div>
        </nav>
      </div>
    </div>
  );
}
