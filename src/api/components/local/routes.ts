import { Router } from "express";
import * as localController from "./controller.js";

const router = Router();

router.get("/", localController.listarLocales);

export default router;