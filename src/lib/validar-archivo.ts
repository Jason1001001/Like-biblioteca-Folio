export const TAMANO_MAXIMO_BYTES = 50 * 1024 * 1024;

// Primeros bytes ("firma") que identifican el tipo real de cada archivo.
const FIRMAS: Record<string, number[]> = {
  pdf: [0x25, 0x50, 0x44, 0x46], // %PDF
  epub: [0x50, 0x4b, 0x03, 0x04], // PK: por dentro es un ZIP
  cbz: [0x50, 0x4b, 0x03, 0x04],
};

export interface ArchivoRecibido {
  nombre: string;
  tamano: number;
  primerosBytes: Uint8Array;
}

export type ResultadoArchivo = { valido: true } | { valido: false; motivo: string };

export function validarArchivo(archivo: ArchivoRecibido): ResultadoArchivo {
  const extension = archivo.nombre.split(".").pop()?.toLowerCase() ?? "";
  const firma = FIRMAS[extension];

  if (!firma) return { valido: false, motivo: "Solo se aceptan archivos PDF, EPUB o CBZ." };
  if (archivo.tamano > TAMANO_MAXIMO_BYTES) {
    return { valido: false, motivo: "El archivo supera los 50 MB." };
  }
  if (!firma.every((byte, i) => archivo.primerosBytes[i] === byte)) {
    return { valido: false, motivo: "El contenido no corresponde a la extensión del archivo." };
  }
  return { valido: true };
}
