import { Router } from "express";
import usuarioRoutes from "./api/components/usuario/routes.js";
import categoriaRoutes from "./api/components/categoria/routes.js";
import localRoutes from "./api/components/local/routes.js";
import platoRoutes from "./api/components/plato/routes.js";
import { resenasRouter, consultasRouter } from "./api/components/resena/routes.js";

// Router general: cada componente agrega acá una sola línea, por ejemplo
// router.use("/platos", platoRoutes);
const router = Router();

router.get("/salud", (_req, res) => {
    res.json({ ok: true, message: "FoodFind API funcionando" });
});

router.use("/auth", usuarioRoutes);
router.use("/categorias", categoriaRoutes);
router.use("/locales", localRoutes);
router.use("/platos", platoRoutes);
router.use("/resenas", resenasRouter);
router.use("/", consultasRouter);

export default router;