import { useThemeStore } from "@/hooks/use-theme-store";

export function ThemeToggle() {
  const { mode, toggleLectura, toggleNocturno } = useThemeStore();

  const esNocturno = mode === 'nocturno';
  const lectura = mode === 'lectura';

  const nocturnoBtnClass = esNocturno
    ? "bg-[#14532D] !text-[#DCFCE7] hover:bg-[#166534]"
    : "bg-white !text-[#061B3A] hover:bg-[#F3F4F6]";

  const lecturaBtnClass = lectura
    ? "bg-[#5B21B6] !text-white hover:bg-[#4C1D95]"
    : "bg-white !text-[#061B3A] hover:bg-[#F3F4F6]";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex w-full justify-center lg:bottom-auto lg:top-[76px] lg:justify-end lg:pr-6 xl:pr-8">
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
  );
}
