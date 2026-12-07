// Tipos comunes del contenido migrado de cidedidactica.org (Fase 2A).
//
// Convenciones:
// - El texto es LITERAL del sitio viejo. Solo se corrigen los typos de
//   docs/CONTENT.md §0, siempre con un comentario "Corrección §0".
// - Los titulares que en el original estaban en MAYÚSCULAS se guardan en
//   minúscula normal (la mayúscula era estilo de Divi, no texto). Las palabras
//   no cambian.
// - "TODO(Angel): jerarquía antigua" marca texto que presenta a Impulso como
//   programa padre o a Incuba School como "Programa Formativo". Se deja literal.

import type { ClaveRespaldo } from "./imagenes";

/**
 * Cifra o fecha en conflicto (docs/CONTENT.md §3). NO se publica.
 * - En producción: se sustituye por `neutro` (frase sin números). Si no hay
 *   `neutro`, se omite el párrafo o el bloque entero.
 * - En `npm run dev`: se muestra `original` resaltado, con `motivo` al pasar el cursor.
 */
export type CifraPendiente = {
  tipo: "cifra-pendiente";
  original: string;
  motivo: string;
  /** TODO(Angel): frase neutra nuestra (no del sitio viejo) hasta confirmar la cifra. */
  neutro?: string;
};

export function pendiente(original: string, motivo: string, neutro?: string): CifraPendiente {
  return { tipo: "cifra-pendiente", original, motivo, neutro };
}

export function esPendiente(v: unknown): v is CifraPendiente {
  return typeof v === "object" && v !== null && (v as CifraPendiente).tipo === "cifra-pendiente";
}

/** Párrafo literal; si contiene cifras en conflicto, va troceado. */
export type Texto = string | ReadonlyArray<string | CifraPendiente>;

export type Enlace = { etiqueta: string; href: string };

export type Video = {
  titulo: string;
  url: string;
  /** Para incrustar con youtube-nocookie. */
  youtubeId?: string;
};

export type HitoCronograma = { fecha: string | CifraPendiente; evento: string };

export type Bloque = { titulo: string; texto: Texto };

/** `respaldo`: foto fuera de public/ (sección de equipo omitida hasta confirmar). */
export type Persona = { nombre: string; rol: string; respaldo?: ClaveRespaldo };

/** Página del sitio viejo de la que sale cada módulo. */
export type Fuente = { url: string; modificada?: string };

export const FECHA_RELEVAMIENTO = "2026-12-07";
