import Encabezado from "@/components/Encabezado";
import ChatNova from "@/components/ChatNova";
import Icono from "@/components/Icono";
import Idioma from "@/components/Idioma";
import { contenido, textos } from "@/datos/idiomas";
import Image from "next/image";
import estilos from "@/app/page.module.css";

// La página de inicio completa, en el idioma pedido ("es" o "en"). La usan app/page.js y app/en/page.js.
export default function PaginaInicio({ idioma = "es" }) {
  const anio = new Date().getFullYear();
  const t = textos[idioma];
  const { negocio, servicios, planes, portafolio } = contenido(idioma);

  return (
    <>
      <Idioma idioma={idioma} />
      <Encabezado idioma={idioma} />

      <main>
        {/* ── PORTADA ── */}
        <section id="inicio" className={estilos.portada}>
          <div className={estilos.cuadricula} aria-hidden="true" />
          <div className={`contenedor ${estilos.portadaContenido}`}>
            <p className={estilos.etiqueta}>{t.portada.etiqueta} · {negocio.ciudad}</p>
            <h1 className={estilos.titulo}>
              {negocio.eslogan.split(" ").slice(0, -2).join(" ")}{" "}
              <span>{negocio.eslogan.split(" ").slice(-2).join(" ")}</span>
            </h1>
            <p className={estilos.subtitulo}>{negocio.descripcion}</p>
            <div className={estilos.acciones}>
              <a href="#planes" className="boton boton-primario">
                {t.portada.verPlanes}
              </a>
              <a href="#contacto" className="boton boton-secundario">
                {t.portada.hablemos}
              </a>
            </div>
          </div>
        </section>

        {/* ── SERVICIOS ── */}
        <section id="servicios" className={estilos.seccion}>
          <div className="contenedor">
            <header className={estilos.cabecera}>
              <p className={estilos.etiqueta}>{t.servicios.etiqueta}</p>
              <h2>{t.servicios.titulo}</h2>
              <p>{t.servicios.bajada}</p>
            </header>
            <div className={estilos.gridServicios}>
              {servicios.map((s) => (
                <article key={s.id} className={estilos.tarjeta}>
                  <div className={estilos.iconoServicio}>
                    <Icono nombre={s.icono} />
                  </div>
                  <h3>{s.titulo}</h3>
                  <p>{s.descripcion}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── PLANES ── */}
        <section id="planes" className={`${estilos.seccion} ${estilos.seccionAlterna}`}>
          <div className="contenedor">
            <header className={estilos.cabecera}>
              <p className={estilos.etiqueta}>{t.planes.etiqueta}</p>
              <h2>{t.planes.titulo}</h2>
              <p>{t.planes.bajada}</p>
            </header>
            <div className={estilos.gridPlanes}>
              {planes.map((p) => (
                <article
                  key={p.id}
                  className={`${estilos.plan} ${p.destacado ? estilos.planDestacado : ""}`}
                >
                  {p.destacado && <span className={estilos.insignia}>{t.planes.popular}</span>}
                  <h3>{p.nombre}</h3>
                  <p className={estilos.ideal}>{p.ideal}</p>
                  <p className={estilos.precio}>
                    {p.precio}
                    {p.periodo && <span>{p.periodo}</span>}
                  </p>
                  <ul className={estilos.lista}>
                    {p.incluye.map((item) => (
                      <li key={item}>
                        <Icono nombre="check" tamano={18} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contacto"
                    className={`boton ${p.destacado ? "boton-primario" : "boton-secundario"}`}
                  >
                    {t.planes.quiero(p.nombre)}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── PORTAFOLIO ── */}
        <section id="portafolio" className={estilos.seccion}>
          <div className="contenedor">
            <header className={estilos.cabecera}>
              <p className={estilos.etiqueta}>{t.portafolio.etiqueta}</p>
              <h2>{t.portafolio.titulo}</h2>
            </header>
            <div className={estilos.gridPortafolio}>
              {portafolio.map((trabajo) => (
                <article key={trabajo.id} className={estilos.trabajo}>
                  {trabajo.imagen ? (
                    <div className={estilos.fotoTrabajo}>
                      <Image
                        src={trabajo.imagen}
                        alt={t.portafolio.captura(trabajo.titulo)}
                        fill
                        sizes="(min-width: 700px) 33vw, 100vw"
                      />
                    </div>
                  ) : (
                    <div className={estilos.imagenTrabajo} aria-hidden="true">
                      <span>{trabajo.servicio}</span>
                    </div>
                  )}
                  <div className={estilos.textoTrabajo}>
                    <p className={estilos.servicioTrabajo}>{trabajo.servicio}</p>
                    <h3>{trabajo.titulo}</h3>
                    <p>{trabajo.descripcion}</p>
                    {trabajo.enlace && (
                      <a
                        href={trabajo.enlace}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={estilos.enlaceTrabajo}
                      >
                        {t.portafolio.ver}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACTO ── */}
        <section id="contacto" className={`${estilos.seccion} ${estilos.seccionAlterna}`}>
          <div className={`contenedor ${estilos.contacto}`}>
            <div>
              <p className={estilos.etiqueta}>{t.contacto.etiqueta}</p>
              <h2>{t.contacto.titulo}</h2>
              <p>{t.contacto.bajada}</p>
              <a href={`mailto:${negocio.correo}`} className="boton boton-primario">
                {t.contacto.boton}
              </a>
            </div>
            <ul className={estilos.datosContacto}>
              <li>
                <Icono nombre="correo" />
                <a href={`mailto:${negocio.correo}`}>{negocio.correo}</a>
              </li>
              <li>
                <Icono nombre="telefono" />
                <a href={`tel:${negocio.telefono.replace(/\D/g, "")}`}>{negocio.telefono}</a>
              </li>
              <li>
                <Icono nombre="ubicacion" />
                <span>{negocio.ciudad}</span>
              </li>
              <li>
                <Icono nombre="reloj" />
                <span>{negocio.horario}</span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className={estilos.pie}>
        <div className="contenedor">
          <p>
            © {anio} {negocio.nombre} · {negocio.ciudad}
          </p>
        </div>
      </footer>

      <ChatNova idioma={idioma} />
    </>
  );
}
