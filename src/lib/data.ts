export interface LecturaComplementaria {
  titulo: string;
  genero: string;
}

export interface EspecialNivel {
  titulo: string;
  formato: string;
}

export interface NivelAcademico {
  id: "basica" | "media" | "universitaria" | "filosofia";
  nombre: string;
  desc: string;
  libros: string[];
  complementarios: LecturaComplementaria[];
  especialesNivel?: EspecialNivel[];
}

export const niveles: NivelAcademico[] = [
  {
    id: "basica",
    nombre: "Educación Básica",
    desc: "Lectura inicial, comprensión y hábito lector.",
    libros: ["Papelucho", "El Principito", "Matilda", "Cuentos de la selva"],
    complementarios: [
      { titulo: "Fábulas de Esopo", genero: "Fábula breve" },
      { titulo: "Ami, el niño de las estrellas", genero: "Ciencia ficción juvenil" },
      { titulo: "El lugar más bonito del mundo", genero: "Relato corto" },
      { titulo: "Mitos y leyendas de Chile", genero: "Tradición oral" },
    ],
    especialesNivel: [
      { titulo: "Adivinanzas y trabalenguas", formato: "Juego lector" },
      { titulo: "Poemas para niños", formato: "Lírica breve" },
      { titulo: "Atlas infantil del cielo", formato: "Ilustrado" },
      { titulo: "Cuentos cortos del mundo", formato: "Antología" },
    ],
  },
  {
    id: "media",
    nombre: "Educación Media",
    desc: "Plan lector, literatura clásica e historia.",
    libros: ["Cien años de soledad", "1984", "Martín Rivas", "Sapiens"],
    complementarios: [
      { titulo: "Crónica de una muerte anunciada", genero: "Novela corta" },
      { titulo: "Rebelión en la granja", genero: "Sátira política" },
      { titulo: "Subterra", genero: "Realismo social" },
      { titulo: "El túnel", genero: "Suspenso psicológico" },
    ],
    especialesNivel: [
      { titulo: "Antología poética hispanoamericana", formato: "Poesía" },
      { titulo: "Crónicas periodísticas clave", formato: "No ficción" },
      { titulo: "Teatro breve universal", formato: "Dramaturgia" },
      { titulo: "Cartas desde la historia", formato: "Documento" },
    ],
  },
  {
    id: "universitaria",
    nombre: "Universitaria",
    desc: "Textos guía por carrera: informática, administración, salud.",
    libros: ["Código Limpio", "Administración — Robbins", "Cálculo — Stewart", "Introducción a los algoritmos"],
    complementarios: [
      { titulo: "El programador pragmático (Guía rápida)", genero: "Ingeniería de software" },
      { titulo: "El arte de la guerra", genero: "Estrategia y gestión" },
      { titulo: "Hábitos atómicos (Resumen práctico)", genero: "Productividad" },
      { titulo: "Breve historia del tiempo", genero: "Divulgación científica" },
    ],
    especialesNivel: [
      { titulo: "Patrones de diseño en 50 páginas", formato: "Ficha técnica" },
      { titulo: "Lectura crítica de papers", formato: "Metodología" },
      { titulo: "Finanzas para no financieros", formato: "Resumen" },
      { titulo: "Ética de datos e IA", formato: "Ensayo" },
    ],
  },
  {
    id: "filosofia",
    nombre: "Filosofía y pensamiento",
    desc: "Rutas de lectura guiadas de Platón a Byung-Chul Han.",
    libros: ["La República", "Meditaciones", "Así habló Zaratustra", "La sociedad del cansancio"],
    complementarios: [
      { titulo: "Apología de Sócrates", genero: "Diálogo breve" },
      { titulo: "Carta sobre la felicidad", genero: "Ética práctica" },
      { titulo: "El mito de Sísifo", genero: "Ensayo existencial" },
      { titulo: "Sobre la brevedad de la vida", genero: "Estoicismo" },
    ],
  },
];

