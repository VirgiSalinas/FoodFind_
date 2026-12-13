// Puntaje que arma el Backend (promedio con 1 decimal; null si todavía no hay reseñas)
export type Puntaje = {
  promedio: number | null;
  totalResenas: number;
};

// Como lo devuelve GET /api/locales (también con ?categoria=<id>)
export type Local = {
  _id: string;
  nombre: string;
  direccion: string;
  portada?: string;
};

// Como lo devuelve GET /api/locales/:id (el local más su puntaje)
export type LocalConPuntaje = Local & Puntaje;

// Como lo devuelve GET /api/locales/:id/destacado (el plato con más reseñas del local)
export type PlatoDestacado = Puntaje & {
  plato: { _id: string; nombre: string; descripcion?: string };
};