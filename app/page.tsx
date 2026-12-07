import { HeroInicio } from "@/components/home/hero-inicio";
import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";

// Portada provisional para revisar tokens y layout (Fase 1, punto 3).
// El contenido real de la portada entra en la Fase 2.
export default function Inicio() {
  return (
    <>
      <HeroInicio />

      <Section tono="marfil">
        <Container>
          <Grid>
            <h2 className="text-h2 md:col-span-5">Escala tipográfica</h2>
            <div className="space-y-4 md:col-span-7">
              <p className="text-h3 font-heading font-extrabold text-titulo">Titular de tercer nivel</p>
              <p className="text-lead">Entradilla en Atkinson Hyperlegible Next, con cifras 2020, 2021, 2022 y 2024 en Red Hat Text.</p>
              <p className="max-w-prose">
                Texto de cuerpo a 18 px con interlínea 1,6. El ancho de lectura se limita a unos 65 caracteres por línea.
                Los dígitos 0123456789 usan Red Hat Text para evitar el cero con barra.
              </p>
              <p className="text-small text-suave">Texto pequeño y secundario en carbón suave.</p>
            </div>
          </Grid>
        </Container>
      </Section>

      <Section tono="blanco" filete>
        <Container>
          <h2 className="text-h2">Superficie blanca</h2>
          <p className="mt-4 max-w-prose">Para tarjetas y bloques que necesitan separarse del marfil.</p>
        </Container>
      </Section>
    </>
  );
}
