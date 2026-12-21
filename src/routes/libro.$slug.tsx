import { createFileRoute, Link } from "@tanstack/react-router";
import { LibroPackVisual } from "@/components/LibroPackVisual";
import { PageTitle, SiteHeader } from "@/components/SiteHeader";
import { bibliotecaAleatoria } from "@/lib/catalog";
import { useThemeStore } from "@/hooks/use-theme-store";

export const Route = createFileRoute("/libro/$slug")({
  head: ({ params }) => {
    const libro = bibliotecaAleatoria.find((item) => item.slug === params.slug);
    return { meta: [{ title: `${libro?.titulo ?? "Libro no encontrado"} — Folio` }] };
  },
  component: FichaLibro,
});

function FichaLibro() {
  const { slug } = Route.useParams();
  const libro = bibliotecaAleatoria.find((item) => item.slug === slug);
  const { mode } = useThemeStore();
  const esNocturno = mode === "nocturno";
  const esSepia = mode === "lectura";

  const pageClass = esNocturno
    ? "min-h-screen bg-[#070B12] text-[#E6ECF5] [&_header]:!bg-[#0B111C]/95 [&_header]:border-b [&_header]:border-white/10 [&_header_a_span]:!text-[#FF4D6D] [&_header_nav_a]:!text-[#4ADE80] [&_header_nav_a:hover]:!text-[#86EFAC] [&_h1]:!text-[#93C5FD] [&_h2]:!text-[#E6ECF5] [&_p]:!text-[#CBD5E1] [&_h1+p]:!text-[#CBD5E1] [&_section_p:first-child]:!text-[#C4B5FD]"
    : esSepia
      ? "min-h-screen bg-[#F4ECD8] text-[#2C2217] [&_header]:!bg-[#EAE0C8]/95 [&_header]:border-b [&_header]:border-[#2C2217]/15 [&_header_a_span]:!text-[#B91C1C] [&_header_nav_a]:!text-[#2D6A4F] [&_header_nav_a:hover]:!text-[#1B4332] [&_h1]:!text-[#1E3A5F] [&_h2]:!text-[#2C2217] [&_p]:!text-[#2C2217] [&_h1+p]:!text-[#2C2217] [&_section_p:first-child]:!text-[#5B21B6]"
      : "min-h-screen bg-white text-[#0D0D0D] [&_header_a_span]:!text-[#D92D20] [&_header_nav_a]:!text-[#3B9A2A] [&_header_nav_a:hover]:!text-[#2D7A20] [&_h1]:!text-[#061B3A] [&_h2]:!text-[#0D0D0D] [&_p]:!text-[#0D0D0D] [&_h1+p]:!text-[#0D0D0D] [&_section_p:first-child]:!text-[#6D28D9]";
  const panelClass = esNocturno
    ? "border-white/15 bg-[#111827]"
    : esSepia
      ? "border-[#2C2217]/15 bg-[#FBF6EA]"
      : "border-black/10 bg-[#F5F5F7]";

  if (!libro) {
    return (
      <div className={pageClass}>
        <SiteHeader />
        <PageTitle kicker="Catálogo Folio" title="Libro no encontrado">
          No encontramos ese título en la biblioteca.
        </PageTitle>
        <div className="mx-auto max-w-6xl px-6 pb-16">
          <Link to="/categorias" className="font-semibold text-primary hover:underline">
            Volver a Categorías
          </Link>
        </div>
      </div>
    );
  }

  const accionLabel =
    libro.categoria === "libro"
      ? "Comprar próximamente"
      : libro.categoria === "comunidad"
        ? libro.fisico
          ? "Reservar físico"
          : "Leer historia"
        : libro.fisico
          ? "Reservar físico"
          : "Ver cómic";
  const descripcion =
    libro.categoria === "libro"
      ? "Revisa el libro, el manual y la presentación de Caja Folio."
      : libro.categoria === "comunidad"
        ? "Explora esta historia publicada por la comunidad de Folio."
        : "Explora esta obra de la colección de Cómics y arte.";
  const piezaVisualClass = esNocturno
    ? "border-white/15 bg-gradient-to-br from-[#0B111C] to-[#1D5FA8] text-white"
    : esSepia
      ? "border-[#2C2217]/15 bg-gradient-to-br from-[#FBF6EA] to-[#EAE0C8] text-[#2C2217]"
      : "border-black/10 bg-gradient-to-br from-[#061B3A] to-[#1D5FA8] text-white";

  return (
    <div className={pageClass}>
      <SiteHeader />
      <PageTitle kicker={libro.nivel} title={libro.titulo}>
        {descripcion}
      </PageTitle>

      <main className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 md:grid-cols-[minmax(0,320px)_1fr]">
        {libro.categoria === "libro" ? (
          <LibroPackVisual
            titulo={libro.titulo}
            nivelNombre={libro.nivel}
            esNocturno={esNocturno}
            esSepia={esSepia}
          />
        ) : (
          <div
            className={`flex aspect-[3/4] w-full max-w-[320px] flex-col justify-between rounded-md border p-6 ${piezaVisualClass}`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">{libro.nivel}</p>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider">
                {libro.categoria === "comunidad" ? "Comunidad Folio" : libro.tipo}
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-tight">{libro.titulo}</h2>
            </div>
            {libro.autor && <p className="text-sm">por {libro.autor}</p>}
          </div>
        )}

        <section className={`h-fit rounded-lg border p-6 ${panelClass}`}>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {libro.tipo ?? "Edición de catálogo"}
          </p>
          <h2
            className={`mt-2 text-2xl font-bold ${esNocturno ? "text-[#93C5FD]" : "text-[#061B3A]"}`}
          >
            {libro.titulo}
          </h2>
          <p className="mt-2 text-sm opacity-75">{libro.nivel}</p>

          {libro.autor && (
            <p className="mt-4 text-sm">
              Autor: {libro.autor}
              {libro.lecturas && ` · ${libro.lecturas} lecturas`}
            </p>
          )}
          {libro.categoria === "libro" ? (
            <div className="my-6 border-t border-current/10 pt-5">
              <p className="text-sm font-medium">Precio</p>
              <p className="mt-1 text-2xl font-semibold">
                {libro.precio ?? "Consultar disponibilidad"}
              </p>
            </div>
          ) : (
            <p className="my-6 border-t border-current/10 pt-5 text-sm">
              {libro.fisico ? "Edición física disponible" : "Formato digital"}
            </p>
          )}

          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-full bg-[#1D5FA8] py-3 text-sm font-semibold text-white opacity-70"
          >
            {accionLabel}
          </button>
          <p className="mt-3 text-xs opacity-70">
            {libro.categoria === "libro"
              ? "La compra y el pago en línea todavía no están habilitados."
              : "Esta acción todavía no está conectada."}
          </p>
          <Link
            to="/categorias"
            className="mt-6 inline-block text-sm font-semibold text-primary hover:underline"
          >
            Volver a Categorías
          </Link>
        </section>
      </main>
    </div>
  );
}
