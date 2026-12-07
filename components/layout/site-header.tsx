import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { CtaLink } from "@/components/layout/cta-link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks } from "@/components/layout/nav-links";

export function SiteHeader() {
  // viewTransitionName: el header queda quieto al cambiar de página (app/globals.css).
  return (
    <header className="tono-noche sticky top-0 z-50 border-b border-filete" style={{ viewTransitionName: "cabecera-sitio" }}>
      <Container className="relative flex h-18 items-center justify-between gap-8">
        <Link href="/" className="shrink-0 rounded-sm">
          <Logo variante="blanco" alt="Incuba School, ir al inicio" className="w-[7.5rem]" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <NavLinks indicador className="relative flex items-center gap-1" />
        </nav>

        <CtaLink tamano="sitio-sm" className="hidden lg:inline-flex" />
        <MobileNav className="lg:hidden" />
      </Container>
    </header>
  );
}
