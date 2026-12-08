// ─────────────────────────────────────────────────────────────
// IDIOMAS DE LA PÁGINA DE INICIO (español e inglés)
// El español sale de datos/sitio.js. Aquí están:
//   1. textos: los letreros fijos de la página y del chat, en los dos idiomas.
//   2. EN: la versión en inglés de servicios, planes y portafolio (por id).
// Precios, teléfono, correo y enlaces NO se traducen: salen siempre de sitio.js.
// Si cambias un texto en sitio.js, cambia también su versión en inglés aquí.
// ─────────────────────────────────────────────────────────────
import { negocio, servicios, planes, portafolio } from "./sitio.js";

export const IDIOMAS = ["es", "en"];
export const RUTA = { es: "/", en: "/en" };

export const textos = {
  es: {
    meta: {
      titulo: "InnovationTECH | Agencia de servicios digitales en San Antonio, TX",
      descripcion:
        "Marketing digital, creación de contenido, edición de video, logos e identidad de marca y desarrollo web en San Antonio, TX.",
    },
    menu: { servicios: "Servicios", planes: "Planes", portafolio: "Portafolio", contacto: "Contacto", cotiza: "Cotiza gratis", abrir: "Abrir menú", cerrar: "Cerrar menú" },
    cambiar: { a: "en", boton: "EN", titulo: "Read this page in English" },
    portada: { etiqueta: "Agencia digital", verPlanes: "Ver planes", hablemos: "Hablemos de tu proyecto" },
    servicios: { etiqueta: "Servicios", titulo: "Todo lo que tu marca necesita", bajada: "Un solo equipo para tu presencia digital, de la idea al resultado." },
    planes: { etiqueta: "Planes", titulo: "Elige el plan para tu negocio", bajada: "Sin complicaciones. Puedes cambiar de plan cuando lo necesites.", popular: "Más popular", quiero: (nombre) => `Quiero el plan ${nombre}` },
    portafolio: { etiqueta: "Portafolio", titulo: "Trabajos que hablan por nosotros", captura: (titulo) => `Captura de ${titulo}`, ver: "Ver proyecto →" },
    contacto: { etiqueta: "Contacto", titulo: "¿Listo para crecer?", bajada: "Cuéntanos de tu negocio y te preparamos una propuesta sin costo.", boton: "Escríbenos" },
    chat: {
      saludo: "¡Hola! Soy NOVA, la asistente virtual de InnovationTECH. ¿En qué te puedo ayudar hoy?",
      sugerencias: ["¿Qué servicios ofrecen?", "¿Qué incluye el plan Profesional?", "¿Hacen logos?"],
      rol: "Asistente virtual · InnovationTECH",
      cerrar: "Cerrar chat",
      escribiendo: "NOVA está escribiendo",
      caja: "Escribe tu pregunta…",
      cajaAria: "Escribe tu pregunta para NOVA",
      enviar: "Enviar",
      aviso: "NOVA es una asistente de IA y puede equivocarse. No compartas datos personales sensibles.",
      abrir: "Abrir chat con NOVA",
      burbuja: "Pregúntale a NOVA",
      sinInternet: "No pude conectarme. Revisa tu internet e intenta de nuevo.",
      fallo: (correo, telefono) => `Tuve un problema para responder. Intenta de nuevo en un momento o escríbenos a ${correo} o llámanos al ${telefono}.`,
    },
  },
  en: {
    meta: {
      titulo: "InnovationTECH | Digital services agency in San Antonio, TX",
      descripcion:
        "Digital marketing, content creation, video editing, logos and brand identity, and web development in San Antonio, TX.",
    },
    menu: { servicios: "Services", planes: "Plans", portafolio: "Portfolio", contacto: "Contact", cotiza: "Free quote", abrir: "Open menu", cerrar: "Close menu" },
    cambiar: { a: "es", boton: "ES", titulo: "Leer esta página en español" },
    portada: { etiqueta: "Digital agency", verPlanes: "See plans", hablemos: "Let's talk about your project" },
    servicios: { etiqueta: "Services", titulo: "Everything your brand needs", bajada: "One team for your digital presence, from idea to results." },
    planes: { etiqueta: "Plans", titulo: "Choose the plan for your business", bajada: "No hassle. You can change plans whenever you need to.", popular: "Most popular", quiero: (nombre) => `I want the ${nombre} plan` },
    portafolio: { etiqueta: "Portfolio", titulo: "Work that speaks for us", captura: (titulo) => `Screenshot of ${titulo}`, ver: "View project →" },
    contacto: { etiqueta: "Contact", titulo: "Ready to grow?", bajada: "Tell us about your business and we'll prepare a proposal at no cost.", boton: "Write to us" },
    chat: {
      saludo: "Hi! I'm NOVA, InnovationTECH's virtual assistant. How can I help you today?",
      sugerencias: ["What services do you offer?", "What does the Professional plan include?", "Do you design logos?"],
      rol: "Virtual assistant · InnovationTECH",
      cerrar: "Close chat",
      escribiendo: "NOVA is typing",
      caja: "Type your question…",
      cajaAria: "Type your question for NOVA",
      enviar: "Send",
      aviso: "NOVA is an AI assistant and can make mistakes. Don't share sensitive personal information.",
      abrir: "Open chat with NOVA",
      burbuja: "Ask NOVA",
      sinInternet: "I couldn't connect. Check your internet and try again.",
      fallo: (correo, telefono) => `I had a problem answering. Try again in a moment, email us at ${correo} or call us at ${telefono}.`,
    },
  },
};

