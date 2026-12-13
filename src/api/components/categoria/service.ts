import * as categoriaDao from "./dao.js";
import type { CrearCategoriaDto, ActualizarCategoriaDto } from "./schema.js";
import { HttpError } from "../../../utils/http-error.js";
import * as platoDao from "../plato/dao.js";

export const listarCategorias = () => categoriaDao.buscarTodas();

export const crear = (datos: CrearCategoriaDto) => categoriaDao.crear(datos);

export const actualizar = async (id: string, datos: ActualizarCategoriaDto) => {
    const categoria = await categoriaDao.actualizar(id, datos);
    if (!categoria) throw HttpError.noEncontrado("La categoria no existe");
    return categoria;
};

export const eliminar = async (id: string) => {
    if (await platoDao.existePorCategoria(id)) {
        throw HttpError.conflicto("No se puede eliminar la categoría porque tiene platos cargados");
    }
    const categoria = await categoriaDao.eliminar(id);
    if (!categoria) throw HttpError.noEncontrado("La categoria no existe");
    return categoria;
};
