import { Plato } from "./model.js";

export const existe = async (id: string) => (await Plato.exists({ _id: id })) !== null;

export const listarIds = async (filtro: { local: string; categoria?: string }) =>
    (await Plato.find(filtro).select("_id").lean()).map((plato) => plato._id.toString());
