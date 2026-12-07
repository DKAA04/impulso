import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** blanco/dorado sobre azul noche; negro sobre marfil o blanco. */
  variante: "blanco" | "dorado" | "negro";
  /** Texto alternativo; dentro de un enlace, describe el destino. */
  alt?: string;
  className?: string;
};

// TODO(Angel): reemplazar por la versión vectorial (SVG) cuando exista.
export function Logo({ variante, alt = "Incuba School", className }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- export estático; ruta con basePath vía asset()
    <img
      src={asset(`/brand/incuba-school-logo-${variante}.png`)}
      alt={alt}
      width={1694}
      height={670}
      className={cn("h-auto", className)}
    />
  );
}
