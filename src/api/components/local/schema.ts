import { z } from "zod";

export const crearLocalSchema = z.object({
    nombre: z.string().trim().min(1),
    direccion: z.string().trim().min(1),
    portada: z
        .string()
        .regex(/^\/locales\/[a-z0-9-]+\.(webp|jpg|jpeg|png)$/, "La portada tiene que ser una ruta como /locales/mi-local.webp")
        .optional(),
});

export const actualizarLocalSchema = crearLocalSchema.partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Debés enviar al menos un campo para actualizar",
    });

export type CrearLocalDto = z.infer<typeof crearLocalSchema>;

export type ActualizarLocalDto = z.infer<typeof actualizarLocalSchema>;
