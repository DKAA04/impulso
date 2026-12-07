# Despliegue en Hostinger: www.metadidactas.org/incuba-school

El sitio es un export estático (`out/`). Se sube **el contenido** de `out/` a
`public_html/incuba-school/`. **No se toca nada fuera de esa carpeta**: la raíz de
`public_html` (la página de www.metadidactas.org) es de Felipe.

> Ningún paso pide credenciales a terceros. Lo hace quien tenga acceso al hPanel de Hostinger.

---

## 0. Antes de empezar

- [ ] `content/site.ts` → `INDEXABLE` tiene el valor que quieres publicar
      (`false` = noindex mientras se revisa; ver «Indexar en buscadores» al final).
- [ ] Rama limpia y actualizada (`git status` sin cambios pendientes).

## 1. Generar `out/` en tu ordenador

```powershell
npm ci
npm run build
```

Usar **siempre `npm run build`**, no `npx next build`. El script hace dos pasos más:

1. `scripts/corregir-segmentos.mjs`: en Windows, Next escribe mal los nombres de los
   archivos de precarga (`__next.*.txt`); el script los corrige. Sin esto la web funciona,
   pero la navegación es más lenta y aparecen errores en la consola.
2. `scripts/htaccess-static.mjs`: añade `out/_next/static/.htaccess` (caché de un año).

Comprueba que existen:

```powershell
Get-ChildItem out -Force | Select-Object Name
# Debe verse: .htaccess, 404.html, index.html, sitemap.xml, og.png, icon.png, _next, images, brand, programa, impulso, ...
```

**Prueba local opcional** (simula la subcarpeta):

```powershell
New-Item -ItemType Directory -Force prueba-local | Out-Null
Remove-Item -Recurse -Force prueba-local\incuba-school -ErrorAction SilentlyContinue
Copy-Item -Recurse out prueba-local\incuba-school
python -m http.server 4173 --directory prueba-local
# Abrir http://localhost:4173/incuba-school/  (borrar prueba-local al terminar)
```

## 2. Empaquetar el CONTENIDO de `out/` (no la carpeta)

Usar el `tar` que trae Windows 10/11:

```powershell
Remove-Item incuba-school.zip -ErrorAction SilentlyContinue
tar.exe -a -c -f incuba-school.zip -C out .
```

No usar `Compress-Archive`: `-Path out\*` omite los `.htaccess` (son ocultos) y, en
PowerShell 5.1, guarda las rutas con `\`, que el servidor Linux puede extraer como nombres
de archivo en vez de carpetas.

Al abrir el zip, en el primer nivel tienen que verse `index.html`, `.htaccess` y `_next`
(y **no** una carpeta `out`).

## 3. Copia de seguridad de lo que hay hoy (página «Próximamente»)

En **hPanel → Sitios web → metadidactas.org → Administrador de archivos**:

1. Entra en `public_html/incuba-school/`.
2. Selecciona **todo** su contenido (activa «Mostrar archivos ocultos» para ver `.htaccess` si lo hay).
3. **Comprimir** → nombre `respaldo-incuba-school-AAAAMMDD.zip`.
4. **Descarga** ese zip a tu ordenador y guárdalo.
5. Borra el zip del servidor (para no dejarlo descargable en la web).

> Si `public_html/incuba-school/` no existe o está vacía, apúntalo: no hay nada que restaurar.
> Si «Próximamente» es una página del **constructor de sitios** de Hostinger (no archivos),
> para y pregunta a Dante (BRIEF.md §4): el export solo encaja si la ruta es una carpeta.

## 4. Subir

### Opción A: Administrador de archivos (recomendada)

1. En `public_html/incuba-school/`, **borra el contenido** (no la carpeta).
2. **Subir archivos** → `incuba-school.zip`.
3. Clic derecho sobre el zip → **Extraer** → destino: la misma carpeta (`public_html/incuba-school/`).
4. Comprueba que `index.html` quedó en `public_html/incuba-school/index.html`
   (y **no** en `public_html/incuba-school/out/index.html` ni `…/incuba-school/incuba-school/`).
5. Borra `incuba-school.zip` del servidor.

### Opción B: FTP (FileZilla)

1. Datos FTP en **hPanel → Archivos → Cuentas FTP**.
2. En FileZilla: **Servidor → Forzar mostrar archivos ocultos** (para subir `.htaccess`).
3. Carpeta remota: `/public_html/incuba-school/` (vacía su contenido primero).
4. En local, entra **dentro** de `out/`, selecciona todo y arrástralo a la carpeta remota.

## 5. Comprobar (en una ventana privada)

| URL | Qué esperar |
|---|---|
| https://www.metadidactas.org/ | La página de siempre (**sin cambios**) |
| https://www.metadidactas.org/incuba-school/ | Portada con el foco de partículas |
| …/incuba-school/programa/ | Programa Incuba School |
| …/incuba-school/impulso/reto/2022/ | Edición 2022 |
| …/incuba-school/impulso/red/ | Red Impulso (logos de los primeros miembros) |
| …/incuba-school/contacto/ | WhatsApp y correos |
| …/incuba-school/esta-no-existe/ | **Página 404 propia** («No encontramos esta página»), no la de Hostinger |
| …/incuba-school/_next/ | **403/Prohibido** (no debe listar archivos) |
| …/incuba-school/sitemap.xml | XML con 14 URLs `https://www.metadidactas.org/incuba-school/…` |
| …/incuba-school/og.png | Imagen 1200×630 del logo |

