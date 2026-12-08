"use client";

import { useState } from "react";
import estilos from "./Encabezado.module.css";
import { recordarIdioma } from "./Idioma";
import { RUTA, textos } from "@/datos/idiomas";

export default function Encabezado({ idioma = "es" }) {
  const t = textos[idioma];
  const enlaces = [
    { href: "#servicios", texto: t.menu.servicios },
    { href: "#planes", texto: t.menu.planes },
    { href: "#portafolio", texto: t.menu.portafolio },
    { href: "#contacto", texto: t.menu.contacto },
  ];
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrar = () => setMenuAbierto(false);

  return (
    <header className={estilos.encabezado}>
      <div className={`contenedor ${estilos.barra}`}>
        <a href="#inicio" className={estilos.logo} onClick={cerrar}>
          Innovation<span>TECH</span>
        </a>

        {/* Cambia la página al otro idioma (español ⇄ inglés) y lo recuerda en este aparato */}
        <a
          href={RUTA[t.cambiar.a]}
          hrefLang={t.cambiar.a}
          lang={t.cambiar.a}
          className={estilos.idioma}
          title={t.cambiar.titulo}
          aria-label={t.cambiar.titulo}
          onClick={() => recordarIdioma(t.cambiar.a)}
        >
          {t.cambiar.boton}
        </a>

        <button
          type="button"
          className={estilos.botonMenu}
          aria-label={menuAbierto ? t.menu.cerrar : t.menu.abrir}
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span className={menuAbierto ? estilos.iconoCerrar : estilos.iconoMenu} />
        </button>

        <nav
          id="menu-principal"
          className={`${estilos.menu} ${menuAbierto ? estilos.menuAbierto : ""}`}
        >
          {enlaces.map((enlace) => (
            <a key={enlace.href} href={enlace.href} onClick={cerrar}>
              {enlace.texto}
            </a>
          ))}
          <a href="#contacto" className="boton boton-primario" onClick={cerrar}>
            {t.menu.cotiza}
          </a>
        </nav>
      </div>
    </header>
  );
}
