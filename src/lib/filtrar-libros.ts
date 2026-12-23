export interface LibroFiltrable {
  titulo: string;
  nivel: string;
  edicion: { sello: string };
}

export interface FiltrosLibros {
  texto: string;
  nivel: string;
}

// Quita tildes y mayúsculas para que "fabulas" encuentre "Fábulas".
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Un nivel vacío significa "todos los niveles".
export function filtrarLibros<T extends LibroFiltrable>(
  libros: T[],
  { texto, nivel }: FiltrosLibros,
): T[] {
  const palabras = normalizarTexto(texto).split(/\s+/).filter(Boolean);

  return libros.filter((libro) => {
    const contenido = normalizarTexto(`${libro.titulo} ${libro.edicion.sello}`);
    const coincideTexto = palabras.every((palabra) => contenido.includes(palabra));
    const coincideNivel = nivel === "" || libro.nivel === nivel;
    return coincideTexto && coincideNivel;
  });
}
