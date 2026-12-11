import { type Response, type Request } from "express";
import mongoose from "mongoose";
import { HttpError } from "../../../utils/http-error.js";
import * as localService from "./service.js";

export const listarLocales = async (req: Request, res: Response) => {
    const categoria = typeof req.query.categoria === "string" ? req.query.categoria : undefined;

    if (categoria && !mongoose.isObjectIdOrHexString(categoria)) {
        throw HttpError.datosInvalidos("La categoría no es válida");
    }
    const locales = await localService.listarLocales(categoria);
    res.status(200).json(locales);
};

export const obtenerPorId = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const local = await localService.obtenerPorId(id);
    res.status(200).json(local);
};

export const listarCategoriasPorLocal = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const local = await localService.listarCategoriasPorLocal(id);
    res.status(200).json(local);
};

export const crear = async (req: Request, res: Response) => {
    const local = await localService.crear(req.body);
    res.status(201).json(local);
};

export const actualizar = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const local = await localService.actualizar(id, req.body);
    res.status(200).json(local);
};

export const eliminar = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    await localService.eliminar(id);
    res.status(204).send();
};