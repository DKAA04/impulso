# CONTENT.md — Inventario de contenido para Incuba School (con Impulso adentro)

Fuente: sitio actual cidedidactica.org (WordPress/Divi). Todo este contenido es de la propia organización
(CIDE Didáctica), así que puede copiarse tal cual. Este archivo contiene RESÚMENES y datos estructurados:
el texto final de cada página debe extraerse literal de las URLs de origen (ver "Cómo migrar").
Fecha de relevamiento: 2026-12-07. El sitio viejo tiene copyright 2025 y NO muestra nada posterior a 2024.

Jerarquía nueva (decidida por Dante): **Incuba School = el programa (paraguas del sitio)**.
**Impulso = el evento/iniciativa dentro de Incuba** (Reto Impulso, Red Impulso, formación).
El sitio viejo lo tenía al revés (Impulso padre, Incuba School "Programa Formativo"). No copiar esa jerarquía.

---

## 0. Cómo migrar (para Claude Code)

1. Por cada página origen, WebFetch/scrape del HTML y copiar texto literal a `content/*.ts` (o MDX). No parafrasear.
2. Descargar las imágenes de `wp-content/uploads/...` a `public/` (son material propio). Revisar peso y alt text.
3. Los cronogramas, ganadores y listas de finalistas están **solo como imagen** en el sitio viejo. Transcribirlos a texto/tablas
   (con la imagen como respaldo) y marcar `TODO(Angel)` si algo no se lee.