Y además:

- [ ] Navegar con el menú entre 3–4 páginas: sin errores en la consola (F12 → Consola).
- [ ] F12 → Red → recargar: los archivos de `_next/static/` llevan `Cache-Control: … immutable`.
- [ ] Ver código fuente de la portada: `<meta name="robots" content="noindex, nofollow">` mientras `INDEXABLE = false`.
- [ ] En el móvil: menú, hero y botón de WhatsApp.

### Si algo falla

- **Error 500 en todo el sitio** → el servidor rechaza una línea del `.htaccess`. Edita
  `public_html/incuba-school/.htaccess` y comenta `Options -Indexes` (pon `#` delante). Si sigue,
  comenta también los bloques `<IfModule …>`. Avisa para ajustar `public/.htaccess` en el repo.
- **Se ve el 404 de Hostinger** en vez del nuestro → falta `.htaccess` (archivo oculto no subido).
- **Página sin estilos** → se subió la carpeta `out` en vez de su contenido (rutas `…/incuba-school/out/…`).

## 6. Volver atrás

1. En `public_html/incuba-school/`, borra todo el contenido.
2. Sube `respaldo-incuba-school-AAAAMMDD.zip` → **Extraer** en esa carpeta → borra el zip.
3. Comprueba https://www.metadidactas.org/incuba-school/ («Próximamente» de nuevo).

Para volver a una versión anterior del sitio nuevo: `git checkout <commit>`, `npm ci`,
`npm run build` y repetir los pasos 2 y 4.

---

## Indexar en buscadores (cuando Dante y Angel den el OK)

1. `content/site.ts` → `export const INDEXABLE = true;`
2. `npm run build` → comprobar que `out/index.html` **ya no** tiene `noindex`:
   ```powershell
   Select-String -Path out\index.html -Pattern 'name="robots"'   # no debe devolver nada
   ```
3. Subir de nuevo (pasos 2 y 4).
4. En Google Search Console (propiedad de www.metadidactas.org): enviar
   `https://www.metadidactas.org/incuba-school/sitemap.xml`.

No hay `robots.txt` propio a propósito: solo vale en la raíz del dominio, que no es nuestra.
Si Felipe crea uno en la raíz, que no bloquee `/incuba-school/` y que pueda incluir la línea
`Sitemap: https://www.metadidactas.org/incuba-school/sitemap.xml`.
