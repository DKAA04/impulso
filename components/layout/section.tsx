import { cn } from "@/lib/utils";

export type Tono = "noche" | "marfil" | "blanco";

type SectionProps = React.ComponentProps<"section"> & {
  /** Superficie a sangre completa. Define color de texto, titulares y foco. */
  tono?: Tono;
  /** Filete fino arriba, para separar dos secciones del mismo tono. */
  filete?: boolean;
};

export function Section({ tono = "marfil", filete = false, className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        `tono-${tono}`,
        "py-section",
        filete && "border-t border-filete",
        className,
      )}
      {...props}
    />
  );
}
