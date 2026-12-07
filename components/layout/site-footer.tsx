import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { CtaLink } from "@/components/layout/cta-link";
import { contacto, navegacion, redes } from "@/content/site";

const enlace = "underline-offset-[0.25em] hover:underline";
const tituloColumna = "font-heading text-body font-bold text-blanco";

export function SiteFooter() {
  return (
    <footer className="tono-noche border-t border-filete">
      <Container className="py-section">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-filete pb-12 md:flex-row md:items-end">
          <div className="max-w-md">
            <Logo variante="dorado" className="w-44" />
            {/* TODO(Angel): texto institucional definitivo; por ahora solo la relación con CIDE Didáctica (CONTENT.md §1). */}
            <p className="mt-6 text-suave">Un programa de CIDE Didáctica.</p>
          </div>
          <CtaLink />
        </div>

        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <nav aria-label="Pie de página" className="lg:col-span-3">
            <h2 className={tituloColumna}>Secciones</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/" className={enlace}>Inicio</Link>
              </li>
              {navegacion.map(({ href, etiqueta }) => (
                <li key={href}>
                  <Link href={href} className={enlace}>{etiqueta}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <h2 className={tituloColumna}>Contacto</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={contacto.whatsapp.href} className={enlace} target="_blank" rel="noopener noreferrer">
                  WhatsApp {contacto.whatsapp.numero}
                  <span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </li>
              {contacto.correos.map(({ direccion, para }) => (
                <li key={direccion}>
                  <span className="block text-small text-suave">{para}</span>
                  <a href={`mailto:${direccion}`} className={`${enlace} break-all`}>{direccion}</a>
                </li>
              ))}
              <li className="text-suave">
                <address className="not-italic">{contacto.direccion}</address>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className={tituloColumna}>Redes</h2>
            <div className="mt-4 grid grid-cols-2 gap-6">
              {redes.map(({ grupo, enlaces }) => (
                <div key={grupo}>
                  <p className="text-small text-suave">{grupo}</p>
                  <ul className="mt-2 space-y-2">
                    {enlaces.map(({ etiqueta, href }) => (
                      <li key={href}>
                        <a href={href} className={enlace} target="_blank" rel="noopener noreferrer">
                          {etiqueta}
                          <span className="sr-only"> de {grupo} (se abre en otra pestaña)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-16 text-small text-suave">© {new Date().getFullYear()} CIDE Didáctica</p>
      </Container>
    </footer>
  );
}
