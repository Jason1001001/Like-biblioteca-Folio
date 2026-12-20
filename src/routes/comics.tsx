import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, PageTitle } from "@/components/SiteHeader";
import { comics } from "@/lib/data";

export const Route = createFileRoute("/comics")({
  head: () => ({
    meta: [
      { title: "Cómics, dibujo y arte — Folio" },
      { name: "description", content: "Cómics digitales, arte a lápiz e ilustración. Los éxitos se convierten en edición física." },
      { property: "og:title", content: "Cómics, dibujo y arte — Folio" },
      { property: "og:description", content: "Publica tu cómic o arte y llévalo al papel." },
    ],
  }),
  component: Comics,
});

function Comics() {
  return (
    <div>
      <SiteHeader />
      <PageTitle kicker="Sección destacada" title="Cómics y arte: del boceto a la imprenta.">
        Sube tu cómic, dibujo digital o a lápiz. Si conecta con los lectores, producimos la versión física.
      </PageTitle>
      <div className="mx-auto grid max-w-6xl gap-4 px-6 pb-16 md:grid-cols-3">
        {comics.map((c) => (
          <article key={c.titulo} className="overflow-hidden rounded-lg border bg-card">
            <div className="aspect-[3/4] bg-gradient-to-br from-accent to-primary" />
            <div className="p-5">
              <p className="text-xs text-primary">{c.tipo}</p>
              <h3 className="text-lg font-semibold">{c.titulo}</h3>
              <p className="text-sm text-muted-foreground">{c.autor}{c.fisico && " · Edición física disponible"}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
