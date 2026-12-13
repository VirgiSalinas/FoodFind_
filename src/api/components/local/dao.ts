import { Local } from "./model.js";
import type { CrearLocalDto, ActualizarLocalDto } from "./schema.js";

export const buscarTodos = () => Local.find({}).lean();

export const buscarPorId = (id: string) => Local.findById(id).lean();

export const buscarPorIds = (ids: string[]) => Local.find({ _id: { $in: ids } }).lean();

export const crear = (datos: CrearLocalDto) => Local.create(datos);

export const actualizar = (id: string, datos: ActualizarLocalDto) =>
    Local.findByIdAndUpdate(id, datos, { new: true, runValidators: true }).lean();

export const eliminar = (id: string) => Local.findByIdAndDelete(id).lean();
