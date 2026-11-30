import { Categoria } from "./model.js";

export const buscarTodas = () => Categoria.find({}).lean();
