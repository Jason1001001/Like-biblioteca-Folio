import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SiteHeader, PageTitle } from "@/components/SiteHeader";
import { niveles } from "@/lib/data";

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

const ARCHIVOS_POR_SLUG: Record<string, { libro?: string; manual?: string; caja?: string }> = {
  papelucho: {
    libro: "/assets/libros/papelucho.jpeg",
    manual: "/assets/manuales/guia-papelucho.jpeg",
  },
  "el-principito": {
    libro: "/assets/libros/el-principito.jpg.jpeg",
    manual: "/assets/manuales/guia-el-principito.jpg.jpeg",
  },
  matilda: {
    libro: "/assets/libros/matilda.jpeg",
    manual: "/assets/manuales/guia-matilda.jpeg",
  },
  "cuentos-de-la-selva": {
    libro: "/assets/libros/cuentos-de-la-selva.jpeg",
    manual: "/assets/manuales/guia-cuentos-de-la-selva.jpeg",
  },
  "fabulas-de-esopo": {
    libro: "/assets/libros/fábulas_de_esopo.jpeg",
    manual: "/assets/manuales/guia-fábulas-de-esopo.jpeg",
  },
  "ami-el-nino-de-las-estrellas": {
    libro: "/assets/libros/ami-el-niño-de-las-estrellas.jpeg",
    manual: "/assets/manuales/guia-ami,-el-niño-de-las-estrellas.jpeg",
  },
  "el-lugar-mas-bonito-del-mundo": {
    libro: "/assets/libros/el-lugar-mas bonito-del-mundo.jpeg",
    manual: "/assets/manuales/el-lugar-mas bonito-del-mundo.jpeg",
  },
  "mitos-y-leyendas-de-chile": {
    libro: "/assets/libros/Mitos-y-leyendas-de-chile.jpeg",
    manual: "/assets/manuales/mito-y-leyendas-de-chile.jpeg",
  },
  "adivinanzas-y-trabalenguas": {
    libro: "/assets/libros/adivinanzas-y-trabalenguas.jpeg",
    manual: "/assets/manuales/adivinanzas-y-trabalenguas.jpeg",
  },
  "poemas-para-ninos": {
    libro: "/assets/libros/poemas-para-niños.jpeg",
    manual: "/assets/manuales/poemas-para-niños.jpeg",
  },
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getEdicionUniversal(titulo: string): EdicionUniversal {
  const key = slugify(titulo.replace(/[—–-]/g, " ")).replace(/-/g, " ");
  return (
    EDICIONES_UNIVERSALES[key] ?? {
      sello: "Edición universal",
      formato: "Catálogo vigente",
      detalle: "Referencia académica",
    }
  );
}

function getCategoriaLibro(titulo: string, nivelNombre: string): string {
  const key = slugify(titulo.replace(/[—–-]/g, " ")).replace(/-/g, " ");
  return CATEGORIA_LIBROS[key] ?? nivelNombre;
}

function getPackAssets(titulo: string, nivelNombre: string) {
  const slug = slugify(titulo);
  const matchedKey = Object.keys(ARCHIVOS_POR_SLUG).find(
    (k) => slug === k || slug.startsWith(`${k}-`)
  );
  const custom = matchedKey ? ARCHIVOS_POR_SLUG[matchedKey] : undefined;
  const baseSlug = matchedKey ?? slug;

  return {
    baseSlug,
    libroSrc: custom?.libro ?? `/assets/libros/${baseSlug}.jpeg`,
    manualSrc: custom?.manual ?? `/assets/manuales/guia-${baseSlug}.jpeg`,
    cajaSrc: custom?.caja ?? `/assets/cajas/folio-caja-${baseSlug}.jpeg`,
    manualLabel: `Guía de lectura — ${titulo}`,
    cajaLabel: `Caja protectora Folio (${nivelNombre})`,
  };
}

function buildAssetCandidates(src: string, tipo: VistaPack, baseSlug: string): string[] {
  const sinExt = src.replace(/(\.jpg\.jpeg|\.(jpg|jpeg|png|webp))$/i, "");
  const exts = [".jpeg", ".jpg", ".jpg.jpeg", ".png", ".webp"];

  const rawList: string[] = [src];
  for (const ext of exts) {
    rawList.push(`${sinExt}${ext}`);
  }

  if (tipo === "manual") {
    const basesManual = [
      `/assets/manuales/${baseSlug}`,
      `/assets/manuales/guia-${baseSlug}`,
      `/assets/manuales/${baseSlug.replace("el-lugar-mas-bonito-del-mundo", "el-lugar-mas bonito-del-mundo")}`,
      `/assets/manuales/guia-${baseSlug.replace("el-lugar-mas-bonito-del-mundo", "el-lugar-mas bonito-del-mundo")}`,
    ];
    for (const b of basesManual) {
      for (const ext of exts) {
        rawList.push(`${b}${ext}`);
      }
    }
  }

  return Array.from(new Set(rawList.map((u) => encodeURI(u))));
}

function LibroPackVisual({
  titulo,
  nivelNombre,
  esNocturno,
  esSepia,
}: {
  titulo: string;
  nivelNombre: string;
  esNocturno: boolean;
  esSepia: boolean;
}) {
  const [vista, setVista] = useState<VistaPack>("libro");
  const [retryIndex, setRetryIndex] = useState<Record<VistaPack, number>>({
    libro: 0,
    manual: 0,
    caja: 0,
  });

  const assets = getPackAssets(titulo, nivelNombre);
  const edicion = getEdicionUniversal(titulo);

  const baseSrc =
    vista === "libro"
      ? assets.libroSrc
      : vista === "manual"
        ? assets.manualSrc
        : assets.cajaSrc;

  const candidatos = buildAssetCandidates(baseSrc, vista, assets.baseSlug);
  const idxActual = retryIndex[vista];
  const agotado = idxActual >= candidatos.length;
  const currentSrc = candidatos[Math.min(idxActual, candidatos.length - 1)] ?? encodeURI(baseSrc);

  useEffect(() => {
    setRetryIndex({ libro: 0, manual: 0, caja: 0 });
  }, [titulo, nivelNombre]);

  const currentAlt =
    vista === "libro"
      ? `Portada del libro ${titulo}`
      : vista === "manual"
        ? `Manual y guía de lectura de ${titulo}`
        : `Caja protectora Folio para ${titulo}`;

  const frameBg = esNocturno
    ? "bg-[#0B111C] border-white/15"
    : esSepia
      ? "bg-[#EAE0C8]/70 border-[#2C2217]/15"
      : "bg-white border-black/10";

  return (
    <div className="mt-3">
      <div className={`relative aspect-[3/4] w-full overflow-hidden rounded-md border ${frameBg}`}>
        {!agotado ? (
          <>
            <img
              src={currentSrc}
              alt={currentAlt}
              loading="lazy"
              onError={() => {
                setRetryIndex((prev) => ({
                  ...prev,
                  [vista]: prev[vista] + 1,
                }));
              }}
              className="h-full w-full object-contain p-1.5"
            />
            {vista === "libro" && (
              <span className="pointer-events-none absolute left-2 top-2 rounded bg-[#061B3A]/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                {edicion.sello}
              </span>
            )}
            {vista === "libro" && (
              <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-[#061B3A]/75 px-1.5 py-0.5 text-[9px] font-medium text-white/95">
                {edicion.formato}
              </span>
            )}
            {vista === "manual" && (
              <span className="pointer-events-none absolute left-2 top-2 rounded bg-[#1E3A5F]/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                Manual Folio
              </span>
            )}
          </>
        ) : vista === "libro" ? (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#061B3A] via-[#1D5FA8] to-[#0F2942] p-3.5 !text-white">
            <span className="w-fit rounded bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider !text-white">
              {edicion.sello}
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-widest !text-[#F5B82E]">{nivelNombre}</p>
              <p className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug !text-white">{titulo}</p>
            </div>
            <div className="flex items-center justify-between text-[10px] !text-white/80">
              <span>{edicion.formato}</span>
              <span>{edicion.detalle}</span>
            </div>
          </div>
        ) : vista === "manual" ? (
          <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#FFFDF7] to-[#EDE5D1] p-3.5 !text-[#1E3A5F]">
            <div className="flex items-center justify-between border-b border-[#1E3A5F]/20 pb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider !text-[#1E3A5F]">Manual incluido</span>
              <span className="rounded bg-[#F5B82E] px-1.5 py-0.5 text-[9px] font-bold !text-[#1F1A14]">
                GUÍA
              </span>
            </div>
            <div className="space-y-1 text-[10px] leading-tight !text-[#2C2217]">
              <p className="font-semibold !text-[#2C2217]">• Contexto y capítulos clave</p>
              <p className="font-semibold !text-[#2C2217]">• Preguntas de tutoría</p>
              <p className="font-semibold !text-[#2C2217]">• Glosario y notas de estudio</p>
            </div>
            <p className="truncate text-[10px] font-medium !text-[#1E3A5F]/90">{assets.manualLabel}</p>
          </div>
        ) : (
          <div className="flex h-full flex-col justify-between bg-gradient-to-tr from-[#2C2217] via-[#4A3B2C] to-[#1D5FA8] p-3.5 !text-[#FBF6EA]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest !text-[#F5B82E]">
                Caja Folio
              </span>
              <span className="text-[10px] !text-white/80">Protección envío</span>
            </div>
            <div className="rounded border border-dashed border-[#F5B82E]/70 px-2.5 py-2 text-center">
              <p className="text-xs font-extrabold tracking-wide !text-white">FOLIO PROTECT BOX</p>
              <p className="mt-0.5 line-clamp-1 text-[10px] !text-white/90">{titulo}</p>
            </div>
            <p className="text-[9px] !text-white/80">Empaque exterior desechable de seguridad</p>
          </div>
        )}
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {(
          [
            { id: "libro", label: "Libro" },
            { id: "manual", label: "Manual" },
            { id: "caja", label: "Caja Folio" },
          ] as const
        ).map((tab) => {
          const active = vista === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setVista(tab.id)}
              className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition ${
                active
                  ? esNocturno
                    ? "border-white bg-[#F8FAFC] !text-[#090B0E]"
                    : "border-[#090B0E] bg-[#090B0E] !text-white"
                  : esNocturno
                    ? "border-white/15 bg-[#162032] !text-[#CBD5E1] hover:bg-[#22314B]"
                    : "border-black/15 bg-white !text-[#061B3A] hover:bg-black/5"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Academico() {
  const [sel, setSel] = useState(niveles[0]!.id);
  const [nocturno, setNocturno] = useState(false);
  const [lectura, setLectura] = useState(false);
  const nivel = niveles.find((n) => n.id === sel)!;

  const esNocturno = nocturno;
  const esSepia = lectura && !nocturno;

  const navAlignClasses =
    "[&_header_nav]:!ml-auto [&_header_nav]:!justify-end [&_header_nav]:!translate-x-5 sm:[&_header_nav]:!translate-x-6 md:[&_header_nav]:!translate-x-8 lg:[&_header_nav]:!translate-x-10 xl:[&_header_nav]:!translate-x-12";

  const rootClasses = esNocturno
    ? `min-h-screen bg-[#070B12] text-[#E6ECF5] [&_header]:!bg-[#0B111C]/95 [&_header]:border-b [&_header]:border-white/10 [&_header_a_span]:!text-[#FF4D6D] [&_header_nav_a]:!text-[#4ADE80] [&_header_nav_a:hover]:!text-[#86EFAC] ${navAlignClasses} [&_h1]:!text-[#93C5FD] [&_h2]:!text-[#E6ECF5] [&_p]:!text-[#CBD5E1] [&_h1+p]:!text-[#CBD5E1] [&_h1~div_p]:!text-[#CBD5E1] [&_section_p:first-child]:!text-[#C4B5FD] [&_div:has(>h1)>p:first-child]:!text-[#C4B5FD] [&_[class*='kicker']]:!text-[#C4B5FD] [&_[class*='eyebrow']]:!text-[#C4B5FD]`
    : esSepia
      ? `min-h-screen bg-[#F4ECD8] text-[#2C2217] [&_header]:!bg-[#EAE0C8]/95 [&_header]:border-b [&_header]:border-[#2C2217]/15 [&_header_a_span]:!text-[#B91C1C] [&_header_nav_a]:!text-[#2D6A4F] [&_header_nav_a:hover]:!text-[#1B4332] ${navAlignClasses} [&_h1]:!text-[#1E3A5F] [&_h2]:!text-[#2C2217] [&_p]:!text-[#2C2217] [&_h1+p]:!text-[#2C2217] [&_h1~div_p]:!text-[#2C2217] [&_section_p:first-child]:!text-[#5B21B6] [&_div:has(>h1)>p:first-child]:!text-[#5B21B6] [&_[class*='kicker']]:!text-[#5B21B6] [&_[class*='eyebrow']]:!text-[#5B21B6]`
      : `min-h-screen text-[#0D0D0D] [&_header_a_span]:!text-[#D92D20] [&_header_nav_a]:!text-[#3B9A2A] [&_header_nav_a:hover]:!text-[#2D7A20] ${navAlignClasses} [&_h1]:!text-[#061B3A] [&_h2]:!text-[#0D0D0D] [&_p]:!text-[#0D0D0D] [&_h1+p]:!text-[#0D0D0D] [&_h1~div_p]:!text-[#0D0D0D] [&_section_p:first-child]:!text-[#6D28D9] [&_div:has(>h1)>p:first-child]:!text-[#6D28D9] [&_[class*='kicker']]:!text-[#6D28D9] [&_[class*='eyebrow']]:!text-[#6D28D9]`;

  const cardClasses = esNocturno
    ? "rounded-lg border border-white/15 bg-[#111827] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
    : esSepia
      ? "rounded-lg border border-[#2C2217]/15 bg-[#FBF6EA] p-5 shadow-[0_2px_12px_rgba(44,34,23,0.06)]"
      : "rounded-lg border border-black/10 bg-[#F5F5F7] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]";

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

  const toggleLectura = () => {
    setLectura((prev) => {
      const next = !prev;
      if (next) setNocturno(false);
      return next;
    });
  };

  const toggleNocturno = () => {
    setNocturno((prev) => {
      const next = !prev;
      if (next) setLectura(false);
      return next;
    });
  };

  const nocturnoBtnClass = esNocturno
    ? "bg-[#14532D] !text-[#DCFCE7] hover:bg-[#166534]"
    : "bg-white !text-[#061B3A] hover:bg-[#F3F4F6]";

  const lecturaBtnClass = lectura
    ? "bg-[#5B21B6] !text-white hover:bg-[#4C1D95]"
    : "bg-white !text-[#061B3A] hover:bg-[#F3F4F6]";

  return (
    <div className={rootClasses}>
      <div className="relative">
        <SiteHeader />
        <div className="pointer-events-none fixed inset-x-0 top-[76px] z-40 flex w-full justify-end pr-2 sm:pr-3 md:pr-4 lg:pr-6 xl:pr-8">
          <div className="pointer-events-auto inline-flex items-center gap-3">
            <button
              onClick={toggleLectura}
              className={`rounded-full border-0 px-4 py-2 text-sm font-semibold shadow-sm transition ${lecturaBtnClass}`}
            >
              {lectura ? "Salir de la lectura" : "Modo lectura"}
            </button>
            <button
              onClick={toggleNocturno}
              className={`inline-flex items-center gap-1.5 rounded-full border-0 px-4 py-2 text-sm font-semibold shadow-sm transition ${nocturnoBtnClass}`}
            >
              {esNocturno ? (
                <span aria-hidden="true" className="inline-block -scale-x-100">
                  🌙
                </span>
              ) : (
                <span aria-hidden="true">☀️</span>
              )}
              <span>{esNocturno ? "Visión nocturna: ON" : "Visión nocturna"}</span>
            </button>
          </div>
        </div>
      </div>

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
                    ? "border-primary bg-primary text-primary-foreground"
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
                    <span className={`font-display text-3xl ${esNocturno ? "text-[#F5B82E]" : "text-primary"}`}>{i + 1}</span>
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
                    <span className={`font-display text-2xl ${esNocturno ? "text-[#F5B82E]" : "text-primary"}`}>{i + 1}</span>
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
                      <span className={`font-display text-2xl ${esNocturno ? "text-[#F5B82E]" : "text-primary"}`}>{i + 1}</span>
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
