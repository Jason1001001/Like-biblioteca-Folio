import { z } from "zod";

export const GENEROS = [
  "Fantasía",
  "Acción",
  "Romance",
  "Terror",
  "Ciencia ficción",
  "Cultura",
  "Poesía",
] as const;

// Reglas que debe cumplir una obra antes de pasar a revisión editorial.
export const publicarObraSchema = z.object({
  titulo: z
    .string()
    .trim()
    .min(3, "El título debe tener al menos 3 caracteres.")
    .max(200, "El título no puede superar los 200 caracteres."),
  autor: z
    .string()
    .trim()
    .min(2, "Escribe tu nombre o seudónimo.")
    .max(120, "El nombre no puede superar los 120 caracteres."),
  genero: z.enum(GENEROS, { errorMap: () => ({ message: "Elige un género." }) }),
  precioClp: z
    .string()
    .trim()
    .regex(/^\d+$/, "Escribe el precio solo con números, sin puntos ni signos.")
    .transform(Number)
    .pipe(z.number().max(500000, "El precio máximo es $500.000.")),
  declaracionAutoria: z.literal(true, {
    errorMap: () => ({ message: "Debes declarar que la obra es tuya." }),
  }),
});

export type ObraValidada = z.output<typeof publicarObraSchema>;
export type ErroresObra = Partial<Record<keyof ObraValidada, string[]>>;
