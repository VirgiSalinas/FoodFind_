import { z } from "zod";

export const crearCategoriaSchema = z.object({
    nombre: z.string().trim().min(1),
    icono: z.string().optional()
});

export const actualizarCategoriaSchema = crearCategoriaSchema.partial();

export type CrearCategoriaDto = z.infer<typeof crearCategoriaSchema>;

export type ActualizarCategoriaDto = z.infer<typeof actualizarCategoriaSchema>;
