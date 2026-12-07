import type { Metadata } from "next";

import { CierreContacto } from "@/components/sitio/cierre-contacto";
import { EncabezadoPagina } from "@/components/sitio/encabezado-pagina";
import { LogosAliados } from "@/components/sitio/logos-aliados";
import { SeccionTitulada } from "@/components/sitio/seccion-titulada";
import { aliadosEdicionesPasadas, muroAliados } from "@/content/aliados";
import { metadatosPagina } from "@/lib/metadatos";
import { TransicionPagina } from "@/components/sitio/transicion-pagina";

export const metadata: Metadata = metadatosPagina({
  titulo: "Aliados",
  descripcion:
    "Instituciones públicas, universidades y empresas que han colaborado con Reto Impulso, Impulso e Incuba School.",
  ruta: "/aliados/",
});

export default function Aliados() {
  return (
    <TransicionPagina>
      <EncabezadoPagina titulo="Aliados" bajada={aliadosEdicionesPasadas.texto} />
      {/* Muro único, sin agrupar (decisión de Angel, Fase 3). */}
      <SeccionTitulada titulo="Organizaciones aliadas" disposicion="completa">
        <LogosAliados ids={muroAliados} />
      </SeccionTitulada>
      <CierreContacto texto="¿Tu organización quiere colaborar con Reto Impulso o Incuba School? Escríbenos a impulso@cidedidactica.org." />
    </TransicionPagina>
  );
}
