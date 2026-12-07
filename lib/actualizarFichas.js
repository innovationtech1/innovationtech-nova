// «Actualizar fichas» del panel: pasa a Firestore la información de datos/sitio.js, igual que
// `npm run cargar-fichas`, pero por partes cortas (cada llamada dura pocos segundos) y sin gastar
// de más: las fichas que no cambiaron no se vuelven a guardar ni a calcular.
// Sin secretos y sin conexión propia: quien lo usa le pasa cómo leer, guardar y calcular la huella.

export const ORIGEN_SITIO = "datos/sitio.js";
const CAMPOS = ["titulo", "categoria", "contenido", "enlace"];

// Qué se hace con una ficha del sitio según lo que ya hay guardado:
// "nueva", "cambiada", "igual" (no se toca) o "respetada" (se editó en el panel: tampoco se toca).
export function queHacer(ficha, anterior) {
  if (!anterior) return "nueva";
  if (anterior.origen === "panel") return "respetada";
  return CAMPOS.every((c) => (anterior[c] ?? "") === (ficha[c] ?? "")) ? "igual" : "cambiada";
}

// Procesa las fichas desde la posición `desde` hasta que se acaba el tiempo de esta llamada.
// Devuelve la cuenta de lo hecho y `siguiente`: por dónde seguir, o null si ya terminó.
// Al terminar borra las fichas del sitio que ya no existen en datos/sitio.js.
export async function actualizarLote({
  fichas,
  existentes, // Map id → datos guardados
  desde = 0,
  guardar, // (ficha, { huella, activo }) => Promise
  borrar, // (id) => Promise
  crearHuella, // (ficha) => Promise<number[]>
  presupuestoMs = 6000,
  pausaMs = 300,
  ahora = Date.now,
  esperar = (ms) => new Promise((r) => setTimeout(r, ms)),
}) {
  const cuenta = { total: fichas.length, siguiente: null, nuevas: 0, cambiadas: 0, iguales: 0, respetadas: 0, borradas: 0 };
  const inicio = ahora();
  let guardadas = 0;

  for (let i = Math.max(0, Math.trunc(desde) || 0); i < fichas.length; i++) {
    const ficha = fichas[i];
    const anterior = existentes.get(ficha.id) ?? null;
    const accion = queHacer(ficha, anterior);
    if (accion === "igual") cuenta.iguales++;
    else if (accion === "respetada") cuenta.respetadas++;
    else {
      // Se acabó el tiempo de esta llamada: el panel vuelve a llamar desde aquí
      if (guardadas > 0 && ahora() - inicio >= presupuestoMs) {
        cuenta.siguiente = i;
        return cuenta;
      }
      if (guardadas > 0) await esperar(pausaMs); // para no pasar el límite por minuto del plan gratis
      const huella = await crearHuella(ficha);
      await guardar(ficha, { huella, activo: anterior ? anterior.activo !== false : true });
      guardadas++;
      cuenta[accion === "nueva" ? "nuevas" : "cambiadas"]++;
    }
  }

  const vigentes = new Set(fichas.map((f) => f.id));
  for (const [id, datos] of existentes) {
    if (datos.origen === ORIGEN_SITIO && !vigentes.has(id)) {
      await borrar(id);
      cuenta.borradas++;
    }
  }
  return cuenta;
}
