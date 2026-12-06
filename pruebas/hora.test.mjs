// Prueba de la fecha y hora que NOVA usa para contestar «¿qué hora es?»: node --test pruebas/
import { test } from "node:test";
import assert from "node:assert/strict";
import { fechaYHora } from "../lib/hora.js";

const AHORA = new Date("2026-12-06T05:38:00Z"); // 11:38 p.m. del sábado 5 en San Antonio

test("sin zona usa la hora de San Antonio", () => {
  const texto = fechaYHora(undefined, AHORA);
  assert.match(texto, /sábado, 5 de diciembre de 2026/);
  assert.match(texto, /11:38\sp\.\s?m\./);
  assert.match(texto, /hora de San Antonio/);
});

test("con la zona del visitante da su hora local", () => {
  const texto = fechaYHora("America/Los_Angeles", AHORA);
  assert.match(texto, /9:38\sp\.\s?m\./);
  assert.match(texto, /zona America\/Los_Angeles/);
});

test("una zona inventada o rara cae en San Antonio", () => {
  for (const zona of ["Marte/Base", "", 42, "x".repeat(200), null]) {
    assert.match(fechaYHora(zona, AHORA), /11:38\sp\.\s?m\..*San Antonio/);
  }
});
