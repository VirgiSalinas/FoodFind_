import type { Resena } from "@/tipos/resena";

// Como GET /api/locales/:id/resenas (campo "datos"), reseñas de Burger House
export const resenas: Resena[] = [
  {
    _id: "e00000000000000000000001",
    usuario: { _id: "d00000000000000000000001", nombre: "Micaela R." },
    plato: { _id: "b00000000000000000000001", nombre: "Hamburguesa Clásica" },
    puntuacion: 5,
    comentario: "La mejor hamburguesa que probé en Corrientes. El pan es increíble y la carne, muy jugosa. ¡Volvería mil veces!",
    createdAt: "2026-12-07T20:15:00.000Z",
    updatedAt: "2026-12-07T20:15:00.000Z",
  },
  {
    _id: "e00000000000000000000002",
    usuario: { _id: "d00000000000000000000002", nombre: "Mateo S." },
    plato: { _id: "b00000000000000000000002", nombre: "Doble Cheddar" },
    puntuacion: 4.5,
    comentario: "Muy rica, aunque las papas estaban un poco frías.",
    createdAt: "2026-12-05T22:40:00.000Z",
    updatedAt: "2026-12-05T22:40:00.000Z",
  },
  {
    _id: "e00000000000000000000003",
    usuario: { _id: "d00000000000000000000003", nombre: "Florencia T." },
    plato: { _id: "b00000000000000000000001", nombre: "Hamburguesa Clásica" },
    puntuacion: 5,
    comentario: "Excelente sabor y buena atención. Recomiendo la hamburguesa con cheddar.",
    createdAt: "2026-12-03T13:05:00.000Z",
    updatedAt: "2026-12-03T13:05:00.000Z",
  },
  {
    _id: "e00000000000000000000004",
    usuario: { _id: "d00000000000000000000004", nombre: "Lucas P." },
    plato: { _id: "b00000000000000000000003", nombre: "Burger Litoral" },
    puntuacion: 4,
    comentario: "Rica, pero la salsa estaba un poco fuerte para mi gusto.",
    createdAt: "2026-12-02T21:30:00.000Z",
    updatedAt: "2026-12-02T21:30:00.000Z",
  },
];