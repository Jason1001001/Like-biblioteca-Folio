import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, PageTitle } from "@/components/SiteHeader";
import { historias } from "@/lib/data";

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
            <button className="self-end whitespace-nowrap rounded-md border px-3 py-2 text-sm hover:bg-secondary">
              {h.fisico ? "Reservar físico" : "Leer"}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
