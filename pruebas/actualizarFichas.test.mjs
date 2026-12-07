// Prueba del botón «Actualizar fichas» del panel: node --test pruebas/
import { test } from "node:test";
import assert from "node:assert/strict";
import { ORIGEN_SITIO, actualizarLote, queHacer } from "../lib/actualizarFichas.js";
import { crearFichas } from "../lib/fichas.js";

const ficha = (id, contenido = "texto") => ({ id, titulo: `T ${id}`, categoria: "general", contenido, enlace: "" });
const guardada = (f, extra = {}) => ({ titulo: f.titulo, categoria: f.categoria, contenido: f.contenido, enlace: f.enlace, origen: ORIGEN_SITIO, activo: true, ...extra });

function mundo(existentes) {
  const guardadas = [];
  const borradas = [];
  let reloj = 0;
  return {
    guardadas,
    borradas,
    avanzar: (ms) => (reloj += ms),
    deps: {
      existentes: new Map(Object.entries(existentes)),
      guardar: async (f, extra) => guardadas.push({ id: f.id, ...extra }),
      borrar: async (id) => borradas.push(id),
      crearHuella: async () => [1, 2, 3],
      ahora: () => reloj,
      esperar: async () => {},
    },
  };
}

test("queHacer distingue nueva, cambiada, igual y respetada", () => {
  const f = ficha("a");
  assert.equal(queHacer(f, null), "nueva");
  assert.equal(queHacer(f, guardada(f)), "igual");
  assert.equal(queHacer(f, guardada(f, { contenido: "otro" })), "cambiada");
  assert.equal(queHacer(f, guardada(f, { enlace: "https://x.com" })), "cambiada");
  assert.equal(queHacer(f, guardada(f, { contenido: "otro", origen: "panel" })), "respetada");
});

test("solo guarda lo nuevo y lo cambiado, respeta el panel y borra lo que ya no existe", async () => {
  const fichas = [ficha("igual"), ficha("cambia", "nuevo texto"), ficha("nueva"), ficha("panel", "del sitio")];
  const m = mundo({
    igual: guardada(fichas[0]),
    cambia: guardada(ficha("cambia", "texto viejo"), { activo: false }),
    panel: guardada(ficha("panel", "editada a mano"), { origen: "panel" }),
    vieja: guardada(ficha("vieja")),
    "manual-del-panel": guardada(ficha("x"), { origen: "panel" }),
  });
  const r = await actualizarLote({ fichas, ...m.deps });
  assert.deepEqual(r, { total: 4, siguiente: null, nuevas: 1, cambiadas: 1, iguales: 1, respetadas: 1, borradas: 1 });
  assert.deepEqual(m.guardadas.map((g) => g.id), ["cambia", "nueva"]);
  assert.equal(m.guardadas[0].activo, false); // una ficha oculta sigue oculta
  assert.equal(m.guardadas[1].activo, true);
  assert.deepEqual(m.borradas, ["vieja"]); // las creadas en el panel no se borran
});

test("si se acaba el tiempo, se detiene y dice por dónde seguir; al seguir termina sin repetir", async () => {
  const fichas = [ficha("a"), ficha("b"), ficha("c")];
  const m = mundo({ vieja: guardada(ficha("vieja")) });
  m.deps.crearHuella = async () => (m.avanzar(4000), [1]);
  const uno = await actualizarLote({ fichas, ...m.deps, presupuestoMs: 6000 });
  assert.equal(uno.siguiente, 2); // guardó a y b (8 s) y se detuvo antes de c
  assert.equal(uno.nuevas, 2);
  assert.equal(uno.borradas, 0); // la limpieza es solo al terminar
  const dos = await actualizarLote({ fichas, ...m.deps, desde: uno.siguiente });
  assert.equal(dos.siguiente, null);
  assert.equal(dos.nuevas, 1);
  assert.equal(dos.borradas, 1);
  assert.deepEqual(m.guardadas.map((g) => g.id), ["a", "b", "c"]);
});

test("siempre avanza al menos una ficha por llamada, aunque el tiempo ya se haya pasado", async () => {
  const m = mundo({});
  const r = await actualizarLote({ fichas: [ficha("a"), ficha("b")], ...m.deps, presupuestoMs: 0 });
  assert.equal(r.nuevas, 1);
  assert.equal(r.siguiente, 1);
});

test("con las fichas reales del sitio: una segunda pasada no guarda nada", async () => {
  const fichas = crearFichas();
  assert.ok(fichas.length > 10);
  assert.equal(new Set(fichas.map((f) => f.id)).size, fichas.length);
  const m = mundo(Object.fromEntries(fichas.map((f) => [f.id, guardada(f)])));
  const r = await actualizarLote({ fichas, ...m.deps });
  assert.equal(r.iguales, fichas.length);
  assert.equal(m.guardadas.length, 0);
  assert.equal(r.siguiente, null);
});
