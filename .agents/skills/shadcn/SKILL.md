---
name: shadcn
description: Guía local para añadir, componer y arreglar componentes shadcn/ui sobre Radix y el DESIGN.md del proyecto. Aplica al trabajar con shadcn/ui, components.json o componentes de src/components/ui.
user-invocable: false
---

# shadcn/ui (guía local)

Guía propia de este repo, no una copia de la skill de `shadcn-ui/ui`. No la reinstales sobre esta ruta desde el origen externo: esa skill concedía permisos de ejecución y lanzaba una versión sin fijar.

## Cómo usar la CLI

Solo el binario local, desde la raíz del repo, con la versión fijada en `package-lock.json` (hoy `4.23.0`). Cada comando se ejecuta a mano; nada se ejecuta al cargar esta guía.

- Contexto del proyecto (config y componentes instalados): `./node_modules/.bin/shadcn info --json`
- Documentación de un componente: `./node_modules/.bin/shadcn docs <componente>`

Si `./node_modules/.bin/shadcn` no existe, para y avisa. No hay descarga alternativa: ni `npx`, ni `pnpm dlx`, ni `bunx`, ni ninguna versión sin fijar.

## Reglas

1. Toda la UI sale de `DESIGN.md`. Si falta un token, pregunta en vez de inventarlo (skill `diseno-propio`).
2. Usa primero los componentes que ya existen en el proyecto y compón antes de reinventar.
3. Usa las variantes integradas (`variant`, `size`) antes de estilos propios.
4. Usa colores semánticos del diseño, nunca valores crudos.
5. `className` es para disposición, no para sobrescribir colores ni tipografía de un componente.
6. Sin `space-x-*` ni `space-y-*`: usa `flex` con `gap-*`.
7. Usa `size-*` cuando ancho y alto son iguales.
8. Usa `cn()` para clases condicionales.
9. Para disparadores personalizados, comprueba el campo `base` de `info` (`asChild` en Radix, `render` en base).
10. Añadir un componente desde un registro es traer código de terceros al repo: pide confirmación antes.
