import { type Response, type Request } from "express";
import * as localService from "./service.js";

export const listarLocales = async (req: Request, res: Response) => {
    const resultado = await localService.listarLocales();
    res.status(200).json(resultado);
};