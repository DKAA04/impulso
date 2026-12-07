"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Estado = "inactivo" | "cargando" | "completo";

/**
 * Barra mostaza arriba del todo durante la navegación entre páginas:
 * arranca al hacer clic en un enlace interno y se completa al llegar.
 *
 * Además, respaldo de la transición de entrada: si el navegador no tiene
 * View Transitions, reproduce la animación de entrada en #contenido.
 */
export function ProgresoNavegacion() {
  const pathname = usePathname();
  const [estado, setEstado] = useState<Estado>("inactivo");
  const [rutaPrevia, setRutaPrevia] = useState(pathname);

  // Llegada a la nueva ruta: completar la barra (ajuste de estado en render).
  if (pathname !== rutaPrevia) {
    setRutaPrevia(pathname);
    setEstado("completo");
  }

  // Clic en un enlace interno a otra página → arranca la barra.
  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setEstado("cargando");
    };
    document.addEventListener("click", alClic, true);
    return () => document.removeEventListener("click", alClic, true);
  }, []);

  // Completa → se desvanece y vuelve a reposo.
  useEffect(() => {
    if (estado !== "completo") return;
    const t = window.setTimeout(() => setEstado("inactivo"), 450);
    return () => window.clearTimeout(t);
  }, [estado]);

  // Respaldo sin View Transitions: reproducir la entrada del contenido.
  useEffect(() => {
    // Los tipos de DOM la dan por existente; en navegadores viejos no lo está.
    const conVT = typeof (document as { startViewTransition?: unknown }).startViewTransition === "function";
    if (conVT) return;
    const main = document.getElementById("contenido");
    if (!main) return;
    main.classList.remove("entrada-respaldo");
    void main.offsetWidth; // reinicia la animación
    main.classList.add("entrada-respaldo");
  }, [pathname]);

  return <div aria-hidden className="progreso-navegacion" data-estado={estado} />;
}
