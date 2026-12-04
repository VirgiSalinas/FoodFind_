import { HttpError } from "../../../utils/http-error.js";
import * as resenaDao from "./dao.js";
import * as platoDao from "../plato/dao.js";
import type { CrearResenaDto, EditarResenaDto } from "./schema.js";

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