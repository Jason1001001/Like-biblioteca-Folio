import { useEffect, useState } from "react";
import { slugifyLibro } from "@/lib/catalog";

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
  "el mito de sisifo": { sello: "Alianza Editorial", formato: "Ensayo", detalle: "Edición vigente" },
  "sobre la brevedad de la vida": { sello: "Gredos / Penguin Clásicos", formato: "Estoicismo", detalle: "Edición vigente" },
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

function getEdicionUniversal(titulo: string): EdicionUniversal {
  const key = slugifyLibro(titulo.replace(/[—–-]/g, " ")).replace(/-/g, " ");
  return (
    EDICIONES_UNIVERSALES[key] ?? {
      sello: "Edición universal",
      formato: "Catálogo vigente",
      detalle: "Referencia académica",
    }
  );
}

function getPackAssets(titulo: string, nivelNombre: string) {
  const slug = slugifyLibro(titulo);
  const matchedKey = Object.keys(ARCHIVOS_POR_SLUG).find(
    (key) => slug === key || slug.startsWith(`${key}-`)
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
    for (const base of basesManual) {
      for (const ext of exts) {
        rawList.push(`${base}${ext}`);
      }
    }
  }

  return Array.from(new Set(rawList.map((url) => encodeURI(url))));
}

export function LibroPackVisual({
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
  const brandRedTextClass = esNocturno
    ? "!text-[#FF4D6D]"
    : esSepia
      ? "!text-[#B91C1C]"
      : "!text-[#D92D20]";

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
                setRetryIndex((previous) => ({
                  ...previous,
                  [vista]: previous[vista] + 1,
                }));
              }}
              className="h-full w-full object-contain p-1.5"
            />
            {vista === "libro" && (
              <>
                <span className="pointer-events-none absolute left-3 top-[14px] max-w-[calc(100%-1.5rem)] truncate rounded bg-[#061B3A]/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  {edicion.sello}
                </span>
                <span className="pointer-events-none absolute bottom-[14px] right-3 max-w-[calc(100%-1.5rem)] truncate rounded bg-[#061B3A]/75 px-1.5 py-0.5 text-[9px] font-medium text-white/95">
                  {edicion.formato}
                </span>
              </>
            )}
            {vista === "manual" && (
              <span className="pointer-events-none absolute left-3 top-[14px] max-w-[calc(100%-1.5rem)] truncate rounded bg-[#1E3A5F]/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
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
              <span className="rounded bg-[#F5B82E] px-1.5 py-0.5 text-[9px] font-bold !text-[#1F1A14]">GUÍA</span>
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
              <span className="text-[10px] font-bold uppercase tracking-widest !text-[#F5B82E]">Caja Folio</span>
              <span className="text-[10px] !text-white/80">Protección envío</span>
            </div>
            <div className="rounded border border-dashed border-[#F5B82E]/70 px-2.5 py-2 text-center">
              <p className="text-xs font-extrabold tracking-wide !text-white">
                <span className={brandRedTextClass}>FOLIO PROTECT BOX</span>
              </p>
              <p className="mt-0.5 line-clamp-1 text-[10px] !text-white/90">
                <span className={brandRedTextClass}>{titulo}</span>
              </p>
            </div>
            <p className="text-[9px] !text-white/80">
              <span className={brandRedTextClass}>Empaque exterior desechable de seguridad</span>
            </p>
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
