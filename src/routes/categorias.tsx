import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { BuscadorLibros } from "@/components/BuscadorLibros";
import { SiteHeader, PageTitle } from "@/components/SiteHeader";
import { niveles } from "@/lib/data";
import { filtrarLibros, type FiltrosLibros } from "@/lib/filtrar-libros";
import { useThemeStore } from "@/hooks/use-theme-store";

export const Route = createFileRoute("/categorias")({
  head: () => ({
    meta: [
      { title: "Categorías — Folio" },
      { name: "description", content: "Explora libros por editoriales y géneros en Folio." },
    ],
  }),
  component: Categorias,
});

type VistaPack = "libro" | "manual" | "caja";

type EdicionUniversal = {
  sello: string;
  formato: string;
  detalle: string;
};

const EDICIONES_UNIVERSALES: Record<string, EdicionUniversal> = {
  papelucho: { sello: "SM Chile", formato: "Rústica escolar", detalle: "Edición vigente" },
  "el principito": { sello: "Salamandra / Emecé", formato: "Edición ilustrada", detalle: "Traducción actual" },
  matilda: { sello: "Alfaguara Infantil", formato: "Tapa blanda", detalle: "Edición estándar" },
  "cuentos de la selva": { sello: "Losada / Cátedra", formato: "Edición anotada", detalle: "Referencia escolar" },
  "fabulas de esopo": { sello: "Alianza / Gredos", formato: "Edición clásica", detalle: "Traducción actual" },
  "ami el nino de las estrellas": { sello: "Sirio", formato: "Rústica", detalle: "Edición vigente" },
  "el lugar mas bonito del mundo": { sello: "Alfaguara Infantil", formato: "Tapa blanda", detalle: "Edición vigente" },
  "mitos y leyendas de chile": { sello: "Zig-Zag / Pehuén", formato: "Edición escolar", detalle: "Catálogo Chile" },
  "adivinanzas y trabalenguas": { sello: "Curaduría Folio", formato: "Juego lector", detalle: "Compilación base" },
  "poemas para ninos": { sello: "Curaduría Folio", formato: "Lírica breve", detalle: "Selección escolar" },
  "atlas infantil del cielo": { sello: "DK / Susaeta", formato: "Ilustrado", detalle: "Referencia visual" },
  "cuentos cortos del mundo": { sello: "Curaduría Folio", formato: "Antología", detalle: "Selección base" },
  "cien anos de soledad": { sello: "RAE / Alfaguara", formato: "Edición conmemorativa", detalle: "Catálogo vigente" },
  "1984": { sello: "Debolsillo / Austral", formato: "Tapa blanda", detalle: "Traducción actual" },
  "martin rivas": { sello: "Zig-Zag / Andrés Bello", formato: "Edición crítica", detalle: "Clásico chileno" },
  sapiens: { sello: "Debate", formato: "Tapa blanda", detalle: "Edición actual" },
  "cronica de una muerte anunciada": { sello: "Diana / Sudamericana", formato: "Novela corta", detalle: "Catálogo vigente" },
  "rebelion en la granja": { sello: "Debolsillo / Austral", formato: "Tapa blanda", detalle: "Traducción actual" },
  subterra: { sello: "Zig-Zag / LOM", formato: "Edición escolar", detalle: "Clásico chileno" },
  "el tunel": { sello: "Seix Barral / Austral", formato: "Tapa blanda", detalle: "Edición estándar" },
  "antologia poetica hispanoamericana": { sello: "Cátedra / Curaduría", formato: "Poesía", detalle: "Selección base" },
  "cronicas periodisticas clave": { sello: "Curaduría Folio", formato: "No ficción", detalle: "Selección base" },
  "teatro breve universal": { sello: "Curaduría Folio", formato: "Dramaturgia", detalle: "Selección base" },
  "cartas desde la historia": { sello: "Curaduría Folio", formato: "Documento", detalle: "Selección base" },
  "codigo limpio": { sello: "Anaya Multimedia", formato: "Manual técnico", detalle: "Edición vigente" },
  "administracion robbins": { sello: "Pearson", formato: "Texto universitario", detalle: "Edición vigente" },
  "calculo stewart": { sello: "Cengage", formato: "Texto universitario", detalle: "Edición vigente" },
  "introduccion a los algoritmos": { sello: "MIT Press / McGraw-Hill", formato: "Referencia CS", detalle: "Edición vigente" },
  "el programador pragmatico guia rapida": { sello: "Addison-Wesley", formato: "Guía práctica", detalle: "Referencia dev" },
  "el arte de la guerra": { sello: "Trotta / Alianza", formato: "Edición comentada", detalle: "Traducción actual" },
  "habitos atomicos resumen practico": { sello: "Paidós", formato: "Síntesis", detalle: "Referencia gestión" },
  "breve historia del tiempo": { sello: "Crítica", formato: "Divulgación", detalle: "Edición vigente" },
  "patrones de diseno en 50 paginas": { sello: "Ficha técnica Folio", formato: "Ficha técnica", detalle: "Material apoyo" },
  "lectura critica de papers": { sello: "Guía Folio", formato: "Metodología", detalle: "Material apoyo" },
  "finanzas para no financieros": { sello: "Resumen Folio", formato: "Resumen", detalle: "Material apoyo" },
  "etica de datos e ia": { sello: "Ensayo Folio", formato: "Ensayo", detalle: "Material apoyo" },
  "la republica": { sello: "Gredos / Alianza", formato: "Edición crítica", detalle: "Traducción referencia" },
  meditaciones: { sello: "Gredos", formato: "Biblioteca Clásica", detalle: "Traducción referencia" },
  "asi hablo zaratustra": { sello: "Alianza Editorial", formato: "Libro de Bolsillo", detalle: "Traducción Sánchez Pascual" },
  "la sociedad del cansancio": { sello: "Herder", formato: "Ensayo", detalle: "Edición vigente" },
  "apologia de socrates": { sello: "Gredos / Alianza", formato: "Diálogo breve", detalle: "Traducción referencia" },
  "carta sobre la felicidad": { sello: "Alianza / Tecnos", formato: "Ética práctica", detalle: "Edición vigente" },
  "el mito de sisifo": { sello: "Alianza Editorial", formato: "Ensayo existencial", detalle: "Edición vigente" },
  "sobre la brevedad de la vida": { sello: "Gredos / Penguin Clásicos", formato: "Estoicismo", detalle: "Edición vigente" },
};

