// Plato como lo devuelve GET /api/platos: local y categoria llegan como ids (texto).
export type Plato = {
  _id: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  local: string;
  categoria: string;
};