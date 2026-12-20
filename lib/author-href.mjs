// Destino del enlace de una pastilla de autor. La clave sale del campo repo del
// catálogo, que no es de fiar para decidir el host: solo se enlaza a lo aprobado.
const DOMINIO_APROBADO = "docs.stripe.com";
const DUENO_GITHUB = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;

/**
 * @param {unknown} key
 * @returns {string | null} URL o null si no hay destino aprobado (se pinta sin enlace)
 */
export function authorHref(key) {
  if (typeof key !== "string") return null;
  if (key === DOMINIO_APROBADO) return `https://${DOMINIO_APROBADO}`;
  if (DUENO_GITHUB.test(key)) return `https://github.com/${key}`;
  return null;
}
