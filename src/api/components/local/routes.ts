import { Router } from "express";
import * as localController from "./controller.js";
import { verificarToken, soloAdmin } from "../../../middlewares/auth.js";
import { validarId } from "../../../middlewares/validar-id.js";
import { validarBody } from "../../../middlewares/validar.js";
import { crearLocalSchema, actualizarLocalSchema } from "./schema.js";

const router = Router();

router.get("/", localController.listarLocales);
router.get("/:id", validarId, localController.obtenerPorId);
router.get("/:id/categorias", validarId, localController.listarCategoriasPorLocal);
router.post("/", verificarToken, soloAdmin, validarBody(crearLocalSchema), localController.crear);
router.put("/:id", verificarToken, soloAdmin, validarId, validarBody(actualizarLocalSchema), localController.actualizar);
router.delete("/:id", verificarToken, soloAdmin, validarId, localController.eliminar);

export default router;
