import { Local } from "./model.js";

export const buscarTodos = () => Local.find({}).lean();

export const buscarPorId = (id: string) => Local.findById(id).lean();