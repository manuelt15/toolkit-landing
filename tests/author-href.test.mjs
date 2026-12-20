import { test } from "node:test";
import assert from "node:assert/strict";
import { authorHref } from "../lib/author-href.mjs";

test("docs.stripe.com, la clave exacta aprobada, enlaza a su sitio", () => {
  assert.equal(authorHref("docs.stripe.com"), "https://docs.stripe.com");
});

test("un dueño de GitHub enlaza a github.com con la clave como único segmento", () => {
  assert.equal(authorHref("shadcn-ui"), "https://github.com/shadcn-ui");
  assert.equal(authorHref("a"), "https://github.com/a");
});

test("un dominio no aprobado no genera enlace", () => {
  assert.equal(authorHref("example.org"), null);
});

test("la entrada vacía no genera enlace", () => {
  assert.equal(authorHref(""), null);
});

test("sin coincidencias por sufijo ni extracción de host", () => {
  assert.equal(authorHref("evil.docs.stripe.com"), null);
  assert.equal(authorHref("docs.stripe.com.evil.io"), null);
  assert.equal(authorHref("docs.stripe.com/x"), null);
  assert.equal(authorHref("a/b"), null);
  assert.equal(authorHref("-bad"), null);
  assert.equal(authorHref("bad-"), null);
  assert.equal(authorHref("a".repeat(40)), null);
  assert.equal(authorHref(undefined), null);
});
