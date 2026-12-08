"use client";

import { useEffect } from "react";
import { RUTA } from "@/datos/idiomas";

const CLAVE = "idioma";

// Guarda en este aparato el idioma que la persona eligió con el botón del encabezado
export function recordarIdioma(idioma) {
  try {
    localStorage.setItem(CLAVE, idioma);
  } catch {
    /* sin almacenamiento: no pasa nada, solo no se recuerda */
  }
}

// Va en cada versión de la página. Marca el idioma de la página para lectores de pantalla y,
// si la persona ya había elegido inglés y entró a la versión en español, la lleva a la de inglés.
export default function Idioma({ idioma }) {
  useEffect(() => {
    document.documentElement.lang = idioma;
    if (idioma !== "es") return;
    try {
      if (localStorage.getItem(CLAVE) === "en") window.location.replace(RUTA.en + window.location.hash);
    } catch {
      /* sin almacenamiento */
    }
  }, [idioma]);
  return null;
}