const ARCHIVOS_POR_SLUG: Record<string, { libro?: string; manual?: string; caja?: string }> = {
  papelucho: { libro: "/assets/libros/papelucho.jpeg", manual: "/assets/manuales/guia-papelucho.jpeg" },
  "el-principito": { libro: "/assets/libros/el-principito.jpg.jpeg", manual: "/assets/manuales/guia-el-principito.jpg.jpeg" },
  matilda: { libro: "/assets/libros/matilda.jpeg", manual: "/assets/manuales/guia-matilda.jpeg" },
  "cuentos-de-la-selva": { libro: "/assets/libros/cuentos-de-la-selva.jpeg", manual: "/assets/manuales/guia-cuentos-de-la-selva.jpeg" },
  "fabulas-de-esopo": { libro: "/assets/libros/fábulas_de_esopo.jpeg", manual: "/assets/manuales/guia-fábulas-de-esopo.jpeg" },
  "ami-el-nino-de-las-estrellas": { libro: "/assets/libros/ami-el-niño-de-las-estrellas.jpeg", manual: "/assets/manuales/guia-ami,-el-niño-de-las-estrellas.jpeg" },
  "el-lugar-mas-bonito-del-mundo": { libro: "/assets/libros/el-lugar-mas bonito-del-mundo.jpeg", manual: "/assets/manuales/el-lugar-mas bonito-del-mundo.jpeg" },
  "mitos-y-leyendas-de-chile": { libro: "/assets/libros/Mitos-y-leyendas-de-chile.jpeg", manual: "/assets/manuales/mito-y-leyendas-de-chile.jpeg" },
  "adivinanzas-y-trabalenguas": { libro: "/assets/libros/adivinanzas-y-trabalenguas.jpeg", manual: "/assets/manuales/adivinanzas-y-trabalenguas.jpeg" },
  "poemas-para-ninos": { libro: "/assets/libros/poemas-para-niños.jpeg", manual: "/assets/manuales/poemas-para-niños.jpeg" },
};

