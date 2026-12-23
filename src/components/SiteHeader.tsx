import { Link, useNavigate } from "@tanstack/react-router";
import { Shuffle } from "lucide-react";
import { bibliotecaAleatoria } from "@/lib/catalog";
import { useThemeStore } from "@/hooks/use-theme-store";
import { contarUnidades, useCartStore } from "@/hooks/use-cart-store";

const links = [
  { to: "/categorias", label: "Categorías" },
  { to: "/academico", label: "Académico" },
  { to: "/comunidad", label: "Publica tu historia" },
  { to: "/comics", label: "Cómics y arte" },
  { to: "/especiales", label: "Ediciones especiales" },
] as const;

export function SiteHeader({ sticky = false }: { sticky?: boolean } = {}) {
  const navigate = useNavigate();
  const { mode } = useThemeStore();
  const unidades = useCartStore((state) => contarUnidades(state.items));
  const randomButtonColor =
    mode === "nocturno"
      ? "text-[#C4B5FD] hover:text-[#DDD6FE]"
      : mode === "lectura"
        ? "text-[#5B21B6] hover:text-[#4C1D95]"
        : "text-[#6D28D9] hover:text-[#5B21B6]";

  const abrirElementoAleatorio = () => {
    const elemento = bibliotecaAleatoria[Math.floor(Math.random() * bibliotecaAleatoria.length)];
    if (elemento) {
      void navigate({ to: "/libro/$slug", params: { slug: elemento.slug } });
    }
  };

  return (
    <header
      className={`border-b bg-background/90 backdrop-blur ${sticky ? "sticky top-0 z-10" : ""}`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="font-display text-2xl font-semibold">
          Folio<span className="text-primary">.</span>
        </Link>
        <nav className="ml-auto flex translate-x-5 flex-wrap justify-end gap-5 text-sm sm:translate-x-6 md:translate-x-8 lg:translate-x-10 xl:translate-x-12">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-muted-foreground hover:text-foreground"
              activeProps={{ className: "text-primary font-medium" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/carrito"
            className="text-muted-foreground hover:text-foreground"
            activeProps={{ className: "text-primary font-medium" }}
          >
            Carrito ({unidades})
          </Link>
          <button
            type="button"
            onClick={abrirElementoAleatorio}
            disabled={bibliotecaAleatoria.length === 0}
            aria-label="Abrir un elemento aleatorio"
            className={`inline-flex items-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 ${randomButtonColor}`}
          >
            <Shuffle size={18} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  );
}

export function PageTitle({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-14 pb-8">
      <p className="page-kicker text-xs uppercase tracking-[0.2em] text-primary">{kicker}</p>
      <h1 className="mt-3 text-4xl md:text-5xl font-semibold max-w-3xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-muted-foreground">{children}</p>}
    </section>
  );
}
