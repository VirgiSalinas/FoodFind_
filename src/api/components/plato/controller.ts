import { type Response, type Request } from "express";
import mongoose from "mongoose";
import { HttpError } from "../../../utils/http-error.js";
import * as platoService from "./service.js";

export const listarPlatos = async (req: Request, res: Response) => {
    const local = typeof req.query.local === "string" ? req.query.local : undefined;
    const categoria = typeof req.query.categoria === "string" ? req.query.categoria : undefined;

    if (local && !mongoose.isObjectIdOrHexString(local)) {
        throw HttpError.datosInvalidos("El local no es válido");
    }

    if (categoria && !mongoose.isObjectIdOrHexString(categoria)) {
        throw HttpError.datosInvalidos("La categoría no es válida");
    }

    const resultado = await platoService.listarPlatos({ local, categoria });
    res.status(200).json(resultado);
};

export const obtenerPorId = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const resultado = await platoService.obtenerPorId(id);
    res.status(200).json(resultado);
};

export const crear = async (req: Request, res: Response) => {
    const platoCreado = await platoService.crear(req.body);
    res.status(201).json(platoCreado);
};

export const actualizar = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const platoActualizado = await platoService.actualizar(id, req.body);
    res.status(200).json(platoActualizado);
};

export const eliminar = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    await platoService.eliminar(id);
    res.status(204).send();
};
