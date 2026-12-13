import { z } from "zod";

export const crearCategoriaSchema = z.object({
    nombre: z.string().trim().min(1),
    icono: z.string().optional()
});

export const actualizarCategoriaSchema = crearCategoriaSchema.partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Debés enviar al menos un campo para actualizar",
    });

export type CrearCategoriaDto = z.infer<typeof crearCategoriaSchema>;

export type ActualizarCategoriaDto = z.infer<typeof actualizarCategoriaSchema>;
