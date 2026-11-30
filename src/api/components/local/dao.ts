import { Local } from "./model.js";

export const buscarTodos = () => Local.find({}).lean();