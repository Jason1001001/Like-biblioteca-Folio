import { describe, expect, it, vi } from "vitest";
import { autorizarDescarga, confirmarCompra, crearCompra, type Compra } from "@/lib/compras";
import { TAMANO_MAXIMO_BYTES, validarArchivo } from "@/lib/validar-archivo";

// Casos del informe (Tabla 9). La lógica es real; los archivos, la respuesta
// de Webpay y los usuarios son simulados.

const BYTES_EXE = new Uint8Array([0x4d, 0x5a, 0x90, 0x00]); // MZ
const BYTES_PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46]); // %PDF
const BYTES_ZIP = new Uint8Array([0x50, 0x4b, 0x03, 0x04]); // PK

describe("CP-03 Validación de archivos (archivo simulado)", () => {
  it.each(["libro.pdf", "comic.cbz", "novela.epub"])(
    "rechaza un .exe renombrado como %s",
    (nombre) => {
      const resultado = validarArchivo({ nombre, tamano: 1000, primerosBytes: BYTES_EXE });
      expect(resultado).toEqual({
        valido: false,
        motivo: "El contenido no corresponde a la extensión del archivo.",
      });
    },
  );

  it.each([
    ["libro.pdf", BYTES_PDF],
    ["comic.cbz", BYTES_ZIP],
    ["novela.epub", BYTES_ZIP],
  ])("acepta %s con su firma correcta", (nombre, primerosBytes) => {
    expect(validarArchivo({ nombre, tamano: 1000, primerosBytes }).valido).toBe(true);
  });

  it("rechaza extensiones no permitidas y archivos de más de 50 MB", () => {
    expect(
      validarArchivo({ nombre: "virus.exe", tamano: 1000, primerosBytes: BYTES_EXE }).valido,
    ).toBe(false);
    expect(
      validarArchivo({
        nombre: "libro.pdf",
        tamano: TAMANO_MAXIMO_BYTES + 1,
        primerosBytes: BYTES_PDF,
      }).valido,
    ).toBe(false);
  });
});

describe("CP-04 Compra y reparto 80/20 (Webpay simulado)", () => {
  const compra = crearCompra("lector-1", "neon-andino", 12000);

  it("pago aprobado: queda PAGADA con $9.600 y $2.400", async () => {
    const confirmar = vi.fn().mockResolvedValue({ aprobado: true, montoClp: 12000 });
    const resultado = await confirmarCompra(compra, "token-demo", { confirmar });

    expect(confirmar).toHaveBeenCalledWith("token-demo");
    expect(resultado).toMatchObject({
      estado: "PAGADA",
      montoAutor: 9600,
      comisionPlataforma: 2400,
    });
  });

  it("pago rechazado: queda FALLIDA y sin reparto", async () => {
    const confirmar = vi.fn().mockResolvedValue({ aprobado: false, montoClp: 12000 });
    expect(await confirmarCompra(compra, "token-demo", { confirmar })).toMatchObject({
      estado: "FALLIDA",
      montoAutor: 0,
      comisionPlataforma: 0,
    });
  });

  it("monto distinto al de la compra: queda FALLIDA", async () => {
    const confirmar = vi.fn().mockResolvedValue({ aprobado: true, montoClp: 100 });
    expect((await confirmarCompra(compra, "token-demo", { confirmar })).estado).toBe("FALLIDA");
  });

  it("una compra ya pagada no se vuelve a cobrar", async () => {
    const confirmar = vi.fn();
    await confirmarCompra({ ...compra, estado: "PAGADA" }, "token-demo", { confirmar });
    expect(confirmar).not.toHaveBeenCalled();
  });
});

describe("CP-05 Acceso a descargas (usuarios simulados)", () => {
  const pagada: Compra = { ...crearCompra("lector-1", "neon-andino", 12000), estado: "PAGADA" };

  it("sin compra: responde 403 y registra el evento", () => {
    const registrar = vi.fn();
    expect(autorizarDescarga("lector-2", "neon-andino", [pagada], registrar)).toBe(403);
    expect(registrar).toHaveBeenCalledWith({
      tipo: "DESCARGA_DENEGADA",
      usuarioId: "lector-2",
      obraSlug: "neon-andino",
    });
  });

  it("sin sesión, con otra obra o con pago pendiente: responde 403", () => {
    const pendiente: Compra = { ...pagada, estado: "PENDIENTE" };
    expect(autorizarDescarga(null, "neon-andino", [pagada], vi.fn())).toBe(403);
    expect(autorizarDescarga("lector-1", "otra-obra", [pagada], vi.fn())).toBe(403);
    expect(autorizarDescarga("lector-1", "neon-andino", [pendiente], vi.fn())).toBe(403);
  });

  it("con compra pagada: responde 200 y no registra nada", () => {
    const registrar = vi.fn();
    expect(autorizarDescarga("lector-1", "neon-andino", [pagada], registrar)).toBe(200);
    expect(registrar).not.toHaveBeenCalled();
  });
});
