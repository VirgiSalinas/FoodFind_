import type { Plato } from "@/tipos/plato";

// Datos de ejemplo. No hay endpoint de platos todavía.
export const platos: Plato[] = [
  {
    _id: "b00000000000000000000001",
    nombre: "Hamburguesa Clásica",
    descripcion: "Pan casero, carne 150 g, queso cheddar, lechuga, tomate y salsa especial.",
    precio: 8500,
    local: "a00000000000000000000001",
    categoria: "c00000000000000000000001",
  },
  { _id: "b00000000000000000000002", nombre: "Doble Cheddar", precio: 9800, local: "a00000000000000000000001", categoria: "c00000000000000000000001" },
  { _id: "b00000000000000000000003", nombre: "Burger Litoral", precio: 9200, local: "a00000000000000000000001", categoria: "c00000000000000000000001" },
];