import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cta } from "@/content/site";
import { cn } from "@/lib/utils";

type CtaLinkProps = {
  tamano?: "sitio" | "sitio-sm";
  className?: string;
  onClick?: () => void;
};

/** El único CTA del sitio (content/site.ts). Mismo texto y destino en todas partes. */
export function CtaLink({ tamano = "sitio", className, onClick }: CtaLinkProps) {
  return (
    <Link
      href={cta.href}
      onClick={onClick}
      className={cn(buttonVariants({ variant: "cta", size: tamano }), className)}
    >
      {cta.etiqueta}
    </Link>
  );
}
