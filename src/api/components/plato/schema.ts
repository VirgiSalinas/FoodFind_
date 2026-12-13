import { z } from "zod";

const objectIdRegex = /^[a-f\d]{24}$/i;

const idMongo = (mensaje: string) => z.string().regex(objectIdRegex, mensaje);

export const crearPlatoSchema = z.object({
    nombre: z.string().trim().min(1, "El nombre del plato es obligatorio"),
    descripcion: z.string().trim().max(200, "Máximo 200 caracteres").optional(),
    precio: z.number().gt(0, "El precio debe ser mayor a 0"),
    local: idMongo("ID de local inválido"),
    categoria: idMongo("ID de categoría inválido"),
});

export const actualizarPlatoSchema = crearPlatoSchema.partial()
    .refine((data) => Object.keys(data).length > 0,
        { message: "Debés enviar al menos un campo para actualizar" });

export type CrearPlatoDto = z.infer<typeof crearPlatoSchema>;

export type ActualizarPlatoDto = z.infer<typeof actualizarPlatoSchema>;

