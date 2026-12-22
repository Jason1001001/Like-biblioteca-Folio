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

  if (!libro) {
    return (
      <div className="min-h-screen">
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
    ? "border-white/15 bg-gradient-to-br from-[#0B111C] to-[#2563EB] text-white"
    : esSepia
      ? "border-[#2C2217]/15 bg-gradient-to-br from-[#FBF6EA] to-[#EAE0C8] text-[#2C2217]"
      : "border-black/10 bg-gradient-to-br from-[#061B3A] to-[#1D5FA8] text-white";

  return (
    <div className="min-h-screen">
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

        <section className="h-fit rounded-lg border border-border bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {libro.tipo ?? "Edición de catálogo"}
          </p>
          <h2 className="mt-2 text-2xl font-bold">{libro.titulo}</h2>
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
            className="w-full cursor-not-allowed rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground opacity-70"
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
