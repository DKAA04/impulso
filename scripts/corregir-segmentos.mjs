// Corrige los archivos de prefetch de segmentos del export estático en Windows.
//
// Next (export/index.js) nombra cada archivo con
// convertSegmentPathToStaticExportFilename(), que cambia "/" por "." — pero en
// Windows la ruta trae "\" y el resultado queda anidado:
//   out/impulso/__next.impulso/__PAGE__.txt      (lo que escribe en Windows)
//   out/impulso/__next.impulso.__PAGE__.txt      (lo que pide el navegador)
// Este script mueve cada archivo anidado a su nombre plano. En Linux/macOS no
// hay nada que mover y no hace nada.
import { readdir, rename, rm, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const OUT = "out";

async function* archivos(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) yield* archivos(ruta);
    else yield ruta;
  }
}

let movidos = 0;
const carpetas = new Set();

for await (const ruta of archivos(OUT)) {
  const partes = relative(OUT, ruta).split(sep);
  const i = partes.findIndex((p) => p.startsWith("__next."));
  // Solo archivos DENTRO de una carpeta "__next.*" (los planos ya están bien).
  if (i === -1 || i === partes.length - 1) continue;
  const base = partes.slice(0, i);
  const plano = partes.slice(i).join(".");
  await rename(ruta, join(OUT, ...base, plano));
  carpetas.add(join(OUT, ...partes.slice(0, i + 1)));
  movidos++;
}

for (const c of carpetas) {
  if ((await stat(c).catch(() => null))?.isDirectory()) await rm(c, { recursive: true });
}

console.log(`corregir-segmentos: ${movidos} archivo(s) de prefetch renombrados.`);
