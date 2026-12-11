import { z } from "zod";

export const crearLocalSchema = z.object({
    nombre: z.string().trim().min(1),
    direccion: z.string().trim().min(1),
    portada: z.string().url().optional(),
});

export const actualizarLocalSchema = crearLocalSchema.partial();

export type CrearLocalDto = z.infer<typeof crearLocalSchema>;

export type ActualizarLocalDto = z.infer<typeof actualizarLocalSchema>;
