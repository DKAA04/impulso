"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { CtaLink } from "@/components/layout/cta-link";
import { NavLinks } from "@/components/layout/nav-links";
import { cn } from "@/lib/utils";

/** Menú desplegable para móvil y tablet (bajo lg). Cierra con Escape o al navegar. */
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
    <div className={className}>
      <button
        ref={botonRef}
        type="button"
        aria-expanded={abierto}
        aria-controls={panelId}
        onClick={() => setAbierto((v) => !v)}
        className="inline-flex h-11 items-center gap-2 rounded-full px-3 font-heading font-bold text-blanco"
      >
        {abierto ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        {abierto ? "Cerrar" : "Menú"}
      </button>

      <div
        id={panelId}
        hidden={!abierto}
        className={cn(
          "tono-noche absolute inset-x-0 top-full border-y border-filete",
          "max-h-[calc(100dvh-4.5rem)] overflow-y-auto",
        )}
      >
        <nav aria-label="Principal" className="px-gutter py-8">
          <NavLinks
            onNavigate={cerrar}
            className="flex flex-col gap-1"
            enlaceClassName="block py-3 text-h3"
          />
          <CtaLink onClick={cerrar} className="mt-8 w-full sm:w-auto" />
        </nav>
      </div>
    </div>
  );
}
