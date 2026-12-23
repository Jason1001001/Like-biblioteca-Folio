import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ObraValidada } from "@/lib/publicar-schema";

export interface ObraEnviada extends Omit<ObraValidada, "declaracionAutoria"> {
  id: string;
  estado: "PENDIENTE";
}

interface ObrasState {
  obras: ObraEnviada[];
  enviar: (obra: ObraValidada) => void;
  eliminar: (id: string) => void;
}

export const useObrasStore = create<ObrasState>()(
  persist(
    (set) => ({
      obras: [],
      enviar: ({ titulo, autor, genero, precioClp }) =>
        set((state) => ({
          obras: [
            { id: `obra-${Date.now()}`, titulo, autor, genero, precioClp, estado: "PENDIENTE" },
            ...state.obras,
          ],
        })),
      eliminar: (id) => set((state) => ({ obras: state.obras.filter((obra) => obra.id !== id) })),
    }),
    // Demostración: las obras quedan solo en este navegador.
    { name: "folio-obras" },
  ),
);
