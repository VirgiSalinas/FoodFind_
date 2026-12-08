import { Local } from "./model.js";

export const buscarTodos = () => Local.find({}).lean();

export const buscarPorId = (id: string) => Local.findById(id).lean();

export const buscarPorIds = (ids: string[]) => Local.find({ _id: { $in: ids } }).lean();
