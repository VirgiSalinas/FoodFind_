import * as localDao from "./dao.js";
import { HttpError } from "../../../utils/http-error.js";
import * as platoDao from "../plato/dao.js";
import * as categoriaDao from "../categoria/dao.js";
import * as resenaDao from "../resena/dao.js";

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
   
    const platoIds = await platoDao.listarIds({ local: id });
    const puntaje = await resenaDao.puntajeDePlatos(platoIds);

    return { ...local, ...puntaje };
};

export const listarCategoriasPorLocal = async (id: string) => {
    const local = await localDao.buscarPorId(id);
    if (!local) throw HttpError.noEncontrado("El local no existe");

    const categoriaIds = await platoDao.listarCategoriaIdsPorLocal(id);
    const categorias = await categoriaDao.buscarTodas();

    return categorias.filter((categoria) => categoriaIds.includes(categoria._id.toString()));
};