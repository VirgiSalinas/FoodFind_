import * as platoDao from "./dao.js";
import type { FiltroPlatos } from "./dao.js";
import * as resenaService from "../resena/service.js";
import { HttpError } from "../../../utils/http-error.js";

export const listarPlatos = async (filtro: FiltroPlatos = {}) => {
    return platoDao.listar(filtro);
};

export const obtenerPorId = async (id: string) => {
    const plato = await platoDao.buscarPorId(id);
    if (!plato) throw HttpError.noEncontrado("El plato no existe");

    const puntaje = await resenaService.puntajeDePlato(id);

    return { ...plato, ...puntaje };
};