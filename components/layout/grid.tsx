import { cn } from "@/lib/utils";

/**
 * Grilla de 12 columnas (1 en móvil). Las columnas se reparten con
 * `md:col-span-*` en los hijos; la composición base del sitio es asimétrica
 * (5/7 o 4/8), no mitades.
 */
export function Grid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("grid grid-cols-1 gap-x-gutter gap-y-10 md:grid-cols-12", className)}
      {...props}
    />
  );
}
