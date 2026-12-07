import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";

export default function NoEncontrada() {
  return (
    <Section tono="marfil">
      <Container>
        <h1 className="text-h1">No encontramos esta página</h1>
        <p className="mt-6 max-w-prose text-lead">
          Puede que el enlace esté mal escrito o que la página se haya movido. Vuelve al inicio para seguir navegando.
        </p>
        <Link href="/" className={cn(buttonVariants({ variant: "primario", size: "sitio" }), "mt-10")}>
          Volver al inicio
        </Link>
      </Container>
    </Section>
  );
}
