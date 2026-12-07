import type { Metadata } from "next";

import type { Tono } from "@/components/layout/section";
import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { LogosAliados } from "@/components/sitio/logos-aliados";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { aliados, aliadosEdicionesPasadas, gruposAliados, type GrupoAliado, type IdAliado } from "@/content/aliados";

export const metadata: Metadata = {
  title: "Aliados",
  description:
    "Instituciones públicas, universidades y empresas que han colaborado con Reto Impulso, Impulso e Incuba School.",
};

const ids = Object.keys(aliados) as IdAliado[];
// TODO(Angel): agrupación Estado / universidades / empresas pendiente de confirmar (content/aliados.ts).
const orden: GrupoAliado[] = ["estado", "universidades", "empresa"];
const tonos: Tono[] = ["marfil", "blanco", "marfil"];

export default function Aliados() {
  return (
    <>
      <EncabezadoPagina titulo="Aliados" bajada={aliadosEdicionesPasadas.texto} />
      {orden.map((grupo, i) => (
        <SeccionTitulada key={grupo} titulo={gruposAliados[grupo]} tono={tonos[i]} filete={i > 0}>
          <LogosAliados ids={ids.filter((id) => aliados[id].grupo === grupo)} className="lg:grid-cols-3" />
        </SeccionTitulada>
      ))}
      <CierreContacto texto="¿Tu organización quiere colaborar con Reto Impulso o Incuba School? Escríbenos a impulso@cidedidactica.org." />
    </>
  );
}
