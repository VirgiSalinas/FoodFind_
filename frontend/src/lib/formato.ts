// Funciones para mostrar datos del Backend como los muestra el diseño

// "Hace 2 días", "Hace 1 semana"... a partir de una fecha ISO (createdAt)
const relativo = new Intl.RelativeTimeFormat("es", { numeric: "always" });

const UNIDADES = [
  ["year", 60 * 60 * 24 * 365],
  ["month", 60 * 60 * 24 * 30],
  ["week", 60 * 60 * 24 * 7],
  ["day", 60 * 60 * 24],
  ["hour", 60 * 60],
  ["minute", 60],
] as const;

export function haceCuanto(fechaIso: string): string {
  const segundos = Math.round((new Date(fechaIso).getTime() - Date.now()) / 1000);
  for (const [unidad, enSegundos] of UNIDADES) {
    if (Math.abs(segundos) >= enSegundos) {
      const texto = relativo.format(Math.round(segundos / enSegundos), unidad);
      return texto.charAt(0).toUpperCase() + texto.slice(1);
    }
  }
  return "Recién";
}

// "Micaela R." → "MR" (avatar de las reseñas)
export function iniciales(nombre: string): string {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

// 3.78 → "3,8" y 5 → "5,0" (coma decimal y siempre un decimal). La usan todas las pantallas
const decimal = new Intl.NumberFormat("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function puntaje(valor: number): string {
  return decimal.format(valor);
}

// 1 → "1 reseña", 235 → "235 reseñas"
export function textoResenas(cantidad: number): string {
  return cantidad === 1 ? "1 reseña" : `${cantidad} reseñas`;
}