function slugify(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getPackAssets(titulo: string) {
  const slug = slugify(titulo);
  const matchedKey = Object.keys(ARCHIVOS_POR_SLUG).find(k => slug === k || slug.startsWith(`${k}-`));
  const custom = matchedKey ? ARCHIVOS_POR_SLUG[matchedKey] : undefined;
  const baseSlug = matchedKey ?? slug;
  return {
    libroSrc: custom?.libro ?? `/assets/libros/${baseSlug}.jpeg`,
    manualSrc: custom?.manual ?? `/assets/manuales/guia-${baseSlug}.jpeg`,
    baseSlug
  };
}

function buildAssetCandidates(src: string, tipo: VistaPack, baseSlug: string): string[] {
  const sinExt = src.replace(/(\.jpg\.jpeg|\.(jpg|jpeg|png|webp))$/i, "");
  const exts = [".jpeg", ".jpg", ".jpg.jpeg", ".png", ".webp"];
  const rawList: string[] = [src];
  for (const ext of exts) rawList.push(`${sinExt}${ext}`);
  if (tipo === "manual") {
    const basesManual = [`/assets/manuales/${baseSlug}`, `/assets/manuales/guia-${baseSlug}`];
    for (const b of basesManual) for (const ext of exts) rawList.push(`${b}${ext}`);
  }
  return Array.from(new Set(rawList.map(u => encodeURI(u))));
}

function MiniLibroVisual({ titulo, sello, esNocturno, esSepia }: { titulo: string; sello: string; esNocturno: boolean; esSepia: boolean }) {
  const [vista, setVista] = useState<VistaPack>("libro");
  const [retryIndex, setRetryIndex] = useState<Record<VistaPack, number>>({ libro: 0, manual: 0, caja: 0 });
  const assets = getPackAssets(titulo);
  const baseSrc = vista === "libro" ? assets.libroSrc : assets.manualSrc;
  const candidatos = buildAssetCandidates(baseSrc, vista, assets.baseSlug);
  const idxActual = retryIndex[vista];
  const currentSrc = candidatos[Math.min(idxActual, candidatos.length - 1)];
  const agotado = idxActual >= candidatos.length;

  const frameBg = esNocturno
    ? "bg-[#0B111C] border-white/15"
    : esSepia
      ? "bg-[#EAE0C8]/70 border-[#2C2217]/15"
      : "bg-white border-black/10";
  const fallbackClass = esNocturno
    ? "bg-[#111827] text-[#E6ECF5]"
    : esSepia
      ? "bg-[#FBF6EA] text-[#2C2217]"
      : "bg-[#F5F5F7] text-[#0D0D0D]";
  const packTabClass = (active: boolean) =>
    active
      ? esNocturno
        ? "bg-[#F8FAFC] text-[#090B0E]"
        : "bg-[#090B0E] text-white"
      : esNocturno
        ? "bg-[#162032] text-[#CBD5E1] hover:bg-[#22314B]"
        : "bg-white/90 text-[#061B3A] hover:bg-black/5";

  return (
    <div className={`group relative aspect-[3/4] w-full overflow-hidden rounded-md border ${frameBg}`}>
      {!agotado ? (
        <img 
          src={currentSrc} 
          alt={titulo} 
          onError={() => setRetryIndex(p => ({ ...p, [vista]: p[vista] + 1 }))}
          className="h-full w-full object-contain p-2" 
        />
      ) : (
        <div className={`flex h-full flex-col justify-center p-4 text-center ${fallbackClass}`}>
          <p className="text-[10px] font-bold text-primary uppercase">{sello}</p>
          <p className="mt-1 text-xs font-bold leading-tight line-clamp-3">{titulo}</p>
        </div>
      )}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          onClick={() => setVista("libro")}
          className={`rounded px-2 py-0.5 text-[9px] font-bold ${packTabClass(vista === "libro")}`}
        >
          LIBRO
        </button>
        <button
          onClick={() => setVista("manual")}
          className={`rounded px-2 py-0.5 text-[9px] font-bold ${packTabClass(vista === "manual")}`}
        >
          GUÍA
        </button>
      </div>
    </div>
  );
}

function Categorias() {
  const [filtros, setFiltros] = useState<FiltrosLibros>({ texto: "", nivel: "" });
  const { mode } = useThemeStore();
  const esNocturno = mode === 'nocturno';
  const esSepia = mode === 'lectura';
  const editorialesDef = [
    { name: "SM Chile", aliases: ["SM Chile"], link: "https://cl.tiendasm.com/" },
    { name: "Salamandra / Emecé", aliases: ["Salamandra", "Emecé"], link: "https://www.penguinlibros.com/cl/12185-salamandra" },
    { name: "Alfaguara Infantil", aliases: ["Alfaguara"], link: "https://www.penguinlibros.com/cl/12102-alfaguara-infantil" },
    { name: "Zig-Zag", aliases: ["Zig-Zag"], link: "https://tienda.zigzag.cl/" },
    { name: "Editorial Alianza", aliases: ["Alianza"], link: "https://www.alianzaeditorial.es/" },
    { name: "Editorial Gredos", aliases: ["Gredos"], link: "https://www.editorialgredos.com/" },
    { name: "Editorial Sirio", aliases: ["Sirio"], link: "https://editorialsirio.com/" },
    { name: "Debolsillo", aliases: ["Debolsillo"], link: "https://www.penguinlibros.com/cl/12128-debolsillo" },
    { name: "Losada / Cátedra", aliases: ["Losada", "Cátedra"] },
    { name: "Curaduría Folio", aliases: ["Curaduría Folio"] },
  ];

  const catalogo = niveles.flatMap(n => [
    ...n.libros.map(l => ({ titulo: l, slug: slugify(l), nivel: n.nombre, edicion: EDICIONES_UNIVERSALES[slugify(l.replace(/[—–-]/g, " ")).replace(/-/g, " ")] ?? { sello: "Edición universal" } })),
    ...n.complementarios.map(c => ({ titulo: c.titulo, slug: slugify(c.titulo), nivel: n.nombre, edicion: EDICIONES_UNIVERSALES[slugify(c.titulo.replace(/[—–-]/g, " ")).replace(/-/g, " ")] ?? { sello: "Edición universal" } })),
    ...(n.especialesNivel ?? []).map(e => ({ titulo: e.titulo, slug: slugify(e.titulo), nivel: n.nombre, edicion: EDICIONES_UNIVERSALES[slugify(e.titulo.replace(/[—–-]/g, " ")).replace(/-/g, " ")] ?? { sello: "Edición universal" } }))
  ]);

  const todosLibros = filtrarLibros(catalogo, filtros);

  const editorialDe = (sello: string) => {
    const partesSello = sello.split("/").map(slugify);
    const coincidencias = editorialesDef.filter(ed =>
      ed.aliases.some(alias => partesSello.some(parte => parte.includes(slugify(alias))))
    );
    const editorialPrincipal = coincidencias.find(ed =>
      ed.aliases.some(alias => partesSello[0]?.includes(slugify(alias)))
    );
    return editorialPrincipal ?? coincidencias[0];
  };

  const librosPorEditorial = editorialesDef.map(ed => ({
    ...ed,
    libros: todosLibros.filter(l => editorialDe(l.edicion.sello) === ed)
  }));

  const navAlignClasses =
    "[&_header_nav]:!ml-auto [&_header_nav]:!justify-end [&_header_nav]:!translate-x-5 sm:[&_header_nav]:!translate-x-6 md:[&_header_nav]:!translate-x-8 lg:[&_header_nav]:!translate-x-10 xl:[&_header_nav]:!translate-x-12";

  const rootClasses = `min-h-screen ${navAlignClasses}`;

  const cardClasses = esNocturno
    ? "rounded-lg border border-white/15 bg-[#111827] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
    : esSepia
      ? "rounded-lg border border-[#2C2217]/15 bg-[#FBF6EA] p-4 shadow-[0_2px_12px_rgba(44,34,23,0.06)]"
      : "rounded-lg border border-black/10 bg-[#F5F5F7] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]";

  const btnCartClasses = esNocturno
    ? "mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#2563EB] py-2 text-center text-sm font-medium text-white hover:bg-[#1D4ED8]"
    : esSepia
      ? "mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#1E4E79] py-2 text-center text-sm font-medium text-[#FBF6EA] hover:bg-[#163A5A]"
      : "mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#1D5FA8] py-2 text-center text-sm font-medium text-white hover:bg-[#164B87]";
  const catalogSectionBorderClass = esNocturno ? "border-white/15" : "border-black/10";
  const catalogTableBorderClass = esNocturno
    ? "border-white/15"
    : esSepia
      ? "border-[#2C2217]/15"
      : "border-black/10";
  const catalogHeaderClass = esNocturno
    ? "bg-[#111827] text-[#E6ECF5]"
    : esSepia
      ? "bg-[#EAE0C8] text-[#2C2217]"
      : "bg-[#F5F5F7] text-[#061B3A]";
  const catalogRowHoverClass = esNocturno
    ? "hover:bg-white/5"
    : esSepia
      ? "hover:bg-[#2C2217]/5"
      : "hover:bg-[#0D0D0D]/5";

  return (
    <div className={rootClasses}>
      <SiteHeader />
      <PageTitle kicker="Catálogo maestro" title="Explora por Editoriales">
        Navega por las colecciones de nuestras editoriales aliadas.
      </PageTitle>

      <div className="mx-auto max-w-6xl px-6 pb-16">
        <BuscadorLibros
          filtros={filtros}
          niveles={niveles.map((n) => n.nombre)}
          resultados={todosLibros.length}
          onCambiar={setFiltros}
        />

        {librosPorEditorial.map(ed => ed.libros.length > 0 && (
          <section key={ed.name} className="mb-16 border-t pt-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">{ed.name}</h2>
              {ed.link && <a href={ed.link} target="_blank" rel="noopener" className="text-sm font-bold text-primary hover:underline">Ir a tienda oficial →</a>}
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ed.libros.map(libro => (
                <div key={libro.titulo} className={`flex flex-col justify-between ${cardClasses}`}>
                  <div>
                    <MiniLibroVisual titulo={libro.titulo} sello={libro.edicion.sello} esNocturno={esNocturno} esSepia={esSepia} />
                    <h3 className={`mt-3 text-sm font-bold leading-tight line-clamp-2 ${esNocturno ? "text-[#93C5FD]" : esSepia ? "text-[#1E3A5F]" : "text-[#061B3A]"}`}>{libro.titulo}</h3>
                    <p className="mt-1 text-[10px] font-semibold text-primary uppercase">{libro.nivel}</p>
                  </div>
                  <Link to="/libro/$slug" params={{ slug: libro.slug }} className={btnCartClasses}>Comprar</Link>
                </div>
              ))}
            </div>
          </section>
        ))}

        {todosLibros.length === 0 && (
          <p className="text-lg">No encontramos libros con esos filtros. Prueba con otra palabra.</p>
        )}

        {todosLibros.length > 0 && (
        <section className={`mt-16 border-t pt-12 ${catalogSectionBorderClass}`}>
          <h2 className="mb-8 text-3xl font-bold">{filtros.texto || filtros.nivel ? "Resultados (Lista)" : "Catálogo Completo (Lista)"}</h2>
          <div className={`overflow-hidden rounded-lg border ${catalogTableBorderClass}`}>
            <table className="w-full text-left text-sm">
              <thead className={`${catalogHeaderClass} font-bold`}>
                <tr>
                  <th className="px-6 py-4">Título</th>
                  <th className="px-6 py-4">Editorial</th>
                  <th className="px-6 py-4">Nivel</th>
                  <th className="px-6 py-4">Acción</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${esNocturno ? 'divide-white/5' : esSepia ? 'divide-[#2C2217]/10' : 'divide-black/5'}`}>
                {todosLibros.sort((a, b) => a.titulo.localeCompare(b.titulo)).map(libro => (
                  <tr key={libro.titulo} className={`transition-colors ${catalogRowHoverClass}`}>
                    <td className="px-6 py-4 font-medium">{libro.titulo}</td>
                    <td className="px-6 py-4 opacity-70">{libro.edicion.sello}</td>
                    <td className="px-6 py-4 text-xs font-bold text-primary uppercase">{libro.nivel}</td>
                    <td className="px-6 py-4">
                      <Link to="/libro/$slug" params={{ slug: libro.slug }} className="text-sm font-bold text-primary hover:underline">Revisar</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        )}
      </div>
    </div>
  );
}

