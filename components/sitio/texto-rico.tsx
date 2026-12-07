import { Fragment, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { esPendiente, type CifraPendiente, type Texto } from "@/content/tipos";

/**
 * true solo en `npm run dev`. En `next build` (export) es "production" y todo lo
 * marcado como pendiente desaparece o se sustituye por su frase neutra.
 */
export const MODO_DEV = process.env.NODE_ENV === "development";

/** Marca visible de una cifra pendiente (solo en desarrollo). */
export function MarcaPendiente({ cifra }: { cifra: CifraPendiente }) {
  return (
    <mark className="pendiente-dev" title={`Pendiente: ${cifra.motivo}`}>
      {cifra.original}
    </mark>
  );
}

const CORREO = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/;

/** Convierte las direcciones de correo de un texto literal en enlaces mailto:. */
function conCorreos(texto: string): ReactNode {
  const trozos = texto.split(CORREO);
  if (trozos.length === 1) return texto;
  return trozos.map((t, i) =>
    i % 2 === 1 ? (
      <a key={i} href={`mailto:${t}`} className="font-bold underline underline-offset-[0.2em]">
        {t}
      </a>
    ) : (
      <Fragment key={i}>{t}</Fragment>
    ),
  );
}

/**
 * Resuelve un Texto: en desarrollo resalta las cifras pendientes; en producción
 * las cambia por su `neutro` o devuelve null si alguna no tiene (se omite).
 */
export function resolverTexto(texto: Texto): ReactNode | null {
  if (typeof texto === "string") return conCorreos(texto);
  const partes: ReactNode[] = [];
  for (const [i, seg] of texto.entries()) {
    if (typeof seg === "string") partes.push(conCorreos(seg));
    else if (MODO_DEV) partes.push(<MarcaPendiente key={i} cifra={seg} />);
    else if (seg.neutro === undefined) return null;
    else partes.push(seg.neutro);
  }
  return partes.map((p, i) => <Fragment key={i}>{p}</Fragment>);
}

/** Valor suelto que puede estar pendiente (una fecha, una cifra). */
export function resolverValor(valor: string | CifraPendiente, enProduccion: string): ReactNode {
  if (!esPendiente(valor)) return valor;
  return MODO_DEV ? <MarcaPendiente cifra={valor} /> : enProduccion;
}

export function Parrafo({ texto, className }: { texto: Texto; className?: string }) {
  const contenido = resolverTexto(texto);
  if (contenido === null) return null;
  return <p className={className}>{contenido}</p>;
}

export function Parrafos({ textos, className }: { textos: readonly Texto[]; className?: string }) {
  return (
    <div className={cn("space-y-5", className)}>
      {textos.map((t, i) => (
        <Parrafo key={i} texto={t} />
      ))}
    </div>
  );
}

/**
 * Bloque que solo existe en desarrollo (p. ej. cifras en conflicto, secciones
 * sin contenido confirmado). En producción no se renderiza nada.
 */
export function SoloDev({ motivo, children }: { motivo: string; children?: ReactNode }) {
  if (!MODO_DEV) return null;
  return (
    <div className="solo-dev" role="note">
      <p className="solo-dev__etiqueta">Solo en desarrollo · no se publica: {motivo}</p>
      {children}
    </div>
  );
}
