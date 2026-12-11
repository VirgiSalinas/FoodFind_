import { type Response, type Request } from "express";
import * as categoriaService from "./service.js";

export const listarCategorias = async (req: Request, res: Response) => {
    const resultado = await categoriaService.listarCategorias();
    res.status(200).json(resultado);
};

export const crear = async (req: Request, res: Response) => {
    const categoriaNueva = await categoriaService.crear(req.body);
    res.status(201).json(categoriaNueva);
};

export const actualizar = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const categoria = await categoriaService.actualizar(id, req.body);
    res.status(200).json(categoria);
};

export const eliminar = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    await categoriaService.eliminar(id);
    res.status(204).send();
};
