import { beforeEach, describe, expect, it } from "vitest";
import { calcularTotal, contarUnidades, useCartStore } from "@/hooks/use-cart-store";
import { filtrarLibros } from "@/lib/filtrar-libros";
import { publicarObraSchema } from "@/lib/publicar-schema";

describe("Carrito", () => {
  const libro = { titulo: "Papelucho", nivel: "Educación Básica", precioClp: 12000 };
  beforeEach(() => useCartStore.getState().vaciar());

  it("suma unidades del mismo libro y calcula el total", () => {
    const { agregar } = useCartStore.getState();
    agregar(libro);
    agregar(libro);
    agregar({ ...libro, titulo: "Fábulas de Esopo", precioClp: 8000 });

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(2);
    expect(contarUnidades(items)).toBe(3);
    expect(calcularTotal(items)).toBe(32000);
  });

  it("elimina el libro al restar la última unidad", () => {
    useCartStore.getState().agregar(libro);
    useCartStore.getState().restar("papelucho");
    expect(useCartStore.getState().items).toEqual([]);
  });
});

describe("Formulario de publicación", () => {
  const obra = {
    titulo: "Luz en Puente Alto",
    autor: "Autor Demo",
    genero: "Fantasía",
    precioClp: "5000",
    declaracionAutoria: true,
  };

  it("acepta una obra válida y convierte el precio a número", () => {
    expect(publicarObraSchema.parse(obra).precioClp).toBe(5000);
  });

  it.each([
    ["título corto", { titulo: "ab" }],
    ["género vacío", { genero: "" }],
    ["precio negativo", { precioClp: "-5" }],
    ["precio sobre $500.000", { precioClp: "500001" }],
    ["sin declaración de autoría", { declaracionAutoria: false }],
  ])("rechaza: %s", (_caso, cambio) => {
    expect(publicarObraSchema.safeParse({ ...obra, ...cambio }).success).toBe(false);
  });
});

describe("Buscador", () => {
  const libros = [
    { titulo: "Fábulas de Esopo", nivel: "Educación Básica", edicion: { sello: "Gredos" } },
    { titulo: "Meditaciones", nivel: "Filosofía", edicion: { sello: "Gredos" } },
  ];
  const buscar = (texto: string, nivel = "") =>
    filtrarLibros(libros, { texto, nivel }).map((libro) => libro.titulo);

  it("ignora tildes y mayúsculas", () => {
    expect(buscar("FABULAS")).toEqual(["Fábulas de Esopo"]);
  });

  it("combina editorial y nivel", () => {
    expect(buscar("gredos")).toHaveLength(2);
    expect(buscar("gredos", "Filosofía")).toEqual(["Meditaciones"]);
  });

  it("devuelve una lista vacía si no hay coincidencias", () => {
    expect(buscar("xyzzy")).toEqual([]);
  });
});
