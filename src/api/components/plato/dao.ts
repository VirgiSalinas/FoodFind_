import { Plato } from "./model.js";

export const existe = async (id: string) => (await Plato.exists({ _id: id })) !== null;

export const listarIds = async (filtro: { local: string; categoria?: string }) => {
    const { local, categoria } = filtro;
    return (await Plato.find({ local, ...(categoria && { categoria }) }).select("_id").lean()).map((plato) => plato._id.toString());
};

