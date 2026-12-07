import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div"> & {
  /** "page" = ancho completo del sitio; "prose" = ancho de lectura (~65 caracteres). */
  ancho?: "page" | "prose";
};

export function Container({ ancho = "page", className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-gutter",
        ancho === "page" ? "max-w-page" : "max-w-[calc(var(--container-prose)+2*var(--spacing-gutter))]",
        className,
      )}
      {...props}
    />
  );
}
