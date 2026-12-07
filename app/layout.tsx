import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Red_Hat_Display } from "next/font/google";
import localFont from "next/font/local";

import { ProgresoNavegacion } from "@/components/layout/progreso-navegacion";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { INDEXABLE, NOMBRE_SITIO, SITIO_URL } from "@/content/site";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-red-hat-display",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "swap",
});

// Solo los dígitos 0-9, en Red Hat Text: Atkinson Hyperlegible Next dibuja el
// cero con barra y no trae ninguna feature OpenType para quitarlo.
// Licencia OFL en app/fonts/OFL-RedHatText.txt.
const digitos = localFont({
  src: "./fonts/red-hat-text-latin.woff2",
  variable: "--font-digitos",
  weight: "300 700",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0030-0039" }],
});

export const metadata: Metadata = {
  // Incluye la ruta base: las URLs relativas de canonical, og:url y og:image se
  // componen a partir de aquí («/programa/» → …/incuba-school/programa/).
  metadataBase: new URL(SITIO_URL),
  title: {
    default: NOMBRE_SITIO,
    template: `%s · ${NOMBRE_SITIO}`,
  },
  description:
    "Incuba School, programa de CIDE Didáctica de formación en innovación y emprendimiento escolar. Incluye Impulso: Reto Impulso, Red Impulso y formación.",
  // INDEXABLE = false (content/site.ts) → noindex en todas las páginas.
  robots: INDEXABLE ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      // Scroll suave solo para anclas; Next lo desactiva al cambiar de ruta.
      data-scroll-behavior="smooth"
      className={`${redHatDisplay.variable} ${atkinson.variable} ${digitos.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-mostaza focus:px-5 focus:py-3 focus:font-bold focus:text-noche"
        >
          Saltar al contenido
        </a>
        <ProgresoNavegacion />
        <SiteHeader />
        <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
