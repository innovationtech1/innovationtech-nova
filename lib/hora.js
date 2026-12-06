// Fecha y hora exactas para que NOVA pueda contestar «¿qué hora es?».
// La hora sale del reloj del servidor (no del aparato del visitante, que puede estar mal)
// y se muestra en la zona horaria del visitante; si no se conoce, en la de San Antonio.

export const ZONA_NEGOCIO = "America/Chicago";

function zonaValida(zona) {
  if (typeof zona !== "string" || !zona || zona.length > 64) return false;
  try {
    new Intl.DateTimeFormat("es-MX", { timeZone: zona });
    return true;
  } catch {
    return false;
  }
}

export function fechaYHora(zona, ahora = new Date()) {
  const delVisitante = zonaValida(zona);
  const timeZone = delVisitante ? zona : ZONA_NEGOCIO;
  const fecha = new Intl.DateTimeFormat("es-MX", { timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(ahora);
  const hora = new Intl.DateTimeFormat("es-MX", { timeZone, hour: "numeric", minute: "2-digit", hour12: true }).format(ahora);
  const lugar = delVisitante ? `hora del visitante, zona ${timeZone}` : "hora de San Antonio, Texas";
  return `${fecha}, ${hora} (${lugar})`;
}
