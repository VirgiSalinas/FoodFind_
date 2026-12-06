import type { Request, Response } from "express";
import * as resenaService from "./service.js";


export const crear = async (req: Request, res: Response) => {
    const resena = await
    resenaService.crear(req.usuario!.id, req.body);
    res.status(201).json(resena);
};

export const editar = async (req: Request, res:Response)=> {
    const resena = await
    resenaService.editar(String(req.params.id), req.usuario!.id, req.body);
    res.json(resena);
}

export const eliminar = async (req: Request, res:Response)=> {
    await resenaService.eliminar(String(req.params.id), req.usuario!.id, req.usuario!.rol);
    res.json({ message: "Reseña eliminada" });
};