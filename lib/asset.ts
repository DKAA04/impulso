/**
 * Prefija una ruta de public/ con el basePath (/incuba-school).
 * next/link y next/image ya lo hacen solos; <img src>, CSS url() y las
 * props `src` del hero, no. Uso: asset("/brand/incuba-school-logo-blanco.png")
 */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
