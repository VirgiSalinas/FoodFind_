import { Categoria } from "./model.js";
import type { CrearCategoriaDto, ActualizarCategoriaDto } from "./schema.js";

export const buscarTodas = () => Categoria.find({}).lean();

export const buscarPorIds = (ids: string[]) => Categoria.find({ _id: { $in: ids } }).lean();

export const buscarPorId = (id: string) => Categoria.findById(id).lean();

export const crear = (datos: CrearCategoriaDto) => Categoria.create(datos);

export const actualizar = (id: string, datos: ActualizarCategoriaDto) =>
    Categoria.findByIdAndUpdate(id, datos, { new: true, runValidators: true }).lean();

export const eliminar = (id: string) => Categoria.findByIdAndDelete(id).lean();
