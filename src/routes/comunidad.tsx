import { createFileRoute, Link } from "@tanstack/react-router";
import { FormularioPublicar } from "@/components/FormularioPublicar";
import { SiteHeader, PageTitle } from "@/components/SiteHeader";
import { useObrasStore } from "@/hooks/use-obras-store";
import { slugifyLibro } from "@/lib/catalog";
import { historias } from "@/lib/data";
import { formatearClp } from "@/lib/demoData";

export const Route = createFileRoute("/comunidad")({
  head: () => ({
    meta: [
      { title: "Publica tu historia — Folio" },
      { name: "description", content: "Publica gratis. Las historias exitosas se imprimen con tapas únicas y se venden." },
      { property: "og:title", content: "Publica tu historia — Folio" },
      { property: "og:description", content: "De lector principiante a autor con libro físico." },
    ],
  }),
  component: Comunidad,
});

function Comunidad() {
  const { obras, eliminar } = useObrasStore();

  return (
    <div>
      <SiteHeader />
      <PageTitle kicker="Comunidad de autores" title="Tu historia merece salir del cajón.">
        Publica capítulos, recibe lectores y, si alguien quiere tu libro, lo imprimimos con tapa e imágenes únicas por pedido. Revisamos y organizamos cada obra antes de publicarla.
      </PageTitle>
      <div className="mx-auto grid max-w-6xl gap-4 px-6 pb-16 sm:grid-cols-2">
        {historias.map((h) => (
          <article key={h.titulo} className="flex justify-between gap-4 rounded-lg border bg-card p-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-primary">{h.genero}</p>
              <h3 className="mt-1 text-xl font-semibold">{h.titulo}</h3>
              <p className="text-sm text-muted-foreground">por {h.autor} · {h.lecturas} lecturas</p>
            </div>
            <Link
              to="/libro/$slug"
              params={{ slug: slugifyLibro(h.titulo) }}
              className="self-end whitespace-nowrap rounded-md border px-3 py-2 text-sm hover:bg-secondary"
            >
              Ver ficha
            </Link>
          </article>
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-16">
        <FormularioPublicar />

        {obras.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold">Tus envíos</h2>
            <ul className="mt-4 divide-y border-y">
              {obras.map((obra) => (
                <li key={obra.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <h3 className="text-lg font-semibold">{obra.titulo}</h3>
                    <p className="text-sm text-muted-foreground">
                      {obra.genero} · por {obra.autor} ·{" "}
                      {obra.precioClp === 0 ? "Gratis" : formatearClp(obra.precioClp)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="font-medium">Pendiente de revisión</span>
                    <button
                      type="button"
                      onClick={() => eliminar(obra.id)}
                      aria-label={`Eliminar ${obra.titulo}`}
                      className="text-primary hover:underline"
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
