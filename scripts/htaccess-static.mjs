// Escribe out/_next/static/.htaccess (esa carpeta la genera Next, no viene de public/).
// Los archivos de _next/static/ llevan hash en el nombre: se pueden cachear un año.
import { writeFile } from "node:fs/promises";

await writeFile(
  "out/_next/static/.htaccess",
  [
    "# Archivos con hash en el nombre: caché de un año (Incuba School).",
    "<IfModule mod_headers.c>",
    '  Header set Cache-Control "public, max-age=31536000, immutable"',
    "</IfModule>",
    "",
  ].join("\n"),
);
console.log("htaccess-static: out/_next/static/.htaccess escrito.");
