import { Plato } from "./model.js";
import type { CrearPlatoDto, ActualizarPlatoDto } from "./schema.js";

export interface FiltroPlatos {
    local?: string;
    categoria?: string;
}

export const existe = async (id: string) => (await Plato.exists({ _id: id })) !== null;

export const existePorLocal = async (local: string) => (await Plato.exists({ local })) !== null;

export const existePorCategoria = async (categoria: string) => (await Plato.exists({ categoria })) !== null;

export const buscarPorId = (id: string) => Plato.findById(id).lean();

export const listar = (filtro: FiltroPlatos = {}) => {
    const query: Record<string, unknown> = {};
    if (filtro.local) query.local = filtro.local;
    if (filtro.categoria) query.categoria = filtro.categoria;
    return Plato.find(query).lean();
};

export const listarIds = async (filtro: { local: string; categoria?: string }) => {
    const { local, categoria } = filtro;
    return (await Plato.find({ local, ...(categoria && { categoria }) }).select("_id").lean()).map((plato) => plato._id.toString());
};

export const listarLocalIdsPorCategoria = async (categoria: string) => {
    const platos = await Plato.find({ categoria }).select("local").lean();
    const ids = platos.map((plato) => plato.local.toString());
    return [...new Set(ids)];
};

export const listarCategoriaIdsPorLocal = async (local: string) => {
    const platos = await Plato.find({ local }).select("categoria").lean();
    const ids = platos.map((plato) => plato.categoria.toString());
    return [...new Set(ids)];
};

export const crear = (datos: CrearPlatoDto) => Plato.create(datos);

export const actualizarPorId = (id: string, datos: ActualizarPlatoDto) => Plato.findByIdAndUpdate(id, datos, { new: true, runValidators: true }).lean();

export const eliminarPorId = (id: string) => Plato.findByIdAndDelete(id).lean();

