import * as localDao from "./dao.js";
import { HttpError } from "../../../utils/http-error.js";
import type { CrearLocalDto, ActualizarLocalDto } from "./schema.js";
import * as platoDao from "../plato/dao.js";
import * as categoriaDao from "../categoria/dao.js";
import * as resenaService from "../resena/service.js";
import { id } from "zod/locales";

export const listarLocales = async (categoria?: string) => {
    if (!categoria) {
        return localDao.buscarTodos();
    }

    const localIds = await platoDao.listarLocalIdsPorCategoria(categoria);
    return localDao.buscarPorIds(localIds);
};

export const obtenerPorId = async (id: string) => {
    const local = await localDao.buscarPorId(id);
    if (!local) throw HttpError.noEncontrado("El local no existe");

    const puntaje = await resenaService.puntajeDeLocal(id);

    return { ...local, ...puntaje };
};

export const listarCategoriasPorLocal = async (id: string) => {
    const local = await localDao.buscarPorId(id);
    if (!local) throw HttpError.noEncontrado("El local no existe");

    const categoriaIds = await platoDao.listarCategoriaIdsPorLocal(id);
    return categoriaDao.buscarPorIds(categoriaIds);
};

export const crear = (datos: CrearLocalDto) => localDao.crear(datos);

export const actualizar = async (id: string, datos: ActualizarLocalDto) => {
    const local = await localDao.actualizar(id, datos);
    if (!local) throw HttpError.noEncontrado("El local no existe");
    return local;
};

export const eliminar = async (id: string) => {
    const local = await localDao.buscarPorId(id);
    if (!local) {
        throw HttpError.noEncontrado("El local no existe");
    }
    const tienePlatos = await platoDao.existePorLocal(id);
    if (tienePlatos) {
        throw HttpError.conflicto("No se puede eliminar el local porque tiene platos cargados");
    }

    return localDao.eliminar(id);
};