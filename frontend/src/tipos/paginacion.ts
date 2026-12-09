// Forma común de todas las respuestas paginadas del Backend
// Ejemplo: Paginado<Resena> → { datos: Resena[], pagina, limite, total, totalPaginas }
export type Paginado<T> = {
  datos: T[];
  pagina: number;
  limite: number;
  total: number;
  totalPaginas: number;
};