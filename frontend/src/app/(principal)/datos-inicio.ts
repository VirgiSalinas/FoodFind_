import axios from "axios";
import { api } from "@/lib/api";
import type { Categoria } from "@/tipos/categoria";
import type { Local, LocalConPuntaje, PlatoDestacado, Puntaje } from "@/tipos/local";
import type { Paginado } from "@/tipos/paginacion";
import type { Plato } from "@/tipos/plato";
import type { Resena } from "@/tipos/resena";
import type { CategoriaConConteo } from "@/components/inicio/Categorias";

// Pedidos al Backend de Inicio (T18). Solo se usan en el servidor (page.tsx).

// Reseñas del local destacado que se muestran en Inicio; el resto, en "Ver más reseñas"
const RESENAS_EN_INICIO = 3;

export async function pedirCategorias(): Promise<Categoria[]> {
  const { data } = await api.get<Categoria[]>("/categorias");
  return data;
}

// Cantidad de locales de cada categoría ("4 locales" en las tarjetas de Categorías), todas a la vez
export async function pedirCantidadDeLocales(categorias: Categoria[]): Promise<CategoriaConConteo[]> {
  const respuestas = await Promise.all(
    categorias.map((categoria) => api.get<Local[]>("/locales", { params: { categoria: categoria._id } })),
  );
  return categorias.map((categoria, i) => ({ ...categoria, cantidadLocales: respuestas[i].data.length }));
}

// Todos los locales y todos los platos: los usa el formulario "Dejá tu reseña"
export async function pedirLocales(): Promise<Local[]> {
  const { data } = await api.get<Local[]>("/locales");
  return data;
}

export async function pedirPlatos(): Promise<Plato[]> {
  const { data } = await api.get<Plato[]>("/platos");
  return data;
}

// Locales que tienen platos de la categoría, cada uno con su puntaje, el mejor primero.
// GET /locales no trae el puntaje: se pide local por local, todos a la vez.
export async function pedirLocalesConPuntaje(categoriaId: string): Promise<LocalConPuntaje[]> {
  const { data: locales } = await api.get<Local[]>("/locales", { params: { categoria: categoriaId } });
  const puntajes = await Promise.all(locales.map((local) => api.get<Puntaje>(`/locales/${local._id}/puntuacion`)));

  const conPuntaje = locales.map((local, i) => ({ ...local, ...puntajes[i].data }));
  // Mejor promedio primero; a igual promedio, el que tiene más reseñas. Sin reseñas (null), al final.
  return conPuntaje.sort((a, b) => (b.promedio ?? -1) - (a.promedio ?? -1) || b.totalResenas - a.totalResenas);
}

// Plato con más reseñas del local dentro de la categoría. El Backend responde 404 si todavía no hay reseñas.
export async function pedirDestacado(localId: string, categoriaId: string): Promise<PlatoDestacado | undefined> {
  try {
    const { data } = await api.get<PlatoDestacado>(`/locales/${localId}/destacado`, { params: { categoria: categoriaId } });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return undefined;
    throw error;
  }
}

// Las reseñas más nuevas del local
export async function pedirResenas(localId: string): Promise<Resena[]> {
  const { data } = await api.get<Paginado<Resena>>(`/locales/${localId}/resenas`, {
    params: { limite: RESENAS_EN_INICIO },
  });
  return data.datos;
}