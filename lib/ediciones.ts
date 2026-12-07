import type { Edicion } from "@/content/ediciones";

const ORDINALES: Record<Edicion["numero"], string> = {
  I: "Primera edición",
  II: "Segunda edición",
  III: "Tercera edición",
  IV: "Cuarta edición",
};

/** "Segunda edición, Edición Bicentenario" */
export function ordinalEdicion(e: Pick<Edicion, "numero" | "bajada">): string {
  const base = ORDINALES[e.numero];
  return e.bajada && e.bajada.startsWith("Edición") ? `${base}, ${e.bajada}` : base;
}

/** Correos y formularios de inscripción de ediciones pasadas (ya cerradas). */
export function esFormulario(href: string): boolean {
  return /forms\.gle|docs\.google\.com\/forms/.test(href);
}
