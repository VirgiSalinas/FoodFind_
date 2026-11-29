import { Router } from "express";
import * as categoriaController from "./controller.js";

const router = Router();

router.get("/", categoriaController.listarCategorias);

export default router;