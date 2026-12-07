import { imagenes, type ClaveImagen } from "@/content/imagenes";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

type ImagenProps = {
  clave: ClaveImagen;
  /** true cuando el texto de al lado ya dice lo mismo (alt vacío). */
  decorativa?: boolean;
  alt?: string;
  prioridad?: boolean;
  className?: string;
};

/** <img> con basePath (asset), medidas reales y carga diferida. */
export function Imagen({ clave, decorativa = false, alt, prioridad = false, className }: ImagenProps) {
  const img = imagenes[clave];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- export estático con images.unoptimized; asset() añade el basePath
    <img
      src={asset(img.src)}
      alt={decorativa ? "" : (alt ?? img.alt)}
      width={img.width}
      height={img.height}
      loading={prioridad ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-auto max-w-full", className)}
    />
  );
}
