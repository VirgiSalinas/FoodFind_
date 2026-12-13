import type { Request, Response } from "express";
import * as resenaService from "./service.js";
import { leerPaginacion, respuestaPaginada } from "../../../utils/paginacion.js";

export const crear = async (req: Request, res: Response) => {
    const resena = await resenaService.crear(req.usuario!.id, req.body);
    res.status(201).json(resena);
};

export const editar = async (req: Request, res: Response)=> {
    const resena = await resenaService.editar(String(req.params.id), req.usuario!.id, req.body);
    res.json(resena);
}

export const eliminar = async (req: Request, res: Response)=> {
    await resenaService.eliminar(String(req.params.id), req.usuario!.id, req.usuario!.rol);
    res.json({ mensaje: "Reseña eliminada" });
};

export const listarPorPlato = async (req: Request, res: Response) => {
    const paginacion = leerPaginacion(req.query);
    const { datos, total } = await resenaService.listarPorPlato(String(req.params.id), paginacion.pagina, paginacion.limite);
    res.json(respuestaPaginada(datos, total, paginacion));
}

export const listarPorLocal = async (req: Request, res: Response) => {
    const paginacion = leerPaginacion(req.query);
    const { datos, total } = await resenaService.listarPorLocal(String(req.params.id), paginacion.pagina, paginacion.limite);
    res.json(respuestaPaginada(datos, total, paginacion));
}

export const puntajeDePlato = async (req: Request, res: Response) => {
    res.json(await resenaService.puntajeDePlato(String(req.params.id)));
}

export const puntajeDeLocal = async (req: Request, res: Response) => {
    res.json(await resenaService.puntajeDeLocal(String(req.params.id)));
}

export const platoDestacado = async (req: Request, res: Response) => {
    const categoria = req.query.categoria ? String(req.query.categoria) : undefined;
    res.json(await resenaService.platoDestacado(String(req.params.id), categoria));
}

export const listarMias = async (req: Request, res: Response) => {
    const paginacion = leerPaginacion(req.query);
    const { datos, total } = await resenaService.listarDeUsuario(req.usuario!.id, paginacion.pagina, paginacion.limite);
    res.json(respuestaPaginada(datos, total, paginacion));
};