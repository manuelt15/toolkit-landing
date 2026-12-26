# Pendientes

## ⏳ Abierto

- Actualizar `content/catalog.json` cuando cambie el catálogo de toolkit-public. La sección
  "Por qué existe" depende de él: autores (campo `repo`) y el número de skills propias.
- Módulo `repo-seguridad`: Gitleaks en cada commit, .env fuera de git y protecciones de GitHub con gh-secure. Pasos en `docs/toolkit/modulos/repo-seguridad.md`.
- Módulo `diseno`: falta `@shadcn/lint` (paso del módulo). Pasos en `docs/toolkit/modulos/diseno.md`.
- Instalar la skill `grill-me` solo mediante el flujo de `tk` con confirmación y comprobación de revisión e integridad aprobadas; si no está disponible, omitir la instalación.
- 2026-12-20, auditoría del 19/12 (H4 y H5): la skill local `shadcn` y las guías de módulo
  (`docs/toolkit/modulos/diseno.md`, `next-react.md`) las instala `tk` desde `toolkit-public`, así
  que una actualización de `tk` puede devolver `@latest`, `allowed-tools` y los `npx skills add`
  sin versión fijada. El arreglo de raíz está en `toolkit-public`: `modulos/diseno/MODULO.md:49`,
  `modulos/ingenieria/MODULO.md:22` y la entrada `shadcn` de `catalogo/catalog.json`. Editarlo
  aquí no basta.
- 2026-12-26, auditoría del día (003): la guía `docs/toolkit/modulos/repo-seguridad.md` ya no
  instala gh-secure y fija gitleaks por SHA, pero `tk` puede reponer la original. Arreglo de raíz
  pendiente en `toolkit-public`: `modulos/repo-seguridad/MODULO.md`.

## ⛔ Decidido: no volver a proponer

- 2026-11-07: sin aviso legal completo ni páginas legales: proyecto gratuito sin actividad
  económica, sin cookies, analítica ni formularios. Contacto por issues de GitHub.
- 2026-11-26: cerrados los avisos de dependencias con `overrides` acotados al padre
  (`@ts-morph/common` y `@typescript-eslint/typescript-estree` a minimatch ^11.0.1), sin bajar
  shadcn. El lock queda con 0 avisos en OSV sobre 680 paquetes. Ver `memory/lessons.md`.
- 2026-12-03, auditoría del día: **la CSP se queda con `script-src 'self' 'unsafe-inline'`**, riesgo
  aceptado por Manuel. Quitar el inline obliga a nonce por petición (middleware) o a hashes de los
  scripts que inyecta Next, y hoy no hay ningún sitio donde se pinte HTML de terceros: el único
  `dangerouslySetInnerHTML` es el script de tema, que es una constante sin datos de petición. Se
  revisa si algún día entra contenido de usuario. Los otros cuatro hallazgos del 03/12 sí se
  cerraron: cross-spawn a 7.1.2, shadcn a devDependencies, `actions/checkout` fijado por SHA y un
  job de CI que compila, comprueba tipos, pasa lint y audita dependencias.

- Dos hallazgos de la auditoría del 26/11 **no se pueden cerrar desde este repo** porque el
  fichero lo escribe el toolkit, no el proyecto. Van a `toolkit-public` y piden versión nueva:
  - `toolkit-landing-2026-11-26-003`: el lock anota las skills globales sin `revision` ni `hash`.
    Arreglo: que `tk skills`/el instalador escriba la revisión también en las globales, o que
    `tk doctor` lo marque como informativo y no como hueco.
  - `toolkit-landing-2026-11-26-004`: el bloque `toolkit:public` de `AGENTS.md` (y
    `docs/toolkit/modulos/diseno.md`) dicen `npx shadcn@latest`. Arreglo: fijar la versión en el
    template. Editarlo aquí no sirve: `tk` lo regenera.
