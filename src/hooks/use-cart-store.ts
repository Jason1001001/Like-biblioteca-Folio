import { create } from "zustand";
import { persist } from "zustand/middleware";
import { slugifyLibro } from "@/lib/catalog";

export interface ItemCarrito {
  slug: string;
  titulo: string;
  nivel: string;
  precioClp: number;
  cantidad: number;
}

type NuevoItem = Pick<ItemCarrito, "titulo" | "nivel" | "precioClp">;

interface CarritoState {
  items: ItemCarrito[];
  agregar: (item: NuevoItem) => void;
  restar: (slug: string) => void;
  quitar: (slug: string) => void;
  vaciar: () => void;
}

// Precios referenciales de demostración, en pesos chilenos.
export const PRECIOS_DEMO = {
  rutaPrincipal: 12000,
  complementario: 8000,
  apoyo: 6000,
} as const;

export function contarUnidades(items: ItemCarrito[]): number {
  return items.reduce((suma, item) => suma + item.cantidad, 0);
}

export function calcularTotal(items: ItemCarrito[]): number {
  return items.reduce((suma, item) => suma + item.precioClp * item.cantidad, 0);
}

export const useCartStore = create<CarritoState>()(
  persist(
    (set) => ({
      items: [],
      agregar: (nuevo) =>
        set((state) => {
          const slug = slugifyLibro(nuevo.titulo);
          const existe = state.items.some((item) => item.slug === slug);
          return {
            items: existe
              ? state.items.map((item) =>
                  item.slug === slug ? { ...item, cantidad: item.cantidad + 1 } : item,
                )
              : [...state.items, { ...nuevo, slug, cantidad: 1 }],
          };
        }),
      restar: (slug) =>
        set((state) => ({
          items: state.items
            .map((item) => (item.slug === slug ? { ...item, cantidad: item.cantidad - 1 } : item))
            .filter((item) => item.cantidad > 0),
        })),
      quitar: (slug) => set((state) => ({ items: state.items.filter((i) => i.slug !== slug) })),
      vaciar: () => set({ items: [] }),
    }),
    // Guarda el carrito en el navegador para que no se pierda al recargar.
    { name: "folio-carrito" },
  ),
);
