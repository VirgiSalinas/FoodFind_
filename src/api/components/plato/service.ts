import * as platoDao from "./dao.js";
import * as categoriaDao from "../categoria/dao.js";
import * as localDao from "../local/dao.js";
import type { FiltroPlatos } from "./dao.js";
import * as resenaService from "../resena/service.js";
import { HttpError } from "../../../utils/http-error.js";
import type { CrearPlatoDto, ActualizarPlatoDto } from "./schema.js";

export const listarPlatos = async (filtro: FiltroPlatos = {}) => {
    return platoDao.listar(filtro);
};

export const obtenerPorId = async (id: string) => {
    const plato = await platoDao.buscarPorId(id);
    if (!plato) throw HttpError.noEncontrado("El plato no existe");

    const puntaje = await resenaService.puntajeDePlato(id);

    return { ...plato, ...puntaje };
};

export const crear = async (datos: CrearPlatoDto) => {
    if (!(await localDao.buscarPorId(datos.local))) {
        throw HttpError.noEncontrado("El local no existe");
    }
    if (!(await categoriaDao.buscarPorId(datos.categoria))) {
        throw HttpError.noEncontrado("La categoría no existe");
    }
    return platoDao.crear(datos);
};

export const actualizar = async (id: string, datos: ActualizarPlatoDto) => {
    if (datos.local && !(await localDao.buscarPorId(datos.local))) {
        throw HttpError.noEncontrado("El local no existe");
    }
    if (datos.categoria && !(await categoriaDao.buscarPorId(datos.categoria))) {
        throw HttpError.noEncontrado("La categoría no existe");
    }
    const actualizado = await platoDao.actualizarPorId(id, datos);
    if (!actualizado) {
        throw HttpError.noEncontrado("El plato no existe");
    }
    return actualizado;
};

export const eliminar = async (id: string) => {
    const { totalResenas } = await resenaService.puntajeDePlato(id);
    if (totalResenas > 0) {
        throw HttpError.conflicto("No se puede eliminar un plato que tiene reseñas asociadas");
    }

    const eliminado = await platoDao.eliminarPorId(id);
    if (!eliminado) {
        throw HttpError.noEncontrado("El plato no existe");
    }
};
