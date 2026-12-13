// Modelo Plato del Backend. Todavía no hay endpoint que liste platos:
// local y categoria llegan como ids (texto).
export type Plato = {
  _id: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  local: string;
  categoria: string;
};