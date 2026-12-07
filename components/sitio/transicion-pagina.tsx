import { ViewTransition, type ReactNode } from "react";

/**
 * Envuelve el contenido de cada página para la transición al navegar con
 * <Link>: la página que sale se desvanece y la nueva aparece con un ligero
 * ascenso (CSS en app/globals.css, «Transición entre páginas»).
 *
 * Va en cada page.tsx (no en el layout: el layout persiste entre rutas y ahí
 * enter/exit nunca se disparan). El <div> da una caja que el navegador puede
 * capturar. Sin soporte de View Transitions, la navegación funciona igual.
 * Las flechas atrás/adelante del navegador no animan (decisión de React).
 */
export function TransicionPagina({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="pagina-entra" exit="pagina-sale" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
