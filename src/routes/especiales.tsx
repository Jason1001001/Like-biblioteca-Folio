import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, PageTitle } from "@/components/SiteHeader";
import { especiales } from "@/lib/data";

export const Route = createFileRoute("/especiales")({
  head: () => ({
    meta: [
      { title: "Ediciones especiales y libros raros — Folio" },
      { name: "description", content: "Libros excepcionales, difíciles de conseguir y ediciones especiales seleccionadas." },
      { property: "og:title", content: "Ediciones especiales — Folio" },
      { property: "og:description", content: "Nuestra selección de libros únicos y editoriales aliadas." },
    ],
  }),
  component: Especiales,
});

function Especiales() {
  return (
    <div>
      <SiteHeader />
      <PageTitle kicker="Selección Folio" title="Libros excepcionales, difíciles de tener.">
        Cultura, museos, esoterismo, naturaleza y filosofía, junto a editoriales aliadas que distribuyen sus éxitos aquí.
      </PageTitle>
      <div className="mx-auto max-w-6xl px-6 pb-16 divide-y border-y">
        {especiales.map((e) => (
          <div key={e.titulo} className="flex flex-wrap items-center justify-between gap-4 py-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-primary">{e.tipo}</p>
              <h3 className="text-xl font-semibold">{e.titulo}</h3>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-display text-xl">{e.precio}</span>
              <button className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">Reservar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
