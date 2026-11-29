import { type Response, type Request } from "express";
import * as categoriaService from "./service.js";

export const listarCategorias = async (req: Request, res: Response) => {
    const resultado = await categoriaService.listarCategorias();
    res.status(200).json(resultado);
};