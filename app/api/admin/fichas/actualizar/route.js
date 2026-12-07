import { verificarAdmin, respuestaJson } from "@/lib/adminAuth";
import { actualizarDesdeSitio } from "@/lib/adminFichas";

// POST /api/admin/fichas/actualizar  { desde?: número }
// Pasa a Firestore la información de datos/sitio.js (lo mismo que `npm run cargar-fichas`), por partes:
// cada llamada trabaja unos segundos y devuelve `siguiente` (por dónde seguir) o null si ya terminó.

export async function POST(request) {
  const { error } = await verificarAdmin(request);
  if (error) return error;

  const cuerpo = await request.json().catch(() => null);
  const desde = Number.isInteger(cuerpo?.desde) && cuerpo.desde >= 0 ? cuerpo.desde : 0;

  try {
    return respuestaJson(await actualizarDesdeSitio(desde));
  } catch (e) {
    console.error("[admin] Error al actualizar fichas:", e?.status, e?.message);
    return respuestaJson(
      { error: "No se pudieron actualizar todas las fichas. Si Gemini está saturado, espera un minuto y toca otra vez: sigue donde se quedó." },
      502
    );
  }
}
