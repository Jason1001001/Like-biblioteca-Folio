import { slugifyLibro } from "@/lib/catalog";
import { formatearClp } from "@/lib/demoData";
import { useCartStore } from "@/hooks/use-cart-store";

interface BotonCarritoProps {
  titulo: string;
  nivel: string;
  precioClp: number;
  className?: string;
}

export function BotonCarrito({ titulo, nivel, precioClp, className = "" }: BotonCarritoProps) {
  const agregar = useCartStore((state) => state.agregar);
  const slug = slugifyLibro(titulo);
  const cantidad = useCartStore(
    (state) => state.items.find((item) => item.slug === slug)?.cantidad ?? 0,
  );

  return (
    <div>
      <p className="mt-3 text-sm font-semibold">{formatearClp(precioClp)}</p>
      <button
        type="button"
        onClick={() => agregar({ titulo, nivel, precioClp })}
        aria-label={`Agregar ${titulo} al carrito`}
        className={className}
      >
        {cantidad > 0 ? `Agregar otro (${cantidad})` : "Agregar al carrito"}
      </button>
    </div>
  );
}
