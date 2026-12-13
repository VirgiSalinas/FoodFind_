import { Router } from "express";
import * as platoController from "./controller.js";
import { validarId } from "../../../middlewares/validar-id.js";
import { verificarToken, soloAdmin } from "../../../middlewares/auth.js";
import { validarBody } from "../../../middlewares/validar.js";
import { crearPlatoSchema, actualizarPlatoSchema } from "./schema.js";

const router = Router();

router.get("/", platoController.listarPlatos);
router.get("/:id", validarId, platoController.obtenerPorId);
router.post("/", verificarToken, soloAdmin, validarBody(crearPlatoSchema), platoController.crear);
router.put("/:id", verificarToken, soloAdmin, validarId, validarBody(actualizarPlatoSchema), platoController.actualizar);
router.delete("/:id", verificarToken, soloAdmin, validarId, platoController.eliminar);

export default router;