import { Router } from "express";
import * as platoController from "./controller.js";
import { validarId } from "../../../middlewares/validar-id.js";

const router = Router();

router.get("/", platoController.listarPlatos);
router.get("/:id", validarId, platoController.obtenerPorId);

export default router;