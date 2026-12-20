import { useMemo, useState } from "react";
import {
  OBRAS_DEMO,
  METADATA_ENTORNO,
  RUTAS_DEMO,
  calcularLiquidacion8020,
  formatearClp,
  type ObraDemo,
} from "../lib/demoData";

export function DemoFolioShowcase() {
  const [filtroRuta, setFiltroRuta] = useState<(typeof RUTAS_DEMO)[number]>("TODOS");
  const [seleccionada, setSeleccionada] = useState<ObraDemo>(OBRAS_DEMO[3]!);
  const [estadoCompra, setEstadoCompra] = useState<string>(
    "Listo para simular Webpay Sandbox"
  );

  const visibles = useMemo(
    () =>
      filtroRuta === "TODOS"
        ? OBRAS_DEMO
        : OBRAS_DEMO.filter((obra) => obra.ruta === filtroRuta),
    [filtroRuta]
  );

  const split = useMemo(
    () => calcularLiquidacion8020(seleccionada.precioClp),
    [seleccionada.precioClp]
  );

  function seleccionarObra(obra: ObraDemo) {
    setSeleccionada(obra);
    setEstadoCompra("Listo para simular Webpay Sandbox");
  }

  function simularCommitSandbox() {
    setEstadoCompra(
      `[SANDBOX OK] ${seleccionada.titulo} | Autor: ${formatearClp(split.montoAutor)} (80%) | Folio: ${formatearClp(split.comisionPlataforma)} (20%) | Watermark: ~${METADATA_ENTORNO.watermarkMs} ms`
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 pb-16">
      <div className="rounded-xl border bg-card p-6 shadow-sm space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Simulador de Liquidación 80/20 · Modo Demo
            </h2>
            <p className="text-sm text-muted-foreground">
              Fuente: {METADATA_ENTORNO.fuenteCatalogo} · {METADATA_ENTORNO.pasarela}
            </p>
          </div>
          <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-xs text-amber-700 dark:text-amber-300">
            p95: {METADATA_ENTORNO.latenciaP95Ms} ms · {METADATA_ENTORNO.modoActual}
          </span>
        </header>

        <nav className="flex flex-wrap gap-2" aria-label="Filtrar obras por ruta">
          {RUTAS_DEMO.map((ruta) => {
            const activa = filtroRuta === ruta;
            return (
              <button
                key={ruta}
                type="button"
                onClick={() => setFiltroRuta(ruta)}
                aria-pressed={activa}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  activa
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {ruta}
              </button>
            );
          })}
        </nav>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            {visibles.map((obra) => {
              const esSeleccionada = obra.id === seleccionada.id;
              return (
                <button
                  key={obra.id}
                  type="button"
                  onClick={() => seleccionarObra(obra)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors ${
                    esSeleccionada
                      ? "border-primary bg-accent/40"
                      : "bg-background hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold">{obra.titulo}</h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {obra.estado}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {obra.autor} · {obra.ruta} · {obra.formato} ·{" "}
                    {formatearClp(obra.precioClp)} CLP
                  </p>
                </button>
              );
            })}
          </div>

          <aside className="space-y-4 rounded-lg border bg-background p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                Validación Transaccional (80/20)
              </h3>
              <span className="font-mono text-xs text-primary">
                {seleccionada.formato}
              </span>
            </div>

            <p className="text-sm text-muted-foreground">
              Obra: <span className="font-medium text-foreground">{seleccionada.titulo}</span>
            </p>

            <dl className="space-y-1.5 rounded-md border bg-muted/40 p-3 font-mono text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Total CLP</dt>
                <dd>{formatearClp(split.precioClp)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Autor (80%)</dt>
                <dd className="text-emerald-600 dark:text-emerald-400">
                  {formatearClp(split.montoAutor)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Plataforma (20%)</dt>
                <dd className="text-amber-600 dark:text-amber-400">
                  {formatearClp(split.comisionPlataforma)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={simularCommitSandbox}
              className="w-full rounded-md bg-emerald-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500"
            >
              Ejecutar Commit Webpay Sandbox
            </button>

            <p className="min-h-[2rem] font-mono text-xs text-emerald-700 dark:text-emerald-400" role="status">
              {estadoCompra}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
