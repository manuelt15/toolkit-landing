# Handover 2026-11-26 · CSP, puerta de secretos en CI y los avisos de dependencias

Sesión con Hermes. Tres cosas que salieron de la auditoría de seguridad del repo, más el
cierre de los dos hallazgos que sí se pueden cerrar desde aquí.

## Lo que se hizo

1. **`minimatch` 10.2.6 → 11** (hallazgo medio `006`, GHSA-g3hv-75wg-m249). Venía por dos
   caminos, `@ts-morph/common` (CLI de shadcn) y `@typescript-eslint/typescript-estree`. Se
   arregló con `overrides` acotados al padre, sin bajar shadcn y sin tocar la raíz.
   Commit `b1dc4dd`.
2. **CSP en `next.config.ts`** (hallazgo `002`): 11 directivas, `frame-ancestors 'none'`,
   `'unsafe-inline'` solo en `script-src` y `style-src`, con el porqué escrito en el fichero
   (Next inyecta scripts y el tema va inline; cerrarlo pide nonce por petición y la landing es
   estática a propósito).
3. **Puerta de secretos en CI** (hallazgo `005`): `.github/workflows/secretos.yml` con gitleaks
   **8.30.1** pinneado por versión y por suma, en lugar de `latest`, para que la puerta no
   dependa del hook local ni de un tag móvil.

Commits `b1dc4dd` y `451d470`, empujados a `main` (`5f3bdd9..451d470`). Vercel: `success` en
`451d470`.

## Cómo se verificó

- CSP servida en producción local (puerto 3008): las 11 cabeceras presentes, **0 violaciones**
  en consola, el interruptor de tema funcionando y los estilos aplicados. `curl -sI` para las
  cabeceras.
- YAML del workflow validado con `ruby -ryaml` (en esta máquina no hay `python3-yaml`).
- `gitleaks git .`: 17 commits, 0 fugas. `gitleaks dir .` limpio.
- `npm run build`: 0.

## Trampa

`python3 -c "import yaml"` falla en esta máquina (`ModuleNotFoundError`). Para validar YAML,
`ruby -ryaml -e 'YAML.load_file(...)'`.

## Lo que queda

- Los hallazgos `003` y `004` **no se cierran aquí**: el fichero que los provoca lo escribe el
  toolkit (`toolkit-public/src/project.mjs:51` y sus gemelos en `modulos/diseno/MODULO.md:44`
  y `assets/skills/diseno-propio/SKILL.md:23`). Anotados en `toolkit/memory/pending.md`.
- `001` (media): el hook de sesión ejecuta `tk` global sin versión fijada. Es la misma familia
  y se arregla en el toolkit. Pendiente de decisión de Manuel.
- Recordar: cada cambio de este repo se despliega a producción con el push a `main` (repo
  personal, integración de Git con Vercel). No hay preview que valga.
