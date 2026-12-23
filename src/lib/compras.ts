import { calcularLiquidacion8020 } from "@/lib/demoData";

export interface Compra {
  usuarioId: string;
  obraSlug: string;
  totalClp: number;
  estado: "PENDIENTE" | "PAGADA" | "FALLIDA";
  montoAutor: number;
  comisionPlataforma: number;
}

export interface RespuestaPago {
  aprobado: boolean;
  montoClp: number;
}

// Contrato de la pasarela. Webpay Plus lo implementará en el servidor;
// las pruebas usan una versión simulada.
export interface PasarelaPago {
  confirmar: (token: string) => Promise<RespuestaPago>;
}

export function crearCompra(usuarioId: string, obraSlug: string, totalClp: number): Compra {
  return {
    usuarioId,
    obraSlug,
    totalClp,
    estado: "PENDIENTE",
    montoAutor: 0,
    comisionPlataforma: 0,
  };
}

export async function confirmarCompra(
  compra: Compra,
  token: string,
  pasarela: PasarelaPago,
): Promise<Compra> {
  // Una compra ya resuelta no se vuelve a cobrar.
  if (compra.estado !== "PENDIENTE") return compra;

  const respuesta = await pasarela.confirmar(token);
  if (!respuesta.aprobado || respuesta.montoClp !== compra.totalClp) {
    return { ...compra, estado: "FALLIDA" };
  }

  const { montoAutor, comisionPlataforma } = calcularLiquidacion8020(compra.totalClp);
  return { ...compra, estado: "PAGADA", montoAutor, comisionPlataforma };
}

export interface EventoAuditoria {
  tipo: "DESCARGA_DENEGADA";
  usuarioId: string | null;
  obraSlug: string;
}

// Regla contra accesos indebidos (OWASP A01): solo descarga quien pagó esa obra.
export function autorizarDescarga(
  usuarioId: string | null,
  obraSlug: string,
  compras: Compra[],
  registrar: (evento: EventoAuditoria) => void,
): 200 | 403 {
  const pagada = compras.some(
    (compra) =>
      compra.usuarioId === usuarioId && compra.obraSlug === obraSlug && compra.estado === "PAGADA",
  );
  if (pagada) return 200;

  registrar({ tipo: "DESCARGA_DENEGADA", usuarioId, obraSlug });
  return 403;
}