4. Fotos con menores: confirmar con Dante/Angel que hay consentimiento antes de publicar rostros de estudiantes.
5. Arreglar al migrar: typos ("respresarial", "nos colegios"), enlace malformado de Reto en /impulso/red/, link SBS→munlima en Reto 2022,
   anclas relativas rotas (#servicios, #proyectos, #contacto), restos de otro evento en imágenes de Reto 2020 ("DEBATE DE MUESTRA VIRTUAL EN WSDC").

---

## 1. Datos globales

**Contacto**
- WhatsApp / teléfono: +51 992 008 397 — enlace http://wa.link/x6zn7z
- impulso@cidedidactica.org (Reto/Impulso) · didactica@cidedidactica.org (general) · incubaschool@cidedidactica.org
- Dirección: Alejandro Tirado 217, oficina 505, Jesús María, Lima, Perú

**Redes**
- Facebook: facebook.com/impulso.didactica · facebook.com/cide.didactica
- Instagram: instagram.com/impulso.didactica · instagram.com/cide.didactica
- LinkedIn: linkedin.com/company/cide-didactica

**Organización matriz — CIDE Didáctica** (Centro de Investigación para el Desarrollo Educativo)
- Asociación sin fines de lucro; formalizada en 2017; voluntarios de ingeniería, economía, derecho, filosofía, psicología y educación.
- Misión: investigación e innovación educativa con nuevas tecnologías en colegios, universidades y otras instituciones.
- Hitos: 2019 asociación inscrita + reconocimiento de la Municipalidad de Lima por el concurso Lima Emprende (nace la línea de
  emprendimiento que será Impulso) · 2020 lanza Impulso y Reto Impulso · 2022 Impulso abre Red de Colegios e Incuba School;
  Metadidactas (plataforma e-learning) incubada por UTEL (México), 1.er puesto en su Demo Day; Incuba School incubada por el
  Instituto para el Futuro de la Educación (IFE) del Tecnológico de Monterrey.
- Otros programas CIDE (solo mencionar, no migrar): Liga Peruana de Debate Escolar/Universitario, Torneo Interescolar de Debate en Español,
  Athena (filosofía), Panacea (salud), Érevna, Metadidactas (edtech).
- Metadidactas = edtech de CIDE Didáctica; el dominio metadidactas.org aloja este sitio bajo /incuba-school.

**Aliados (logo → enlace)** — sección "Aliados de eventos pasados"
| Aliado | Logo (origen) | Enlace |
|---|---|---|
| SUNAT Cultura Tributaria | /wp-content/uploads/2022/04/sunat-logo-2.jpg | https://cultura.sunat.gob.pe/ |
| SBS Educación Financiera | /2022/04/sbs-logo-2.png | https://www.sbs.gob.pe/educacion-financiera/ |
| Proyecto Especial Bicentenario | /2021/07/PEB2-1.png | https://bicentenario.gob.pe/ |
| Cámara de Comercio de Lima | /2021/07/CCLalta.jpeg | https://www.camaralima.org.pe/ |
| Municipalidad de Lima | /2021/07/unnamed.jpeg | https://www.munlima.gob.pe/ |
| Incubadora 1551 (UNMSM) | /2022/05/incubadora-1551.jpg | https://1551.unmsm.edu.pe/ |
| HUB UDEP | /2022/05/hubudep-logo.jpg | https://hub.udep.pe/ |
| PECAP | /2022/05/PECAP-1.png | https://www.pecap.pe/ |
| Ormiga Studio | /2022/05/ormiga.png | https://www.facebook.com/ormiga.studio/ |
Además aparecen como auspiciadores en páginas de Reto: UPC (patrocinador estratégico 2024; "Administración y Gerencia del Emprendimiento" en 2022),
Incuba Lima (2022), Repensar Educativo, JAS Solutions, Terapify, Starter (2021). Base de URLs: https://cidedidactica.org/wp-content/uploads/

---

## 2. Páginas y secciones

### 2.1 Hub Impulso — https://cidedidactica.org/impulso/
- Título: IMPULSO — "Programa de promoción de emprendimiento escolar de CIDE Didáctica". Promueve emprendimiento e innovación en colegios públicos y privados. Tres proyectos.
- Tarjeta **Reto Impulso**: concurso nacional de innovación y emprendimiento escolar, fundado en 2020; respaldado por SBS, SUNAT, CCL y universidades. Img /2022/05/Reto-impulso-imagen.png → /impulso/reto/
- Tarjeta **Red Impulso**: red permanente para compartir aprendizaje sobre innovación/emprendimiento; abierta a colegios públicos y privados; membresía gratuita. Img /2022/05/red-impulso-imagen.png → /impulso/red/
- Tarjeta **Programa Formativo** (→ en el sitio nuevo es **Incuba School / Programa**): formación para estudiantes, docentes y colegios en herramientas para crear y gestionar emprendimientos e innovar; la mayoría de sesiones gratuitas. Img /2022/05/incuba-school-imagen.png
- **Formación y Capacitación**: webinars y cursos gratuitos para docentes y estudiantes; grabaciones y próximas fechas. → /impulso/formacion/
- **Últimos eventos y noticias**: 2 posts de Facebook: "Día del Maestro Impulso" (/2022/07/Dia-del-Maestro-Impulso.png) y "Primeros miembros Red Impulso" (/2022/07/Primeros-miembros-Red-Impulso.png).
  Enlaces: facebook.com/impulso.didactica/posts/pfbid02xdomShb5tx1gDj8JDTFEat1LuFuAwJxHqUAVZwtHDNRwozdit9b91rvZUQCVSmbYl y .../pfbid0286NSjvXCXZRFdxb4SSEnn2aJ2Z1TbYwrDKvRP2RSTNoann2NmpLr8mMoS55c1s38l
- **Publicaciones**: "El equipo académico de Impulso publicará materiales aquí" — hoy dice "Pronto…". Dejar como sección "Próximamente" o quitar.
- Imágenes hero: /2021/05/risk-40.png, /2021/05/IMPULSOO-2.0-1.png; formación: /2021/05/risk-24.jpg, /2021/05/risk-25-1.png; logo blanco /2022/07/Logo-Impulso-blanco.png

### 2.2 Nosotros — https://cidedidactica.org/impulso/nosotros/
- **Historia**: 2019 inicio (capacitación docente Lima Emprende) · 2020 (3.652 docentes vía webinars; concurso con 53 equipos de 19 regiones) ·
  2021 (curso gratuito, 700+ docentes; 2.º Reto con 40+ colegios de 17 regiones) · 2022 próximos pasos.
- **Misión y Visión** (la visión apunta a 2025: desactualizada → pedir versión nueva).
- **6 Principios**: Inclusión · Actualización · Comunidad (Red Impulso, membresía gratuita) · Práctica · Experiencia · RR.SS.
- **6 Ejes transversales**: cultura tributaria · cultura laboral · cultura ambiental · cultura previsional · sensibilidad comunitaria · cultura financiera.
- **Equipo directivo (sitio viejo)**: Dante León (Director General) · Antonella Luque (Directora de Imagen y Alianzas Estratégicas) · Nicole Poma (Directora de Reto Impulso) · Claudia Llona (Directora de Gestión de Talento).
  ⚠️ Falta Angel Aparicio (codirector). Pedir equipo vigente + fotos + roles a Dante/Angel.
- Bloque de contacto (tiene typo "respresarial").

### 2.3 Reto Impulso (hub) — https://cidedidactica.org/impulso/reto/
- "Competencia Nacional de Innovación y Emprendimiento Escolar", fundada en 2020.
- Cifras: 115+ colegios (2020–23, 19 regiones) · 780+ participantes (docentes y estudiantes) · 3.040+ personas capacitadas. (El mismo texto también dice "100+ instituciones de 17 de 26 regiones".)
- ¿Por qué participar? (4 bloques): enfoque de aprendizaje, no hace falta una idea de negocio · gratis y con capacitación gratuita · llega a más del 80% de las regiones · jurado de especialistas en innovación y CEOs de startups/pymes.
- Foto "Campeones 2023". Botón IV Reto 2024 → /reto-impulso-2024/. Patrocinador estratégico: UPC.
- Ediciones pasadas con tarjeta: 2020 y 2021 (no hay tarjeta para 2022 ni 2023).
- 12 logos de auspiciadores: SUNAT, SBS, Bicentenario, CCL, Incubadora 1551, PECAP, HUB UDEP, Ormiga Studio, Repensar Educativo, JAS Solutions, Terapify, Starter.

### 2.4 Ediciones (una página por edición, misma plantilla)
| Ed. | Año | Formato | Elegibilidad / reglas clave | Datos | Enlaces |
|---|---|---|---|---|---|
| I | 2020 | Virtual, con Municipalidad de Lima | 4.º y 5.º de secundaria (incl. IB, Bachillerato alemán e italiano); públicos, privados, mixtos; equipos de 3–5 estudiantes + 1–2 docentes; hasta 2 equipos por institución; 1 docente llena el formulario | ~400 participantes, 53 colegios, 19 regiones; 30 avanzaron; 10 finalistas. Inscripción hasta 15 oct 11:59 pm (la página); otros avisos UGEL dicen 26 sep → confirmar. El formulario pedía idea de negocio (producto/servicio, clientes, competidores, costos, precio, presupuesto mínimo, tiempo, crecimiento, material publicitario). | Página: /reto-impulso-2020/ y /impulso/reto/primera-edicion/. Bases: https://drive.google.com/file/d/1SB1ZmWpEmLgxEwDuLR0THtDyA25CC7PP/view · Form: https://forms.gle/nuCtwL2HPKKyqWe18 · Tutorial: youtube.com/embed/c7nH-heA2TY |
| II | 2021 (Bicentenario) | Virtual, 2 fases | Categoría abierta + "Emprendedores del Bicentenario" | 45 equipos de 14 regiones; 10 finalistas | /impulso/reto/segunda-edicion/ |
| III | 2022 | Híbrido (evento virtual) | Públicos, privados y mixtos de Lima y regiones; hasta 2 equipos por colegio, un formulario por equipo; solo una idea preliminar | Charla informativa 2 sep; inscripción ampliada al 30 sep; nuevo **Premio ODS** (Objetivos de Desarrollo Sostenible 2030); auspicio UPC, SUNAT, Municipalidad de Lima, Incuba Lima, SBS; 1 video promo, 2 grabaciones de charla, 10 videos de taller (YouTube) | /reto-impulso-2022/ · Bases: https://drive.google.com/file/d/19pLQARsiaNRToup3mr_h4kDF4xgwYffk/view · Form: https://forms.gle/GC3JL87aZX6KnN8k8 · Autorización: https://docs.google.com/document/d/1MqwJyUVv9xIPU0i0PSlJHIP8yp8zknbZ |
| IV | 2024 | Híbrido | Públicos, privados y mixtos; hasta 4 equipos por colegio, un formulario por equipo; sin plan de negocios; Premio ODS | Inscripciones cerraban el 20 nov; cronograma solo como imagen (Cronograma-2024.jpg) | /reto-impulso-2024/ · Reglamento: https://drive.google.com/file/d/1EoYw7jbMx-UAQ-5zWzmSLSH0XpivUc-c/view · Form equipos: https://forms.gle/4J8nTWKfgwM6B8bS6 · Form charla: https://forms.gle/MHAiC1EAjb7ocbPo7 |

- 2020 finalistas: foto /2021/05/122509738_182022266741882_2927696741813040725_n.jpg; ganadores en 4 PNG (/2021/05/123653370…, 123435495…, 123546054…, 123712905…) → transcribir nombres. Cronograma: Cronograma-1.png.
- 2021 imágenes (/2022/05/): 1erpuesto.jpg, 2dopuesto.jpg, 3erpuesto.jpg, premio-impacto.jpg, PremioEB.jpg, finalistas.jpg, FASES-RETO-IMPULSO.png, 45-equipos.jpg, Retoimpulso2021.jpg; logos REed.jpg, has.jpg, terapifyy.jpg, starterlogo.png.
- Datos de contexto citados en las páginas de Reto (mantener con su fuente o actualizar): Índice Global de Innovación OMPI/WIPO 2019 (Perú top 5 en Latam); GEM; Fundación Romero (75% de emprendimientos fallan antes de 4 años, ~50% el primer año); MINEDU 2018 (3 de cada 10 jóvenes llegan a educación superior).
- ⚠️ No hay datos de 2023 (aparece "Campeones 2023" pero sin página), ni de 2025/2026. Preguntar a Dante/Angel.

### 2.5 Red Impulso — https://cidedidactica.org/impulso/red/
- Lema: "Comunidad escolar de aprendizaje sobre emprendimiento". Banner /2022/05/IMPULSOO-2.0-1.png.
- Red de 8 colegios (el texto dice "4 regiones" pero lista Lima, Ancash, Piura y Arequipa; dice "2 meses": desactualizado).
- **6 principios**: Autonomía e independencia (sin estandarizar actividades; nada afecta la permanencia sin acuerdo de todos) · Carácter no lucrativo (gratis; nadie lucra con la imagen de la Red) · Compromiso y solidaridad · Equidad · Cooperación · Apertura (cualquier institución educativa puede unirse si comparte principios, se compromete y postula en plazo).
- **4 beneficios**: "Somos una red nacional" · "Promovemos un espacio intercultural" (eventos con colegios de 17 regiones) · "Eventos académicos de calidad" · "Vinculación no contractual".
- **Miembros (2022)**: I.E. N.º 3071 Manuel Tobías García Cerrón (Puente Piedra) · Colegio Santa Rosa de Chosica · Colegio Nuestra Señora del Patrocinio (Rímac) · I.E. N.º 1248 5 de Abril (Ate Vitarte) · I.E. YMCA Abraham Valdelomar (Pueblo Libre) · Colegio Vallesol (Piura) · I.E. N.º 86477 Estenio Torres Ramos (Caraz, Áncash) · CEBA Romeo Luna Victoria (Arequipa). Imagen /2022/07/Miembros-2022.png.
- **Enlaces**: Reglamento https://drive.google.com/file/d/16FLm8b5qljlVR0X4YXr7MZOQwUP5N_Js/view · Charla informativa https://youtu.be/hGpW2zVbu_w · Calendario de actividades https://drive.google.com/file/d/1WcpbK1gS-Ahx6Lwoz2NevtRacKuek09J/view · Formato de solicitud https://docs.google.com/document/d/1FgLtVBWWTGn2TGya5f19wrs4A_BfzwbB/edit
- ⚠️ Pedir lista vigente de miembros.

### 2.6 Formación — https://cidedidactica.org/impulso/formacion/ y /proyectos/impulso/jornadas-de-capacitacion/
- **Webinars 2020**: 10 miniaturas con video en Facebook (URLs en la página Jornadas). **Eventos académicos 2022**: sección vacía en el original.
- **Jornadas de capacitación**: talleres gratuitos para docentes de educación para el trabajo/emprendimiento, con universidades.
- Página de proyecto (/proyectos/impulso/): 4 partes — Jornadas de capacitación · Reto Impulso · Incuba School (certificación, "PRONTO") · Comunidad Impulso (gratis; requiere certificación Incuba; "PRONTO").
  Objetivo general: promover innovación y emprendimiento en colegios de Lima y provincias. Específicos: capacitar docentes, financiar proyectos de innovación escolar, montar incubadoras escolares, crear una red de buenas prácticas.

### 2.7 Incuba School (programa) — https://cidedidactica.org/incuba-school/ y Thinkific
- Iniciativa formativa de CIDE Didáctica, incubada por IFE Explora del Tec de Monterrey (no es marca del Tec; mantener esa aclaración).
- Programas: **Estudiantes** (activo en Thinkific) · **Docentes** y **Colegios** ("pronto").
- Modelo educativo: microaprendizaje asíncrono en cápsulas + sesiones sincrónicas; aprendizaje basado en proyectos.
- Curso: "Programa de Innovación y Emprendimiento para Escolares" — gratuito, 14 ítems en 2 unidades, ~2,5 h de video.
  Inscripción: https://incuba-school.thinkific.com/enroll/2209147?et=free · Catálogo: https://incuba-school.thinkific.com/collections
- Datos de contexto: Perú 7.º país más innovador de Latam (OMPI 2021); 40% de peruanos dispuestos a emprender en 3 años (GEM Perú/ESAN 2021); 75% de emprendimientos fallan antes de 4 años (Fundación Romero/PQS 2020).
- Noticias: ingreso a IFE Explora SUMMER 2022; validación de prototipo desde el 24 oct. Formulario de contacto (nombre, correo, mensaje).
- **Certificación Incuba School**: página https://cidedidactica.org/servicios/certificacion-incuba-school/ — no se pudo leer. ⚠️ Pedir contenido a Dante/Angel.

### 2.8 Noticias / Publicaciones
- Categorías del blog viejo no tienen nada de Impulso/Incuba (solo debate/LPDE). Nada que migrar. Usar los 2 posts de Facebook como "Noticias" y dejar espacio para nuevas.

---

## 3. Conflictos de datos y vacíos (decidir ANTES de publicar cifras)

| Tema | Lo que dice el sitio viejo | Qué hacer |
|---|---|---|
| Alcance acumulado Reto | "45+ equipos / 17 regiones" (hub) vs 53 equipos/19 regiones (2020) vs "115+ colegios, 19 regiones" (Reto) vs "100+ instituciones, 17 de 26 regiones" | Pedir cifras oficiales actuales; hasta entonces NO publicar números sueltos |
| Campeones | Foto "2023" pero no hay página 2022/2023 | Pedir resultados 2022 y 2023 |
| Ediciones | Solo hasta IV (2024); nada de 2025/2026 | Pedir estado actual (¿V edición? ¿abierta?) |
| Equipo | Falta Angel; Nicole/Claudia/Antonella pueden haber cambiado | Pedir equipo vigente |
| Red | "8 colegios", "4 regiones", "2 meses" | Pedir miembros actuales |
| Visión | Meta a 2025 | Pedir texto nuevo |
| Inscripción 2020 | 15 oct vs 26 sep | Confirmar o no mostrar fecha |
| Imágenes sin texto | Cronogramas, ganadores | Transcribir |
| Certificación Incuba School | Sin acceso | Pedir contenido |
| Logo de Impulso | Solo hay "Logo-Impulso-blanco.png" | Pedir logo de Impulso en vectores |