export const historias = [
  { titulo: "La ciudad bajo el volcán", autor: "Camila R.", genero: "Fantasía", lecturas: "48K", fisico: true },
  { titulo: "Crónicas del metro", autor: "Diego P.", genero: "Acción", lecturas: "12K", fisico: false },
  { titulo: "Alas de escarabajo", autor: "Valentina M.", genero: "Vida e insectos", lecturas: "31K", fisico: true },
  { titulo: "El último museo", autor: "Tomás A.", genero: "Cultura", lecturas: "9K", fisico: false },
];

export const comics = [
  { titulo: "Neón Andino", autor: "Studio Pudú", tipo: "Cómic digital", fisico: true },
  { titulo: "Cuadernos a lápiz", autor: "Fer Lagos", tipo: "Arte a lápiz", fisico: false },
  { titulo: "Guardianes del Huemul", autor: "Ana Soto", tipo: "Manga", fisico: true },
];

export const especiales = [
  { titulo: "Don Quijote — edición ilustrada 1880", tipo: "Difícil de conseguir", precio: "$189.990" },
  { titulo: "Los rituales de la logia", tipo: "Cultura / esoterismo", precio: "$34.990" },
  { titulo: "Atlas de insectos del Cono Sur", tipo: "Edición especial", precio: "$59.990" },
];
export type TipoAssetFolio = 'libro' | 'manual';

export const ARCHIVOS_FOLIO_ASSETS: Record<
  string,
  { libro: string; manual: string }
> = {
  'adivinanzas-y-trabalenguas': {
    libro: '/assets/libros/adivinanzas-y-trabalenguas.jpg',
    manual: '/assets/manuales/adivinanzas-y-trabalenguas.jpg',
  },
  'ami-el-nino-de-las-estrellas': {
    libro: '/assets/libros/ami-el-niño-de-las-estrellas.jpg',
    manual: '/assets/manuales/guia-ami,-el-niño-de-las-estrellas.jpg',
  },
  'cuentos-de-la-selva': {
    libro: '/assets/libros/cuentos-de-la-selva.jpg',
    manual: '/assets/manuales/guia-cuentos-de-la-selva.jpg',
  },
  'el-lugar-mas-bonito-del-mundo': {
    libro: '/assets/libros/el-lugar-mas-bonito-del-mundo.jpg',
    manual: '/assets/manuales/el-lugar-mas-bonito-del-mundo.jpg',
  },
  'el-principito': {
    libro: '/assets/libros/el-principito.jpg',
    manual: '/assets/manuales/guia-el-principito.jpg',
  },
  'fabulas-de-esopo': {
    libro: '/assets/libros/fábulas_de_esopo.jpg',
    manual: '/assets/manuales/guia-fábulas-de-esopo.jpg',
  },
  matilda: {
    libro: '/assets/libros/matilda.jpg',
    manual: '/assets/manuales/guia-matilda.jpg',
  },
  'mitos-y-leyendas-de-chile': {
    libro: '/assets/libros/Mitos-y-leyendas-de-chile.jpg',
    manual: '/assets/manuales/mito-y-leyendas-de-chile.jpg',
  },
  papelucho: {
    libro: '/assets/libros/papelucho.jpg',
    manual: '/assets/manuales/guia-papelucho.jpg',
  },
  'poemas-para-ninos': {
    libro: '/assets/libros/poemas-para-niños.jpg',
    manual: '/assets/manuales/poemas-para-niños.jpg',
  },
};

export function normalizarSlugFolio(valor: string): string {
  return valor
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function resolverAssetFolio(
  slugOrTitulo: string,
  tipo: TipoAssetFolio
): string {
  const slug = normalizarSlugFolio(slugOrTitulo);
  const entrada = ARCHIVOS_FOLIO_ASSETS[slug];
  if (entrada) {
    return entrada[tipo];
  }
  return tipo === 'libro'
    ? `/assets/libros/${slug}.jpg`
    : `/assets/manuales/guia-${slug}.jpg`;
}
