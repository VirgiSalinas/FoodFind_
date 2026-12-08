import { type Response, type Request } from "express";
import * as localService from "./service.js";

export const listarLocales = async (req: Request, res: Response) => {
    const categoria = typeof req.query.categoria === "string" ? req.query.categoria : undefined;
    const resultado = await localService.listarLocales(categoria);
    res.status(200).json(resultado);
};

export const obtenerPorId = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const resultado = await localService.obtenerPorId(id);
    res.status(200).json(resultado);
};

export const listarCategoriasPorLocal = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const resultado = await localService.listarCategoriasPorLocal(id);
    res.status(200).json(resultado);
};
