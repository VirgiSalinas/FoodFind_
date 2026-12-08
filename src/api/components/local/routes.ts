import { Router } from "express";
import * as localController from "./controller.js";
import { validarId } from "../../../middlewares/validar-id.js";

const router = Router();

router.get("/", localController.listarLocales);
router.get("/:id", validarId, localController.obtenerPorId);
router.get("/:id/categorias", validarId, localController.listarCategoriasPorLocal);

export default router;
