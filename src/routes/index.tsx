import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { SiteHeader } from "@/components/SiteHeader";
import { calcularLiquidacion8020, formatearClp } from "@/lib/demoData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Folio — Biblioteca online, guías académicas y libros físicos" },
      { name: "description", content: "Lee, publica y convierte tu historia en libro físico. Guías de lectura académica para estudiantes de básica a universidad." },
      { property: "og:title", content: "Folio — Biblioteca online y libros físicos" },
      { property: "og:description", content: "Guías académicas, historias de la comunidad, cómics y ediciones especiales." },
    ],
  }),
  component: Index,
});

const secciones = [
  { to: "/academico", t: "Guía académica", d: "Te decimos qué leer según nivel y carrera. Nuestro gran diferencial." },
  { to: "/categorias", t: "Categorías", d: "Explora libros por editoriales y géneros en nuestro catálogo maestro." },
  { to: "/comunidad", t: "Publica tu historia", d: "Escribe gratis. Si tu historia triunfa, la imprimimos y la vendemos." },
  { to: "/comics", t: "Cómics y arte", d: "Cómic digital, dibujo a lápiz y arte. Del éxito al papel." },
  { to: "/especiales", t: "Ediciones especiales", d: "Libros raros, difíciles de conseguir y selecciones curadas." },
] as const;

// Venta de ejemplo para explicar el reparto; usa el mismo cálculo que el carrito.
const ejemploVenta = calcularLiquidacion8020(12000);

function Index() {
  return (
    <div>
      <SiteHeader />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="page-kicker text-xs uppercase tracking-[0.2em]">
            Lee · Aprende · Publica · Imprime
          </p>
          <h1 className="mt-4 text-5xl md:text-6xl font-semibold leading-[1.05]">La biblioteca que te guía y convierte historias en libros.</h1>
          <p className="mt-5 text-lg text-muted-foreground">Para estudiantes y tutores que no saben qué leer, y para autores que guardan sus historias en un cajón.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/academico"
              className="rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground hover:opacity-90"
            >
              Encuentra tu ruta de lectura
            </Link>
            <Link to="/comunidad" className="rounded-md border border-foreground/20 px-5 py-3 font-medium hover:bg-secondary">Publicar mi historia</Link>
          </div>
        </div>
        <img src={hero} alt="Biblioteca ilustrada con libros y cómics" className="rounded-lg shadow-xl" width={1536} height={1024} />
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        {secciones.map((s) => (
          <Link key={s.to} to={s.to} className="group rounded-lg border bg-card p-6 transition hover:-translate-y-1 hover:border-primary">
            <h3 className="text-xl font-semibold group-hover:text-primary">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
          </Link>
        ))}
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-semibold !text-ink-foreground">Cómo genera ingresos Folio</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3 text-sm">
            {[
              ["Venta de libros", "Margen en libros académicos, especiales y raros, más comisiones de editoriales y enlaces de referidos."],
              ["Impresión bajo demanda", "Libros y cómics físicos con tapas personalizadas: sin inventario, cobro antes de imprimir."],
              ["Suscripción y colegios", "Plan premium de guías de lectura para familias, tutores y convenios con instituciones."],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-ink-foreground/20 pt-4">
                <h3 className="text-lg font-semibold !text-ink-foreground">{t}</h3>
                <p className="mt-2 opacity-80">{d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-ink-foreground/20 pt-8">
            <h3 className="text-2xl font-semibold !text-ink-foreground">
              El autor recibe el 80 % de cada venta
            </h3>
            <p className="mt-2 text-sm opacity-80">
              Ejemplo con una obra digital de {formatearClp(ejemploVenta.precioClp)}:
            </p>
            <dl className="mt-5 grid grid-cols-[4fr_1fr] gap-1 text-sm">
              <div className="rounded-l-md bg-ink-foreground p-4 text-ink">
                <dt>Autor (80 %)</dt>
                <dd className="mt-1 text-xl font-semibold">{formatearClp(ejemploVenta.montoAutor)}</dd>
              </div>
              <div className="min-w-32 rounded-r-md border border-ink-foreground/40 p-4">
                <dt>Folio (20 %)</dt>
                <dd className="mt-1 text-xl font-semibold">
                  {formatearClp(ejemploVenta.comisionPlataforma)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <footer className="py-8 text-center text-sm text-muted-foreground">Folio · Prototipo 2026</footer>
    </div>
  );
}
