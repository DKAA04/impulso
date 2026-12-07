import SculptureHero from "@/components/ui/liquid-sculpture-hero";
import { cta } from "@/content/site";
import { asset } from "@/lib/asset";

const AZUL_NOCHE = "#18283D";
const FOCO = asset("/brand/incuba-school-bulb-dorado.png");

/**
 * Hero de la portada: el foco del logo formado por partículas sobre azul noche.
 * Es el único momento con movimiento orquestado del sitio (intro de ensamblado).
 * Estilos propios en app/globals.css (.hero-incuba).
 * Los enlaces del hero son <a> simples: llevan el basePath vía asset().
 */
export function HeroInicio() {
  return (
    <SculptureHero
      className="tono-noche hero-incuba"
      height="calc(100svh - 4.5rem)"
      // Más pequeño que el valor por defecto: en escritorio no toca el header y en
      // móvil no queda bajo el titular (texto claro sobre mostaza ≈ 2:1).
      sculptureScale={0.8}
      mobileSculptureScale={0.5}
      // Mismo foco en todas las variantes: si no, el componente usa sus imágenes de demo.
      src={FOCO}
      darkSrc={FOCO}
      mobileSrc={FOCO}
      mobileDarkSrc={FOCO}
      imageAlt="Foco del logo de Incuba School formado por partículas doradas"
      background={AZUL_NOCHE}
      darkBackground={AZUL_NOCHE}
      theme="dark"
      themeToggle={false}
      showNav={false}
      loadFonts={false}
      headingFont="var(--font-red-hat-display), system-ui, sans-serif"
      accentFont="var(--font-red-hat-display), system-ui, sans-serif"
      bodyFont="var(--font-digitos), var(--font-atkinson), system-ui, sans-serif"
      eyebrow=""
      // Espacio antes de \n: cada línea es un <span> y sin él el texto queda "vuelvenproyectos".
      headline={"Ideas que se vuelven \nproyectos desde el colegio"}
      headlineAccent=""
      body="Formación en innovación y emprendimiento escolar para estudiantes, docentes y colegios. Un programa de CIDE Didáctica."
      primaryCta={{ label: cta.etiqueta, href: asset(cta.href) }}
      secondaryCta={{ label: "Conoce el programa", href: asset("/programa/") }}
      hint="Pasa el cursor por el foco"
      hintTouch="Toca el foco"
      intro
    />
  );
}
