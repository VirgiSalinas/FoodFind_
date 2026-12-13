import { Router } from "express";
import * as resenaController from "./controller.js";
import { crearResenaSchema, editarResenaSchema } from "./schema.js";
import { validarBody } from "../../../middlewares/validar.js";
import { validarId } from "../../../middlewares/validar-id.js";
import { verificarToken } from "../../../middlewares/auth.js";

export const resenasRouter = Router();

resenasRouter.get("/mias", verificarToken, resenaController.listarMias);
resenasRouter.post("/", verificarToken, validarBody(crearResenaSchema), resenaController.crear);
resenasRouter.patch("/:id", verificarToken, validarId, validarBody(editarResenaSchema), resenaController.editar);
resenasRouter.delete("/:id", verificarToken, validarId, resenaController.eliminar);


export const consultasRouter = Router();

consultasRouter.get("/platos/:id/resenas", validarId, resenaController.listarPorPlato);
consultasRouter.get("/locales/:id/resenas", validarId, resenaController.listarPorLocal);
consultasRouter.get("/platos/:id/puntuacion", validarId, resenaController.puntajeDePlato);
consultasRouter.get("/locales/:id/puntuacion", validarId, resenaController.puntajeDeLocal);
consultasRouter.get("/locales/:id/destacado", validarId, resenaController.platoDestacado);