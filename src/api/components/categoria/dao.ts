import { Categoria } from "./model.js";

export const buscarTodas = () => Categoria.find({}).lean();

export const buscarPorIds = (ids: string[]) => Categoria.find({ _id: { $in: ids } }).lean();
