import type { LocalConPuntaje, PlatoDestacado } from "@/tipos/local";

// Datos de ejemplo hasta conectar el Backend (T18).
// GET /api/locales devuelve solo _id, nombre, direccion y portada;
// promedio y totalResenas llegan con GET /api/locales/:id.
export const locales: LocalConPuntaje[] = [
    { _id: "a00000000000000000000001", nombre: "Burger House", direccion: "Av. Costanera 123, Corrientes", promedio: 4.6, totalResenas: 235 },
    { _id: "a00000000000000000000002", nombre: "La Parrilla del Puerto", direccion: "Junín 450, Corrientes", promedio: 4.4, totalResenas: 120 },
    { _id: "a00000000000000000000003", nombre: "Doble Smash", direccion: "San Martín 980, Corrientes", promedio: 4.2, totalResenas: 87 },
];

// Como GET /api/locales/:id/destacado, por _id de local
export const destacados: Record<string, PlatoDestacado> = {
    a00000000000000000000001: {
        plato: {
            _id: "b00000000000000000000001",
            nombre: "Hamburguesa Clásica",
            descripcion: "Pan casero, carne 150 g, queso cheddar, lechuga, tomate y salsa especial."
        },
        promedio: 4.8,
        totalResenas: 98,
    },
};