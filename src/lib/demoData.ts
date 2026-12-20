export type ModoEntorno = "DEMO_SANDBOX" | "OBJETIVO_PROD";

export interface ObraDemo {
  id: string;
  titulo: string;
  autor: string;
  ruta: "/academico" | "/comunidad" | "/comics" | "/especiales";
  precioClp: number;
  formato: "PDF" | "EPUB" | "CBZ" | "FISICO_POD";
  estado: "MOCK_DATA_TS" | "SANDBOX_WEBPAY";
}

export interface Liquidacion8020 {
  precioClp: number;
  montoAutor: number;
  comisionPlataforma: number;
}

export const METADATA_ENTORNO = {
  modoActual: "DEMO_SANDBOX" as ModoEntorno,
  fuenteCatalogo: "src/lib/data.ts (transición a MySQL 8.0 + MongoDB)",
  pasarela: "Transbank Webpay Plus (Integración / Sandbox)",
  latenciaP95Ms: 380,
  watermarkMs: 780,
} as const;

export const RUTAS_DEMO = [
  "TODOS",
  "/academico",
  "/comunidad",
  "/comics",
  "/especiales",
] as const;

export const OBRAS_DEMO: readonly ObraDemo[] = [
  {
    id: "1",
    titulo: "Guía Lectura Universitaria",
    autor: "Curaduría Folio",
    ruta: "/academico",
    precioClp: 8000,
    formato: "PDF",
    estado: "MOCK_DATA_TS",
  },
  {
    id: "2",
    titulo: "Crónicas del Puente",
    autor: "Autor Emergente CL",
    ruta: "/comunidad",
    precioClp: 6000,
    formato: "EPUB",
    estado: "MOCK_DATA_TS",
  },
  {
    id: "3",
    titulo: "Tinta Andina #1",
    autor: "Estudio Local",
    ruta: "/comics",
    precioClp: 10000,
    formato: "CBZ",
    estado: "SANDBOX_WEBPAY",
  },
  {
    id: "4",
    titulo: "Edición Especial Sur",
    autor: "Editorial Aliada",
    ruta: "/especiales",
    precioClp: 12000,
    formato: "FISICO_POD",
    estado: "SANDBOX_WEBPAY",
  },
];

export function calcularLiquidacion8020(precioClp: number): Liquidacion8020 {
  const montoEntero = Math.max(0, Math.round(precioClp));
  const montoAutor = Math.round(montoEntero * 0.8);
  const comisionPlataforma = montoEntero - montoAutor;
  return { precioClp: montoEntero, montoAutor, comisionPlataforma };
}

export function formatearClp(valor: number): string {
  return `$${valor.toLocaleString("es-CL")}`;
}
