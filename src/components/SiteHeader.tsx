import { Link } from "@tanstack/react-router";

const links = [
  { to: "/academico", label: "Académico" },
  { to: "/categorias", label: "Categorías" },
  { to: "/comunidad", label: "Publica tu historia" },
  { to: "/comics", label: "Cómics y arte" },
  { to: "/especiales", label: "Ediciones especiales" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b bg-background/90 backdrop-blur sticky top-0 z-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="font-display text-2xl font-semibold">Folio<span className="text-primary">.</span></Link>
        <nav className="flex flex-wrap gap-5 text-sm">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-muted-foreground hover:text-foreground" activeProps={{ className: "text-primary font-medium" }}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function PageTitle({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-14 pb-8">
      <p className="page-kicker text-xs uppercase tracking-[0.2em] text-primary">{kicker}</p>
      <h1 className="mt-3 text-4xl md:text-5xl font-semibold max-w-3xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-muted-foreground">{children}</p>}
    </section>
  );
}
