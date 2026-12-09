// Como la devuelven GET /api/locales/:id/resenas y /api/platos/:id/resenas
// (el Backend completa usuario y plato solo con su _id y nombre)
export type Resena = {
  _id: string;
  usuario: { _id: string; nombre: string };
  plato: { _id: string; nombre: string };
  puntuacion: number; // de 0.5 a 5, en pasos de 0.5
  comentario: string; // de 10 a 200 caracteres
  createdAt: string;  // fecha en texto (ISO)
  updatedAt: string;
};