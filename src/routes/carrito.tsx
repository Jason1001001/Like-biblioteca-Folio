import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle, SiteHeader } from "@/components/SiteHeader";
import { calcularTotal, useCartStore } from "@/hooks/use-cart-store";
import { calcularLiquidacion8020, formatearClp } from "@/lib/demoData";

export const Route = createFileRoute("/carrito")({
  head: () => ({
    meta: [
      { title: "Carrito — Folio" },
      { name: "description", content: "Revisa los libros que agregaste a tu carrito en Folio." },
    ],
  }),
  component: Carrito,
});

function Carrito() {
  const { items, agregar, restar, quitar, vaciar } = useCartStore();
  const total = calcularTotal(items);
  const { montoAutor, comisionPlataforma } = calcularLiquidacion8020(total);

  return (
    <div>
      <SiteHeader />
      <PageTitle kicker="Tu selección" title="Carrito de compras">
        Simulación con precios referenciales. No se realiza ningún cobro real.
      </PageTitle>

      {items.length === 0 ? (
        <div className="mx-auto max-w-6xl px-6 pb-16">
          <p>Tu carrito está vacío.</p>
          <Link
            to="/academico"
            className="mt-4 inline-block font-semibold text-primary hover:underline"
          >
            Ir a la guía académica
          </Link>
        </div>
      ) : (
        <main className="mx-auto grid max-w-6xl items-start gap-8 px-6 pb-16 md:grid-cols-[1fr_320px]">
          <ul className="divide-y border-y">
            {items.map((item) => (
              <li
                key={item.slug}
                className="flex flex-wrap items-center justify-between gap-4 py-5"
              >
                <div>
                  <h2 className="text-lg font-semibold">{item.titulo}</h2>
                  <p className="text-sm text-muted-foreground">
                    {item.nivel} · {formatearClp(item.precioClp)} c/u
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => restar(item.slug)}
                    aria-label={`Restar una unidad de ${item.titulo}`}
                    className="h-9 w-9 rounded-md border hover:bg-secondary"
                  >
                    −
                  </button>
                  <span>{item.cantidad}</span>
                  <button
                    type="button"
                    onClick={() => agregar(item)}
                    aria-label={`Sumar una unidad de ${item.titulo}`}
                    className="h-9 w-9 rounded-md border hover:bg-secondary"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => quitar(item.slug)}
                    aria-label={`Quitar ${item.titulo} del carrito`}
                    className="text-sm text-primary hover:underline"
                  >
                    Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <section className="rounded-lg border bg-card p-6">
            <h2 className="text-xl font-semibold">Resumen</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt>Autor (80 %)</dt>
                <dd>{formatearClp(montoAutor)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Folio (20 %)</dt>
                <dd>{formatearClp(comisionPlataforma)}</dd>
              </div>
              <div className="flex justify-between border-t pt-3 text-lg font-semibold">
                <dt>Total</dt>
                <dd>{formatearClp(total)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">
              El pago con Webpay Plus aún no está conectado.
            </p>
            <button
              type="button"
              onClick={vaciar}
              className="mt-4 w-full rounded-md border px-4 py-2 text-sm hover:bg-secondary"
            >
              Vaciar carrito
            </button>
          </section>
        </main>
      )}
    </div>
  );
}
