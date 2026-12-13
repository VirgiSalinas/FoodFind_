import { HttpError } from "../../../utils/http-error.js";
import * as resenaDao from "./dao.js";
import * as platoDao from "../plato/dao.js";
import * as localDao from "../local/dao.js";
import type { CrearResenaDto, EditarResenaDto } from "./schema.js";

const redondear = (n: number | null) => (n === null ? null : Math.round(n * 10) / 10);

const armarPuntaje = (p: { promedio: number | null; totalResenas: number }) => ({
  promedio: redondear(p.promedio),
  totalResenas: p.totalResenas
});

export const crear = async (usuarioId: string, datos: CrearResenaDto) => {
  if (!(await platoDao.existe(datos.plato))){
    throw HttpError.noEncontrado("El plato no existe");
  }
  if (await resenaDao.buscarPorUsuarioYPlato(usuarioId, datos.plato)){
    throw  HttpError.conflicto("Ya reseñaste este plato. Podés editar tu reseña");
  }
  try{
    return await resenaDao.crear({ usuario: usuarioId, ...datos });
  } catch (error: any) {
    if(error.code === 11000){
      throw HttpError.conflicto("Ya reseñaste este plato. Podés editar tu reseña");
    }
    throw error;
  }
};
export const editar = async (id: string, usuarioId: string, datos: EditarResenaDto) => {
  const resena = await resenaDao.buscarPorId(id);
  if (!resena) throw HttpError.noEncontrado("La reseña no existe");
  if (resena.usuario.toString() !== usuarioId) {
    throw HttpError.prohibido("Solo podés editar tus propias reseñas");
  }
  return resenaDao.actualizar(id, datos);
};

export const eliminar = async (id: string, usuarioId: string, rol: string) => {
  const resena = await resenaDao.buscarPorId(id);
  if (!resena) throw HttpError.noEncontrado("La reseña no existe");

  
  if (resena.usuario.toString() !== usuarioId && rol !== "admin") {
    throw HttpError.prohibido("No tenés permiso para borrar esta reseña");
  }
  await resenaDao.eliminar(id);
};

export const listarPorPlato = async (platoId: string, pagina: number, limite: number) => {
  if (!(await platoDao.existe(platoId))) throw HttpError.noEncontrado("El plato no existe");
  return resenaDao.listarPorPlatos([platoId], pagina, limite);
};

export const listarPorLocal = async (localId: string, pagina: number, limite: number) => {
  if (!(await localDao.buscarPorId(localId))) throw HttpError.noEncontrado("El local no existe");
  const platoIds = await platoDao.listarIds({ local: localId });
  return resenaDao.listarPorPlatos(platoIds, pagina, limite);
};

export const puntajeDePlato = async (platoId: string) => {
  if (!(await platoDao.existe(platoId))) throw HttpError.noEncontrado("El plato no existe");
  return armarPuntaje(await resenaDao.puntajeDePlatos([platoId]));
};

export const puntajeDeLocal = async (localId: string) => {
  if (!(await localDao.buscarPorId(localId))) throw HttpError.noEncontrado("El local no existe");
  const platoIds = await platoDao.listarIds({ local: localId });
  return armarPuntaje(await resenaDao.puntajeDePlatos(platoIds));
};

export const platoDestacado = async (localId: string, categoriaId?: string) => {
  if (!(await localDao.buscarPorId(localId))) throw HttpError.noEncontrado("El local no existe");
  const platoIds = await platoDao.listarIds({ local: localId, categoria: categoriaId });
  const destacado = await resenaDao.platoMasElegido(platoIds);
  if (!destacado) throw HttpError.noEncontrado("Todavía no hay reseñas para elegir un plato destacado");
  return { plato: destacado.plato, ...armarPuntaje(destacado) };
};

export const listarDeUsuario = (usuarioId: string, pagina: number, limite: number) =>
  resenaDao.listarPorUsuario(usuarioId, pagina, limite);