---
id: next-react
title: Next.js y React
when: Proyectos con Next.js
gives: Convenciones de App Router y reglas de rendimiento de React
costs: Nada
requires: []
conflicts: []
skills: [next-best-practices, vercel-react-best-practices]
---

# Módulo: Next.js y React

## Qué incluye
| Pieza | Tipo | Para qué |
|---|---|---|
| `next-best-practices` | Skill (Vercel) | Convenciones de App Router, RSC, datos, metadata, route handlers |
| `vercel-react-best-practices` | Skill (Vercel) | Rendimiento en React/Next |

## Cuándo
Proyectos con Next.js (tu stack por defecto con TypeScript).

## Instalación
Skills del módulo (referencias, no recetas ejecutables): `next-best-practices` y `vercel-react-best-practices`. No instales estas skills desde la rama principal ni con un instalador sin versión fijada; usa solo el mecanismo aprobado de tk si la skill tiene commit e integridad aprobados y comprobados. Si esa referencia no existe, omite esa instalación.

## Notas
- Si ya las tienes en global, el arranque pregunta si las quieres también en el proyecto.
- Seguridad de serie en Next: cabeceras y CSP en la config, zod en route handlers y server
  actions. Ver `seguridad-rgpd`.
