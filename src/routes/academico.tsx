import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LibroPackVisual } from "@/components/LibroPackVisual";
import { SiteHeader, PageTitle } from "@/components/SiteHeader";
import { niveles } from "@/lib/data";
import { useThemeStore } from "@/hooks/use-theme-store";

export const Route = createFileRoute("/academico")({
  head: () => ({
    meta: [
      { title: "Guía académica de lectura — Folio" },
      { name: "description", content: "Rutas de lectura recomendadas para básica, media, universidad y filosofía." },
      { property: "og:title", content: "Guía académica de lectura — Folio" },
      { property: "og:description", content: "Qué leer y comprar según el nivel del estudiante." },
    ],
  }),
  component: Academico,
});

const CATEGORIA_LIBROS: Record<string, string> = {
  papelucho: "Narrativa infantil",
  "el principito": "Fábula filosófica",
  matilda: "Narrativa infantil",
  "cuentos de la selva": "Cuento clásico",
  "cien anos de soledad": "Realismo mágico",
  "1984": "Distopía",
  "martin rivas": "Novela costumbrista",
  sapiens: "Historia / Antropología",
  "codigo limpio": "Ingeniería de software",
  "administracion robbins": "Gestión y negocios",
  "calculo stewart": "Matemática aplicada",
  "introduccion a los algoritmos": "Ciencias de la computación",
  "la republica": "Filosofía política",
  meditaciones: "Estoicismo",
  "asi hablo zaratustra": "Filosofía continental",
  "la sociedad del cansancio": "Ensayo contemporáneo",
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getCategoriaLibro(titulo: string, nivelNombre: string): string {
  const key = slugify(titulo.replace(/[—–-]/g, " ")).replace(/-/g, " ");
  return CATEGORIA_LIBROS[key] ?? nivelNombre;
}

function Academico() {
  const { mode } = useThemeStore();
  const [sel, setSel] = useState(niveles[0]!.id);
  const nivel = niveles.find((n) => n.id === sel)!;

  const esNocturno = mode === 'nocturno';
  const esSepia = mode === 'lectura';

  const navAlignClasses =
    "[&_header_nav]:!ml-auto [&_header_nav]:!justify-end [&_header_nav]:!translate-x-5 sm:[&_header_nav]:!translate-x-6 md:[&_header_nav]:!translate-x-8 lg:[&_header_nav]:!translate-x-10 xl:[&_header_nav]:!translate-x-12";

  const rootClasses = esNocturno
    ? `min-h-screen bg-[#070B12] text-[#E6ECF5] [&_header]:!bg-[#0B111C]/95 [&_header]:border-b [&_header]:border-white/10 [&_header_a_span]:!text-[#FF4D6D] [&_header_nav_a]:!text-[#4ADE80] [&_header_nav_a:hover]:!text-[#86EFAC] ${navAlignClasses} [&_h1]:!text-[#93C5FD] [&_h2]:!text-[#E6ECF5] [&_p]:!text-[#CBD5E1] [&_h1+p]:!text-[#CBD5E1] [&_h1~div_p]:!text-[#CBD5E1] [&_section_p:first-child]:!text-[#C4B5FD] [&_div:has(>h1)>p:first-child]:!text-[#C4B5FD] [&_[class*='kicker']]:!text-[#C4B5FD] [&_[class*='eyebrow']]:!text-[#C4B5FD]`
    : esSepia
      ? `min-h-screen bg-[#F4ECD8] text-[#2C2217] [&_header]:!bg-[#EAE0C8]/95 [&_header]:border-b [&_header]:border-[#2C2217]/15 [&_header_a_span]:!text-[#B91C1C] [&_header_nav_a]:!text-[#2D6A4F] [&_header_nav_a:hover]:!text-[#1B4332] ${navAlignClasses} [&_h1]:!text-[#1E3A5F] [&_h2]:!text-[#2C2217] [&_p]:!text-[#2C2217] [&_h1+p]:!text-[#2C2217] [&_h1~div_p]:!text-[#2C2217] [&_section_p:first-child]:!text-[#5B21B6] [&_div:has(>h1)>p:first-child]:!text-[#5B21B6] [&_[class*='kicker']]:!text-[#5B21B6] [&_[class*='eyebrow']]:!text-[#5B21B6]`
      : `min-h-screen bg-[#F4ECD8] text-[#2C2217] [&_header]:!bg-[#EAE0C8]/95 [&_header]:border-b [&_header]:border-[#2C2217]/15 [&_header_a_span]:!text-[#B91C1C] [&_header_nav_a]:!text-[#2D6A4F] [&_header_nav_a:hover]:!text-[#1B4332] ${navAlignClasses} [&_h1]:!text-[#1E3A5F] [&_h2]:!text-[#2C2217] [&_p]:!text-[#2C2217] [&_h1+p]:!text-[#2C2217] [&_h1~div_p]:!text-[#2C2217] [&_section_p:first-child]:!text-[#5B21B6] [&_div:has(>h1)>p:first-child]:!text-[#5B21B6] [&_[class*='kicker']]:!text-[#5B21B6] [&_[class*='eyebrow']]:!text-[#5B21B6]`;

  const cardClasses = esNocturno
    ? "rounded-lg border border-white/15 bg-[#111827] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
    : esSepia
      ? "rounded-lg border border-[#2C2217]/15 bg-[#FBF6EA] p-5 shadow-[0_2px_12px_rgba(44,34,23,0.06)]"
      : "rounded-lg border border-[#2C2217]/15 bg-[#FBF6EA] p-5 shadow-[0_2px_12px_rgba(44,34,23,0.06)]";

  const titleClasses = esNocturno
    ? "mt-2 text-lg font-bold !text-[#93C5FD]"
    : esSepia
      ? "mt-2 text-lg font-bold !text-[#1E3A5F]"
      : "mt-2 text-lg font-bold !text-[#061B3A]";

  const btnCartClasses = esNocturno
    ? "mt-4 w-full rounded-full bg-[#2563EB] py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
    : esSepia
      ? "mt-4 w-full rounded-full bg-[#1E4E79] py-2 text-sm font-medium text-[#FBF6EA] hover:bg-[#163A5A]"
      : "mt-4 w-full rounded-full bg-[#1D5FA8] py-2 text-sm font-medium text-white hover:bg-[#164B87]";

  const badgeClasses = esNocturno
    ? "rounded-full bg-[#F5B82E] px-2.5 py-0.5 text-xs font-semibold !text-[#0B0F17]"
    : "rounded-full bg-[#F5B82E] px-2.5 py-0.5 text-xs font-semibold !text-[#1F1A14]";

  return (
    <div className={rootClasses}>
      <SiteHeader />

      <PageTitle kicker="Nuestro gran enganche" title="¿No sabes qué libro comprar para estudiar?">
        Elige el nivel y te entregamos una ruta de lectura curada, con orden sugerido, manual y caja protectora Folio.
      </PageTitle>
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {niveles.map((n) => (
              <button
                key={n.id}
                onClick={() => setSel(n.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium ${
                  sel === n.id
                    ? esNocturno || esSepia
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-[#C75A1B] bg-[#C75A1B] text-white"
                    : esNocturno
                      ? "border-white/20 bg-[#162032] !text-[#E6ECF5] hover:bg-[#22314B]"
                      : esSepia
                        ? "border-[#2C2217] bg-[#2C2217] !text-[#F4ECD8] hover:bg-[#3F3223]"
                        : "border-[#111111] bg-[#111111] !text-white hover:bg-[#262626]"
                }`}
              >
                {n.nombre}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-base font-medium">{nivel.desc}</p>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nivel.libros.map((l, i) => {
            const categoria = getCategoriaLibro(l, nivel.nombre);
            return (
              <li key={l} className={`flex flex-col justify-between ${cardClasses}`}>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-display text-3xl ${esNocturno ? "text-[#F5B82E]" : esSepia ? "text-primary" : "text-[#C75A1B]"}`}>{i + 1}</span>
                    <span className={badgeClasses}>{categoria}</span>
                  </div>
                  <LibroPackVisual
                    key={`${nivel.id}-${l}`}
                    titulo={l}
                    nivelNombre={nivel.nombre}
                    esNocturno={esNocturno}
                    esSepia={esSepia}
                  />
                  <h3 className={titleClasses}>{l}</h3>
                  <p className="mt-1 text-xs font-medium">Incluye manual de lectura + caja Folio</p>
                </div>
                <button className={btnCartClasses}>Agregar al carrito</button>
              </li>
            );
          })}
        </ol>

        <div className={`mt-12 border-t pt-8 ${esNocturno ? "border-white/15" : "border-black/10"}`}>
          <h2 className="text-xl font-bold">Lecturas breves y géneros complementarios</h2>
          <p className="mt-1 text-sm font-medium">
            Opciones más cortas o de otros géneros recomendadas para reforzar este nivel.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nivel.complementarios.map((item, i) => (
              <li key={item.titulo} className={`flex flex-col justify-between ${cardClasses}`}>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-display text-2xl ${esNocturno ? "text-[#F5B82E]" : esSepia ? "text-primary" : "text-[#C75A1B]"}`}>{i + 1}</span>
                    <span className={badgeClasses}>{item.genero}</span>
                  </div>
                  <LibroPackVisual
                    key={`${nivel.id}-comp-${item.titulo}`}
                    titulo={item.titulo}
                    nivelNombre={nivel.nombre}
                    esNocturno={esNocturno}
                    esSepia={esSepia}
                  />
                  <h3 className={titleClasses}>{item.titulo}</h3>
                  <p className="mt-1 text-xs font-medium">Lectura breve · Manual y caja Folio</p>
                </div>
                <button className={btnCartClasses}>Agregar al carrito</button>
              </li>
            ))}
          </ul>
        </div>

        {nivel.id !== "filosofia" && nivel.especialesNivel && nivel.especialesNivel.length > 0 && (
          <div className={`mt-12 border-t pt-8 ${esNocturno ? "border-white/15" : "border-black/10"}`}>
            <h2 className="text-xl font-bold">Selección adicional de apoyo</h2>
            <p className="mt-1 text-sm font-medium">
              Material complementario para este nivel académico.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {nivel.especialesNivel.map((item, i) => (
                <li key={item.titulo} className={`flex flex-col justify-between ${cardClasses}`}>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-display text-2xl ${esNocturno ? "text-[#F5B82E]" : esSepia ? "text-primary" : "text-[#C75A1B]"}`}>{i + 1}</span>
                      <span className={badgeClasses}>{item.formato}</span>
                    </div>
                    <LibroPackVisual
                      key={`${nivel.id}-esp-${item.titulo}`}
                      titulo={item.titulo}
                      nivelNombre={nivel.nombre}
                      esNocturno={esNocturno}
                      esSepia={esSepia}
                    />
                    <h3 className={titleClasses}>{item.titulo}</h3>
                    <p className="mt-1 text-xs font-medium">Material complementario · Manual y caja Folio</p>
                  </div>
                  <button className={btnCartClasses}>Agregar al carrito</button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
