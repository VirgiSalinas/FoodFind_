import { Router } from "express";
import * as categoriaController from "./controller.js";
import { soloAdmin, verificarToken } from "../../../middlewares/auth.js";
import { validarBody } from "../../../middlewares/validar.js";
import { actualizarCategoriaSchema, crearCategoriaSchema } from "./schema.js";
import { validarId } from "../../../middlewares/validar-id.js";

const router = Router();

router.get("/", categoriaController.listarCategorias);
router.post("/", verificarToken, soloAdmin, validarBody(crearCategoriaSchema), categoriaController.crear);
router.put("/:id", verificarToken, soloAdmin, validarId, validarBody(actualizarCategoriaSchema), categoriaController.actualizar);
router.delete("/:id", verificarToken, soloAdmin, validarId, categoriaController.eliminar);

export default router;
