import { comics, especiales, historias, niveles } from "@/lib/data";

export type CategoriaCatalogo = "libro" | "comic" | "comunidad";

export interface LibroCatalogo {
  titulo: string;
  slug: string;
  nivel: string;
  categoria: CategoriaCatalogo;
  tipo?: string;
  precio?: string;
  autor?: string;
  lecturas?: string;
  fisico?: boolean;
}

export function slugifyLibro(titulo: string): string {
  return titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const librosDeCategorias: LibroCatalogo[] = niveles.flatMap((nivel) => [
  ...nivel.libros.map((titulo) => ({
    titulo,
    slug: slugifyLibro(titulo),
    nivel: nivel.nombre,
    categoria: "libro" as const,
  })),
  ...nivel.complementarios.map(({ titulo }) => ({
    titulo,
    slug: slugifyLibro(titulo),
    nivel: nivel.nombre,
    categoria: "libro" as const,
  })),
  ...(nivel.especialesNivel ?? []).map(({ titulo }) => ({
    titulo,
    slug: slugifyLibro(titulo),
    nivel: nivel.nombre,
    categoria: "libro" as const,
  })),
]);

export const bibliotecaAleatoria: LibroCatalogo[] = [
  ...librosDeCategorias,
  ...especiales.map(({ titulo, tipo, precio }) => ({
    titulo,
    slug: slugifyLibro(titulo),
    nivel: "Ediciones especiales",
    categoria: "libro" as const,
    tipo,
    precio,
  })),
  ...comics.map(({ titulo, tipo, autor, fisico }) => ({
    titulo,
    slug: slugifyLibro(titulo),
    nivel: "Cómics y arte",
    categoria: "comic" as const,
    tipo,
    autor,
    fisico,
  })),
  ...historias.map(({ titulo, autor, genero, lecturas, fisico }) => ({
    titulo,
    slug: slugifyLibro(titulo),
    nivel: "Comunidad",
    categoria: "comunidad" as const,
    tipo: genero,
    autor,
    lecturas,
    fisico,
  })),
];