// Versión en inglés del contenido, por id. Solo lo que se ve en la página de inicio.
const EN = {
  negocio: {
    eslogan: "We boost your brand in the digital world",
    descripcion:
      "We are a digital services agency in San Antonio, TX. We help local businesses and entrepreneurs grow with marketing, content, video, brand identity and websites.",
    horario: "Monday to Friday, 10:00 am to 5:00 pm",
  },
  servicios: {
    marketing: { titulo: "Digital marketing", descripcion: "Strategy, social media campaigns and paid ads to bring in real customers." },
    contenido: { titulo: "Content creation", descripcion: "Posts, designs and copy that speak your audience's language." },
    video: { titulo: "Video editing", descripcion: "Reels, promo videos and short-form content with professional editing." },
    identidad: { titulo: "Logos and identity", descripcion: "Logo, color palette and brand guide so people recognize you instantly." },
    web: { titulo: "Web development", descripcion: "Fast, modern, mobile-friendly websites that turn visits into customers." },
  },
  planes: {
    basico: {
      nombre: "Basic",
      periodo: "/mo",
      ideal: "For businesses just getting started",
      incluye: ["Management of 2 social networks", "8 posts per month (design and copy)", "Content calendar", "Monthly report"],
    },
    profesional: {
      nombre: "Professional",
      periodo: "/mo",
      ideal: "For growing businesses",
      incluye: ["Management of 3 social networks", "12 posts per month", "2 edited short videos per month", "1 ad campaign per month on Facebook and Instagram", "Monthly report"],
    },
    premium: {
      nombre: "Premium",
      periodo: "/mo",
      ideal: "For brands that want to lead their market",
      incluye: ["Management of up to 5 social networks", "20 posts per month", "4 edited short videos per month", "Ongoing ad campaigns with testing and adjustments", "Monthly strategy call", "Detailed monthly report"],
    },
  },
  portafolio: {
    studio: {
      servicio: "Web development · AI app",
      descripcion:
        "Our own web app that creates marketing copy, images and videos with artificial intelligence: posts, a 30-day content calendar and scripts for reels. It works from your phone and installs as an app.",
    },
    "tortas-tortuga": {
      servicio: "Web app (PWA) · Online ordering",
      descripcion:
        "Ordering app for a torta business in San Antonio: menu with photos and prices, customization of each torta, pickup at the mobile unit or delivery with GPS location, and a cashier panel. Bilingual and installs on your phone as an app.",
    },
    onroute: {
      servicio: "Modern app · Food platform",
      descripcion:
        "A platform that connects customers, food trucks and restaurants, and delivery drivers: customers order directly without delivery-app commissions, businesses receive orders and manage their menu and promotions, and drivers earn by delivering on their own schedule.",
    },
  },
};

const enIngles = (lista, traducciones) => lista.map((x) => ({ ...x, ...(traducciones[x.id] ?? {}) }));

// El contenido de la página en el idioma pedido (cualquier otro valor se trata como español)
export function contenido(idioma) {
  if (idioma !== "en") return { negocio, servicios, planes, portafolio };
  return {
    negocio: { ...negocio, ...EN.negocio },
    servicios: enIngles(servicios, EN.servicios),
    planes: enIngles(planes, EN.planes),
    portafolio: enIngles(portafolio, EN.portafolio),
  };
}
