import type { FiltrosLibros } from "@/lib/filtrar-libros";

interface BuscadorLibrosProps {
  filtros: FiltrosLibros;
  niveles: string[];
  resultados: number;
  onCambiar: (filtros: FiltrosLibros) => void;
}

const campoClass =
  "mt-1 w-full rounded-md border border-foreground/30 bg-background px-3 py-2 text-foreground";

export function BuscadorLibros({ filtros, niveles, resultados, onCambiar }: BuscadorLibrosProps) {
  const hayFiltros = filtros.texto !== "" || filtros.nivel !== "";

  return (
    <section
      role="search"
      aria-label="Buscar en el catálogo"
      className="mb-10 rounded-lg border bg-card p-6"
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_240px]">
        <div>
          <label htmlFor="buscar-libro" className="text-sm font-medium">
            Título o editorial
          </label>
          <input
            id="buscar-libro"
            type="text"
            value={filtros.texto}
            onChange={(evento) => onCambiar({ ...filtros, texto: evento.target.value })}
            className={campoClass}
          />
        </div>
        <div>
          <label htmlFor="filtro-nivel" className="text-sm font-medium">
            Nivel
          </label>
          <select
            id="filtro-nivel"
            value={filtros.nivel}
            onChange={(evento) => onCambiar({ ...filtros, nivel: evento.target.value })}
            className={campoClass}
          >
            <option value="">Todos los niveles</option>
            {niveles.map((nivel) => (
              <option key={nivel} value={nivel}>
                {nivel}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-4 flex min-h-6 items-center gap-4 text-sm">
        <p role="status">
          {resultados === 1 ? "1 libro encontrado" : `${resultados} libros encontrados`}
        </p>
        {hayFiltros && (
          <button
            type="button"
            onClick={() => onCambiar({ texto: "", nivel: "" })}
            className="font-semibold text-primary hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </section>
  );
}
