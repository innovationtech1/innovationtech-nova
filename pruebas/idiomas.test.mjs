import test from "node:test";
import assert from "node:assert/strict";
import { IDIOMAS, RUTA, contenido, textos } from "../datos/idiomas.js";

// Las "llaves" de un objeto, con sus ramas (menu.servicios, chat.saludo…)
const llaves = (o, base = "") =>
  Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? llaves(v, `${base}${k}.`) : [`${base}${k}`]));

test("los letreros existen en los dos idiomas, sin que falte ni sobre ninguno", () => {
  assert.deepEqual(IDIOMAS, ["es", "en"]);
  assert.deepEqual(llaves(textos.en).sort(), llaves(textos.es).sort());
  for (const k of llaves(textos.en)) {
    const valor = k.split(".").reduce((o, p) => o[p], textos.en);
    assert.ok(typeof valor === "function" || (Array.isArray(valor) ? valor.length > 0 : String(valor).trim() !== ""), k);
  }
  assert.equal(textos.es.chat.sugerencias.length, textos.en.chat.sugerencias.length);
});

test("el botón de idioma lleva a la otra versión de la página", () => {
  assert.equal(RUTA[textos.es.cambiar.a], "/en");
  assert.equal(RUTA[textos.en.cambiar.a], "/");
});

test("el contenido en inglés conserva precios, enlaces, contacto y cantidad de elementos", () => {
  const es = contenido("es");
  const en = contenido("en");
  for (const lista of ["servicios", "planes", "portafolio"]) {
    assert.deepEqual(en[lista].map((x) => x.id), es[lista].map((x) => x.id), lista);
  }
  for (const [i, p] of es.planes.entries()) {
    assert.equal(en.planes[i].precio, p.precio);
    assert.equal(en.planes[i].destacado, p.destacado);
    assert.equal(en.planes[i].incluye.length, p.incluye.length, p.id);
  }
  for (const [i, t] of es.portafolio.entries()) {
    assert.equal(en.portafolio[i].enlace, t.enlace);
    assert.equal(en.portafolio[i].imagen, t.imagen);
  }
  for (const dato of ["nombre", "correo", "telefono", "ciudad"]) assert.equal(en.negocio[dato], es.negocio[dato]);
});

test("todo lo que se ve en la página está traducido (ningún texto queda igual que en español)", () => {
  const es = contenido("es");
  const en = contenido("en");
  for (const dato of ["eslogan", "descripcion", "horario"]) assert.notEqual(en.negocio[dato], es.negocio[dato], dato);
  for (const [i, s] of es.servicios.entries()) {
    assert.notEqual(en.servicios[i].titulo, s.titulo, s.id);
    assert.notEqual(en.servicios[i].descripcion, s.descripcion, s.id);
  }
  for (const [i, p] of es.planes.entries()) {
    assert.notEqual(en.planes[i].ideal, p.ideal, p.id);
    assert.notEqual(en.planes[i].periodo, p.periodo, p.id);
    for (const [j, item] of p.incluye.entries()) assert.notEqual(en.planes[i].incluye[j], item, `${p.id} ${j}`);
  }
  for (const [i, t] of es.portafolio.entries()) {
    assert.notEqual(en.portafolio[i].servicio, t.servicio, t.id);
    assert.notEqual(en.portafolio[i].descripcion, t.descripcion, t.id);
  }
});

test("un idioma desconocido se trata como español", () => {
  assert.deepEqual(contenido("fr"), contenido("es"));
});
