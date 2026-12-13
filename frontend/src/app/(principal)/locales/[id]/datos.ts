import axios from "axios";
import { notFound } from "next/navigation";
import { cache } from "react";
import { api } from "@/lib/api";
import type { Categoria } from "@/tipos/categoria";
import type { LocalConPuntaje, PlatoDestacado, Puntaje } from "@/tipos/local";
import type { Paginado } from "@/tipos/paginacion";
import type { Plato } from "@/tipos/plato";
import type { Resena } from "@/tipos/resena";

// Pedidos al Backend del Detalle del local (T16). Solo se usan en el servidor (page.tsx).

// Reseñas por página, como en el lienzo
export const RESENAS_POR_PAGINA = 5;

export type PlatoConPuntaje = Plato & Puntaje;

// Si el local no existe (404) o el id no tiene formato válido (400), se muestra la página 404
const esLocalInexistente = (error: unknown) =>
  axios.isAxiosError(error) && (error.response?.status === 404 || error.response?.status === 400);

// cache(): generateMetadata y la página piden el mismo local; con cache sale un solo pedido por visita
export const pedirLocal = cache(async (id: string): Promise<LocalConPuntaje> => {
  try {
    const { data } = await api.get<LocalConPuntaje>(`/locales/${id}`);
    return data;
  } catch (error) {
    if (esLocalInexistente(error)) notFound();
    throw error;
  }
});

// Platos del local, cada uno con su promedio y cantidad de reseñas.
// GET /platos no trae el puntaje: se pide plato por plato, todos a la vez.
export async function pedirPlatos(localId: string): Promise<PlatoConPuntaje[]> {
  const { data: platos } = await api.get<Plato[]>("/platos", { params: { local: localId } });
  const puntajes = await Promise.all(platos.map((plato) => api.get<Puntaje>(`/platos/${plato._id}/puntuacion`)));

  const conPuntaje = platos.map((plato, i) => ({ ...plato, ...puntajes[i].data }));
  // Mejor puntuado primero; a igual promedio, el que tiene más reseñas. Los que no tienen reseñas van al final.
  return conPuntaje.sort(
    (a, b) => (b.promedio ?? -1) - (a.promedio ?? -1) || b.totalResenas - a.totalResenas
  );
}

// Categorías de los platos del local (para la etiqueta y las migas de pan)
export async function pedirCategorias(localId: string): Promise<Categoria[]> {
  const { data } = await api.get<Categoria[]>(`/locales/${localId}/categorias`);
  return data;
}

// Plato con más reseñas. El Backend responde 404 si el local todavía no tiene reseñas.
export async function pedirDestacado(localId: string): Promise<PlatoDestacado | undefined> {
  try {
    const { data } = await api.get<PlatoDestacado>(`/locales/${localId}/destacado`);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return undefined;
    throw error;
  }
}

// Reseñas de todo el local, o de un solo plato si se eligió un filtro. Las más nuevas primero.
export async function pedirResenas(localId: string, platoId: string | undefined, pagina: number) {
  const ruta = platoId ? `/platos/${platoId}/resenas` : `/locales/${localId}/resenas`;
  const { data } = await api.get<Paginado<Resena>>(ruta, {
    params: { pagina, limite: RESENAS_POR_PAGINA },
  });
  return data;
}
