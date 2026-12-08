import PaginaInicio from "@/components/PaginaInicio";
import { textos } from "@/datos/idiomas";

// Página de inicio en inglés: innovationtechone.com/en
export const metadata = {
  title: textos.en.meta.titulo,
  description: textos.en.meta.descripcion,
  alternates: { canonical: "/en", languages: { es: "/", en: "/en" } },
};

export default function Home() {
  return <PaginaInicio idioma="en" />;
}
