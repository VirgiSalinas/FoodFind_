// Funciones de formato del Detalle del local

// 8500 → "$ 8.500" (pesos, sin centavos)
const pesos = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

export function precio(valor: number): string {
  return pesos.format(valor);
}

// 3.78 → "3,8" y 5 → "5,0" (coma decimal y siempre un decimal, como en Mi cuenta)
const decimal = new Intl.NumberFormat("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function puntaje(valor: number): string {
  return decimal.format(valor);
}

// Filtros de la URL del Detalle: ?plato=<id>&orden=puntuacion&pagina=2
export type OrdenResenas = "recientes" | "puntuacion";

export type FiltrosResenas = {
  plato?: string;
  orden: OrdenResenas;
  pagina: number;
};

// Arma el link del Detalle con los filtros. Los valores por defecto no se escriben, así la URL queda corta.
// Termina en #resenas para que al cambiar de filtro o de página la vista siga en las reseñas.
export function linkResenas(localId: string, filtros: FiltrosResenas): string {
  const parametros = new URLSearchParams();
  if (filtros.plato) parametros.set("plato", filtros.plato);
  if (filtros.orden !== "recientes") parametros.set("orden", filtros.orden);
  if (filtros.pagina > 1) parametros.set("pagina", String(filtros.pagina));

  const consulta = parametros.toString();
  return `/locales/${localId}${consulta ? `?${consulta}` : ""}#resenas`;
}
